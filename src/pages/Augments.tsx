import { useState } from 'react';
import { Link } from 'react-router';
import { PageShell, PageHeader, BentoCard, CyberImg, HudCorner, IMGS } from '../components/shared';

const catalog = [
  {
    id: 'AUG-001', name: 'NeuralBridge X7', category: 'Cognitive', tier: 'APEX',
    price: '₹ 47,00,000', clearance: 'Alpha',
    specs: ['200 GHz bandwidth', 'Sub-0.3ms latency', '2,048 electrode array', 'Quantum error correction'],
    img: IMGS.head,
    desc: 'The flagship cortical bridge. Direct neural-silicon interface with unmatched bandwidth and zero perceptible latency.',
  },
  {
    id: 'AUG-002', name: 'QuantumStore PB', category: 'Memory', tier: 'APEX',
    price: '₹ 31,50,000', clearance: 'Alpha',
    specs: ['847 PB biological memory', 'Quantum encoding', 'Lossless compression', 'Instant recall'],
    img: IMGS.abstract,
    desc: 'Expand biological memory to petabyte scale. Perfect encoding, instant retrieval, zero degradation over time.',
  },
  {
    id: 'AUG-003', name: 'ThreatSense 360', category: 'Perception', tier: 'FIELD',
    price: '₹ 22,00,000', clearance: 'Beta',
    specs: ['360° EM spectrum scan', 'Kinetic threat vector AI', 'Real-time countermeasure', '12ms target lock'],
    img: IMGS.eye,
    desc: 'Full-spectrum environmental threat analysis across electromagnetic, kinetic, and digital attack vectors simultaneously.',
  },
  {
    id: 'AUG-004', name: 'GrapheneDerm v3', category: 'Physical', tier: 'FIELD',
    price: '₹ 18,75,000', clearance: 'Beta',
    specs: ['Graphene lattice dermis', 'Active camouflage skin', 'EMF shielding layer', 'Self-repair nanobots'],
    img: IMGS.robot1,
    desc: 'Next-generation adaptive exoskin with active camouflage and full-spectrum electromagnetic field shielding.',
  },
  {
    id: 'AUG-005', name: 'CombatCalc Engine', category: 'Tactical', tier: 'RESTRICTED',
    price: '₹ 55,00,000', clearance: 'Omega',
    specs: ['99.997% outcome prediction', 'Real-time tactical map', '12-node split cognition', 'Lethal force algorithms'],
    img: IMGS.tactical,
    desc: 'Military-grade combat prediction and distributed tactical cognition engine. Restricted to authorized operators.',
  },
  {
    id: 'AUG-006', name: 'CortexSplit Hub', category: 'Cognitive', tier: 'ADVANCED',
    price: '₹ 29,00,000', clearance: 'Alpha',
    specs: ['12 simultaneous nodes', 'Shared consciousness bus', '0.001ms node sync', 'Remote embodiment'],
    img: IMGS.robot2,
    desc: 'Distribute your consciousness across up to twelve remote nodes. Experience true parallel cognition.',
  },
];

const tiers: Record<string, string> = {
  APEX: 'text-cyan-300 border-cyan-300/40 bg-cyan-300/5',
  FIELD: 'text-green-400 border-green-400/40 bg-green-400/5',
  ADVANCED: 'text-blue-400 border-blue-400/40 bg-blue-400/5',
  RESTRICTED: 'text-red-400 border-red-400/40 bg-red-400/5',
};

const categories = ['All', 'Cognitive', 'Memory', 'Perception', 'Physical', 'Tactical'];

