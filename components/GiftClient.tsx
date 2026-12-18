'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import type { GiftData } from '@/lib/giftData'

interface Props {
  data: GiftData
}

// تساقط ثلوج ولمعان رأس السنة ناعم في الخلفية
const BACKGROUND_SNOW = [
  { id: 1, left: '5%', size: 22, duration: '8.5s', delay: '0s', sway: '22px', rot: '180deg', emoji: '❄️', opacity: 0.75 },
  { id: 2, left: '13%', size: 18, duration: '10s', delay: '2.5s', sway: '-25px', rot: '-160deg', emoji: '✨', opacity: 0.7 },
  { id: 3, left: '21%', size: 24, duration: '9.2s', delay: '1s', sway: '18px', rot: '200deg', emoji: '❄️', opacity: 0.8 },
  { id: 4, left: '29%', size: 16, duration: '11s', delay: '3.8s', sway: '-28px', rot: '-140deg', emoji: '⭐', opacity: 0.65 },
  { id: 5, left: '37%', size: 20, duration: '8.8s', delay: '0.6s', sway: '24px', rot: '190deg', emoji: '❄️', opacity: 0.75 },
  { id: 6, left: '46%', size: 24, duration: '10.4s', delay: '4.2s', sway: '-18px', rot: '-180deg', emoji: '❄️', opacity: 0.8 },
  { id: 7, left: '54%', size: 18, duration: '9.6s', delay: '1.9s', sway: '20px', rot: '150deg', emoji: '✨', opacity: 0.7 },
  { id: 8, left: '62%', size: 22, duration: '8.2s', delay: '3.1s', sway: '-22px', rot: '-170deg', emoji: '❄️', opacity: 0.75 },
  { id: 9, left: '70%', size: 26, duration: '10.8s', delay: '0.9s', sway: '28px', rot: '210deg', emoji: '❄️', opacity: 0.85 },
  { id: 10, left: '78%', size: 17, duration: '9.4s', delay: '2.4s', sway: '-24px', rot: '-150deg', emoji: '⭐', opacity: 0.65 },
  { id: 11, left: '86%', size: 23, duration: '8.9s', delay: '4.7s', sway: '16px', rot: '175deg', emoji: '❄️', opacity: 0.8 },
  { id: 12, left: '93%', size: 19, duration: '10.2s', delay: '1.4s', sway: '-20px', rot: '-190deg', emoji: '✨', opacity: 0.7 },
  { id: 13, left: '17%', size: 21, duration: '11.4s', delay: '5.2s', sway: '24px', rot: '165deg', emoji: '❄️', opacity: 0.7 },
  { id: 14, left: '83%', size: 22, duration: '9.7s', delay: '3.6s', sway: '-22px', rot: '-175deg', emoji: '❄️', opacity: 0.75 },
]

// أضواء احتفالات رأس السنة ضبابية دافئة في الخلفية (Bokeh Lights)
const BOKEH_LIGHTS = [
  { id: 1, top: '12%', left: '8%', size: 130, color: 'rgba(251, 191, 36, 0.45)', dur: '5.5s', delay: '0s', dx: '18px', dy: '-14px' },
  { id: 2, top: '20%', left: '82%', size: 150, color: 'rgba(239, 68, 68, 0.42)', dur: '6.8s', delay: '1.2s', dx: '-20px', dy: '16px' },
  { id: 3, top: '38%', left: '14%', size: 110, color: 'rgba(255, 220, 150, 0.48)', dur: '7.2s', delay: '0.7s', dx: '14px', dy: '20px' },
  { id: 4, top: '48%', left: '88%', size: 140, color: 'rgba(251, 191, 36, 0.4)', dur: '6.1s', delay: '2.1s', dx: '-16px', dy: '-18px' },
  { id: 5, top: '65%', left: '10%', size: 160, color: 'rgba(239, 68, 68, 0.38)', dur: '7.5s', delay: '1.5s', dx: '22px', dy: '-12px' },
  { id: 6, top: '76%', left: '78%', size: 135, color: 'rgba(255, 242, 204, 0.42)', dur: '6.4s', delay: '0.4s', dx: '-18px', dy: '14px' },
  { id: 7, top: '88%', left: '35%', size: 120, color: 'rgba(251, 191, 36, 0.38)', dur: '5.9s', delay: '1.8s', dx: '12px', dy: '-20px' },
  { id: 8, top: '28%', left: '48%', size: 95, color: 'rgba(254, 243, 199, 0.25)', dur: '8s', delay: '2.5s', dx: '-12px', dy: '12px' },
]

const BACKGROUND_BULBS = Array.from({ length: 26 }, (_, id) => ({
  id,
  left: `${5 + (id * 37) % 90}%`,
  top: `${7 + (id * 47) % 86}%`,
  size: 5 + (id % 3) * 1.5,
  duration: `${2.6 + (id % 5) * 0.45}s`,
  delay: `${((id * 7) % 21) / 10}s`,
}))

