import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';

// ─── Images ──────────────────────────────────────────────
export const IMGS = {
  cyborg:   'https://images.unsplash.com/photo-1787105577113-a8a5e307c6fb?w=900&h=1100&fit=crop&auto=format',
  head:     'https://images.unsplash.com/photo-1677212004257-103cfa6b59d0?w=800&h=800&fit=crop&auto=format',
  robot1:   'https://images.unsplash.com/photo-1625314868143-20e93ce3ff33?w=600&h=800&fit=crop&auto=format',
  robot2:   'https://images.unsplash.com/photo-1625314887424-9f190599bd56?w=600&h=800&fit=crop&auto=format',
  neon:     'https://images.unsplash.com/photo-1626908013351-800ddd734b8a?w=1200&h=700&fit=crop&auto=format',
  tunnel:   'https://images.unsplash.com/photo-1598040795256-03d22d952f4d?w=800&h=600&fit=crop&auto=format',
  abstract: 'https://images.unsplash.com/photo-1624421514201-db391243ed51?w=800&h=600&fit=crop&auto=format',
  city:     'https://images.unsplash.com/photo-1672872476232-da16b45c9001?w=1400&h=800&fit=crop&auto=format',
  circuit:  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=700&fit=crop&auto=format',
  surgery:  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&h=600&fit=crop&auto=format',
  server:   'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&h=600&fit=crop&auto=format',
  tactical: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=1200&h=700&fit=crop&auto=format',
  eye:      'https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?w=800&h=800&fit=crop&auto=format',
  lab:      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1000&h=600&fit=crop&auto=format',
};

// ─── Neural Canvas ────────────────────────────────────────
export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    const onMouse = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouse);

    const N = 70;
    type Node = { x: number; y: number; vx: number; vy: number; r: number; pulse: number };
    const nodes: Node[] = Array.from({ length: N }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1, pulse: Math.random() * Math.PI * 2,
    }));
    let t = 0;

    const draw = () => {
      t += 0.012;
      ctx.clearRect(0, 0, W, H);
      nodes.forEach((n) => {
        n.x += n.vx; n.y += n.vy; n.pulse += 0.025;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        const dx = mouse.current.x - n.x, dy = mouse.current.y - n.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 180) { n.vx += (dx / d) * 0.006; n.vy += (dy / d) * 0.006; }
        const spd = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
        if (spd > 1.2) { n.vx *= 0.97; n.vy *= 0.97; }
      });
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140) {
            const a = (1 - d / 140) * 0.45;
            const p = (Math.sin(t + nodes[i].pulse) + 1) / 2;
            ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0,${175 + p * 60},${195 + p * 50},${a})`;
            ctx.lineWidth = a * 0.9; ctx.stroke();
          }
        }
      }
      nodes.forEach((n) => {
        const p = (Math.sin(t * 2 + n.pulse) + 1) / 2;
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 12);
        g.addColorStop(0, `rgba(0,255,220,${0.6 * p})`); g.addColorStop(1, 'rgba(0,200,180,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(n.x, n.y, 12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + p, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,255,210,${0.5 + p * 0.45})`; ctx.fill();
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener('resize', onResize); window.removeEventListener('mousemove', onMouse); };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />;
}

// ─── Scanlines ────────────────────────────────────────────
export function Scanlines() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50"
      style={{ backgroundImage: 'repeating-linear-gradient(0deg,rgba(0,0,0,0.07) 0px,rgba(0,0,0,0.07) 1px,transparent 1px,transparent 3px)' }} />
  );
}

// ─── HUD Corner Brackets ──────────────────────────────────
export function HudCorner({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  const cls = { tl: 'top-0 left-0 border-t border-l', tr: 'top-0 right-0 border-t border-r', bl: 'bottom-0 left-0 border-b border-l', br: 'bottom-0 right-0 border-b border-r' }[pos];
  return <div className={`absolute w-5 h-5 ${cls} border-cyan-400/60`} />;
}

// ─── Glitch Text ──────────────────────────────────────────
export function GlitchText({ text, className = '' }: { text: string; className?: string }) {
  return <span className={`glitch-text ${className}`} data-text={text}>{text}</span>;
}

// ─── Typewriter ───────────────────────────────────────────
export function Typewriter({ lines }: { lines: string[] }) {
  const [idx, setIdx] = useState(0);
  const [char, setChar] = useState(0);
  const [shown, setShown] = useState('');
  useEffect(() => {
    if (char < lines[idx].length) {
      const id = setTimeout(() => { setShown(lines[idx].slice(0, char + 1)); setChar(c => c + 1); }, 40);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => { setIdx(l => (l + 1) % lines.length); setChar(0); setShown(''); }, 2200);
    return () => clearTimeout(id);
  }, [char, idx, lines]);
  return <span className="font-mono text-cyan-400 text-xs tracking-widest">{shown}<span className="animate-pulse">█</span></span>;
}

// ─── Counter ──────────────────────────────────────────────
export function Counter({ target, suffix = '', decimals = 0 }: { target: number; suffix?: string; decimals?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; obs.disconnect();
      let start = 0; const step = target / 70;
      const id = setInterval(() => {
        start += step;
        if (start >= target) { setVal(target); clearInterval(id); }
        else setVal(parseFloat(start.toFixed(decimals)));
      }, 14);
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, decimals]);
  return <span ref={ref}>{val.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}

// ─── BentoCard ────────────────────────────────────────────
export function BentoCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative border border-cyan-900/40 bg-[#020d12]/80 backdrop-blur-sm
      hover:border-cyan-400/50 hover:shadow-[0_0_40px_rgba(0,255,200,0.07)]
      transition-all duration-500 group overflow-hidden ${className}`}>
      <HudCorner pos="tl" /><HudCorner pos="tr" /><HudCorner pos="bl" /><HudCorner pos="br" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-400/[0.04] to-transparent pointer-events-none" />
      {children}
    </div>
  );
}

// ─── CyberImg ─────────────────────────────────────────────
export function CyberImg({ src, alt, className = '', overlay = true }: { src: string; alt: string; className?: string; overlay?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-[#001a1a] ${className}`}>
      <img src={src} alt={alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      {overlay && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-[#00050a] via-transparent to-transparent" />
          <div className="absolute inset-0 mix-blend-color" style={{ backgroundColor: 'rgba(0,180,160,0.18)' }} />
          <div className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: 'repeating-linear-gradient(0deg,rgba(0,0,0,0.1) 0px,rgba(0,0,0,0.1) 1px,transparent 1px,transparent 3px)' }} />
        </>
      )}
    </div>
  );
}

