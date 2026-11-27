import { useState } from 'react';
import { Link } from 'react-router';
import { PageShell, PageHeader, BentoCard, CyberImg, HudCorner, IMGS } from '../components/shared';

const protocols = [
  {
    id: 'PRO-001', name: 'Phase I — Neural Mapping', duration: '72 hrs', risk: 'LOW',
    steps: [
      'Full cranial CT & MRI baseline scan — 3D cortex mapping',
      'Synaptic density analysis across all 86 billion neurons',
      'Identify optimal implantation coordinates for bridge nodes',
      'Patient consent verification & biometric lock registration',
    ],
    img: IMGS.head,
  },
  {
    id: 'PRO-002', name: 'Phase II — Bridge Installation', duration: '14 hrs', risk: 'MODERATE',
    steps: [
      'Stereotactic frame mount — sub-millimeter precision alignment',
      'Micro-catheter insertion through pre-mapped neural pathways',
      'Deploy 2,048 nano-electrode bridge array at target sites',
      'Initial handshake — verify signal integrity across all nodes',
    ],
    img: IMGS.lab,
  },
  {
    id: 'PRO-003', name: 'Phase III — Silicon Sync', duration: '48 hrs', risk: 'LOW',
    steps: [
      'Gradual bandwidth ramp: 1 Mbps → 200 GHz over 48 hours',
      'Adaptive threshold calibration per individual synapse cluster',
      'Latency profiling — target <0.3ms response ceiling',
      'Quantum error correction layer activation & stress test',
    ],
    img: IMGS.abstract,
  },
  {
    id: 'PRO-004', name: 'Phase IV — Cognitive Integration', duration: '30 days', risk: 'LOW',
    steps: [
      'Supervised augmented cognition exercises — 4 hrs/day',
      'Memory encoding protocol — petabyte pool initialization',
      'Threat perception module calibration in controlled environment',
      'Full operational clearance — field deployment authorized',
    ],
    img: IMGS.tunnel,
  },
];

export default function Protocol() {
  const [active, setActive] = useState(0);
  const p = protocols[active];

  return (
    <PageShell>
      <PageHeader
        tag="// Augmentation Protocol — Classified"
        title="The Path to"
        accent="Transcendence."
        sub="Four-phase augmentation protocol trusted by 14,200+ operators. Each procedure refined across 847,291 successful integrations worldwide."
      />

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Phase tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {protocols.map((proto, i) => (
            <button key={proto.id} onClick={() => setActive(i)}
              className={`font-mono text-xs tracking-widest px-6 py-3 uppercase border transition-all duration-300
                ${active === i
                  ? 'bg-cyan-400 text-[#00050a] border-cyan-400 shadow-[0_0_20px_rgba(0,255,200,0.4)]'
                  : 'border-cyan-900/50 text-cyan-400/50 hover:border-cyan-400/40 hover:text-cyan-400'}`}>
              {proto.id}
            </button>
          ))}
        </div>

        {/* Main phase card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-cyan-900/40 group">
          <div className="relative h-[420px]">
            <CyberImg src={p.img} alt={p.name} className="w-full h-full" />
            <div className="absolute top-4 left-4">
              <div className="font-mono text-[10px] bg-[#00050a]/80 border border-cyan-400/30 px-3 py-1.5 tracking-widest text-cyan-400">
                {p.id}
              </div>
            </div>
            <div className={`absolute top-4 right-4 font-mono text-[10px] px-3 py-1.5 border tracking-widest
              ${p.risk === 'LOW' ? 'text-green-400 border-green-400/40 bg-green-400/10' : 'text-yellow-400 border-yellow-400/40 bg-yellow-400/10'}`}>
              RISK: {p.risk}
            </div>
          </div>
          <div className="bg-[#00080f]/80 border-l border-cyan-900/40 p-10 flex flex-col justify-between">
            <div>
              <div className="font-mono text-[10px] text-cyan-400/40 tracking-widest uppercase mb-3">Active Protocol</div>
              <h2 className="font-['Sora'] text-3xl font-bold text-white mb-2">{p.name}</h2>
              <div className="font-mono text-sm text-cyan-400/50 mb-8">Duration: <span className="text-cyan-300">{p.duration}</span></div>
              <div className="space-y-4">
                {p.steps.map((step, i) => (
                  <div key={i} className="flex gap-4 items-start group/step">
                    <div className="flex-shrink-0 w-6 h-6 border border-cyan-400/30 flex items-center justify-center
                      font-mono text-[10px] text-cyan-400/50 mt-0.5 group-hover/step:border-cyan-400 group-hover/step:text-cyan-300 transition-colors">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <p className="text-sm text-cyan-100/50 leading-relaxed group-hover/step:text-cyan-100/70 transition-colors">{step}</p>
                  </div>
                ))}
              </div>
            </div>
            <Link to="/verify"
              className="mt-8 block text-center font-mono text-sm tracking-widest text-[#00050a] bg-cyan-400
                px-8 py-4 uppercase hover:bg-cyan-300 transition-all duration-300
                hover:shadow-[0_0_40px_rgba(0,255,200,0.5)]">
              Apply for This Protocol →
            </Link>
          </div>
        </div>

        {/* All phases timeline */}
        <div className="mt-20">
          <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase mb-8">// Full Integration Timeline</div>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-cyan-900/60" />
            <div className="space-y-8">
              {protocols.map((proto, i) => (
                <div key={proto.id} className="flex gap-8 items-start pl-14 relative">
                  <div className={`absolute left-0 w-10 h-10 border flex items-center justify-center font-mono text-xs transition-all duration-300
                    ${active === i ? 'border-cyan-400 text-cyan-300 bg-cyan-400/10 shadow-[0_0_15px_rgba(0,255,200,0.3)]' : 'border-cyan-900/60 text-cyan-400/30'}`}>
                    {i + 1}
                  </div>
                  <BentoCard className="flex-1 p-5 cursor-pointer" onClick={() => setActive(i)}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-mono text-[10px] text-cyan-400/40 uppercase tracking-widest mb-1">{proto.id}</div>
                        <div className="font-['Sora'] text-lg font-bold text-white">{proto.name}</div>
                      </div>
                      <div className="font-mono text-xs text-cyan-400/50">{proto.duration}</div>
                    </div>
                  </BentoCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
