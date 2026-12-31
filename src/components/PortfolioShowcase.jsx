import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './PortfolioShowcase.css';

const SERVICES = [
  {
    id: 'ai-automation',
    label: 'AI Automation',
    desc: 'Autonomous agents, RAG pipelines, and workflow automation.',
    image: '/showcase/ai-automation.jpg',
    to: '/services-repo/development/ai_development',
  },
  {
    id: 'web-development',
    label: 'Web Development',
    desc: 'Fast, scalable web platforms engineered with modern React & cloud APIs.',
    image: '/showcase/web-development.jpg',
    to: '/services-repo/development/web_development',
  },
  {
    id: 'video-editing',
    label: 'Video Editing',
    desc: 'High-retention cuts, motion graphics, and cinematic grading.',
    image: '/showcase/video-editing.jpg',
    to: '/services-repo/services-main-page',
  },
  {
    id: 'video-production',
    label: 'Video Production',
    desc: 'Studio-grade product shoots and brand storytelling.',
    image: '/showcase/video-production.jpg',
    to: '/services-repo/services-main-page',
  },
  {
    id: 'mobile-app-development',
    label: 'Mobile App Development',
    desc: 'Fluid iOS & Android apps designed for speed and retention.',
    image: '/showcase/mobile-app-development.jpg',
    to: '/services-repo/development/mobile_development',
  },
  {
    id: 'ux-ui-design',
    label: 'UX/UI Design',
    desc: 'Research-backed interfaces, prototypes, and scalable design systems.',
    image: '/showcase/ux-ui-design.jpg',
    to: '/services-repo/design/web-design/index',
  },
];

const COUNT = SERVICES.length;
const STEP_ANGLE = 360 / COUNT;
const ARC_DEG = 51;
const SLICES = 12;
const SLICE_ANGLE = ARC_DEG / SLICES;
const AUTO_DELAY = 4000;
const BASE_TILT_X = -4;

function getMetrics(width) {
  let cardW = 660;
  let cardH = 355;
  if (width <= 640) {
    cardW = 310;
    cardH = 185;
  } else if (width <= 960) {
    cardW = 480;
    cardH = 270;
  }
  const arcRad = (ARC_DEG * Math.PI) / 180;
  const radius = Math.round(cardW / arcRad);
  const sliceW = cardW / SLICES;
  return { cardW, cardH, radius, sliceW };
}

function normIndex(angle) {
  const raw = Math.round(-angle / STEP_ANGLE);
  return ((raw % COUNT) + COUNT) % COUNT;
}

