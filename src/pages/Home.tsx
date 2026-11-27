import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router';
import {
  NeuralCanvas, Scanlines, HudCorner, GlitchText, Typewriter,
  Counter, BentoCard, CyberImg, HudMetric, Nav, PageFooter, IMGS,
} from '../components/shared';

// ─── Home ────────────────────────────────────────────────────────────────────
export default function Home() {
  const orbRef = useRef<HTMLDivElement>(null);

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!orbRef.current) return;
    const xRot = ((e.clientY / window.innerHeight) - 0.5) * 8;
    const yRot = ((e.clientX / window.innerWidth) - 0.5) * -8;
    orbRef.current.style.transform = `perspective(1400px) rotateX(${xRot}deg) rotateY(${yRot}deg)`;
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [onMouseMove]);

  const capabilities = [
    { id: '01', icon: '⬡', label: 'Synaptic Fusion', desc: 'Direct cortex-to-silicon at 200GHz. Thought latency: 0.3ms.' },
    { id: '02', icon: '◈', label: 'Quantum Memory', desc: 'Petabyte biological memory with zero-loss quantum encoding.' },
    { id: '03', icon: '◎', label: 'Threat Perception', desc: '360° multi-vector threat modeling across EM, kinetic & digital.' },
    { id: '04', icon: '▣', label: 'Adaptive Exoskin', desc: 'Graphene dermis with active camouflage and EMF shielding.' },
    { id: '05', icon: '⬢', label: 'Distributed Cognition', desc: 'Split consciousness across 12 remote nodes simultaneously.' },
    { id: '06', icon: '◬', label: 'Combat Calculus', desc: 'Real-time tactical prediction at 99.997% outcome accuracy.' },
  ];

  return (
    <div className="relative min-h-screen bg-[#00050a] text-[#c8f0ee] overflow-x-hidden">
      <NeuralCanvas />
      <Scanlines />

      {/* ── NAV ─────────────────────────────────────── */}
      <Nav />

      {/* ── HERO ────────────────────────────────────── */}
      <section className="relative z-10 min-h-screen flex items-center px-6 pt-28 pb-16">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div className="space-y-8 fade-up">
            <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-400/50 tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" style={{ boxShadow: '0 0 8px rgba(0,255,200,1)' }} />
              <Typewriter lines={[
                'NEURAL MESH ONLINE — 847K NODES ACTIVE',
                'THREAT LEVEL: NOMINAL — READY',
                'CORTEX BRIDGE ESTABLISHED — AWAITING INPUT',
                'SYN.RATE 99.97% — ALL SYSTEMS GO',
              ]} />
            </div>

            <h1 className="font-['Sora'] text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[0.9] tracking-tight">
              <GlitchText text="AUGMENT" className="text-white block" />
              <span className="text-cyan-400 block" style={{ textShadow: '0 0 40px rgba(0,255,200,0.55), 0 0 100px rgba(0,255,200,0.15)' }}>
                HUMANITY.
              </span>
              <span className="text-white/25 text-[clamp(1.5rem,4vw,3rem)] font-light tracking-wider block mt-2">
                Transcend Biology.
              </span>
            </h1>

            <p className="text-base text-cyan-100/45 max-w-md leading-relaxed">
              Next-generation neural interface technology merging human cognition with silicon precision.
              The boundary between organic and synthetic is obsolete.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/verify" className="relative overflow-hidden font-mono text-sm tracking-widest text-[#00050a] bg-cyan-400
                px-9 py-4 uppercase hover:bg-cyan-300 transition-all duration-300 group
                hover:shadow-[0_0_50px_rgba(0,255,200,0.55)]">
                <span className="relative z-10">Initialize Protocol</span>
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-600 skew-x-12" />
              </Link>
              <Link to="/protocol" className="font-mono text-sm tracking-widest text-cyan-400 border border-cyan-400/35
                px-9 py-4 uppercase hover:border-cyan-400 hover:bg-cyan-400/5 transition-all duration-300">
                View Schematics →
              </Link>
            </div>

            <div className="flex gap-8 pt-6 border-t border-cyan-900/40">
              {[['847K+', 'Nodes Active'], ['0.3ms', 'Sync Latency'], ['∞', 'Bandwidth']].map(([v, l]) => (
                <div key={l}>
                  <div className="font-mono text-2xl font-bold text-cyan-300"
                    style={{ textShadow: '0 0 15px rgba(0,255,200,0.5)' }}>{v}</div>
                  <div className="font-mono text-[10px] text-cyan-400/40 tracking-widest uppercase mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Cyborg image + HUD overlay */}
          <div ref={orbRef} className="relative h-[600px] flex items-center justify-center"
            style={{ transition: 'transform 0.08s ease-out' }}>

            {/* Main cyborg image */}
            <div className="relative w-[340px] h-[520px] group">
              <HudCorner pos="tl" /><HudCorner pos="tr" /><HudCorner pos="bl" /><HudCorner pos="br" />
              <CyberImg src={IMGS.cyborg} alt="Augmented cyborg operator" className="w-full h-full" />

              {/* Animated scan line sweep */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="scan-sweep absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
              </div>

              {/* Corner glow */}
              <div className="absolute inset-0 border border-cyan-400/20 pointer-events-none
                group-hover:border-cyan-400/40 transition-all duration-500" />
            </div>

            {/* Floating HUD cards */}
            <div className="absolute top-6 -left-4 fade-up" style={{ animationDelay: '0.4s' }}>
              <HudMetric label="Cortex Load" value="72.4%" sub="↑ OPTIMAL RANGE" />
            </div>
            <div className="absolute top-24 -right-4 fade-up" style={{ animationDelay: '0.6s' }}>
              <HudMetric label="Neural Link" value="ACTIVE" sub="↓ 0.3ms latency" />
            </div>
            <div className="absolute bottom-24 -left-4 fade-up" style={{ animationDelay: '0.8s' }}>
              <HudMetric label="Threat Index" value="LOW" sub="● All clear" />
            </div>
            <div className="absolute bottom-6 -right-4 fade-up" style={{ animationDelay: '1s' }}>
              <HudMetric label="Sync Rate" value="99.97%" />
            </div>

            {/* Orbiting dot */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="orbit-ring absolute inset-[-30px] border border-cyan-400/10 rounded-full" />
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="font-mono text-[9px] text-cyan-400/30 tracking-widest uppercase">Scroll</div>
          <div className="w-px h-10 bg-gradient-to-b from-cyan-400/30 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── STATS BAR ───────────────────────────────── */}
      <section className="relative z-10 border-y border-cyan-900/30 bg-[#00080f]/70 backdrop-blur-sm py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Neural Nodes Deployed', v: 847291, s: '', d: 0 },
            { label: 'Sync Accuracy', v: 99.97, s: '%', d: 2 },
            { label: 'Augmented Operators', v: 14200, s: '+', d: 0 },
            { label: 'ms Average Latency', v: 0.3, s: '', d: 1 },
          ].map(({ label, v, s, d }) => (
            <div key={label} className="text-center space-y-2">
              <div className="font-mono text-3xl md:text-4xl font-bold text-cyan-300"
                style={{ textShadow: '0 0 20px rgba(0,255,200,0.4)' }}>
                <Counter target={v} suffix={s} decimals={d} />
              </div>
              <div className="font-mono text-[10px] tracking-widest text-cyan-400/40 uppercase">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FULL-WIDTH IMAGE BREAK ───────────────────── */}
      <section className="relative z-10 h-[400px] overflow-hidden">
        <CyberImg src={IMGS.city} alt="Augmented city at night" className="w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#00050a] via-transparent to-[#00050a]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="font-mono text-[10px] text-cyan-400/50 tracking-[0.5em] uppercase">// Global Network</div>
            <div className="font-['Sora'] text-4xl font-bold text-white">
              <span className="text-cyan-400">182</span> Cities. <span className="text-cyan-400">47</span> Nations.
            </div>
            <div className="font-mono text-sm text-cyan-400/50 tracking-widest">One Neural Mesh.</div>
          </div>
        </div>
        {/* Scan line on this section */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg,rgba(0,0,0,0.15) 0px,rgba(0,0,0,0.15) 1px,transparent 1px,transparent 3px)' }} />
      </section>

      {/* ── BENTO GRID ──────────────────────────────── */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 space-y-3">
            <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase">// System Architecture</div>
            <h2 className="font-['Sora'] text-4xl md:text-5xl font-bold text-white">
              Built Different.<br />
              <span className="text-cyan-400" style={{ textShadow: '0 0 25px rgba(0,255,200,0.4)' }}>Wired Deeper.</span>
            </h2>
          </div>

          <div className="grid grid-cols-12 gap-3 auto-rows-[130px]">
            {/* Hero card — Neural Interface with image */}
            <BentoCard className="col-span-12 md:col-span-7 row-span-3 flex overflow-hidden group">
              <div className="relative w-[45%] flex-shrink-0">
                <CyberImg src={IMGS.head} alt="Neural interface visualization" className="w-full h-full" />
              </div>
              <div className="flex flex-col justify-between p-7">
                <div>
                  <div className="font-mono text-[10px] text-cyan-400/40 tracking-widest uppercase mb-3">Primary System</div>
                  <h3 className="font-['Sora'] text-2xl font-bold text-white mb-3">Neural Interface Core</h3>
                  <p className="text-sm text-cyan-100/40 leading-relaxed">
                    Direct cortex-to-silicon bridging at 200GHz with quantum error correction.
                    Lossless thought transmission across distributed nodes.
                  </p>
                </div>
                {/* Signal bars */}
                <div className="flex items-end gap-0.5 h-12">
                  {Array.from({ length: 28 }, (_, i) => {
                    const h = 20 + Math.sin(i * 0.7) * 65 + Math.sin(i * 1.3) * 25;
                    return <div key={i} className="flex-1 bg-cyan-400/25 hover:bg-cyan-400/60 transition-colors"
                      style={{ height: `${Math.max(10, h)}%`, boxShadow: h > 70 ? '0 0 4px rgba(0,255,200,0.5)' : 'none' }} />;
                  })}
                </div>
                <div className="font-mono text-[9px] text-cyan-400/30 tracking-widest uppercase">Signal Integrity — Live</div>
              </div>
            </BentoCard>

            {/* Latency */}
            <BentoCard className="col-span-6 md:col-span-5 row-span-2 p-6 flex flex-col justify-between">
              <div className="font-mono text-[10px] text-cyan-400/40 tracking-widest uppercase">Response Time</div>
              <div>
                <div className="font-['Sora'] text-5xl font-bold text-cyan-300" style={{ textShadow: '0 0 30px rgba(0,255,200,0.5)' }}>
                  0.3<span className="text-xl text-cyan-400/50">ms</span>
                </div>
                <div className="font-mono text-xs text-green-400 mt-2">↓ 94% vs biological avg</div>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: 14 }, (_, i) => (
                  <div key={i} className="flex-1 h-px bg-cyan-400" style={{ opacity: i < 11 ? 1 - i * 0.06 : 0.1 }} />
                ))}
              </div>
            </BentoCard>

            {/* Status */}
            <BentoCard className="col-span-6 md:col-span-5 row-span-1 p-5 flex items-center gap-4">
              <div className="w-10 h-10 border border-cyan-400/30 flex items-center justify-center flex-shrink-0">
                <div className="w-3 h-3 bg-cyan-400 animate-pulse" style={{ boxShadow: '0 0 12px rgba(0,255,200,1)' }} />
              </div>
              <div>
                <div className="font-mono text-[9px] text-cyan-400/40 tracking-widest uppercase">All Systems</div>
                <div className="font-mono text-sm text-green-400 font-bold">Operational</div>
              </div>
            </BentoCard>

            {/* Robot image card */}
            <BentoCard className="col-span-6 md:col-span-4 row-span-3 group overflow-hidden">
              <CyberImg src={IMGS.robot1} alt="Cyborg unit" className="w-full h-full" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="font-mono text-[10px] text-cyan-400/60 tracking-widest uppercase">Unit Class</div>
                <div className="font-['Sora'] text-xl font-bold text-white">NEXUS-7 Series</div>
              </div>
            </BentoCard>

            {/* Memory */}
            <BentoCard className="col-span-6 md:col-span-4 row-span-2 p-6 flex flex-col justify-between">
              <div className="font-mono text-[10px] text-cyan-400/40 tracking-widest uppercase">Memory Pool</div>
              <div className="font-['Sora'] text-4xl font-bold text-white">847 <span className="text-cyan-400 text-xl">PB</span></div>
              <div className="space-y-2">
                {[['Active', 72], ['Reserve', 18], ['Cache', 10]].map(([l, v]) => (
                  <div key={l as string} className="flex items-center gap-2">
                    <div className="font-mono text-[9px] text-cyan-400/40 w-12 uppercase">{l}</div>
                    <div className="flex-1 h-px bg-cyan-900/60">
                      <div className="h-full bg-cyan-400 transition-all duration-1000"
                        style={{ width: `${v}%`, boxShadow: '0 0 4px rgba(0,255,200,0.6)' }} />
                    </div>
                    <div className="font-mono text-[9px] text-cyan-400/40">{v}%</div>
                  </div>
                ))}
              </div>
            </BentoCard>

            {/* Neon abstract */}
            <BentoCard className="col-span-6 md:col-span-4 row-span-2 group overflow-hidden">
              <CyberImg src={IMGS.abstract} alt="Quantum data visualization" className="w-full h-full" />
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <div className="font-mono text-[10px] text-cyan-400/60 tracking-widest uppercase">Encryption</div>
                <div className="font-mono text-2xl font-bold text-cyan-300">4096-Q Quantum</div>
              </div>
            </BentoCard>

            {/* Nodes grid */}
            <BentoCard className="col-span-12 md:col-span-4 row-span-2 p-6 flex flex-col justify-between">
              <div className="font-mono text-[10px] text-cyan-400/40 tracking-widest uppercase">Active Nodes</div>
              <div className="font-['Sora'] text-3xl font-bold text-cyan-300">847,291</div>
              <div className="grid grid-cols-10 gap-0.5">
                {Array.from({ length: 50 }, (_, i) => {
                  const active = Math.random() > 0.2;
                  const hot = active && Math.random() > 0.75;
                  return <div key={i} className="h-2"
                    style={{ backgroundColor: hot ? 'rgba(0,255,200,0.9)' : active ? 'rgba(0,255,200,0.3)' : 'rgba(0,255,200,0.06)',
                      boxShadow: hot ? '0 0 4px rgba(0,255,200,0.8)' : 'none' }} />;
                })}
              </div>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES ────────────────────────────── */}
      <section className="relative z-10 py-32 px-6 border-t border-cyan-900/25">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-3">
              <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase">// Capability Matrix</div>
              <h2 className="font-['Sora'] text-4xl md:text-5xl font-bold text-white">
                Human Limits<br />
                <span className="text-cyan-400" style={{ textShadow: '0 0 25px rgba(0,255,200,0.4)' }}>Are Optional.</span>
              </h2>
            </div>
            <p className="text-sm text-cyan-100/35 max-w-xs leading-relaxed">
              Six augmentation vectors. Total cognitive and physical supremacy across every operational domain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-cyan-900/20">
            {capabilities.map((cap) => (
              <div key={cap.id}
                className="bg-[#00050a] p-8 group hover:bg-[#00080f] transition-all duration-400 cursor-pointer relative overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
                  bg-gradient-to-br from-cyan-400/[0.04] to-transparent pointer-events-none" />
                <div className="flex items-start justify-between mb-5">
                  <span className="text-4xl text-cyan-400/20 group-hover:text-cyan-400/50 transition-colors duration-300">{cap.icon}</span>
                  <span className="font-mono text-[10px] text-cyan-400/25 tracking-widest">{cap.id}</span>
                </div>
                <h3 className="font-['Sora'] text-lg font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300">{cap.label}</h3>
                <p className="text-sm text-cyan-100/35 leading-relaxed">{cap.desc}</p>
                <div className="mt-6 w-0 h-px bg-cyan-400 group-hover:w-full transition-all duration-500"
                  style={{ boxShadow: '0 0 6px rgba(0,255,200,0.6)' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURE SPLIT — Tunnel Image ─────────────── */}
      <section className="relative z-10 py-32 px-6 border-t border-cyan-900/25">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
          <div className="relative h-[500px] group overflow-hidden">
            <CyberImg src={IMGS.tunnel} alt="Neural data tunnel" className="w-full h-full" />
            {/* Animated glitch bars */}
            <div className="absolute inset-0 pointer-events-none glitch-image-overlay" />
          </div>
          <div className="bg-[#00080f]/60 border border-cyan-900/30 border-l-0 p-12 flex flex-col justify-center space-y-7">
            <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase">// Data Pipeline</div>
            <h2 className="font-['Sora'] text-4xl font-bold text-white">
              Infinite Throughput.<br />
              <span className="text-cyan-400">Zero Latency.</span>
            </h2>
            <p className="text-sm text-cyan-100/40 leading-relaxed max-w-sm">
              Our proprietary NeuroFiber™ backbone transmits consciousness data at speeds that make biological
              synaptic delay feel like the stone age. Sub-millisecond. Every time.
            </p>
            <div className="space-y-4">
              {[['Transfer Speed', '∞ TB/s'], ['Error Rate', '0.0003%'], ['Uptime SLA', '99.9999%']].map(([k, v]) => (
                <div key={k as string} className="flex items-center justify-between border-b border-cyan-900/30 pb-3">
                  <span className="font-mono text-xs text-cyan-400/50 tracking-widest uppercase">{k}</span>
                  <span className="font-mono text-sm text-cyan-300 font-bold">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────── */}
      <section className="relative z-10 py-40 px-6 text-center overflow-hidden">
        {/* BG neon image behind */}
        <div className="absolute inset-0">
          <CyberImg src={IMGS.neon} alt="" className="w-full h-full" overlay={false} />
          <div className="absolute inset-0 bg-[#00050a]/90" />
        </div>
        {/* Glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full"
            style={{ background: 'radial-gradient(ellipse at center, rgba(0,255,200,0.06) 0%, transparent 70%)' }} />
        </div>
        <div className="relative max-w-3xl mx-auto space-y-8">
          <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase">// Clearance Level: Alpha</div>
          <h2 className="font-['Sora'] text-5xl md:text-7xl font-bold text-white leading-tight">
            Ready to<br />
            <GlitchText text="Evolve?" className="text-cyan-400" />
          </h2>
          <p className="text-base text-cyan-100/40 max-w-lg mx-auto leading-relaxed">
            Join 14,200+ augmented operators worldwide. The future of human potential is not a question of if — only when.
          </p>
          <Link to="/verify" className="relative overflow-hidden font-mono text-sm tracking-widest text-[#00050a] bg-cyan-400
            px-12 py-5 uppercase hover:bg-cyan-300 transition-all duration-300 group inline-block
            hover:shadow-[0_0_70px_rgba(0,255,200,0.55)]">
            <span className="relative z-10">Request Neural Profile</span>
            <div className="absolute inset-0 bg-white/25 -translate-x-full group-hover:translate-x-full transition-transform duration-500 skew-x-12" />
          </Link>
          <div className="font-mono text-[10px] text-cyan-400/25 tracking-widest uppercase">
            Classified — Authorization Required — CyberNex Corp © 2157
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
