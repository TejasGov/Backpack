# Backpack Brain

**Snap the notice. Know what to do.**

Backpack Brain is an AI-powered assistant that helps busy families turn everyday notices into clear reminders and action items.

Parents and caregivers often receive important information through school flyers, utility bill notices, credit card reminders, birthday invites, doctor notes, PDFs, screenshots, emails, and random messages. Backpack Brain helps organize that chaos by extracting the dates, deadlines, payments, tasks, and next steps from any uploaded file or image.

Instead of digging through messages or trying to remember everything manually, users can upload a notice and instantly get a simple action card.

## Live Demo

[Backpack Brain](https://backpack-brain.lovable.app)

## What It Does

Backpack Brain allows users to upload a note, screenshot, PDF, document, flyer, or image and automatically turns it into:

- Key dates and deadlines
- Tasks to complete
- Items to bring or prepare
- Bills or payments due
- Forms to sign or submit
- Family events to remember
- Suggested reminders
- Unclear details that may need review

## Why I Built This

Modern family life comes with information from everywhere.

A school note in a backpack.  
A bill notice in an email.  
A birthday invite in a screenshot.  
A doctor instruction sheet as a PDF.  
A credit card payment reminder.  
A family event message.

Individually, these are small. Together, they create a constant mental load.

Backpack Brain is built to reduce that load. The goal is not to create another complicated planner. The goal is to help families understand what matters from any notice in seconds.

## Core User Flow

1. Upload a notice, screenshot, PDF, document, or image
2. Backpack Brain analyzes the content
3. The app extracts the important details
4. A clean action card is created
5. The user can save, edit, share, or act on the reminder

## Example

### Input

```txt
Dear Parents,

This Friday is Red Shirt Day. Please have your child wear a red shirt.

We are also collecting $5 for the class party. Please send cash in an envelope by Thursday morning.

The permission slip for next week’s field trip is due Monday.
```

### Output

```txt
Friday:
- Wear red shirt

By Thursday morning:
- Pack $5 cash in an envelope

By Monday:
- Sign and return field trip permission slip

Suggested reminders:
- Thursday evening: Put red shirt out
- Wednesday evening: Put $5 cash in backpack
- Sunday evening: Sign permission slip
```

## Features

- Upload images, screenshots, PDFs, and documents
- Extract important dates, tasks, and reminders
- Generate clean action cards
- Mark tasks as done
- Review unclear or missing details
- Share summaries with a partner or family member
- Mobile-first design
- Simple and calming user experience

## Use Cases

Backpack Brain can help with:

- School flyers
- Daycare notes
- Birthday invitations
- Sports schedules
- Doctor instructions
- Utility bill notices
- Credit card bill reminders
- Family event notices
- Permission slips
- PDFs and screenshots
- General household admin

## Tech Stack

- React
- TypeScript
- Tailwind CSS
- Supabase
- Lovable
- AI-powered content extraction

## Product Philosophy

Backpack Brain is designed around one simple belief:

**Families do not need more information. They need translation.**

The app focuses on turning messy information into clear next steps. It is intentionally simple, fast, and practical.

## Future Improvements

- Calendar integration
- Push notifications
- Email forwarding
- WhatsApp screenshot parsing improvements
- Multi-child profiles
- Partner sharing
- Recurring bill reminders
- Smarter reminder suggestions
- OCR improvements
- Native mobile app support

## Getting Started

Clone the repository:

```bash
git clone https://github.com/your-username/backpack-brain.git
cd backpack-brain
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a `.env` file and add your environment variables:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Project Structure

```txt
src/
  components/
  pages/
  hooks/
  lib/
  integrations/
  assets/
```

## Status

This is an early MVP built to demonstrate the core idea:

**Upload one messy notice and get one clear action plan.**

## Author

Built by Tejas Govind.

## License

This project is for demo and learning purposes.
