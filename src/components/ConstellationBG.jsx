import { useEffect, useRef } from "react";

// Playful constellation background: particles with connecting lines + pointer gravity
const ConstellationBG = () => {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const starsRef = useRef([]);
  const pulsesRef = useRef([]);
  const audioCtxRef = useRef(null);
  const supernovaRef = useRef([]);
  const modeRef = useRef({ active: false, name: "", timeoutId: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;

    const constellations = [
      {
        name: "Cassiopeia",
        points: [
          [0.05, 0.55],
          [0.25, 0.35],
          [0.45, 0.55],
          [0.65, 0.35],
          [0.85, 0.55],
        ],
      },
      {
        name: "Orion",
        points: [
          [0.2, 0.2],
          [0.35, 0.45],
          [0.5, 0.5],
          [0.65, 0.45],
          [0.8, 0.2],
          [0.4, 0.7],
          [0.6, 0.7],
        ],
      },
      {
        name: "Cygnus",
        points: [
          [0.5, 0.15],
          [0.5, 0.4],
          [0.5, 0.65],
          [0.25, 0.4],
          [0.75, 0.4],
          [0.35, 0.6],
          [0.65, 0.6],
        ],
      },
      {
        name: "Ursa Major",
        points: [
          [0.1, 0.6],
          [0.25, 0.55],
          [0.4, 0.5],
          [0.55, 0.45],
          [0.7, 0.5],
          [0.85, 0.55],
          [0.7, 0.35],
        ],
      },
      {
        name: "Aquarius",
        points: [
          [0.2, 0.3],
          [0.35, 0.4],
          [0.5, 0.5],
          [0.65, 0.6],
          [0.8, 0.5],
          [0.55, 0.7],
        ],
      },
    ];

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      createStars();
    };

    const createStars = () => {
      const count = Math.min(160, Math.max(60, Math.floor((width * height) / 12000)));
      const palette = [
        "rgba(255,255,245,0.9)", // soft white
        "rgba(255,244,214,0.9)", // warm yellow
        "rgba(220,236,255,0.9)", // cool blue-white
      ];
      starsRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.2 + 0.6,
        c: palette[Math.floor(Math.random() * palette.length)],
      }));
    };

    const updatePointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const clearPointer = () => {
      pointerRef.current.active = false;
    };

    const applyConstellation = () => {
      if (!constellations.length || !starsRef.current.length || !width || !height)
        return;
      const pick = constellations[Math.floor(Math.random() * constellations.length)];
      const paddingX = width * 0.1;
      const paddingY = height * 0.1;
      const usableW = width - paddingX * 2;
      const usableH = height - paddingY * 2;
      const pts = pick.points;
      for (let i = 0; i < pts.length && i < starsRef.current.length; i++) {
        const s = starsRef.current[i];
        s.x = paddingX + pts[i][0] * usableW + (Math.random() - 0.5) * 6;
        s.y = paddingY + pts[i][1] * usableH + (Math.random() - 0.5) * 6;
        s.vx = (Math.random() - 0.5) * 0.05;
        s.vy = (Math.random() - 0.5) * 0.05;
      }

      if (modeRef.current.timeoutId) clearTimeout(modeRef.current.timeoutId);
      modeRef.current = {
        active: true,
        name: pick.name,
        timeoutId: setTimeout(() => {
          modeRef.current = { active: false, name: "", timeoutId: null };
          // release stars back to gentle drift
          for (const s of starsRef.current) {
            s.vx = (Math.random() - 0.5) * 0.25;
            s.vy = (Math.random() - 0.5) * 0.25;
          }
        }, 30000),
      };
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);
      const stars = starsRef.current;
      const ptr = pointerRef.current;
      const maxDist = 140;
      const maxDistSq = maxDist * maxDist;

      // move stars
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0 || s.x > width) s.vx *= -1;
        if (s.y < 0 || s.y > height) s.vy *= -1;
      }

      // connections
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const alpha = 1 - distSq / maxDistSq;
            ctx.globalAlpha = alpha * 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      // pointer attraction & highlight
      if (ptr.active) {
        for (const s of stars) {
          const dx = ptr.x - s.x;
          const dy = ptr.y - s.y;
          const d2 = dx * dx + dy * dy || 1;
          if (d2 < maxDistSq) {
            const f = 0.02;
            s.vx += (dx / d2) * f;
            s.vy += (dy / d2) * f;
          }
        }
      }

      // draw stars
      for (const s of stars) {
        ctx.beginPath();
        ctx.fillStyle = s.c;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // pulses
      if (pulsesRef.current.length) {
        pulsesRef.current = pulsesRef.current
          .map((p) => ({ ...p, r: p.r + 2.5, alpha: p.alpha - 0.01 }))
          .filter((p) => p.alpha > 0);
        for (const p of pulsesRef.current) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255,255,255,${p.alpha})`;
          ctx.lineWidth = 1.2;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // supernova particles
      if (supernovaRef.current.length) {
        supernovaRef.current = supernovaRef.current
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vx: p.vx * 0.98,
            vy: (p.vy + 0.02) * 0.98,
            life: p.life - 1,
          }))
          .filter((p) => p.life > 0);

        for (const p of supernovaRef.current) {
          const alpha = Math.max(p.life / 70, 0);
          ctx.beginPath();
          ctx.fillStyle = `rgba(255,244,214,${alpha})`;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // label when locked to a constellation
      if (modeRef.current.active && modeRef.current.name) {
        ctx.save();
        ctx.font = "600 12px 'Space Grotesk', 'Inter', system-ui";
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.fillText(modeRef.current.name, 14, 22);
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(step);
    };

    const onPointerDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerRef.current = { x, y, active: true };
      pulsesRef.current.push({ x, y, r: 6, alpha: 0.45 });
      applyConstellation();

      // supernova burst
      const burstCount = 90;
      for (let i = 0; i < burstCount; i++) {
        const angle = (Math.PI * 2 * i) / burstCount + Math.random() * 0.3;
        const speed = 1.8 + Math.random() * 2.2;
        supernovaRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: Math.random() * 1.6 + 0.6,
          life: 90 + Math.random() * 40,
        });
      }

      // nudge stars away from click
      for (const s of starsRef.current) {
        const dx = s.x - x;
        const dy = s.y - y;
        const dist = Math.sqrt(dx * dx + dy * dy) + 0.001;
        const force = Math.max(0.8 - dist / 300, 0) * 0.8;
        s.vx += (dx / dist) * force;
        s.vy += (dy / dist) * force;
      }

      // simple chime on click (short sine blip)
      try {
        if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
          audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        }
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        const freq = 320 + Math.random() * 120;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      } catch (err) {
        // ignore audio errors (e.g., autoplay restrictions)
      }
    };

    resize();
    rafRef.current = requestAnimationFrame(step);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", updatePointer);
    window.addEventListener("pointerleave", clearPointer);
    window.addEventListener("pointerdown", onPointerDown);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerleave", clearPointer);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden
    />
  );
};

export default ConstellationBG;