export default function GiftClient({ data }: Props) {
  // حالة إضاءة شجرة رأس السنة
  const [isTreeLit, setIsTreeLit] = useState(false)

  // حالة سؤال رأس السنة للأبد
  const [hasSaidYes, setHasSaidYes] = useState(false)
  const [noCount, setNoCount] = useState(0)

  // معرض الذكريات
  const [isAlbumOpen, setIsAlbumOpen] = useState(false)
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const momentsImages = ['/images/pic1.jpg', '/images/pic2.jpg', '/images/pic3.jpg', '/images/pic4.jpg']

  // مشغل الأغنية
  const [isSongPlaying, setIsSongPlaying] = useState(false)
  const [songProgress, setSongProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(80)
  const songAudioRef = useRef<HTMLAudioElement | null>(null)

  // احتفال الكونفيتي
  const confettiRef = useRef<HTMLCanvasElement | null>(null)
  const confettiAnimRef = useRef<number | null>(null)

  // تفاعلات النقر واللمس الاحتفالية
  const [clickBurst, setClickBurst] = useState<{ id: number; x: number; y: number; emoji: string; burstX: number; burstY: number; rot: number; size: number }[]>([])

  // التمرير السلس بين الأقسام
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // دالة تشغيل / إيقاف الأغنية
  const toggleOurSong = () => {
    if (!songAudioRef.current) return
    if (isSongPlaying) {
      songAudioRef.current.pause()
      setIsSongPlaying(false)
    } else {
      songAudioRef.current.play().then(() => {
        setIsSongPlaying(true)
      }).catch((error) => {
        console.error('Error playing the song:', error)
      })
    }
  }

  const handleSongTimeUpdate = () => {
    if (songAudioRef.current) {
      setCurrentTime(songAudioRef.current.currentTime)
      if (songAudioRef.current.duration) {
        setSongProgress((songAudioRef.current.currentTime / songAudioRef.current.duration) * 100)
      }
    }
  }

  const handleSongLoadedMetadata = () => {
    if (songAudioRef.current) {
      setDuration(songAudioRef.current.duration)
    }
  }

  const handleSongSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (songAudioRef.current && songAudioRef.current.duration) {
      const newTime = (Number(e.target.value) / 100) * songAudioRef.current.duration
      songAudioRef.current.currentTime = newTime
      setCurrentTime(newTime)
      setSongProgress(Number(e.target.value))
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = Number(e.target.value)
    setVolume(nextVol)
    if (songAudioRef.current) {
      songAudioRef.current.volume = nextVol / 100
    }
  }

  const skipForward = () => {
    if (songAudioRef.current) {
      songAudioRef.current.currentTime = Math.min(songAudioRef.current.currentTime + 10, duration)
    }
  }

  const skipBackward = () => {
    if (songAudioRef.current) {
      songAudioRef.current.currentTime = Math.max(songAudioRef.current.currentTime - 10, 0)
    }
  }

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
  }

  // دالة إطلاق كونفيتي رأس السنة (أحمر، أخضر، ذهبي، أبيض ثلجي)
  const launchConfetti = useCallback(() => {
    const canvas = confettiRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const pieces: Array<{
      x: number
      y: number
      vx: number
      vy: number
      color: string
      size: number
      rotation: number
      rotationSpeed: number
      shape: 'rect' | 'circle'
    }> = []
    const colors = ['#ef4444', '#22c55e', '#fbbf24', '#ffffff', '#f87171', '#fef08a']
    for (let i = 0; i < 160; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -10 - Math.random() * 200,
        vx: (Math.random() - 0.5) * 5,
        vy: 2 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 5 + Math.random() * 8,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
      })
    }
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      let alive = false
      for (const p of pieces) {
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.rotationSpeed
        p.vy += 0.05
        if (p.y < canvas.height + 20) alive = true
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rotation * Math.PI) / 180)
        ctx.fillStyle = p.color
        if (p.shape === 'rect') ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2)
        else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill() }
        ctx.restore()
      }
      if (alive) confettiAnimRef.current = requestAnimationFrame(animate)
      else ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    if (confettiAnimRef.current) cancelAnimationFrame(confettiAnimRef.current)
    confettiAnimRef.current = requestAnimationFrame(animate)
  }, [])

  // تفاعل احتفالي عند لمس أو نقر الشاشة
  const handlePageClick = useCallback((e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    let clientX = 0
    let clientY = 0
    if ('touches' in e) {
      if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX
        clientY = e.touches[0].clientY
      } else return
    } else {
      clientX = e.clientX
      clientY = e.clientY
    }

    const emojis = ['🎄', '❄️', '⭐', '🎁', '❤️', '✨']
    const newItems: typeof clickBurst = []
    const count = 5 + Math.floor(Math.random() * 3)

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4
      const distance = 35 + Math.random() * 45
      newItems.push({
        id: Date.now() + Math.random() + i,
        x: clientX,
        y: clientY,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        burstX: Math.cos(angle) * distance,
        burstY: -Math.abs(Math.sin(angle) * distance) - (25 + Math.random() * 45),
        rot: (Math.random() - 0.5) * 40,
        size: 18 + Math.random() * 12,
      })
    }

    setClickBurst(prev => [...prev.slice(-20), ...newItems])
  }, [])

  useEffect(() => {
    if (clickBurst.length === 0) return
    const timer = setTimeout(() => {
      setClickBurst([])
    }, 1300)
    return () => clearTimeout(timer)
  }, [clickBurst])

  return (
    <div className="gift-page" onClick={handlePageClick}>
      {/* أضواء احتفالات رأس السنة في الخلفية (Bokeh Lights) */}
      <div className="bokeh-lights-container" aria-hidden="true">
        {BOKEH_LIGHTS.map((b) => (
          <div
            key={b.id}
            className="bokeh-orb"
            style={{
              top: b.top,
              left: b.left,
              width: `${b.size}px`,
              height: `${b.size}px`,
              background: `radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
              ['--bokeh-dur' as string]: b.dur,
              ['--bokeh-delay' as string]: b.delay,
              ['--bokeh-dx' as string]: b.dx,
              ['--bokeh-dy' as string]: b.dy,
            }}
          />
        ))}
      </div>

      <div className="background-ornaments" aria-hidden="true">
        <Image src="/images/d2.png" alt="" width={100} height={100} className="background-ornament ornament-bell-one" unoptimized />
        <Image src="/images/d2.png" alt="" width={100} height={100} className="background-ornament ornament-bell-two" unoptimized />
        <Image src="/images/d3.png" alt="" width={100} height={100} className="background-ornament ornament-bow-one" unoptimized />
        <Image src="/images/d3.png" alt="" width={100} height={100} className="background-ornament ornament-bow-two" unoptimized />
        <Image src="/images/d4.png" alt="" width={100} height={100} className="background-ornament ornament-seal-one" unoptimized />
        <Image src="/images/d4.png" alt="" width={100} height={100} className="background-ornament ornament-seal-two" unoptimized />
      </div>

      <div className="background-bulbs" aria-hidden="true">
        {BACKGROUND_BULBS.map((bulb) => (
          <span
            key={bulb.id}
            className="background-bulb"
            style={{
              left: bulb.left,
              top: bulb.top,
              ['--bulb-size' as string]: `${bulb.size}px`,
              ['--bulb-duration' as string]: bulb.duration,
              ['--bulb-delay' as string]: bulb.delay,
            }}
          />
        ))}
      </div>

      {/* حبل أنوار رأس السنة المتلألئة أعلى الشاشة */}
      <NewYearLightsHeaderSVG />

      {/* إطار الشاشة الذهبي */}
      <div className="corners-overlay">
        <div className="corner tl"></div><div className="corner tr"></div>
        <div className="corner bl"></div><div className="corner br"></div>
      </div>
      <div className="side-text left">HAPPY NEW YEAR • CELEBRATION</div>
      <div className="side-text right">WARM WISHES • WITH LOVE</div>

      {/* كانفاس الكونفيتي في المقدمة */}
      <canvas ref={confettiRef} id="confetti-canvas" style={{ position: 'fixed', inset: 0, zIndex: 100, pointerEvents: 'none' }} />

      {/* ثلوج ونجوم متساقطة باستمرار في الخلفية */}
      <div className="letter-hearts-container" aria-hidden="true">
        {BACKGROUND_SNOW.map((s) => (
          <span
            key={s.id}
            className="floating-snow"
            style={{
              left: s.left,
              fontSize: `${s.size}px`,
              ['--duration' as string]: s.duration,
              ['--delay' as string]: s.delay,
              ['--sway-x' as string]: s.sway,
              ['--rot' as string]: s.rot,
              ['--max-opacity' as string]: s.opacity,
            }}
          >
            {s.emoji}
          </span>
        ))}
      </div>

      {/* رموز رأس السنة تفاعلية عند النقر */}
      {clickBurst.map((ch) => (
        <span
          key={ch.id}
          className="click-heart-burst"
          style={{
            left: `${ch.x}px`,
            top: `${ch.y}px`,
            fontSize: `${ch.size}px`,
            ['--burst-x' as string]: `${ch.burstX}px`,
            ['--burst-y' as string]: `${ch.burstY}px`,
            ['--burst-rot' as string]: `${ch.rot}deg`,
          }}
        >
          {ch.emoji}
        </span>
      ))}

      {/* شريط تنقل سريع عائم أسفل الشاشة */}
      <nav className="floating-navbar" aria-label="Quick jump">
        <button onClick={() => scrollTo('intro')} title="Home" aria-label="Home">❄️</button>
        <button onClick={() => scrollTo('tree')} title="New Year Tree" aria-label="New Year tree">🎄</button>
        <button onClick={() => scrollTo('letter')} title="New Year Letter" aria-label="New Year letter">💌</button>
        <button onClick={() => scrollTo('moments')} title="Winter Memories" aria-label="Winter memories">📸</button>
        <button onClick={() => scrollTo('song')} title="New Year Song" aria-label="New Year song">🎵</button>
        <button onClick={() => scrollTo('date')} title="Holiday Question" aria-label="Holiday question">🎁</button>
      </nav>

      {/* ── 1. SECTION: HERO / INTRO ── */}
      <section id="intro" className="gift-section" style={{ minHeight: '92vh', paddingTop: '95px' }}>
        <div className="content-wrapper">
          <p className="subtitle">✦ Magic is in the air tonight ✦</p>
          <h1 className="gift-title">A New Year Gift <br /><span>just for You</span></h1>
          <div className="crown-icon">🎄</div>
          <div className="dots">• • •</div>
          <p className="description">
            &ldquo;This New Year shines brighter because of you. I&apos;ve wrapped a little festive surprise to celebrate together.&rdquo;
          </p>
          <button className="btn-primary" onClick={() => scrollTo('tree')}>
            Unwrap Your Gift 🎁
          </button>
          <div
            onClick={() => scrollTo('tree')}
            style={{
              marginTop: '35px',
              color: '#fbbf24',
              cursor: 'pointer',
              fontSize: '0.85rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>Scroll to Explore</span>
            <span style={{ fontSize: '1.3rem' }}>↓</span>
          </div>
        </div>
      </section>

      <div className="section-divider">✦ • 🎄 • ✦</div>

      {/* ── 2. SECTION: THE NEW YEAR TREE ── */}
      <section id="tree" className="gift-section">
        <div className="content-wrapper">
          <div className={`svg-container ${isTreeLit ? 'lit-tree' : ''}`}>
            <div className={`tree-glow ${isTreeLit ? 'lit' : ''}`}></div>
            <NewYearTreeSVG lit={isTreeLit} />
          </div>

          {!isTreeLit ? (
            <>
              <h2 className="gift-title">Light up the Tree ⭐</h2>
              <p className="description">
                Close your eyes, make a warm New Year wish, and light up our festive tree!
              </p>
              <button
                className="btn-primary"
                onClick={() => {
                  setIsTreeLit(true)
                  setTimeout(launchConfetti, 100)
                }}
              >
                Light the Tree 🎄
              </button>
            </>
          ) : (
            <>
              <h2 className="gift-title" style={{ marginBottom: '1rem' }}>
                Happy New Year! 🎆
              </h2>
              <p className="description">
                May our holidays sparkle with warmth, magic, and endless love! ✨
              </p>
              <button className="btn-secondary" onClick={() => setIsTreeLit(false)}>
                Dim &amp; Relight ✨
              </button>
            </>
          )}
        </div>
      </section>

      <div className="section-divider">✦ • 💌 • ✦</div>

      {/* ── 3. SECTION: THE NEW YEAR LETTER ── */}
      <section id="letter" className="gift-section">
        <div className="content-wrapper">
          <div className="letter-card">
            <div className="top-accent-sq"></div>

            <div style={{
              width: '120px',
              height: '120px',
              margin: '0 auto 14px auto',
              position: 'relative',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '2.5px solid #fbbf24',
              boxShadow: '0 0 22px rgba(251, 191, 36, 0.45)',
              background: '#07160e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              clipPath: 'path("M60 105 C 60 105, 5 65, 5 32 C 5 15, 20 6, 36 6 C 48 6, 56 15, 60 24 C 64 15, 72 6, 84 6 C 100 6, 115 15, 115 32 C 115 65, 60 105, 60 105 Z")',
            }}>
              <Image
                src="/images/pic1.jpg"
                alt="New Year Letter Photo"
                fill
                style={{ objectFit: 'cover' }}
                unoptimized
              />
            </div>

            <h2 className="letter-title" style={{ marginTop: '0' }}>Happy New Year,</h2>

            <div className="letter-scroll-area">
              <div className="letter-body">{data.message}</div>
              <div className="letter-divider"><span>🎄</span></div>
              <div className="signature">
                <p>Warmest holiday love,</p>
                <p>{data.senderName || 'your love'} ❄️</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider">✦ • 📸 • ✦</div>

      {/* ── 4. SECTION: OUR WINTER MEMORIES ── */}
      <section id="moments" className="gift-section">
        <div className="content-wrapper">
          <h2 className="gift-title" style={{ fontStyle: 'italic', marginBottom: '0.2rem' }}>Our Memories</h2>
          <p className="subtitle" style={{ color: '#cbd5e1', marginBottom: '1.2rem' }}>
            {isAlbumOpen ? `Photo ${currentPhotoIndex + 1} of ${momentsImages.length}` : 'New Year Photo Album 📖'}
          </p>

          {!isAlbumOpen ? (
            /* Album Cover */
            <div
              onClick={() => setIsAlbumOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setIsAlbumOpen(true)
                }
              }}
              className="polaroid-card"
              role="button"
              tabIndex={0}
              aria-label="Open New Year photo album"
              style={{
                width: '100%',
                maxWidth: '310px',
                background: '#0a1d13',
                border: '2px solid #1e4631',
                borderRadius: '16px',
                padding: '16px',
                textAlign: 'center',
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(220, 38, 38, 0.25), 0 0 20px rgba(251, 191, 36, 0.12)',
                margin: '0 auto',
                transition: 'transform 0.3s ease, border-color 0.3s ease',
              }}
            >
              <div style={{ width: '100%', height: '340px', position: 'relative', borderRadius: '10px', overflow: 'hidden', marginBottom: '12px' }}>
                <Image
                  src="/images/cover.jpg"
                  alt="Winter Moments Cover"
                  fill
                  style={{ objectFit: 'cover' }}
                  unoptimized
                />
              </div>

              <p style={{ color: '#fbbf24', fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '0.1em' }}>
                Tap to open New Year album 📖
              </p>
            </div>
          ) : (
            /* محتوى الألبوم بعد الفتح */
            <div style={{ width: '100%', animation: 'fadeIn 0.5s ease' }}>
              <div className="polaroid-card" style={{ width: '100%', maxWidth: '300px', margin: '0 auto 1.2rem auto', padding: '12px', background: '#0a1d13' }}>
                <div className="polaroid-pin"></div>
                <div className="polaroid-img-wrapper" style={{ width: '100%', height: '320px', position: 'relative', borderRadius: '8px', overflow: 'hidden' }}>
                  <Image src={momentsImages[currentPhotoIndex]} alt={`Memory ${currentPhotoIndex + 1}`} fill style={{ objectFit: 'cover' }} unoptimized />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', alignItems: 'center', marginBottom: '1.2rem' }}>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => setCurrentPhotoIndex((prev) => (prev > 0 ? prev - 1 : momentsImages.length - 1))}
                  style={{
                    background: '#0e281a',
                    border: '1px solid #fbbf24',
                    color: '#fef3c7',
                    width: '45px',
                    height: '45px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: '1.2rem',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
                  }}
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => setCurrentPhotoIndex((prev) => (prev < momentsImages.length - 1 ? prev + 1 : 0))}
                  style={{
                    background: '#0e281a',
                    border: '1px solid #fbbf24',
                    color: '#fef3c7',
                    width: '45px',
                    height: '45px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: '1.2rem',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
                  }}
                >
                  →
                </button>
              </div>

              {/* مصغرات الصور للانتقال السريع */}
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '1.2rem' }}>
                {momentsImages.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setCurrentPhotoIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setCurrentPhotoIndex(idx)
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Show memory ${idx + 1}`}
                    aria-current={currentPhotoIndex === idx ? 'true' : undefined}
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      position: 'relative',
                      cursor: 'pointer',
                      border: currentPhotoIndex === idx ? '2px solid #fbbf24' : '1px solid #1e4631',
                      transform: currentPhotoIndex === idx ? 'scale(1.1)' : 'scale(1)',
                      transition: 'all 0.2s',
                      boxShadow: currentPhotoIndex === idx ? '0 0 10px rgba(251, 191, 36, 0.5)' : 'none',
                      opacity: currentPhotoIndex === idx ? 1 : 0.6,
                    }}
                  >
                    <Image src={img} alt={`Thumb ${idx + 1}`} fill style={{ objectFit: 'cover' }} unoptimized />
                  </div>
                ))}
              </div>

              <button
                className="btn-secondary"
                style={{ margin: '0 auto', fontSize: '0.85rem', padding: '0.5rem 1.4rem' }}
                onClick={() => setIsAlbumOpen(false)}
              >
                ← View Album Cover 📖
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="section-divider">✦ • 🎵 • ✦</div>

      {/* ── 5. SECTION: OUR NEW YEAR SONG ── */}
      <section id="song" className="gift-section">
        <div className="content-wrapper">
          <div className="player-container">
            <div className={`vinyl-record-container ${isSongPlaying ? 'vinyl-spin' : 'vinyl-paused'}`}>
              <VinylSVG />
            </div>

            <div className="music-player-card">
              <div className="player-cover">
                <Image src="/images/pic5.jpg" alt="Our New Year Song Cover" fill style={{ objectFit: 'cover' }} unoptimized />
              </div>

              <div className="player-info">
                <div className="player-title">Our New Year Song</div>
                <div className="player-artist">cozy winter melodies for you</div>
              </div>

              <div className="timeline-container">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={songProgress || 0}
                  onChange={handleSongSeek}
                  className="ios-slider"
                  aria-label="Song progress"
                />
                <div className="time-labels">
                  <span>{formatTime(currentTime)}</span>
                  <span>-{formatTime(Math.max(duration - currentTime, 0))}</span>
                </div>
              </div>

              <div className="player-controls">
                <button className="control-btn" onClick={skipBackward} aria-label="Back 10 seconds"><BackwardIcon /></button>
                <button className="control-btn play-pause-circle" onClick={toggleOurSong} aria-label={isSongPlaying ? 'Pause song' : 'Play song'}>
                  {isSongPlaying ? <PauseIcon /> : <PlayIcon />}
                </button>
                <button className="control-btn" onClick={skipForward} aria-label="Forward 10 seconds"><ForwardIcon /></button>
              </div>

              <div className="volume-container">
                <VolumeMinIcon />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="ios-slider"
                  aria-label="Volume"
                  style={{ marginBottom: 0 }}
                />
                <VolumeMaxIcon />
              </div>
            </div>
          </div>

          <audio
            ref={songAudioRef}
            src="/audio/song.mp3"
            preload="auto"
            onTimeUpdate={handleSongTimeUpdate}
            onLoadedMetadata={handleSongLoadedMetadata}
            onEnded={() => setIsSongPlaying(false)}
          />
        </div>
      </section>

      <div className="section-divider">✦ • 🎁 • ✦</div>

      {/* ── 6. SECTION: THE NEW YEAR QUESTION ── */}
      <section id="date" className="gift-section">
        <div className="content-wrapper">
          <p className="subtitle">✦ UNDER THE NEW YEAR SKY ✦</p>
          <h1 className="gift-title">Will you spend every New Year with me?</h1>

          {!hasSaidYes ? (
            <>
              <div className="svg-container" style={{ position: 'relative', width: '180px', height: '180px', margin: '15px auto' }}>
                <Image src="/images/bear-ask.jpg" alt="Will you spend every New Year with me?" fill style={{ objectFit: 'cover', borderRadius: '50%', border: '2px solid rgba(251, 191, 36, 0.5)' }} unoptimized />
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'center', marginTop: '15px' }}>
                <button
                  className="btn-primary"
                  style={{
                    fontSize: `${1 + noCount * 0.12}rem`,
                    padding: `${0.8 + noCount * 0.1}rem ${2 + noCount * 0.15}rem`,
                  }}
                  onClick={() => {
                    setHasSaidYes(true)
                    setTimeout(launchConfetti, 100)
                  }}
                >
                  Yes! 🎆❤️
                </button>
                <button
                  className="secret-link"
                  style={{
                    padding: '0.8rem 1.5rem',
                    background: '#0a1b12',
                    borderRadius: '8px',
                    border: '1px solid #1e4631',
                    margin: 0,
                  }}
                  onClick={() => setNoCount(noCount + 1)}
                >
                  {['No', 'Please? 🥺', 'Not even under the tree?', 'Are you sure?', 'Knew you would say yes!'][Math.min(noCount, 4)]}
                </button>
              </div>
            </>
          ) : (
            <div style={{ marginTop: '10px' }}>
              <Sparkles />
              <div className="svg-container" style={{ position: 'relative', width: '190px', height: '190px', margin: '15px auto' }}>
                <Image src="/images/bear-hug.gif" alt="Happy New Year Yay!" fill style={{ objectFit: 'cover', borderRadius: '50%', border: '2px solid rgba(251, 191, 36, 0.6)' }} unoptimized />
              </div>
              <h2 className="gift-title" style={{ color: '#fbbf24', fontSize: '2.2rem', marginTop: '10px' }}>
                Knew you would say yes! 🎆❤️
              </h2>
              <p className="description" style={{ color: '#fef3c7', fontSize: '1.05rem', margin: '10px auto' }}>
                Every New Year &amp; forever with you, babe 🎁✨
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ textAlign: 'center', padding: '40px 15px 110px 15px', position: 'relative', zIndex: 20 }}>
        <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🎄</div>
        <p style={{ color: '#fbbf24', fontStyle: 'italic', fontSize: '1.1rem' }}>
          Happy New Year &amp; all my love for you ❤️
        </p>
        <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '6px', letterSpacing: '0.15em' }}>
          WARM WINTERS • FOREVER &amp; ALWAYS
        </p>
        <button
          onClick={() => scrollTo('intro')}
          className="btn-secondary"
          style={{ marginTop: '22px', padding: '0.5rem 1.8rem', fontSize: '0.85rem' }}
        >
          ↑ Back to Top
        </button>
      </footer>
    </div>
  )
}

