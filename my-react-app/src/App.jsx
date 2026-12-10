import { useEffect, useRef, useState } from 'react'
import './App.css'

const weddingDate = new Date('2027-01-24T12:26:00+05:30')
const venueAddress = 'Nilambika Mangala Karyalaya, Mangasuli Road, near Laxmi Gudi Circle, Mangasuli Road'
const venueMapUrl = 'https://maps.app.goo.gl/ghkoDSramVc6GAq37?g_st=ac'

const gallery = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=900&q=85',
]

function Ganesh() {
  return (
    <div className="ganesh" aria-label="Shri Ganesh">
      <span className="ganesh-crown">♥</span>
      <span className="ganesh-face">卐</span>
    </div>
  )
}

function FlowerDecor() {
  return (
    <>
      <span className="flower flower-tl" />
      <span className="flower flower-tr" />
      <span className="flower flower-bl" />
      <span className="flower flower-br" />
    </>
  )
}

function App() {
  const [opened, setOpened] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(1)
  const [copied, setCopied] = useState(false)
  const [countdown, setCountdown] = useState('')
  const [musicOn, setMusicOn] = useState(false)
  const [pullDistance, setPullDistance] = useState(0)
  const pullStart = useRef(null)
  const musicRef = useRef(null)

  useEffect(() => {
    const update = () => {
      const difference = weddingDate.getTime() - Date.now()
      if (difference <= 0) {
        setCountdown('Today')
        return
      }
      const days = Math.floor(difference / 86400000)
      const hours = Math.floor((difference / 3600000) % 24)
      const minutes = Math.floor((difference / 60000) % 60)
      const seconds = Math.floor((difference / 1000) % 60)
      setCountdown(`${String(days).padStart(2, '0')}d · ${String(hours).padStart(2, '0')}h · ${String(minutes).padStart(2, '0')}m · ${String(seconds).padStart(2, '0')}s`)
    }
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const playMusic = async () => {
    if (!musicRef.current) return
    try {
      await musicRef.current.play()
    } catch (error) {
      setMusicOn(false)
      console.error('Unable to play the wedding background music.', error)
    }
  }

  const pauseMusic = () => {
    musicRef.current?.pause()
  }

  const openInvitation = () => {
    setOpened(true)
    playMusic()
  }

  const copyAddress = async () => {
    await navigator.clipboard.writeText(venueAddress)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const addToCalendar = () => {
    const calendar = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:20270124T065600Z
DTEND:20270124T100000Z
SUMMARY:Prajwal & Sahana Wedding
LOCATION:${venueAddress}
DESCRIPTION:Wedding ceremony and grand reception
END:VEVENT
END:VCALENDAR`
    const url = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'prajwal-sahana-wedding.ics'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const events = [
    { title: 'Haldi Ceremony', date: 'Sunday, 24 January 2027', time: '9:00 AM Onwards', place: 'Nilambika Mangala Karyalaya', dress: 'Wear Yellow', icon: '✿' },
    { title: 'Shubh Vivah & Muhoort', date: 'Sunday, 24 January 2027', time: 'Muhoort at 12:26 PM', place: 'Nilambika Mangala Karyalaya', dress: 'Traditional Festive Attire', icon: '❦' },
    // { title: 'Grand Reception', date: 'Sunday, 24 January 2027', time: 'Following the Muhoort', place: 'Nilambika Mangala Karyalaya', dress: 'All are warmly welcome', icon: '✧' },
  ]

  return (
    <main className={`invitation ${opened ? 'is-open' : ''}`}>
      <audio
        ref={musicRef}
        src="/dobara_drama_flute_bgm.mp3"
        preload="auto"
        loop
        hidden
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
      />
      {opened && (
        <button
          className={`music-toggle ${musicOn ? 'is-playing' : ''}`}
          onClick={() => (musicOn ? pauseMusic() : playMusic())}
          aria-label={musicOn ? 'Pause background music' : 'Play background music'}
          aria-pressed={musicOn}
        >
          <span className="music-note" aria-hidden="true">♫</span>
          <span className="music-state" aria-hidden="true">{musicOn ? 'Ⅱ' : '▶'}</span>
        </button>
      )}
      {!opened && (
        <section className="cover" aria-label="Wedding invitation cover">
          <FlowerDecor />
          <button className="cover-button" onClick={openInvitation} aria-label="Open wedding invitation book">
            <span className="cover-card">
              <span className="cover-border">
                <Ganesh />
                <span className="cover-monogram">P <b>&</b> S</span>
                <span className="cover-family">Baloji &amp; Kurani Families</span>
                <span className="cover-date">24 January 2027</span>
              </span>
            </span>
          </button>
          <button className="open-button" onClick={openInvitation}>Tap the book to open</button>
        </section>
      )}

      {opened && (
        <div className="pages">
          <section className="hero-section" id="invitation">
            {/* <div className="hero-photo" role="img" aria-label="Wedding couple" /> */}
            <div className="hero-copy">
              <Ganesh />
              <p className="eyebrow">Together with their families</p>
              <h1>Prajwal Baloji</h1>
              <p className="parents">Son of <strong>Shri Pradeep Baloji</strong> &amp; <strong>Smt. Rajashree Baloji</strong></p>
              <span className="and">&amp;</span>
              <h1>Sahana Kurani</h1>
              <p className="parents">Daughter of <strong>Shri Bahubali Kurani</strong> &amp; <strong>Smt. Jyoti Kurani</strong></p>
              <p className="invitation-text">Cordially invite you to shower your blessings as they unite in holy matrimony</p>
              <a className="scroll-link" href="#save-the-date">Scroll down <span>⌄</span></a>
            </div>
          </section>

          <section className="section date-section" id="save-the-date">
            <p className="section-kicker">Auspicious Day</p>
            <h2>Save the Date</h2>
            <div className={`date-card ${revealed ? 'date-revealed' : ''}`}>
              <div className="reveal-rod" aria-hidden="true">
                <span className="rod-main" />
                <span className="rod-lower" />
                <span className="rod-cap rod-cap-left" />
                <span className="rod-cap rod-cap-right" />
              </div>
              <div className="date-details" aria-hidden={!revealed}>
                <span className="date-flower date-flower-tl" />
                <span className="date-flower date-flower-tr" />
                <span className="date-flower date-flower-bl" />
                <span className="date-flower date-flower-br" />
                <Ganesh />
                <p className="muhort">Shubh Vivah Muhoort</p>
                <p className="date-line">Sunday, 24 January 2027</p>
                <p className="time-line">Muhoort at 12:26 PM</p>
                <p className="venue-line">Nilambika Mangala Karyalaya<br />Mangasuli Road, near Laxmi Gudi Circle</p>
              </div>
              <div className="reveal-rod reveal-rod-bottom" aria-hidden="true">
                <span className="rod-main" />
                <span className="rod-lower" />
                <span className="rod-cap rod-cap-left" />
                <span className="rod-cap rod-cap-right" />
              </div>
              <button
                className={`tassel ${revealed ? 'revealed' : ''}`}
                style={{ '--pull-distance': `${pullDistance}px` }}
                onPointerDown={(event) => {
                  pullStart.current = event.clientY
                  event.currentTarget.setPointerCapture(event.pointerId)
                }}
                onPointerMove={(event) => {
                  if (pullStart.current === null) return
                  setPullDistance(Math.max(0, Math.min(90, event.clientY - pullStart.current)))
                }}
                onPointerUp={() => {
                  if (pullStart.current !== null && pullDistance > 45) setRevealed(true)
                  pullStart.current = null
                  setPullDistance(0)
                }}
                onPointerCancel={() => {
                  pullStart.current = null
                  setPullDistance(0)
                }}
                onClick={() => setRevealed(true)}
                aria-label={revealed ? 'Wedding date revealed' : 'Pull tassel down or tap to reveal wedding details'}
              >
                <span className="tassel-knob" />
                <span>{revealed ? '24 • 01 • 2027' : '👇 Pull or tap tassel to reveal'}</span>
              </button>
            </div>
            <div className="countdown">{countdown}</div>
            <button className="gold-button" onClick={addToCalendar}><span>▣</span> Add to calendar</button>
          </section>

          <section className="section">
            <p className="section-kicker">Celebrations</p>
            <h2>Wedding Festivities</h2>
            <div className="events">
              {events.map((event, index) => (
                <article className={`event-card ${selectedEvent === index ? 'active' : ''}`} key={event.title} onClick={() => setSelectedEvent(index)}>
                  <div className="event-icon">{event.icon}</div>
                  <h3>{event.title}</h3>
                  <p className="event-date"><span>▣</span> {event.date}</p>
                  <p className="event-time"><span>◷</span> {event.time}</p>
                  <p className="event-place"><span>⌖</span> {event.place}</p>
                  <div className="dress-code">{event.dress}</div>
                </article>
              ))}
            </div>
          </section>

          {/* <section className="section story-section">
            <p className="section-kicker">Captured Moments</p>
            <h2>Our Story</h2>
            <div className="gallery">
              {gallery.map((image, index) => (
                <article key={image} className={index === 0 ? 'featured' : ''}>
                  <img src={image} alt={`Prajwal and Sahana moment ${index + 1}`} />
                  <div className="photo-caption">
                    {[
                      'Two hearts, one frame — where forever began',
                      'Walking hand in hand into our timeless story',
                      'Under a thousand lights, only eyes for each other',
                      'Every smile shines brighter when we are together',
                    ][index]}
                  </div>
                </article>
              ))}
            </div>
          </section> */}

          <section className="section venue-section">
            <p className="section-kicker">Wedding Venue</p>
            <h2>How to Reach</h2>
            <div className="venue-card">
              <a className="map" href={venueMapUrl} target="_blank" rel="noreferrer" aria-label="Open venue on Google Maps">
                <svg className="map-art" viewBox="0 0 760 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <rect width="760" height="420" fill="#f3e9dc" />
                  <path d="M0 0h250c45 55 35 108 112 137 65 25 94-24 149-56 65-37 124-9 249-48V0z" fill="#e6edd8" />
                  <path d="M0 300c90-49 167-18 236 9 83 32 133 50 226 13 83-33 172-46 298-6v104H0z" fill="#d2e8e8" />
                  <path d="M30 58 210 88 136 420M585-15 540 115 495 420M-20 174 780 250M-10 355 770 85" fill="none" stroke="#fffdf8" strokeWidth="22" />
                  <path d="M52 50 165 80M350 0 292 130M700 250 640 420M0 240 760 320" fill="none" stroke="#fffdf8" strokeWidth="15" />
                  <path d="M78 355C145 320 178 278 240 252s113-9 173-26 72-52 113-62" fill="none" stroke="#d6b66e" strokeWidth="12" strokeLinecap="round" />
                  <path className="snake-route" d="M78 355C145 320 178 278 240 252s113-9 173-26 72-52 113-62" fill="none" stroke="#792832" strokeWidth="6" strokeLinecap="round" strokeDasharray="13 14" />
                  <circle cx="78" cy="355" r="11" fill="#792832" stroke="#fffdf8" strokeWidth="6" />
                  <path d="M526 83c-31 0-56 25-56 56 0 42 56 98 56 98s56-56 56-98c0-31-25-56-56-56z" fill="#792832" stroke="#d5b66e" strokeWidth="7" />
                  <circle cx="526" cy="139" r="17" fill="#f3d996" />
                </svg>
                <strong className="map-label">Nilambika Mangala Karyalaya</strong>
                <span className="map-cta">Tap map to open ↗</span>
              </a>
              <div className="venue-details">
                <h3>Nilambika Mangala Karyalaya</h3>
                <p>Mangasuli Road, near Laxmi Gudi Circle, Mangasuli Road</p>
                <div className="venue-actions">
                  <a className="direction-button" href={venueMapUrl} target="_blank" rel="noreferrer">Get directions</a>
                  <button className="copy-button" onClick={copyAddress}>{copied ? 'Address copied!' : 'Copy address'}</button>
                </div>
              </div>
            </div>
          </section>

          <footer>
            <Ganesh />
            <p className="footer-quote">“We can’t wait to celebrate with you”</p>
            <p>With love and God’s blessings — Baloji &amp; Kurani Families</p>
          </footer>
        </div>
      )}
    </main>
  )
}

export default App
