'use client'

import React, { useEffect, useRef } from 'react'
import { Camera, Sparkles, Bell, CheckSquare } from 'lucide-react'
import { NeoCard } from '@/components/neo-ui'
import { cn } from '@/lib/utils'

const CHIPS = [
  { label: 'Photo',     color: '#6a5ec5', bg: 'bg-[#c4b5fd]' },
  { label: 'Extract',   color: '#1a8c68', bg: 'bg-[#67e8f9]' },
  { label: 'Remind',    color: '#b8850e', bg: 'bg-[#fde047]' },
  { label: 'Done',      color: '#2870b5', bg: 'bg-[#bfdbfe]' },
]

const P_COLORS = ['#c4b5fd','#67e8f9','#fde047','#bfdbfe','#bef264','#fca5a5']

const wait = (ms: number) => new Promise(r => setTimeout(r, ms))

function anim(el: HTMLElement, kf: Keyframe[], opts: KeyframeAnimationOptions) {
  return el.animate(kf, { fill: 'forwards', easing: 'ease', ...opts }).finished
}

export function HowItWorksAnimation() {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const chipRef = useRef<HTMLDivElement>(null)
  const chipDotRef = useRef<HTMLDivElement>(null)
  const chipLabelRef = useRef<HTMLSpanElement>(null)
  const folderNumberRef = useRef<SVGTextElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const replayRef = useRef<HTMLButtonElement>(null)
  
  // Create refs for dynamic chip icons
  const iconContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let started = false
    let isMounted = true

    function particles(stage: HTMLElement) {
      const r = stage.getBoundingClientRect()
      const cx = r.width / 2
      const cy = r.height * 0.35
      for (let i = 0; i < 30; i++) {
        const p = document.createElement('div')
        const sz = 4 + Math.random() * 8
        const isSquare = Math.random() > 0.5
        p.style.cssText = `position:absolute;width:${sz}px;height:${sz}px;border-radius:${isSquare ? '0px' : '50%'};border:2px solid black;background:${P_COLORS[i % P_COLORS.length]};left:${cx}px;top:${cy}px;z-index:50;pointer-events:none;`
        stage.appendChild(p)
        const a = (i / 30) * Math.PI * 2 + (Math.random() - 0.5) * 0.5
        const d = 80 + Math.random() * 160
        const dx = Math.cos(a) * d
        const dy = Math.sin(a) * d - 30
        const rot = Math.random() * 360
        p.animate([
          { opacity: 1, transform: 'translate(0,0) scale(1) rotate(0deg)' },
          { opacity: 0, transform: `translate(${dx}px,${dy}px) scale(0) rotate(${rot}deg)` },
        ], { duration: 600 + Math.random() * 500, easing: 'cubic-bezier(.15,.9,.35,1)', fill: 'forwards' })
         .finished.then(() => p.remove())
      }
    }

    function updateBucketNumber(n: number) {
      if (folderNumberRef.current) {
        folderNumberRef.current.textContent = '0' + n
      }
    }

    async function run() {
      const chip = chipRef.current
      const chipDot = chipDotRef.current
      const chipLabel = chipLabelRef.current
      const box = boxRef.current
      const glow = glowRef.current
      const grid = gridRef.current
      const stage = stageRef.current

      if (!chip || !chipDot || !chipLabel || !box || !glow || !grid || !stage) {
        return
      }

      const cards = Array.from(grid.querySelectorAll('[data-card]')) as HTMLElement[]

      while (isMounted) {
        // reset
        grid.style.opacity = '0'
        grid.style.pointerEvents = 'none'
        box.style.display = ''
        box.style.opacity = '1'
        box.style.transform = 'none'
        chip.style.opacity = '0'
        glow.style.opacity = '0'
        cards.forEach(c => { 
          c.style.opacity = '0'
          c.style.transform = 'translateY(32px) scale(.94)' 
        })
        updateBucketNumber(0)

        await wait(500)

      // 1. CHIPS FALL IN
      const iconHTMLs = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-camera"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
        '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>',
        '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bell"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
        '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-square"><path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'
      ]

      for (let i = 0; i < CHIPS.length; i++) {
        const c = CHIPS[i]
        
        // Match Tailwind BG to standard color for the chip dot
        let dotColor = '#fff'
        if (c.bg.includes('c4b5fd')) dotColor = '#c4b5fd'
        else if (c.bg.includes('67e8f9')) dotColor = '#67e8f9'
        else if (c.bg.includes('fde047')) dotColor = '#fde047'
        else if (c.bg.includes('bfdbfe')) dotColor = '#bfdbfe'

        chipDot.style.background = dotColor
        chipDot.innerHTML = iconHTMLs[i]
        chipLabel.textContent = c.label

        await anim(chip, [
          { opacity: 0, transform: 'translateX(-50%) translateY(-80px) scale(.82)' },
          { opacity: 1, transform: 'translateX(-50%) translateY(4px) scale(1.04)', offset: 0.65 },
          { opacity: 1, transform: 'translateX(-50%) translateY(0) scale(1)' },
        ], { duration: 460, easing: 'cubic-bezier(.22,1.2,.36,1)' })

        await wait(260)

        await anim(chip, [
          { opacity: 1, transform: 'translateX(-50%) translateY(0) scale(1)' },
          { opacity: 0, transform: 'translateX(-50%) translateY(75px) scale(.68)' },
        ], { duration: 320, easing: 'cubic-bezier(.6,.04,.98,.34)' })

        updateBucketNumber(i + 1)

        anim(box, [
          { transform: 'scale(1)' },
          { transform: 'scale(1.025)', offset: 0.4 },
          { transform: 'scale(1)' },
        ], { duration: 220 })

        await wait(i < CHIPS.length - 1 ? 100 : 30)
      }

      // 2. FOLDER SETTLES
      await wait(200)

      await anim(box, [
        { transform: 'scale(1)' },
        { transform: 'scaleY(.96) scaleX(1.02)', offset: 0.35 },
        { transform: 'scaleY(1.02) scaleX(.99)', offset: 0.65 },
        { transform: 'scale(1)' },
      ], { duration: 450, easing: 'ease-in-out' })

      await wait(300)

      // 3. GLOW PULSE
      await anim(glow, [
        { opacity: 0, borderColor: 'rgba(190,242,100,0)',  boxShadow: '0 0 0 0 rgba(190,242,100,0)',     transform: 'scale(.72)' },
        { opacity: 1, borderColor: 'rgba(190,242,100,1)', boxShadow: '0 0 50px 14px rgba(190,242,100,.5)', transform: 'scale(1.06)', offset: 0.3 },
        { opacity: 1, borderColor: 'rgba(190,242,100,1)', boxShadow: '0 0 80px 32px rgba(190,242,100,.8)', transform: 'scale(1.16)', offset: 0.6 },
        { opacity: 0.35, borderColor: 'rgba(190,242,100,.4)', boxShadow: '0 0 30px 6px rgba(190,242,100,.2)', transform: 'scale(1.3)', offset: 0.85 },
        { opacity: 0, borderColor: 'rgba(190,242,100,0)',  boxShadow: '0 0 0 0 rgba(190,242,100,0)',     transform: 'scale(1.4)' },
      ], { duration: 1500, easing: 'ease-in-out' })

      // 4. EXPLODE
      particles(stage)

      await anim(box, [
        { opacity: 1, transform: 'scale(1)' },
        { opacity: 1, transform: 'scale(1.08)', offset: 0.3 },
        { opacity: 0, transform: 'scale(1.14)' },
      ], { duration: 300, easing: 'ease-in' })

      box.style.display = 'none'

      // 5. CARDS FAN IN
      await wait(120)
      grid.style.opacity = '1'
      grid.style.pointerEvents = 'auto'

      for (let i = 0; i < cards.length; i++) {
        anim(cards[i], [
          { opacity: 0, transform: 'translateY(32px) scale(.94)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ], { duration: 550, easing: 'cubic-bezier(.22,1.15,.36,1)', delay: i * 100 })
      }

        await wait(cards.length * 100 + 4000)
        // Loop repeats
      }
    }

    function go() { 
      if (!started) { 
        started = true; 
        run() 
      } 
    }

    const obs = new IntersectionObserver(e => {
      if (e[0].isIntersecting) { 
        obs.disconnect()
        go() 
      }
    }, { threshold: 0.15 })
    
    if (sectionRef.current) {
      obs.observe(sectionRef.current)
    }

    // Fallback if not observed
    const fallbackTimer = setTimeout(go, 900)

    return () => {
      isMounted = false
      obs.disconnect()
      clearTimeout(fallbackTimer)
    }
  }, [])

  return (
    <section ref={sectionRef} id="how-it-works" className="px-4 py-16 border-t-2 border-black bg-white w-full overflow-hidden flex flex-col items-center">
      <div className="max-w-5xl w-full">
        <h2 
          className="text-2xl md:text-3xl font-black uppercase border-2 border-black bg-white inline-block px-4 py-2 mb-12"
          style={{ boxShadow: '6px 6px 0px 0px #bef264' }}
        >
          How It Works
        </h2>
        
        <div ref={stageRef} className="relative w-full flex flex-col items-center justify-center min-h-[400px]">
          
          {/* BUCKET BOX (Absolute to prevent layout shift) */}
          <div ref={boxRef} className="absolute top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-[280px] h-[210px] pointer-events-none">
            <div className="absolute top-[20px] left-1/2 w-[200px] h-[160px] -ml-[100px] rounded-full bg-[radial-gradient(ellipse,rgba(190,242,100,0.4),transparent_70%)] z-0 pointer-events-none" />
            <div ref={glowRef} className="absolute -top-[10px] left-1/2 w-[260px] h-[260px] -ml-[130px] rounded-full border-[2px] border-transparent opacity-0 z-0 pointer-events-none" />

            {/* FALLING CHIP */}
            <div 
              ref={chipRef} 
              className="absolute -top-[6px] left-1/2 -translate-x-1/2 -translate-y-[80px] flex items-center gap-2 bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] px-3 py-2 z-30 pointer-events-none opacity-0"
            >
              <div ref={chipDotRef} className="w-7 h-7 flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-white text-black">
                {/* SVG dynamically inserted */}
              </div>
              <span ref={chipLabelRef} className="font-mono font-bold uppercase text-sm tracking-wider text-black"></span>
            </div>

            {/* FOLDER SVG (Brutalist Restyle) */}
            <svg className="w-[260px] h-auto relative z-20" viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 28 L24 16 C24 10 28 6 34 6 L90 6 C94 6 97 8 99 12 L106 24 C108 28 111 30 115 30 L206 30 C214 30 220 36 220 44 L220 44 L24 44 Z" fill="white" stroke="black" strokeWidth="4"/>
              <rect x="16" y="40" width="208" height="130" fill="white" stroke="black" strokeWidth="4"/>
              <line x1="16" y1="56" x2="224" y2="56" stroke="black" strokeWidth="4"/>
              <rect x="36" y="76" width="100" height="8" fill="black"/>
              <rect x="36" y="96" width="74" height="8" fill="black"/>
              <rect x="36" y="116" width="52" height="8" fill="black"/>
              <text ref={folderNumberRef} x="206" y="156" fontFamily="monospace" fontSize="42" fontWeight="900" fill="black" textAnchor="end">00</text>
            </svg>
          </div>

          {/* CARDS GRID (Relative, dictates stage height) */}
          <div ref={gridRef} className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 w-full opacity-0 pointer-events-none py-8">
            <div data-card>
              <NeoCard color="bg-[#c4b5fd]" className="p-5 h-full flex flex-col relative">
                <div className="absolute top-4 right-4 w-8 h-8 border-2 border-black bg-white flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Camera className="w-4 h-4 text-black" />
                </div>
                <div className="text-4xl font-black mb-2">01</div>
                <h3 className="font-black text-sm uppercase mb-2">Snap a Photo</h3>
                <p className="font-mono text-xs text-gray-800">
                  Take a photo of any school flyer, newsletter, or permission slip
                </p>
              </NeoCard>
            </div>

            <div data-card>
              <NeoCard color="bg-[#67e8f9]" className="p-5 h-full flex flex-col relative">
                <div className="absolute top-4 right-4 w-8 h-8 border-2 border-black bg-white flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Sparkles className="w-4 h-4 text-black" />
                </div>
                <div className="text-4xl font-black mb-2">02</div>
                <h3 className="font-black text-sm uppercase mb-2">AI Extracts Tasks</h3>
                <p className="font-mono text-xs text-gray-800">
                  Our AI reads it and creates actionable cards with dates and to-dos
                </p>
              </NeoCard>
            </div>

            <div data-card>
              <NeoCard color="bg-[#fde047]" className="p-5 h-full flex flex-col relative">
                <div className="absolute top-4 right-4 w-8 h-8 border-2 border-black bg-white flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Bell className="w-4 h-4 text-black" />
                </div>
                <div className="text-4xl font-black mb-2">03</div>
                <h3 className="font-black text-sm uppercase mb-2">Get Reminders</h3>
                <p className="font-mono text-xs text-gray-800">
                  Receive smart reminders so you never forget what needs to be done
                </p>
              </NeoCard>
            </div>

            <div data-card>
              <NeoCard color="bg-[#bfdbfe]" className="p-5 h-full flex flex-col relative">
                <div className="absolute top-4 right-4 w-8 h-8 border-2 border-black bg-white flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <CheckSquare className="w-4 h-4 text-black" />
                </div>
                <div className="text-4xl font-black mb-2">04</div>
                <h3 className="font-black text-sm uppercase mb-2">Done</h3>
                <p className="font-mono text-xs text-gray-800">
                  Everything organized. Nothing missed. Parents win.
                </p>
              </NeoCard>
            </div>
          </div>

          </div>
      </div>
    </section>
  )
}
