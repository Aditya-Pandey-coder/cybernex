import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { NeuralCanvas, Scanlines, HudCorner, GlitchText, Nav, IMGS } from '../components/shared';

type Step = 'identity' | 'neural' | 'clearance' | 'confirm';

const steps: { id: Step; label: string; tag: string }[] = [
  { id: 'identity', label: 'Identity Verification', tag: '01' },
  { id: 'neural',   label: 'Neural Profile',        tag: '02' },
  { id: 'clearance',label: 'Clearance Level',       tag: '03' },
  { id: 'confirm',  label: 'Confirm & Submit',       tag: '04' },
];

// Continuous horizontal scan beam across the full page
function ScanBeam() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let y = 0;
    let raf: number;
    const move = () => {
      y = (y + 0.5) % window.innerHeight;
      if (ref.current) ref.current.style.transform = `translateY(${y}px)`;
      raf = requestAnimationFrame(move);
    };
    raf = requestAnimationFrame(move);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div ref={ref} className="fixed left-0 right-0 pointer-events-none z-20" style={{ top: 0 }}>
      <div className="w-full h-px" style={{
        background: 'linear-gradient(to right, transparent 0%, rgba(0,255,200,0.0) 10%, rgba(0,255,200,0.6) 40%, rgba(0,255,200,0.9) 50%, rgba(0,255,200,0.6) 60%, rgba(0,255,200,0.0) 90%, transparent 100%)',
        boxShadow: '0 0 12px 2px rgba(0,255,200,0.3)',
      }} />
      <div className="w-full h-8" style={{
        background: 'linear-gradient(to bottom, rgba(0,255,200,0.04), transparent)',
      }} />
    </div>
  );
}

// Floating HUD readouts on the background
function BgHud() {
  const [tick, setTick] = useState(0);
  useEffect(() => { const id = setInterval(() => setTick(t => t + 1), 1200); return () => clearInterval(id); }, []);
  const vals = ['99.97%', '847K', '0.3ms', 'ACTIVE', '4096-Q', '∞ TB/s'];
  const labels = ['SYNC', 'NODES', 'LATENCY', 'MESH', 'ENCRYPT', 'BAND'];
  return (
    <>
      {/* Top-left cluster */}
      <div className="fixed top-28 left-8 z-10 font-mono space-y-2 pointer-events-none">
        <div className="text-[9px] text-cyan-400/40 tracking-[0.4em] uppercase">// CyberNex Identity Portal — v7.4.1</div>
        <div className="text-[9px] text-cyan-400/25 tracking-widest">BIOMETRIC SCAN ACTIVE</div>
        <div className="flex items-center gap-2 mt-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" style={{ boxShadow: '0 0 6px rgba(0,255,200,1)' }} />
          <span className="text-[9px] text-cyan-300/60 tracking-widest">LIVE</span>
        </div>
      </div>

      {/* Top-right cluster */}
      <div className="fixed top-28 right-8 z-10 font-mono text-right pointer-events-none space-y-1.5">
        {labels.slice(0, 3).map((l, i) => (
          <div key={l} className="text-[9px] tracking-widest">
            <span className="text-cyan-400/30 uppercase">{l} </span>
            <span className="text-cyan-300/60">{vals[i]}</span>
          </div>
        ))}
      </div>

      {/* Bottom-left */}
      <div className="fixed bottom-12 left-8 z-10 font-mono pointer-events-none space-y-1.5">
        {labels.slice(3).map((l, i) => (
          <div key={l} className="text-[9px] tracking-widest">
            <span className="text-cyan-400/30 uppercase">{l} </span>
            <span className="text-cyan-300/50">{vals[i + 3]}</span>
          </div>
        ))}
      </div>

      {/* Bottom-right — operator ID cycling */}
      <div className="fixed bottom-12 right-8 z-10 font-mono text-right pointer-events-none">
        <div className="text-[9px] text-cyan-400/30 tracking-widest uppercase">Pending ID</div>
        <div className="text-base text-cyan-300/50 font-bold" style={{ textShadow: '0 0 10px rgba(0,255,200,0.4)' }}>
          CX-{(7741 + tick).toString().padStart(4, '0')}
        </div>
      </div>

      {/* Corner brackets on viewport */}
      <div className="fixed top-20 left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-400/30 z-10 pointer-events-none" />
      <div className="fixed top-20 right-4 w-8 h-8 border-t-2 border-r-2 border-cyan-400/30 z-10 pointer-events-none" />
      <div className="fixed bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-cyan-400/30 z-10 pointer-events-none" />
      <div className="fixed bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cyan-400/30 z-10 pointer-events-none" />
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="font-mono text-[11px] text-cyan-400/60 tracking-[0.3em] uppercase">{label}</label>
      {children}
    </div>
  );
}