// =============================================
// HELPER COMPONENTS & NEW YEAR SVGS
// =============================================

function Sparkles() {
  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: -1 }}>
      {Array.from({ length: 18 }).map((_, i) => {
        const glowColor = i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#ef4444' : '#22c55e'
        return (
          <span
            key={i}
            style={{
              position: 'absolute',
              width: '4px',
              height: '4px',
              background: '#fffbeb',
              borderRadius: '50%',
              top: `${10 + (i * 12) % 80}%`,
              left: `${5 + (i * 13) % 90}%`,
              boxShadow: `0 0 12px 2px ${glowColor}`,
              opacity: 0.75,
            }}
          />
        )
      })}
    </div>
  )
}

function NewYearLightsHeaderSVG() {
  const bulbs = [
    { x: 40, y: 26, color: '#ef4444', cls: 'bulb-twinkle-a' },
    { x: 95, y: 38, color: '#fbbf24', cls: 'bulb-twinkle-b' },
    { x: 150, y: 34, color: '#22c55e', cls: 'bulb-twinkle-c' },
    { x: 205, y: 24, color: '#fff2cc', cls: 'bulb-twinkle-a' },
    { x: 260, y: 36, color: '#ef4444', cls: 'bulb-twinkle-b' },
    { x: 315, y: 40, color: '#fef3c7', cls: 'bulb-twinkle-c' },
    { x: 370, y: 28, color: '#22c55e', cls: 'bulb-twinkle-a' },
    { x: 425, y: 26, color: '#fbbf24', cls: 'bulb-twinkle-b' },
    { x: 480, y: 38, color: '#ef4444', cls: 'bulb-twinkle-c' },
    { x: 535, y: 35, color: '#fff2cc', cls: 'bulb-twinkle-a' },
    { x: 590, y: 24, color: '#fbbf24', cls: 'bulb-twinkle-b' },
    { x: 645, y: 36, color: '#22c55e', cls: 'bulb-twinkle-c' },
    { x: 700, y: 39, color: '#ef4444', cls: 'bulb-twinkle-a' },
    { x: 755, y: 27, color: '#fef3c7', cls: 'bulb-twinkle-b' },
    { x: 810, y: 25, color: '#fbbf24', cls: 'bulb-twinkle-c' },
    { x: 865, y: 38, color: '#22c55e', cls: 'bulb-twinkle-a' },
    { x: 920, y: 33, color: '#ef4444', cls: 'bulb-twinkle-b' },
    { x: 970, y: 22, color: '#fff2cc', cls: 'bulb-twinkle-c' },
  ]

  return (
    <div className="new-year-lights-header" aria-hidden="true">
      <svg width="100%" height="76" viewBox="0 0 1000 76" preserveAspectRatio="none">
        <defs>
          <filter id="bulbGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* سلك الزينة المتدلي */}
        <path
          d="M0 16 Q 100 46, 200 22 T 400 24 T 600 22 T 800 24 T 1000 18"
          fill="none"
          stroke="#14532d"
          strokeWidth="3"
        />
        <path
          d="M0 16 Q 100 46, 200 22 T 400 24 T 600 22 T 800 24 T 1000 18"
          fill="none"
          stroke="#064e3b"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        {bulbs.map((b, idx) => (
          <g key={idx} className={b.cls}>
            {/* قاعدة اللمبة */}
            <rect x={b.x - 3} y={b.y - 6} width="6" height="6" rx="1" fill="#1e293b" />
            {/* هالة إضاءة خلفية */}
            <circle cx={b.x} cy={b.y + 8} r="13" fill={b.color} opacity="0.24" />
            {/* جسم اللمبة المتوهج */}
            <ellipse cx={b.x} cy={b.y + 7} rx="5.5" ry="8" fill={b.color} filter="url(#bulbGlow)" />
            {/* لمعة زجاجية */}
            <ellipse cx={b.x - 1.5} cy={b.y + 4.5} rx="1.5" ry="2.5" fill="#ffffff" opacity="0.7" />
          </g>
        ))}
      </svg>
    </div>
  )
}

