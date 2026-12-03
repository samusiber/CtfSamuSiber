import { useEffect, useState } from 'react';
import Counter from './Counter';

const EVENT_DATE = new Date('2026-12-05T15:00:00+03:00').getTime();

function EventIcon({ type }) {
  const paths = {
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>
  };
  return <svg className="event-svg" viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>;
}

function remainingTime() {
  const total = Math.max(0, EVENT_DATE - Date.now());
  return {
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1_000) % 60),
    isComplete: total === 0
  };
}

function TimeUnit({ label, value, minDigits = 2 }) {
  return (
    <div className="time-unit">
      <Counter
        value={value}
        fontSize="clamp(3.4rem, 8vw, 7.1rem)"
        fontWeight={700}
        direction="down"
        duration={0.7}
        bounce={0.2}
        stagger={0.04}
        fade={0.3}
        gap={0}
        decimals={0}
        minDigits={minDigits}
        motionBlur
        intro
        tabular
      />
      <span className="time-label">{label}</span>
    </div>
  );
}

function App() {
  const [time, setTime] = useState(remainingTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(remainingTime()), 1_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <main className="page-shell">
      <div className="grid-noise" aria-hidden="true" />
      <div className="blue-glow glow-one" aria-hidden="true" />
      <div className="blue-glow glow-two" aria-hidden="true" />
      <div className="circuit-panel circuit-panel-left" aria-hidden="true" />
      <div className="circuit-panel circuit-panel-right" aria-hidden="true" />
      <div className="corner-frame corner-frame-top" aria-hidden="true" />
      <div className="corner-frame corner-frame-bottom" aria-hidden="true" />
      <div className="orb orb-one" aria-hidden="true" />
      <div className="orb orb-two" aria-hidden="true" />
      <svg className="circuits circuits-left" viewBox="0 0 260 360" aria-hidden="true">
        <path d="M0 50h72l45 45h67l45 45" /><path d="M0 125h55l30 30h95" />
        <path d="M0 235h70l35-35h90l35-35" /><circle cx="257" cy="140" r="5" />
        <circle cx="180" cy="155" r="5" /><circle cx="230" cy="165" r="5" />
      </svg>
      <svg className="circuits circuits-right" viewBox="0 0 260 360" aria-hidden="true">
        <path d="M260 50h-72l-45 45H76L31 140" /><path d="M260 125h-55l-30 30H80" />
        <path d="M260 235h-70l-35-35H65L30 165" /><circle cx="3" cy="140" r="5" />
        <circle cx="80" cy="155" r="5" /><circle cx="30" cy="165" r="5" />
      </svg>

      <section className="hero" aria-labelledby="event-title">
        <div className="poster-top">
          <img className="community-logo" src="/samusiber-logo.png" alt="SAMÜ Siber Güvenlik Topluluğu logosu" />
          <div className="brand-copy">
            <p className="eyebrow">SAMSUN ÜNİVERSİTESİ</p>
            <p className="community">SİBER GÜVENLİK TOPLULUĞU</p>
          </div>
        </div>

        <div className="headline-wrap">
          <p className="pretitle">YAKINDA</p>
          <h1 id="event-title"><span>SAMÜ</span><strong>Siber</strong></h1>
          <div className="title-rule" />
          <p className="ctf-title">CTF <em>ÇÖZÜMÜ</em></p>
          <p className="poster-slogan"><small>Bayrağı birlikte yakalayalım!</small>Birlikte <span>Hackleyelim,</span> Birlikte Eğlenelim!</p>
        </div>

        <div className="cyber-badges" aria-label="Etkinlik özellikleri">
          <span><b>&gt;_</b> FLAG HUNT</span>
          <span><b>&lt;/&gt;</b> WEB · OSINT · CRYPTO</span>
          <span><b>⌘</b> TAKIMINI KUR</span>
        </div>

        {time.isComplete ? (
          <div className="started">ETKİNLİK BAŞLADI</div>
        ) : (
          <div className="countdown" aria-label="Etkinliğe kalan süre">
            <TimeUnit label="GÜN" value={time.days} minDigits={2} />
            <i aria-hidden="true" />
            <TimeUnit label="SAAT" value={time.hours} />
            <i aria-hidden="true" />
            <TimeUnit label="DAKİKA" value={time.minutes} />
            <i aria-hidden="true" />
            <TimeUnit label="SANİYE" value={time.seconds} />
          </div>
        )}

        <div className="event-card">
          <div className="event-detail"><EventIcon type="calendar" /><div><small>TARİH</small><b>05.12.2026</b></div></div>
          <div className="event-detail"><EventIcon type="clock" /><div><small>SAAT</small><b>15.00</b></div></div>
          <div className="event-detail"><EventIcon type="pin" /><div><small>MEKAN</small><b>ZULU KAFE</b></div></div>
        </div>
        <p className="location-note">SAMSUN / TÜRKİYE</p>
      </section>

      <footer>
        <span>samusiber.org</span><span className="footer-dot" /> <span>@samusiber</span><span className="footer-dot" /> <span>/samusiber</span>
      </footer>
    </main>
  );
}

export default App;
