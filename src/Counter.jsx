'use client';

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import './Counter.css';

const MASK = 'linear-gradient(to bottom, transparent 0, #000 calc(var(--counter-fade, .3em) * 1.2), #000 calc(100% - var(--counter-fade, .3em) * 1.2), transparent 100%)';
const mod = (value, base) => ((value % base) + base) % base;
const wrap = offset => mod(offset + 5, 10) - 5;
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function Counter({ value = 0, minDigits = 1, direction = 'auto', duration = .7, bounce = .2, stagger = .04, motionBlur = true, intro = true, fade = .3, fontSize = 100, fontWeight = 'inherit', textColor = 'inherit', gap = 0, tabular = true }) {
  const root = useRef(null);
  const raf = useRef(0);
  const last = useRef(performance.now());
  const [previous, setPrevious] = useState(value);
  const [positions, setPositions] = useState(() => []);
  const filterId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const digits = useMemo(() => String(Math.max(0, Math.floor(Number(value) || 0))).padStart(minDigits, '0').split('').map(Number), [value, minDigits]);
  const oldDigits = useMemo(() => String(Math.max(0, Math.floor(Number(previous) || 0))).padStart(minDigits, '0').split('').map(Number), [previous, minDigits]);

  useEffect(() => {
    const start = performance.now();
    const from = oldDigits.map((digit, index) => ({ digit, pos: digit }));
    const targets = digits;
    const trend = direction === 'up' ? 1 : direction === 'down' ? -1 : value >= previous ? 1 : -1;
    setPositions(from);
    const animate = now => {
      const base = Math.min(1, (now - start) / (duration * 1000));
      const spring = 1 - Math.exp(-7 * base) * Math.cos((10 + bounce * 10) * base);
      setPositions(targets.map((target, index) => {
        const source = from[index]?.digit ?? 0;
        let delta = target - source;
        if (trend < 0 && delta > 0) delta -= 10;
        if (trend > 0 && delta < 0) delta += 10;
        return { digit: target, pos: source + delta * Math.min(1, spring) };
      }));
      if (base < 1 && !reducedMotion()) raf.current = requestAnimationFrame(animate);
    };
    if (intro || value !== previous) animate(start);
    setPrevious(value);
    return () => cancelAnimationFrame(raf.current);
  // Animated state deliberately responds to each incoming value.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, digits.join(''), minDigits]);

  return <span ref={root} className="counter" style={{ fontSize: typeof fontSize === 'number' ? `${fontSize}px` : fontSize, fontWeight, color: textColor, fontVariantNumeric: tabular ? 'tabular-nums' : undefined, '--counter-fade': `${fade}em`, '--counter-gap': `${gap}px` }}>
    <span className="counter__sr">{String(value)}</span>
    <span className="counter__row" aria-hidden="true">
      {digits.map((digit, index) => {
        const pos = positions[index]?.pos ?? digit;
        return <span className="counter__digit" key={`${index}-${filterId}`}><span className="counter__sizer">8</span><span className="counter__window" style={{ maskImage: MASK, WebkitMaskImage: MASK }}><span className="counter__strip" style={{ filter: motionBlur ? `url(#${filterId}-${index})` : undefined }}>{Array.from({ length: 10 }, (_, number) => <span className="counter__numeral" key={number} style={{ transform: `translateY(${wrap(number - pos) * 100}%)` }}>{number}</span>)}</span></span>{motionBlur && <svg className="counter__blur"><filter id={`${filterId}-${index}`}><feGaussianBlur stdDeviation="0 .18" /></filter></svg>}</span>;
      })}
    </span>
  </span>;
}

export default Counter;
