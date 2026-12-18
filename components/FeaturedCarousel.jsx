'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const isExternal = (u) => /^https?:\/\//i.test(u || '');

export default function FeaturedCarousel({ slides = [] }) {
  const trackRef = useRef(null);
  const timerRef = useRef(null);
  const [index, setIndex] = useState(0);
  const count = slides.length;

  const go = useCallback((next) => {
    if (!count) return;
    const target = ((next % count) + count) % count;
    setIndex(target);
    const el = trackRef.current;
    if (el) el.scrollTo({ left: target * el.clientWidth, behavior: 'smooth' });
  }, [count]);

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current);
    if (count <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timerRef.current = setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % count;
        const el = trackRef.current;
        if (el) el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
        return next;
      });
    }, 6000);
  }, [count]);

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, [startTimer]);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    const k = Math.round(el.scrollLeft / el.clientWidth);
    if (k !== index && k >= 0 && k < count) setIndex(k);
  };

  if (!count) return null;

  return (
    <div className="wrap">
      <div className="cbx">
        <div
          className="cbt"
          id="cbt"
          ref={trackRef}
          onScroll={onScroll}
          onPointerEnter={() => clearInterval(timerRef.current)}
          onPointerLeave={startTimer}
        >
          {slides.map((slide, k) => {
            const href = slide.buttonLink || '#enquiry';
            const ext = isExternal(href);
            return (
              <div
                className="cs"
                key={k}
                role="group"
                aria-roledescription="slide"
                aria-label={`${k + 1} of ${count}`}
              >
                <div className="ci">
                  {slide.desktopImage ? (
                    <Image
                      className="ci-d"
                      src={slide.desktopImage}
                      alt=""
                      fill
                      sizes="(max-width: 899px) 100vw, 1200px"
                      unoptimized={isExternal(slide.desktopImage)}
                      priority={k === 0}
                    />
                  ) : null}
                  {slide.mobileImage || slide.desktopImage ? (
                    <Image
                      className="ci-m"
                      src={slide.mobileImage || slide.desktopImage}
                      alt=""
                      fill
                      sizes="100vw"
                      unoptimized={isExternal(slide.mobileImage || slide.desktopImage)}
                      priority={k === 0}
                    />
                  ) : null}
                </div>
                <div className="ct">
                  {slide.title ? <h2>{slide.title}</h2> : null}
                  {slide.subtitle ? <p>{slide.subtitle}</p> : null}
                  {slide.buttonLabel ? (
                    ext ? (
                      <a className="btn btn-a" href={href} target="_blank" rel="noopener">{slide.buttonLabel}</a>
                    ) : (
                      <Link className="btn btn-a" href={href}>{slide.buttonLabel}</Link>
                    )
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
        {count > 1 ? (
          <>
            <div className="cbn" aria-label="Choose slide">
              {slides.map((_, k) => (
                <button
                  key={k}
                  type="button"
                  aria-label={`Show slide ${k + 1}`}
                  aria-current={k === index ? 'true' : undefined}
                  onClick={() => { go(k); startTimer(); }}
                />
              ))}
            </div>
            <button
              type="button"
              className="cba p"
              aria-label="Previous slide"
              onClick={() => { go(index - 1); startTimer(); }}
            >
              &#8249;
            </button>
            <button
              type="button"
              className="cba n"
              aria-label="Next slide"
              onClick={() => { go(index + 1); startTimer(); }}
            >
              &#8250;
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