function NewYearTreeSVG({ lit }: { lit: boolean }) {
  const lights = [
    { x: 100, y: 66, color: '#ef4444', cls: 'bulb-twinkle-a' },
    { x: 86, y: 86, color: '#fbbf24', cls: 'bulb-twinkle-b' },
    { x: 114, y: 88, color: '#fff2cc', cls: 'bulb-twinkle-c' },
    { x: 74, y: 114, color: '#fbbf24', cls: 'bulb-twinkle-a' },
    { x: 102, y: 110, color: '#ef4444', cls: 'bulb-twinkle-c' },
    { x: 127, y: 116, color: '#22c55e', cls: 'bulb-twinkle-b' },
    { x: 60, y: 142, color: '#fff2cc', cls: 'bulb-twinkle-b' },
    { x: 88, y: 138, color: '#ef4444', cls: 'bulb-twinkle-a' },
    { x: 115, y: 142, color: '#fbbf24', cls: 'bulb-twinkle-c' },
    { x: 140, y: 144, color: '#fef3c7', cls: 'bulb-twinkle-a' },
  ]

  return (
    <svg viewBox="0 0 200 210" fill="none" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="treeGlowFilter" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* قاعدة الثلج تحت الشجرة */}
      <ellipse cx="100" cy="192" rx="76" ry="10" fill="#0f291c" />
      <ellipse cx="100" cy="190" rx="68" ry="6" fill="#e2e8f0" opacity="0.22" />

      {/* جذع الشجرة */}
      <rect x="90" y="160" width="20" height="30" rx="3" fill="#5c3a21" />

      {/* هدايا تحت الشجرة */}
      <g>
        <rect x="44" y="168" width="24" height="20" rx="3" fill="#dc2626" />
        <rect x="54" y="168" width="4" height="20" fill="#fbbf24" />
        <rect x="44" y="176" width="24" height="4" fill="#fbbf24" />

        <rect x="132" y="170" width="22" height="18" rx="3" fill="#16a34a" />
        <rect x="141" y="170" width="4" height="18" fill="#ef4444" />
        <rect x="132" y="177" width="22" height="4" fill="#ef4444" />
      </g>

      {/* طبقات أوراق الشجرة الخضراء */}
      <polygon points="100,104 34,164 166,164" fill="#14532d" stroke="#0f3d21" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="100,72 48,128 152,128" fill="#166534" stroke="#114927" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="100,40 62,92 138,92" fill="#15803d" stroke="#14532d" strokeWidth="1.5" strokeLinejoin="round" />

      {/* شرائط الزينة الذهبية */}
      <path d="M74 78 Q 100 88, 126 76" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" opacity={lit ? 0.95 : 0.45} />
      <path d="M58 114 Q 100 128, 142 112" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" opacity={lit ? 0.95 : 0.45} />
      <path d="M44 150 Q 100 166, 156 148" stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" opacity={lit ? 0.95 : 0.45} />

      {/* كرات الزينة */}
      <circle cx="92" cy="70" r="4.5" fill="#dc2626" />
      <circle cx="110" cy="74" r="4" fill="#fbbf24" />
      <circle cx="78" cy="106" r="4.8" fill="#fbbf24" />
      <circle cx="118" cy="104" r="4.8" fill="#dc2626" />
      <circle cx="66" cy="148" r="5" fill="#dc2626" />
      <circle cx="100" cy="146" r="5.2" fill="#fbbf24" />
      <circle cx="132" cy="150" r="5" fill="#dc2626" />

      {/* أنوار الشجرة */}
      {lights.map((l, idx) => (
        <g key={idx} className={lit ? l.cls : ''}>
          {lit && <circle cx={l.x} cy={l.y} r="9" fill={l.color} opacity="0.28" />}
          <circle
            cx={l.x}
            cy={l.y}
            r="3.5"
            fill={lit ? l.color : '#334155'}
            filter={lit ? 'url(#treeGlowFilter)' : undefined}
          />
        </g>
      ))}

      {/* النجمة الذهبية أعلى الشجرة */}
      <g
        style={{
          transformOrigin: '100px 28px',
          animation: lit ? 'treeStarPulse 1.2s ease-in-out infinite alternate' : 'none',
        }}
      >
        {lit && <circle cx="100" cy="28" r="20" fill="#fbbf24" opacity="0.28" />}
        <polygon
          points="100,10 105,21 117,22 108,30 111,42 100,36 89,42 92,30 83,22 95,21"
          fill={lit ? '#fde047' : '#94a3b8'}
          stroke={lit ? '#f59e0b' : '#64748b'}
          strokeWidth="1.2"
          filter={lit ? 'url(#treeGlowFilter)' : undefined}
        />
      </g>
    </svg>
  )
}

function VinylSVG() {
  return (
    <svg viewBox="0 0 200 200" fill="none" style={{ width: '100%', height: '100%' }}>
      <circle cx="100" cy="100" r="100" fill="#040b07" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="#102418" strokeWidth="2" />
      <circle cx="100" cy="100" r="76" fill="none" stroke="#102418" strokeWidth="2" />
      <circle cx="100" cy="100" r="64" fill="none" stroke="#102418" strokeWidth="2" />
      <circle cx="100" cy="100" r="52" fill="none" stroke="#102418" strokeWidth="2" />
      <circle cx="100" cy="100" r="36" fill="#14532d" stroke="#fbbf24" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="28" fill="#dc2626" />
      <circle cx="100" cy="100" r="5" fill="#fbbf24" />
    </svg>
  )
}

function PlayIcon() { return <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg> }
function PauseIcon() { return <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg> }
function ForwardIcon() { return <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z" /></svg> }
function BackwardIcon() { return <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6 z" /></svg> }
function VolumeMinIcon() { return <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M7 9v6h4l5 5V4l-5 5H7z" /></svg> }
function VolumeMaxIcon() { return <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" /></svg> }