// ─── HudMetric ────────────────────────────────────────────
export function HudMetric({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="relative border border-cyan-400/25 bg-[#00050a]/90 backdrop-blur-md px-4 py-3 font-mono">
      <HudCorner pos="tl" /><HudCorner pos="br" />
      <div className="text-[9px] text-cyan-400/50 tracking-widest uppercase mb-1">{label}</div>
      <div className="text-cyan-300 text-xl font-bold" style={{ textShadow: '0 0 12px rgba(0,255,200,0.6)' }}>{value}</div>
      {sub && <div className="text-[9px] text-green-400 mt-1">{sub}</div>}
    </div>
  );
}

// ─── Page Shell (shared layout for inner pages) ──────────
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-[#00050a] text-[#c8f0ee] overflow-x-hidden">
      <NeuralCanvas />
      <Scanlines />
      <Nav />
      <main className="relative z-10 pt-24">{children}</main>
      <PageFooter />
    </div>
  );
}

// ─── Page Header ──────────────────────────────────────────
export function PageHeader({ tag, title, accent, sub }: { tag: string; title: string; accent: string; sub: string }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 border-b border-cyan-900/30">
      <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase mb-4">{tag}</div>
      <h1 className="font-['Sora'] text-5xl md:text-7xl font-bold text-white leading-tight">
        {title}<br /><span className="text-cyan-400" style={{ textShadow: '0 0 30px rgba(0,255,200,0.4)' }}>{accent}</span>
      </h1>
      <p className="mt-5 text-base text-cyan-100/40 max-w-xl leading-relaxed">{sub}</p>
    </div>
  );
}

// ─── Nav ──────────────────────────────────────────────────
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = [
    { label: 'Protocol', to: '/protocol' },
    { label: 'Systems', to: '/systems' },
    { label: 'Augments', to: '/augments' },
    { label: 'Field Ops', to: '/field-ops' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-5
      border-b transition-all duration-500
      ${scrolled ? 'border-cyan-900/40 bg-[#00050a]/85 backdrop-blur-xl py-3' : 'border-transparent bg-transparent'}`}>
      <Link to="/" className="flex items-center gap-3">
        <div className="w-6 h-6 border border-cyan-400 rotate-45 flex items-center justify-center">
          <div className="w-2 h-2 bg-cyan-400" style={{ boxShadow: '0 0 8px rgba(0,255,200,0.9)' }} />
        </div>
        <span className="font-mono text-cyan-300 text-sm tracking-[0.35em] uppercase">CyberNex</span>
      </Link>
      <div className="hidden md:flex gap-8 font-mono text-xs tracking-widest uppercase">
        {links.map(({ label, to }) => (
          <Link key={to} to={to}
            className={`transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(0,255,200,0.8)]
              ${location.pathname === to ? 'text-cyan-300' : 'text-cyan-400/50 hover:text-cyan-300'}`}>
            {label}
          </Link>
        ))}
      </div>
      <Link to="/verify"
        className="font-mono text-xs tracking-widest text-[#00050a] bg-cyan-400 px-5 py-2.5 uppercase
          hover:bg-cyan-300 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,200,0.5)]">
        Verify
      </Link>
    </nav>
  );
}

// ─── Footer ───────────────────────────────────────────────
export function PageFooter() {
  return (
    <footer className="relative z-10 border-t border-cyan-900/25 py-8 px-6 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-4 h-4 border border-cyan-400/30 rotate-45" />
          <span className="font-mono text-xs text-cyan-400/30 tracking-[0.3em] uppercase">CyberNex</span>
        </Link>
        <div className="font-mono text-[10px] text-cyan-400/25 tracking-widest">SYSTEM.STATUS: ONLINE — BUILD 7.4.1-ALPHA</div>
        <div className="flex gap-6 font-mono text-[10px] text-cyan-400/25 tracking-widest uppercase">
          {['Privacy', 'Terms', 'Security'].map(t => <span key={t} className="hover:text-cyan-400/50 cursor-pointer transition-colors">{t}</span>)}
        </div>
      </div>
    </footer>
  );
}
