import { useEffect, useRef, useState } from 'react'
import './App.css'

const venueMapUrl = 'https://maps.app.goo.gl/ghkoDSramVc6GAq37?g_st=ac'

const translations = {
  en: {
    chooseLanguage: 'Choose language',
    ganesh: 'Shri Ganesh',
    coverAria: 'Wedding invitation cover',
    openBookAria: 'Open wedding invitation book',
    openBook: 'Tap the book to open',
    families: 'Baloji & Kurani Families',
    coverDate: '24 January 2027',
    playMusic: 'Play background music',
    pauseMusic: 'Pause background music',
    together: 'Together with their families',
    groom: 'Prajwal',
    sonOf: 'Son of',
    groomFather: 'Shri Pradeep Baloji',
    groomMother: 'Smt. Rajashree Baloji',
    bride: 'Sahana',
    daughterOf: 'Daughter of',
    brideFather: 'Shri Bahubali Kurani',
    brideMother: 'Smt. Jyoti Kurani',
    invitation: 'Cordially invite you to shower your blessings as they unite in holy matrimony',
    auspiciousDay: 'Auspicious Day',
    saveDate: 'Save the Date',
    muhoort: 'Shubh Vivah Muhoort',
    dateLine: 'Sunday, 24 January 2027',
    timeLine: 'Muhoort at 12:26 PM',
    venue: 'Nilambika Mangala Karyalaya',
    venueAddress: 'Mangasuli Road, near Laxmi Gudi Circle, Mangasuli Road',
    venueAddressShort: 'Mangasuli Road, near Laxmi Gudi Circle',
    mapAria: 'Open venue on Google Maps',
    mapCta: 'Tap map to open ↗',
    weddingVenue: 'Wedding Venue',
    howToReach: 'How to Reach',
    directions: 'Get directions',
    copyAddress: 'Copy address',
    addressCopied: 'Address copied!',
    celebrationQuote: 'We can’t wait to celebrate with you',
    footer: 'With love and God’s blessings — Baloji & Kurani Families',
    calendarSummary: 'Wedding',
    calendarDescription: 'Wedding ceremony and grand reception',
  },
  kn: {
    chooseLanguage: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
    ganesh: 'ಶ್ರೀ ಗಣೇಶ',
    coverAria: 'ವಿವಾಹ ಆಮಂತ್ರಣದ ಮುಖಪುಟ',
    openBookAria: 'ವಿವಾಹ ಆಮಂತ್ರಣವನ್ನು ತೆರೆಯಿರಿ',
    openBook: 'ಆಮಂತ್ರಣ ತೆರೆಯಲು ಪುಸ್ತಕವನ್ನು ಸ್ಪರ್ಶಿಸಿ',
    families: 'ಬಾಲೋಜಿ ಮತ್ತು ಕುರಾಣಿ ಕುಟುಂಬಗಳು',
    coverDate: '24 ಜನವರಿ 2027',
    playMusic: 'ಹಿನ್ನೆಲೆ ಸಂಗೀತವನ್ನು ಪ್ಲೇ ಮಾಡಿ',
    pauseMusic: 'ಹಿನ್ನೆಲೆ ಸಂಗೀತವನ್ನು ವಿರಾಮಗೊಳಿಸಿ',
    together: 'ಕುಟುಂಬದವರೊಂದಿಗೆ',
    groom: 'ಪ್ರಜ್ವಲ್',
    sonOf: 'ಸುಪುತ್ರರು',
    groomFather: 'ಶ್ರೀ ಪ್ರದೀಪ ಬಾಲೋಜಿ',
    groomMother: 'ಶ್ರೀಮತಿ ರಾಜಶ್ರೀ ಬಾಲೋಜಿ',
    bride: 'ಸಹನಾ',
    daughterOf: 'ಸುಪುತ್ರಿ',
    brideFather: 'ಶ್ರೀ ಬಾಹುಬಲಿ ಕುರಾಣಿ',
    brideMother: 'ಶ್ರೀಮತಿ ಜ್ಯೋತಿ ಕುರಾಣಿ',
    invitation: 'ಪವಿತ್ರ ದಾಂಪತ್ಯ ಜೀವನಕ್ಕೆ ಒಂದಾಗುತ್ತಿರುವ ಈ ಶುಭ ಸಂದರ್ಭದಲ್ಲಿ ನಿಮ್ಮ ಆಶೀರ್ವಾದಗಳನ್ನು ನೀಡುವಂತೆ ಆತ್ಮೀಯವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತೇವೆ',
    auspiciousDay: 'ಶುಭ ದಿನ',
    saveDate: 'ದಿನಾಂಕವನ್ನು ನೆನಪಿಡಿ',
    muhoort: 'ಶುಭ ವಿವಾಹ ಮುಹೂರ್ತ',
    dateLine: 'ಭಾನುವಾರ, 24 ಜನವರಿ 2027',
    timeLine: 'ಮುಹೂರ್ತ ಮಧ್ಯಾಹ್ನ 12:26ಕ್ಕೆ',
    venue: 'ನೀಲಾಂಬಿಕಾ ಮಂಗಳ ಕಾರ್ಯಾಲಯ',
    venueAddress: 'ಮಂಗಸೂಳಿ ರಸ್ತೆ, ಲಕ್ಷ್ಮೀ ಗುಡಿ ವೃತ್ತದ ಹತ್ತಿರ, ಮಂಗಸೂಳಿ ರಸ್ತೆ',
    venueAddressShort: 'ಮಂಗಸೂಳಿ ರಸ್ತೆ, ಲಕ್ಷ್ಮೀ ಗುಡಿ ವೃತ್ತದ ಹತ್ತಿರ',
    mapAria: 'ಗೂಗಲ್ ನಕ್ಷೆಯಲ್ಲಿ ಸ್ಥಳವನ್ನು ತೆರೆಯಿರಿ',
    mapCta: 'ನಕ್ಷೆ ತೆರೆಯಲು ಸ್ಪರ್ಶಿಸಿ ↗',
    weddingVenue: 'ವಿವಾಹ ಸ್ಥಳ',
    howToReach: 'ತಲುಪುವ ಮಾರ್ಗ',
    directions: 'ದಾರಿ ಪಡೆಯಿರಿ',
    copyAddress: 'ವಿಳಾಸ ನಕಲಿಸಿ',
    addressCopied: 'ವಿಳಾಸ ನಕಲಿಸಲಾಗಿದೆ!',
    celebrationQuote: 'ನಿಮ್ಮೊಂದಿಗೆ ಸಂಭ್ರಮಿಸಲು ನಾವು ಕಾತರರಾಗಿದ್ದೇವೆ',
    footer: 'ಪ್ರೀತಿ ಮತ್ತು ದೇವರ ಆಶೀರ್ವಾದಗಳೊಂದಿಗೆ — ಬಾಲೋಜಿ ಮತ್ತು ಕುರಾಣಿ ಕುಟುಂಬಗಳು',
    calendarSummary: 'ವಿವಾಹ',
    calendarDescription: 'ವಿವಾಹ ಸಮಾರಂಭ ಮತ್ತು ಆರತಕ್ಷತೆ',
  },
  mr: {
    chooseLanguage: 'भाषा निवडा',
    ganesh: 'श्री गणेश',
    coverAria: 'लग्नाच्या आमंत्रणाचे मुखपृष्ठ',
    openBookAria: 'लग्नाचे आमंत्रण उघडा',
    openBook: 'आमंत्रण उघडण्यासाठी पुस्तकाला स्पर्श करा',
    families: 'बालोजी आणि कुरानी परिवार',
    coverDate: '२४ जानेवारी २०२७',
    playMusic: 'पार्श्वसंगीत सुरू करा',
    pauseMusic: 'पार्श्वसंगीत थांबवा',
    together: 'दोन्ही परिवारांसह',
    groom: 'प्रज्वल',
    sonOf: 'सुपुत्र',
    groomFather: 'श्री प्रदीप बालोजी',
    groomMother: 'श्रीमती राजश्री बालोजी',
    bride: 'सहना',
    daughterOf: 'सुकन्या',
    brideFather: 'श्री बाहुबली कुरानी',
    brideMother: 'श्रीमती ज्योती कुरानी',
    invitation: 'पवित्र विवाहबंधनात एकरूप होत असताना आपले आशीर्वाद द्यावेत, अशी आम्ही आपुलकीने विनंती करतो',
    auspiciousDay: 'शुभ दिवस',
    saveDate: 'तारीख लक्षात ठेवा',
    muhoort: 'शुभ विवाह मुहूर्त',
    dateLine: 'रविवार, २४ जानेवारी २०२७',
    timeLine: 'मुहूर्त दुपारी १२:२६ वाजता',
    venue: 'नीलांबिका मंगल कार्यालय',
    venueAddress: 'मंगसुळी रोड, लक्ष्मी गुडी सर्कलजवळ, मंगसुळी रोड',
    venueAddressShort: 'मंगसुळी रोड, लक्ष्मी गुडी सर्कलजवळ',
    mapAria: 'गूगल नकाशावर स्थळ उघडा',
    mapCta: 'नकाशा उघडण्यासाठी स्पर्श करा ↗',
    weddingVenue: 'विवाहस्थळ',
    howToReach: 'कसे पोहोचाल',
    directions: 'मार्ग मिळवा',
    copyAddress: 'पत्ता कॉपी करा',
    addressCopied: 'पत्ता कॉपी झाला!',
    celebrationQuote: 'तुमच्यासोबत आनंद साजरा करण्यासाठी आम्ही उत्सुक आहोत',
    footer: 'प्रेम आणि देवाच्या आशीर्वादांसह — बालोजी आणि कुरानी परिवार',
    calendarSummary: 'विवाह',
    calendarDescription: 'विवाह सोहळा आणि स्वागत समारंभ',
  },
}