const inputCls = `w-full bg-white/[0.03] border border-cyan-900/60 focus:border-cyan-400/70
  px-5 py-4 font-mono text-base text-cyan-100 placeholder:text-cyan-900/60 outline-none
  transition-all duration-300 focus:bg-cyan-400/[0.04] focus:shadow-[0_0_30px_rgba(0,255,200,0.1)] backdrop-blur-sm`;

export default function Verify() {
  const [step, setStep] = useState<Step>('identity');
  const [form, setForm] = useState({
    name: '', email: '', role: '', org: '',
    augType: '', syncTarget: '', nodeCount: '',
    clearanceLevel: '', purpose: '', agree: false,
  });
  const [done, setDone] = useState(false);

  const set = (k: string, v: string | boolean) => setForm(f => ({ ...f, [k]: v }));
  const next = () => {
    const order: Step[] = ['identity', 'neural', 'clearance', 'confirm'];
    const i = order.indexOf(step);
    if (i < order.length - 1) setStep(order[i + 1]);
    else setDone(true);
  };
  const stepIndex = ['identity', 'neural', 'clearance', 'confirm'].indexOf(step);

  if (done) {
    return (
      <div className="relative min-h-screen bg-[#00050a] text-[#c8f0ee] flex items-center justify-center overflow-hidden">
        {/* Full-page bg image */}
        <div className="fixed inset-0 z-0">
          <img src={IMGS.cyborg} alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0" style={{ background: 'rgba(0,5,10,0.82)' }} />
          <div className="absolute inset-0 mix-blend-color" style={{ backgroundColor: 'rgba(0,160,140,0.15)' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(0deg,rgba(0,0,0,0.09) 0px,rgba(0,0,0,0.09) 1px,transparent 1px,transparent 3px)' }} />
        </div>
        <NeuralCanvas /><Scanlines /><Nav />
        <ScanBeam /><BgHud />
        <div className="relative z-30 text-center max-w-xl mx-auto px-6 space-y-8">
          <div className="w-20 h-20 border border-cyan-400 rotate-45 mx-auto flex items-center justify-center"
            style={{ boxShadow: '0 0 40px rgba(0,255,200,0.4)' }}>
            <div className="w-8 h-8 bg-cyan-400" style={{ boxShadow: '0 0 20px rgba(0,255,200,0.9)' }} />
          </div>
          <div className="font-mono text-[10px] text-cyan-400/50 tracking-[0.5em] uppercase">// Registration Complete</div>
          <GlitchText text="NEURAL PROFILE CREATED" className="font-['Sora'] text-4xl font-bold text-cyan-400 block" />
          <p className="text-sm text-cyan-100/50 leading-relaxed">
            Welcome, <span className="text-cyan-300 font-bold">{form.name || 'Operator'}</span>. Your neural profile is pending
            Alpha-clearance review. Cortex confirmation within 72 hours.
          </p>
          <div className="border border-cyan-400/20 bg-black/40 backdrop-blur-md p-6 font-mono text-sm space-y-3 relative">
            <HudCorner pos="tl" /><HudCorner pos="tr" /><HudCorner pos="bl" /><HudCorner pos="br" />
            {[
              ['Operator ID', `CX-${Math.floor(Math.random() * 9000) + 1000}`],
              ['Profile', form.name || '—'],
              ['Clearance', form.clearanceLevel || 'Pending'],
              ['Status', 'UNDER REVIEW'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-cyan-900/30 pb-2">
                <span className="text-cyan-400/40 uppercase tracking-widest text-xs">{k}</span>
                <span className={k === 'Status' ? 'text-green-400' : 'text-cyan-300'}>{v}</span>
              </div>
            ))}
          </div>
          <Link to="/" className="inline-block font-mono text-sm tracking-widest text-[#00050a] bg-cyan-400 px-8 py-4 uppercase
            hover:bg-cyan-300 transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,200,0.5)]">
            Return to Command ↩
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#00050a] text-[#c8f0ee] overflow-x-hidden">

      {/* ── Full-page background: girl image + neural canvas merged ── */}
      <div className="fixed inset-0 z-0">
        {/* Cyborg girl — full bleed */}
        <img
          src={IMGS.cyborg}
          alt="Neural operator"
          className="w-full h-full object-cover object-center"
          style={{ filter: 'brightness(0.55) saturate(0.7)' }}
        />
        {/* Teal color grade */}
        <div className="absolute inset-0 mix-blend-color" style={{ backgroundColor: 'rgba(0,160,140,0.25)' }} />
        {/* Dark vignette — heavier on right so form is readable */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 120% 100% at 20% 50%, transparent 20%, rgba(0,5,10,0.5) 55%, rgba(0,5,10,0.95) 100%)'
        }} />
        {/* Scanline texture on image */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: 'repeating-linear-gradient(0deg,rgba(0,0,0,0.1) 0px,rgba(0,0,0,0.1) 1px,transparent 1px,transparent 3px)'
        }} />
      </div>

      {/* Neural canvas on top of image — they visually merge */}
      <NeuralCanvas />
      <Scanlines />
      <Nav />
      <ScanBeam />
      <BgHud />

      {/* ── Page layout ── */}
      <div className="relative z-30 min-h-screen flex items-center justify-end pr-0">

        {/* Form panel — right ~55% of screen, glassmorphism */}
        <div className="w-full lg:w-[58%] min-h-screen flex flex-col justify-center px-12 lg:px-20 py-28
          bg-gradient-to-l from-[#00050a]/95 via-[#00050a]/85 to-transparent backdrop-blur-[2px]">

          {/* Step progress */}
          <div className="flex gap-3 mb-12">
            {steps.map((s, i) => (
              <button key={s.id} onClick={() => i < stepIndex && setStep(s.id)}
                className={`flex-1 text-left transition-all duration-300 ${i < stepIndex ? 'cursor-pointer' : 'cursor-default'}`}>
                <div className={`h-0.5 mb-2 transition-all duration-500
                  ${i < stepIndex  ? 'bg-cyan-400/60'
                  : i === stepIndex ? 'bg-cyan-400 shadow-[0_0_8px_rgba(0,255,200,0.9)]'
                  : 'bg-cyan-900/30'}`} />
                <div className={`font-mono text-[10px] tracking-widest uppercase transition-colors duration-300
                  ${i === stepIndex ? 'text-cyan-300' : i < stepIndex ? 'text-cyan-400/40' : 'text-cyan-900/60'}`}>
                  {s.tag} — {s.label}
                </div>
              </button>
            ))}
          </div>

          {/* ── STEP: Identity ── */}
          {step === 'identity' && (
            <div className="space-y-10">
              <div className="space-y-3">
                <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase">// Biometric Registry</div>
                <h1 className="font-['Sora'] text-6xl lg:text-7xl font-bold text-white leading-[0.95]">
                  Identity<br />
                  <span className="text-cyan-400" style={{ textShadow: '0 0 40px rgba(0,255,200,0.5)' }}>Verification.</span>
                </h1>
                <p className="text-sm text-cyan-100/40 leading-relaxed max-w-md pt-2">
                  Establish your biological identity anchor for permanent registration in the CyberNex neural mesh.
                  All data is encrypted with 4096-Q quantum keys.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl">
                <Field label="Full Legal Name">
                  <input value={form.name} onChange={e => set('name', e.target.value)}
                    placeholder="As per government ID" className={`${inputCls} md:col-span-2`} />
                </Field>
                <Field label="Secure Email">
                  <input value={form.email} onChange={e => set('email', e.target.value)}
                    placeholder="operator@domain.com" className={inputCls} />
                </Field>
                <Field label="Operational Role">
                  <input value={form.role} onChange={e => set('role', e.target.value)}
                    placeholder="e.g. Field Operative" className={inputCls} />
                </Field>
                <Field label="Organization / Unit">
                  <input value={form.org} onChange={e => set('org', e.target.value)}
                    placeholder="Agency or affiliation" className={`${inputCls} md:col-span-2`} />
                </Field>
              </div>

              {/* Live biometric indicator */}
              <div className="flex items-center gap-4 font-mono text-[10px] text-cyan-400/40 tracking-widest uppercase border-t border-cyan-900/30 pt-6 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" style={{ boxShadow: '0 0 6px rgba(0,255,200,1)' }} />
                  Biometric scan active
                </div>
                <div className="h-px flex-1 bg-cyan-900/40" />
                <span>Encrypted — 4096-Q</span>
              </div>
            </div>
          )}

          {/* ── STEP: Neural ── */}
          {step === 'neural' && (
            <div className="space-y-8 max-w-2xl">
              <div className="space-y-3">
                <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase">// Augmentation Config</div>
                <h1 className="font-['Sora'] text-6xl font-bold text-white leading-[0.95]">
                  Neural<br /><span className="text-cyan-400" style={{ textShadow: '0 0 40px rgba(0,255,200,0.5)' }}>Profile.</span>
                </h1>
                <p className="text-sm text-cyan-100/40 leading-relaxed">Configure augmentation preferences and performance targets.</p>
              </div>
              <Field label="Primary Augmentation">
                <select value={form.augType} onChange={e => set('augType', e.target.value)}
                  className="w-full bg-black/30 border border-cyan-900/60 focus:border-cyan-400/70 px-5 py-4
                    font-mono text-base text-cyan-100 outline-none transition-colors duration-300 backdrop-blur-sm">
                  <option value="">— Select augmentation type</option>
                  <option>NeuralBridge X7 — Cognitive</option>
                  <option>QuantumStore PB — Memory</option>
                  <option>ThreatSense 360 — Perception</option>
                  <option>GrapheneDerm v3 — Physical</option>
                  <option>CombatCalc Engine — Tactical</option>
                  <option>CortexSplit Hub — Cognitive</option>
                </select>
              </Field>
              <div className="grid grid-cols-2 gap-5">
                <Field label="Target Sync Accuracy (%)">
                  <input value={form.syncTarget} onChange={e => set('syncTarget', e.target.value)}
                    placeholder="e.g. 99.9" className={inputCls} />
                </Field>
                <Field label="Desired Node Count">
                  <input value={form.nodeCount} onChange={e => set('nodeCount', e.target.value)}
                    placeholder="e.g. 2048" className={inputCls} />
                </Field>
              </div>
            </div>
          )}

          {/* ── STEP: Clearance ── */}
          {step === 'clearance' && (
            <div className="space-y-8 max-w-2xl">
              <div className="space-y-3">
                <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase">// Access Control</div>
                <h1 className="font-['Sora'] text-6xl font-bold text-white leading-[0.95]">
                  Clearance<br /><span className="text-cyan-400" style={{ textShadow: '0 0 40px rgba(0,255,200,0.5)' }}>Level.</span>
                </h1>
                <p className="text-sm text-cyan-100/40 leading-relaxed">Select the clearance tier appropriate to your mandate.</p>
              </div>
              <div className="space-y-3">
                {[
                  { level: 'Beta',  desc: 'Field operative — perception & physical augmentation', color: 'text-green-400', border: 'border-green-400' },
                  { level: 'Alpha', desc: 'Senior operative — full cognitive augmentation suite', color: 'text-cyan-300',   border: 'border-cyan-400' },
                  { level: 'Omega', desc: 'Command tier — combat calculus & restricted systems',  color: 'text-red-400',   border: 'border-red-400' },
                ].map(({ level, desc, color, border }) => (
                  <div key={level} onClick={() => set('clearanceLevel', level)}
                    className={`relative border p-6 cursor-pointer transition-all duration-300 backdrop-blur-sm
                      ${form.clearanceLevel === level
                        ? `${border} bg-white/5 shadow-[0_0_25px_rgba(0,255,200,0.08)]`
                        : 'border-cyan-900/40 bg-white/[0.02] hover:border-cyan-900/70 hover:bg-white/[0.04]'}`}>
                    {form.clearanceLevel === level && <HudCorner pos="tl" />}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className={`font-mono text-sm font-bold tracking-[0.3em] uppercase ${color}`}>{level}</div>
                        <div className="font-mono text-[11px] text-cyan-400/40 mt-1.5">{desc}</div>
                      </div>
                      {form.clearanceLevel === level && (
                        <div className={`w-3 h-3 ${color.replace('text-', 'bg-')}`}
                          style={{ boxShadow: '0 0 10px currentColor' }} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <Field label="Operational Purpose">
                <textarea value={form.purpose} onChange={e => set('purpose', e.target.value)}
                  rows={4} placeholder="Describe your intended operational use..."
                  className={`${inputCls} resize-none`} />
              </Field>
            </div>
          )}

          {/* ── STEP: Confirm ── */}
          {step === 'confirm' && (
            <div className="space-y-8 max-w-2xl">
              <div className="space-y-3">
                <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase">// Final Review</div>
                <h1 className="font-['Sora'] text-6xl font-bold text-white leading-[0.95]">
                  Confirm<br /><span className="text-cyan-400" style={{ textShadow: '0 0 40px rgba(0,255,200,0.5)' }}>Profile.</span>
                </h1>
                <p className="text-sm text-cyan-100/40 leading-relaxed">Review before submitting to the CyberNex registry.</p>
              </div>
              <div className="relative border border-cyan-400/20 bg-black/40 backdrop-blur-md p-8 space-y-4">
                <HudCorner pos="tl" /><HudCorner pos="tr" /><HudCorner pos="bl" /><HudCorner pos="br" />
                {[
                  ['Name', form.name], ['Email', form.email], ['Role', form.role],
                  ['Organization', form.org], ['Augmentation', form.augType], ['Clearance', form.clearanceLevel],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-cyan-900/20 pb-4">
                    <span className="font-mono text-xs text-cyan-400/40 uppercase tracking-widest">{k}</span>
                    <span className="font-mono text-sm text-cyan-300 max-w-[60%] text-right truncate">{v || '—'}</span>
                  </div>
                ))}
              </div>
              <label className="flex items-start gap-4 cursor-pointer group">
                <div onClick={() => set('agree', !form.agree)}
                  className={`mt-0.5 w-5 h-5 border flex-shrink-0 flex items-center justify-center transition-all duration-300
                    ${form.agree ? 'border-cyan-400 bg-cyan-400/20 shadow-[0_0_10px_rgba(0,255,200,0.4)]' : 'border-cyan-900/60 group-hover:border-cyan-700'}`}>
                  {form.agree && <div className="w-2.5 h-2.5 bg-cyan-400" />}
                </div>
                <span className="font-mono text-xs text-cyan-400/40 leading-relaxed tracking-widest">
                  I authorize CyberNex Corp to process my biometric data for neural augmentation registry purposes
                  under Protocol-7 classified guidelines.
                </span>
              </label>
            </div>
          )}

          {/* CTA */}
          <div className="mt-10 max-w-2xl space-y-4">
            <button onClick={next}
              disabled={step === 'confirm' && !form.agree}
              className="w-full relative overflow-hidden font-mono text-base tracking-[0.3em] text-[#00050a] bg-cyan-400
                py-5 uppercase hover:bg-cyan-300 transition-all duration-300
                hover:shadow-[0_0_60px_rgba(0,255,200,0.55)] disabled:opacity-30 disabled:cursor-not-allowed group">
              <span className="relative z-10">
                {step === 'confirm' ? 'Submit Neural Profile' : 'Continue →'}
              </span>
              <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500 skew-x-12" />
            </button>
            <div className="font-mono text-[10px] text-cyan-400/25 tracking-widest uppercase text-center">
              Already registered?{' '}
              <Link to="/" className="text-cyan-400/50 hover:text-cyan-400 underline transition-colors">Return to base</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