export default function PortfolioShowcase() {
  const [active, setActive] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const [metrics, setMetrics] = useState(() =>
    getMetrics(typeof window !== 'undefined' ? window.innerWidth : 1280)
  );

  // Refs for 60fps spring-inertia physics (zero React re-renders per frame!)
  const stageRef = useRef(null);
  const cylinderRef = useRef(null);
  const radiusRef = useRef(metrics.radius);
  const currentRotRef = useRef(0);
  const targetRotRef = useRef(0);
  const currentTiltXRef = useRef(BASE_TILT_X);
  const targetTiltXRef = useRef(BASE_TILT_X);
  const isVisibleRef = useRef(true);
  const lastTransformRef = useRef('');
  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
  });
  const wheelSnapTimerRef = useRef(null);
  const activeRef = useRef(0);
  const nextAutoAtRef = useRef(Date.now() + AUTO_DELAY);

  useEffect(() => {
    radiusRef.current = metrics.radius;
  }, [metrics.radius]);

  useEffect(() => {
    const onResize = () => setMetrics(getMetrics(window.innerWidth));
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Pause physics loop when showcase is offscreen to keep page scrolling silky smooth
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Continuous butter-smooth rAF spring loop (only paints when visible & changing)
  useEffect(() => {
    let rafId;
    const animate = () => {
      if (isVisibleRef.current) {
        const stiffness = dragStateRef.current.active ? 0.32 : 0.085;
        currentRotRef.current += (targetRotRef.current - currentRotRef.current) * stiffness;
        currentTiltXRef.current += (targetTiltXRef.current - currentTiltXRef.current) * 0.09;

        const nextTransform =
          `translateZ(-${radiusRef.current}px) rotateX(${currentTiltXRef.current.toFixed(2)}deg) rotateY(${currentRotRef.current.toFixed(2)}deg)`;
        if (cylinderRef.current && nextTransform !== lastTransformRef.current) {
          lastTransformRef.current = nextTransform;
          cylinderRef.current.style.transform = nextTransform;
        }

        const nextActive = normIndex(currentRotRef.current);
        if (nextActive !== activeRef.current) {
          activeRef.current = nextActive;
          setActive(nextActive);
        }

        // Reliable 4s auto-advance — never gets stuck on idle hover
        if (dragStateRef.current.active) {
          nextAutoAtRef.current = Date.now() + AUTO_DELAY;
        } else if (Date.now() >= nextAutoAtRef.current) {
          const currentSlot = Math.round(-targetRotRef.current / STEP_ANGLE);
          targetRotRef.current = -(currentSlot + 1) * STEP_ANGLE;
          nextAutoAtRef.current = Date.now() + AUTO_DELAY;
          setCycleKey((k) => k + 1);
        }
      } else {
        // Keep auto timer fresh while offscreen so it resumes gracefully
        nextAutoAtRef.current = Date.now() + AUTO_DELAY;
      }

      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const goTo = useCallback((targetIdx) => {
    const normalized = ((targetIdx % COUNT) + COUNT) % COUNT;
    const currentSlot = Math.round(-targetRotRef.current / STEP_ANGLE);
    const currentMod = ((currentSlot % COUNT) + COUNT) % COUNT;
    let delta = normalized - currentMod;
    if (delta > COUNT / 2) delta -= COUNT;
    if (delta < -COUNT / 2) delta += COUNT;
    targetRotRef.current = -(currentSlot + delta) * STEP_ANGLE;
    activeRef.current = normalized;
    setActive(normalized);
    nextAutoAtRef.current = Date.now() + AUTO_DELAY;
    setCycleKey((k) => k + 1);
  }, []);

  // Drag / Slide directly with laptop mouse or touch
  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    stageRef.current?.setPointerCapture?.(e.pointerId);
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocity: 0,
    };
    setIsDragging(true);
  };

  const onPointerMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      targetTiltXRef.current = BASE_TILT_X + Math.max(-1, Math.min(1, ny)) * -1.2;
    }

    const drag = dragStateRef.current;
    if (!drag.active) return;

    const now = performance.now();
    const dx = e.clientX - drag.lastX;
    const dt = Math.max(1, now - drag.lastTime);
    if (Math.abs(e.clientX - drag.startX) > 6) drag.moved = true;

    // Smooth real-time rotation factor (feels responsive & weighted)
    const sensitivity = 0.22;
    targetRotRef.current += dx * sensitivity;
    drag.velocity = (dx * sensitivity) / dt; // deg per ms
    drag.lastX = e.clientX;
    drag.lastTime = now;
  };

  const finishDrag = (e) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    drag.active = false;
    setIsDragging(false);
    try {
      stageRef.current?.releasePointerCapture?.(e.pointerId);
    } catch {
      /* ignore */
    }

    // Apply momentum coasting then snap cleanly to nearest 60-degree slot
    const projected = targetRotRef.current + drag.velocity * 220;
    const snappedSlot = Math.round(projected / STEP_ANGLE);
    targetRotRef.current = snappedSlot * STEP_ANGLE;
    nextAutoAtRef.current = Date.now() + AUTO_DELAY;
    setCycleKey((k) => k + 1);
  };

  const onStageLeave = () => {
    targetTiltXRef.current = BASE_TILT_X;
  };

  // Non-passive horizontal trackpad swipe / Shift+wheel support (avoids passive preventDefault error)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const handleWheel = (e) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      if (absX > absY && absX > 2) {
        e.preventDefault();
        targetRotRef.current -= e.deltaX * 0.16;
        clearTimeout(wheelSnapTimerRef.current);
        wheelSnapTimerRef.current = setTimeout(() => {
          targetRotRef.current = Math.round(targetRotRef.current / STEP_ANGLE) * STEP_ANGLE;
          nextAutoAtRef.current = Date.now() + AUTO_DELAY;
          setCycleKey((k) => k + 1);
        }, 160);
      } else if (e.shiftKey && absY > 2) {
        e.preventDefault();
        targetRotRef.current -= e.deltaY * 0.16;
        clearTimeout(wheelSnapTimerRef.current);
        wheelSnapTimerRef.current = setTimeout(() => {
          targetRotRef.current = Math.round(targetRotRef.current / STEP_ANGLE) * STEP_ANGLE;
          nextAutoAtRef.current = Date.now() + AUTO_DELAY;
          setCycleKey((k) => k + 1);
        }, 160);
      }
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
      clearTimeout(wheelSnapTimerRef.current);
    };
  }, []);

  const activeService = SERVICES[active];

  return (
    <section
      className="ps-section"
      aria-label="Core Services 3D Curved Showcase"
      onMouseLeave={onStageLeave}
    >
      <div className="ps-inner">
        <div className="ps-header">
          <h2 className="ps-heading">
            Digital Craft, <span>In Motion.</span>
          </h2>
          <p className="ps-subtitle">
            Specialized engineering, AI, design, and creative production pods built to deliver at scale.
          </p>
        </div>

        {/* Horizontal Filter Pill Bar */}
        <div className="ps-pills" role="tablist" aria-label="Select service">
          {SERVICES.map((svc, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={svc.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ps-pill${isActive ? ' is-active' : ''}`}
                onClick={() => goTo(idx)}
              >
                {svc.label}
                {isActive && (
                  <span
                    key={cycleKey}
                    className={`ps-pill-progress${isDragging ? ' is-paused' : ''}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* TRUE Curved 3D Cylindrical Drum with Spring-Inertia Physics */}
        <div
          ref={stageRef}
          className={`ps-stage-wrap${isDragging ? ' is-dragging' : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          <div className="ps-stage-glow" aria-hidden="true" />

          <div
            ref={cylinderRef}
            className="ps-cylinder"
            style={{
              '--ps-card-w': `${metrics.cardW}px`,
              '--ps-card-h': `${metrics.cardH}px`,
              '--ps-slice-w': `${metrics.sliceW}px`,
            }}
          >
            {SERVICES.map((svc, idx) => {
              const cardAngle = idx * STEP_ANGLE;
              const diff = Math.min(
                Math.abs(idx - active),
                COUNT - Math.abs(idx - active)
              );
              const depthCls =
                diff === 0 ? 'is-front' : diff === 1 ? 'is-side' : 'is-back';

              return (
                <div
                  key={svc.id}
                  className={`ps-card-group ${depthCls}`}
                  onClick={() => {
                    if (dragStateRef.current.moved) return;
                    if (idx !== active) goTo(idx);
                  }}
                >
                  {Array.from({ length: SLICES }).map((_, s) => {
                    const offsetDeg = (s - (SLICES - 1) / 2) * SLICE_ANGLE;
                    const bgPosX = -s * metrics.sliceW;
                    return (
                      <div
                        key={s}
                        className={`ps-slice${s === 0 ? ' is-first' : ''}${s === SLICES - 1 ? ' is-last' : ''
                          }`}
                        style={{
                          backgroundImage: `url("${svc.image}")`,
                          backgroundPosition: `${bgPosX}px center`,
                          transform: `rotateY(${cardAngle + offsetDeg}deg) translateZ(${metrics.radius}px)`,
                        }}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean Minimal Caption Below Drum */}
        <div className="ps-caption">
          <h3 className="ps-caption-title">{activeService.label}</h3>
          <span className="ps-caption-dot" aria-hidden="true" />
          <p className="ps-caption-desc">{activeService.desc}</p>
          <Link to={activeService.to} className="ps-caption-link">
            Explore <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