export default function Augments() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<typeof catalog[0] | null>(null);

  const filtered = filter === 'All' ? catalog : catalog.filter(a => a.category === filter);

  return (
    <PageShell>
      <PageHeader
        tag="// Augmentation Catalog — Authorized Access"
        title="Choose Your"
        accent="Evolution."
        sub="Six augmentation packages designed for different operational demands. All units include lifetime support and over-the-air firmware upgrades."
      />

      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`font-mono text-xs tracking-widest px-5 py-2.5 uppercase border transition-all duration-300
                ${filter === cat
                  ? 'bg-cyan-400 text-[#00050a] border-cyan-400'
                  : 'border-cyan-900/50 text-cyan-400/50 hover:border-cyan-400/40 hover:text-cyan-400'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((aug) => (
            <div key={aug.id} onClick={() => setSelected(aug)}
              className="relative border border-cyan-900/40 bg-[#020d12]/80 hover:border-cyan-400/50
                transition-all duration-500 group cursor-pointer overflow-hidden
                hover:shadow-[0_0_40px_rgba(0,255,200,0.08)]">
              <HudCorner pos="tl" /><HudCorner pos="tr" /><HudCorner pos="bl" /><HudCorner pos="br" />
              <div className="relative h-52 overflow-hidden">
                <CyberImg src={aug.img} alt={aug.name} className="w-full h-full" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className={`font-mono text-[9px] px-2.5 py-1 border tracking-widest ${tiers[aug.tier]}`}>
                    {aug.tier}
                  </span>
                </div>
                <div className="absolute top-3 right-3 font-mono text-[9px] text-cyan-400/60 border border-cyan-900/50 bg-[#00050a]/80 px-2 py-1 tracking-widest">
                  {aug.id}
                </div>
              </div>
              <div className="p-6 space-y-3">
                <div className="font-mono text-[10px] text-cyan-400/40 uppercase tracking-widest">{aug.category}</div>
                <h3 className="font-['Sora'] text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">{aug.name}</h3>
                <p className="text-sm text-cyan-100/40 leading-relaxed line-clamp-2">{aug.desc}</p>
                <div className="flex items-center justify-between pt-3 border-t border-cyan-900/30">
                  <div className="font-mono text-xs text-cyan-400/40 uppercase tracking-widest">Clearance: <span className="text-cyan-300">{aug.clearance}</span></div>
                  <div className="font-['Sora'] text-lg font-bold text-cyan-300">{aug.price}</div>
                </div>
                <div className="w-0 h-px bg-cyan-400 group-hover:w-full transition-all duration-500"
                  style={{ boxShadow: '0 0 6px rgba(0,255,200,0.6)' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#00050a]/90 backdrop-blur-md"
          onClick={() => setSelected(null)}>
          <div className="relative max-w-2xl w-full border border-cyan-400/30 bg-[#00080f] overflow-hidden"
            onClick={e => e.stopPropagation()}>
            <HudCorner pos="tl" /><HudCorner pos="tr" /><HudCorner pos="bl" /><HudCorner pos="br" />
            <div className="relative h-56">
              <CyberImg src={selected.img} alt={selected.name} className="w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00080f] via-transparent to-transparent" />
              <button onClick={() => setSelected(null)}
                className="absolute top-4 right-4 font-mono text-xs text-cyan-400/60 border border-cyan-900/50 bg-[#00050a]/80 px-3 py-1.5 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors">
                ✕ CLOSE
              </button>
            </div>
            <div className="p-8 space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-mono text-[10px] text-cyan-400/40 uppercase tracking-widest mb-1">{selected.id} — {selected.category}</div>
                  <h2 className="font-['Sora'] text-3xl font-bold text-white">{selected.name}</h2>
                </div>
                <span className={`font-mono text-[10px] px-3 py-1.5 border tracking-widest ${tiers[selected.tier]}`}>{selected.tier}</span>
              </div>
              <p className="text-sm text-cyan-100/50 leading-relaxed">{selected.desc}</p>
              <div className="grid grid-cols-2 gap-2">
                {selected.specs.map(spec => (
                  <div key={spec} className="flex items-center gap-2 font-mono text-xs text-cyan-400/60">
                    <span className="text-cyan-400">◈</span> {spec}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-cyan-900/30">
                <div>
                  <div className="font-mono text-[10px] text-cyan-400/40 uppercase tracking-widest">Investment</div>
                  <div className="font-['Sora'] text-2xl font-bold text-cyan-300">{selected.price}</div>
                </div>
                <Link to="/verify" onClick={() => setSelected(null)}
                  className="font-mono text-sm tracking-widest text-[#00050a] bg-cyan-400 px-8 py-3 uppercase
                    hover:bg-cyan-300 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,200,0.5)]">
                  Request Access →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
}