const languageOptions = [
  { code: 'en', label: 'English' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'mr', label: 'मराठी' },
]

function Ganesh({ label }) {
  return (
    <div className="ganesh" aria-label={label}>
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
  const [language, setLanguage] = useState('en')
  const [copied, setCopied] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const musicRef = useRef(null)
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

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
    await navigator.clipboard.writeText(t.venueAddress)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const addToCalendar = () => {
    const calendar = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:20270124T065600Z
DTEND:20270124T100000Z
SUMMARY:${t.groom} & ${t.bride} ${t.calendarSummary}
LOCATION:${t.venueAddress}
DESCRIPTION:${t.calendarDescription}
END:VEVENT
END:VCALENDAR`
    const url = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'prajwal-sahana-wedding.ics'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="invitation" lang={language}>
      <nav className="language-switcher" aria-label={t.chooseLanguage}>
        {languageOptions.map((option) => (
          <button
            key={option.code}
            type="button"
            className={language === option.code ? 'active' : ''}
            onClick={() => setLanguage(option.code)}
            aria-pressed={language === option.code}
          >
            {option.label}
          </button>
        ))}
      </nav>
      <audio
        ref={musicRef}
        src="/dobara_drama_flute_bgm.mp3"
        preload="auto"
        loop
        hidden
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
      />
      {!opened && (
        <section className="cover" aria-label={t.coverAria}>
          <FlowerDecor />
          <button className="cover-button" onClick={openInvitation} aria-label={t.openBookAria}>
            <span className="cover-card">
              <span className="cover-border">
                <Ganesh label={t.ganesh} />
                <span className="cover-monogram">P <b>&amp;</b> S</span>
                <span className="cover-family">{t.families}</span>
                <span className="cover-date">{t.coverDate}</span>
              </span>
            </span>
          </button>
          <button className="open-button" onClick={openInvitation}>{t.openBook}</button>
        </section>
      )}
      {opened && (
        <>
          <button
            className={`music-toggle ${musicOn ? 'is-playing' : ''}`}
            onClick={() => (musicOn ? pauseMusic() : playMusic())}
            aria-label={musicOn ? t.pauseMusic : t.playMusic}
            aria-pressed={musicOn}
          >
            <span className="music-note" aria-hidden="true">♫</span>
            <span className="music-state" aria-hidden="true">{musicOn ? 'Ⅱ' : '▶'}</span>
          </button>
          <div className="pages">
            <div style={{height: '4px',width: '100%', backgroundColor:'#732128'}}></div>
          <section className="hero-section" id="invitation">
            {/* <div className="hero-photo" role="img" aria-label="Wedding couple" /> */}
            <div className="hero-copy">
              <Ganesh label={t.ganesh} />
              <p className="eyebrow">{t.together}</p>
              <h1>{t.groom}</h1>
              <p className="parents">{t.sonOf}<br /><strong>{t.groomFather}</strong><br />&amp;<br /><strong>{t.groomMother}</strong></p>
              <span className="and">&amp;</span>
              <h1>{t.bride}</h1>
              <p className="parents">{t.daughterOf}<br /><strong>{t.brideFather}</strong><br />&amp;<br /><strong>{t.brideMother}</strong></p>
              <p className="invitation-text">{t.invitation}</p>
            </div>
          </section>

          <section className="section date-section" id="save-the-date">
            <p className="section-kicker">{t.auspiciousDay}</p>
            <h2>{t.saveDate}</h2>
            <div className="date-card">
              <div className="reveal-rod" aria-hidden="true">
                <span className="rod-main" />
                <span className="rod-lower" />
                <span className="rod-cap rod-cap-left" />
                <span className="rod-cap rod-cap-right" />
              </div>
              <div className="date-details">
                <span className="date-flower date-flower-tl" />
                <span className="date-flower date-flower-tr" />
                <span className="date-flower date-flower-bl" />
                <span className="date-flower date-flower-br" />
                <Ganesh label={t.ganesh} />
                <p className="muhort">{t.muhoort}</p>
                <p className="date-line">{t.dateLine}</p>
                <p className="time-line">{t.timeLine}</p>
                <p className="venue-line">{t.venue}<br />{t.venueAddressShort}</p>
              </div>
              <div className="reveal-rod reveal-rod-bottom" aria-hidden="true">
                <span className="rod-main" />
                <span className="rod-lower" />
                <span className="rod-cap rod-cap-left" />
                <span className="rod-cap rod-cap-right" />
              </div>
            </div>
            {/* <div className="countdown">{countdown}</div>
            <button className="gold-button" onClick={addToCalendar}><span>▣</span> Add to calendar</button> */}
          </section>

          {/* <section className="section">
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
          </section> */}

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
            <p className="section-kicker">{t.weddingVenue}</p>
            <h2>{t.howToReach}</h2>
            <div className="venue-card">
              <a className="map" href={venueMapUrl} target="_blank" rel="noreferrer" aria-label={t.mapAria}>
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
                <strong className="map-label">{t.venue}</strong>
                <span className="map-cta">{t.mapCta}</span>
              </a>
              <div className="venue-details">
                <h3>{t.venue}</h3>
                <p>{t.venueAddress}</p>
                <div className="venue-actions">
                  <a className="direction-button" href={venueMapUrl} target="_blank" rel="noreferrer">{t.directions}</a>
                  <button className="copy-button" onClick={copyAddress}>{copied ? t.addressCopied : t.copyAddress}</button>
                </div>
              </div>
            </div>
          </section>

          <footer>
            <Ganesh label={t.ganesh} />
            <p className="footer-quote">“{t.celebrationQuote}”</p>
            <p>{t.footer}</p>
          </footer>
          </div>
        </>
      )}
    </main>
  )
}

export default App
