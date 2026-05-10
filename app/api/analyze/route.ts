import { generateObject } from 'ai'
import { google } from '@ai-sdk/google'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const toDate = (v: string | undefined) =>
  v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null

const toTime = (v: string | undefined) =>
  v && /^\d{2}:\d{2}$/.test(v) ? v : null

const analysisSchema = z.object({
  title: z.string().describe('A concise title for this event or notice'),
  summary: z.string().describe('A brief summary of what this document is about'),
  event_date: z.string().optional().describe('The date of the event in YYYY-MM-DD format, or leave undefined if no specific date'),
  event_time: z.string().optional().describe('The time of the event in HH:MM format (24-hour), or leave undefined if no specific time'),
  location: z.string().optional().describe('Where the event takes place, or leave undefined if not specified'),
  confidence_score: z.number().describe('How confident you are in the extraction (0 to 1)'),
  action_items: z.array(z.object({
    label: z.string().describe('What needs to be done'),
    category: z.enum(['bring', 'do', 'pay', 'sign', 'dress_code', 'ask', 'other']).describe('The type of action'),
    due_date: z.string().optional().describe('When this needs to be done by in YYYY-MM-DD format, or leave undefined'),
  })).describe('List of actions the parent needs to take'),
  unclear_details: z.array(z.object({
    question: z.string().describe('What information is unclear or missing'),
    suggested_user_action: z.string().optional().describe('What the parent could do to clarify this'),
  })).describe('Things that are ambiguous or need clarification'),
})

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { file, childId } = await req.json()

    if (!file || !file.data) {
      return Response.json({ error: 'No file provided' }, { status: 400 })
    }

    // Analyze the document with AI
    const { object: output } = await generateObject({
      model: google('gemini-2.5-flash'),
      schema: analysisSchema,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `You are a helpful assistant for busy parents. Analyze this school document (flyer, newsletter, permission slip, etc.) and extract all relevant information.

Focus on:
1. What event or notice this is about
2. Important dates and times
3. Things the parent needs to DO (actions)
4. Things the parent needs to BRING (items, supplies, snacks)
5. Things the parent needs to PAY (fees, costs)
6. Things the parent needs to SIGN (permission slips, forms)
7. Dress codes or outfit requirements
8. Questions to ASK the school or other parents
9. Any unclear or ambiguous information

Be thorough but concise. If dates are relative (e.g., "next Friday"), try to determine the actual date if possible, otherwise use null. Categorize each action item appropriately.`,
            },
            file.mediaType?.startsWith('image/')
              ? {
                  type: 'image' as const,
                  image: file.data,
                }
              : {
                  type: 'file' as const,
                  data: file.data,
                  mediaType: (file.mediaType || 'application/pdf') as `${string}/${string}`,
                },
          ],
        },
      ],
    })

    if (!output) {
      return Response.json({ error: 'AI returned empty result' }, { status: 500 })
    }

    // Store the source item (simplified - just storing reference)
    const { data: sourceItem, error: sourceError } = await supabase
      .from('source_items')
      .insert({
        user_id: user.id,
        child_id: childId || null,
        file_url: 'uploaded',
        file_type: file.mediaType || 'image/jpeg',
        source_type: file.mediaType?.includes('pdf') ? 'pdf' : 'photo',
        raw_text: null,
      })
      .select()
      .single()

    if (sourceError) {
      console.error('Source item error:', sourceError)
      return Response.json({ error: `DB error (source_items): ${sourceError.message}` }, { status: 500 })
    }

    // Create the action card
    const { data: actionCard, error: cardError } = await supabase
      .from('action_cards')
      .insert({
        user_id: user.id,
        child_id: childId || null,
        source_item_id: sourceItem.id,
        title: output.title,
        summary: output.summary,
        event_date: toDate(output.event_date),
        event_time: toTime(output.event_time),
        location: output.location && output.location !== 'undefined' ? output.location : null,
        confidence_score: output.confidence_score,
        status: output.unclear_details.length > 0 ? 'needs_attention' : 'upcoming',
      })
      .select()
      .single()

    if (cardError) {
      console.error('Action card error:', cardError)
      return Response.json({ error: `DB error (action_cards): ${cardError.message}` }, { status: 500 })
    }

    // Create action items
    if (output.action_items.length > 0) {
      const { error: itemsError } = await supabase
        .from('action_items')
        .insert(
          output.action_items.map((item) => ({
            action_card_id: actionCard.id,
            label: item.label,
            category: item.category,
            due_date: toDate(item.due_date),
            completed: false,
          }))
        )

      if (itemsError) {
        console.error('Action items error:', itemsError)
      }
    }

    // Create unclear details
    if (output.unclear_details.length > 0) {
      const { error: unclearError } = await supabase
        .from('unclear_details')
        .insert(
          output.unclear_details.map((detail) => ({
            action_card_id: actionCard.id,
            question: detail.question,
            suggested_user_action: detail.suggested_user_action,
          }))
        )

      if (unclearError) {
        console.error('Unclear details error:', unclearError)
      }
    }

    return Response.json({ 
      success: true, 
      cardId: actionCard.id,
      analysis: output 
    })
  } catch (error) {
    console.error('Analysis error:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return Response.json({ error: message }, { status: 500 })
  }
}
