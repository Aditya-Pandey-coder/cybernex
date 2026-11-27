import { useState, useEffect } from 'react';
import { PageShell, PageHeader, BentoCard, CyberImg, Counter, IMGS } from '../components/shared';

function LiveBar({ label, value, color = 'cyan' }: { label: string; value: number; color?: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(() => setWidth(value), 300); return () => clearTimeout(t); }, [value]);
  const c = color === 'green' ? 'bg-green-400' : color === 'yellow' ? 'bg-yellow-400' : 'bg-cyan-400';
  const glow = color === 'green' ? '0 0 6px rgba(0,255,100,0.7)' : color === 'yellow' ? '0 0 6px rgba(255,200,0,0.7)' : '0 0 6px rgba(0,255,200,0.7)';
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between font-mono text-[10px] tracking-widest uppercase">
        <span className="text-cyan-400/50">{label}</span>
        <span className="text-cyan-300">{value}%</span>
      </div>
      <div className="h-1 bg-cyan-900/30 w-full">
        <div className={`h-full ${c} transition-all duration-1500`} style={{ width: `${width}%`, boxShadow: glow }} />
      </div>
    </div>
  );
}

const systemModules = [
  { name: 'Neural Bridge Core', status: 'ONLINE', load: 72, uptime: '99.9999%', version: 'v7.4.1', color: 'green' },
  { name: 'Quantum Memory Pool', status: 'ONLINE', load: 45, uptime: '99.997%', version: 'v5.2.0', color: 'green' },
  { name: 'Threat Perception Array', status: 'ONLINE', load: 88, uptime: '99.95%', version: 'v3.8.2', color: 'yellow' },
  { name: 'Exoskin Control Layer', status: 'ONLINE', load: 31, uptime: '100%', version: 'v2.1.4', color: 'green' },
  { name: 'Distributed Cognition Hub', status: 'ONLINE', load: 61, uptime: '99.99%', version: 'v4.0.7', color: 'green' },
  { name: 'Combat Calculus Engine', status: 'STANDBY', load: 5, uptime: '99.999%', version: 'v6.3.1', color: 'cyan' },
];

export default function Systems() {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPulse(p => (p + 1) % 100), 80);
    return () => clearInterval(id);
  }, []);

  // Fake waveform data
  const waveform = Array.from({ length: 40 }, (_, i) => 30 + Math.sin(i * 0.5 + pulse * 0.15) * 50 + Math.sin(i * 1.3) * 20);

  return (
    <PageShell>
      <PageHeader
        tag="// System Architecture — Level 7 Clearance"
        title="Core"
        accent="Infrastructure."
        sub="Real-time telemetry across all augmentation subsystems. 847,291 nodes. One unified mesh. Zero single points of failure."
      />

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">

        {/* Live readout grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Global Nodes', v: 847291, s: '', d: 0 },
            { label: 'Sync Accuracy', v: 99.97, s: '%', d: 2 },
            { label: 'Data Throughput', v: 2847, s: ' TB/s', d: 0 },
            { label: 'Avg Latency', v: 0.3, s: 'ms', d: 1 },
          ].map(({ label, v, s, d }) => (
            <BentoCard key={label} className="p-6 text-center">
              <div className="font-['Sora'] text-3xl font-bold text-cyan-300 mb-1"
                style={{ textShadow: '0 0 20px rgba(0,255,200,0.4)' }}>
                <Counter target={v} suffix={s} decimals={d} />
              </div>
              <div className="font-mono text-[9px] text-cyan-400/40 tracking-widest uppercase">{label}</div>
            </BentoCard>
          ))}
        </div>

        {/* Live waveform */}
        <BentoCard className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="font-mono text-[10px] text-cyan-400/40 tracking-widest uppercase mb-1">Neural Signal — Live Feed</div>
              <div className="font-['Sora'] text-xl font-bold text-white">Mesh Activity Monitor</div>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" style={{ boxShadow: '0 0 8px rgba(0,255,100,1)' }} />
              LIVE
            </div>
          </div>
          <div className="flex items-end gap-0.5 h-28">
            {waveform.map((h, i) => (
              <div key={i} className="flex-1 transition-all duration-75"
                style={{
                  height: `${Math.max(4, h)}%`,
                  backgroundColor: `rgba(0,${180 + (h / 100) * 75},${200 + (h / 100) * 55},${0.3 + (h / 100) * 0.7})`,
                  boxShadow: h > 60 ? '0 0 4px rgba(0,255,200,0.5)' : 'none',
                }} />
            ))}
          </div>
          <div className="font-mono text-[9px] text-cyan-400/30 tracking-widest mt-3 uppercase">
            Sampling at 200 GHz — All 847,291 nodes averaged
          </div>
        </BentoCard>

        {/* Module status */}
        <div>
          <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase mb-8">// Module Status</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {systemModules.map((mod) => (
              <BentoCard key={mod.name} className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-['Sora'] text-base font-bold text-white">{mod.name}</div>
                    <div className="font-mono text-[10px] text-cyan-400/40 tracking-widest uppercase mt-1">{mod.version}</div>
                  </div>
                  <div className={`font-mono text-[10px] px-3 py-1 border tracking-widest
                    ${mod.status === 'ONLINE'
                      ? 'text-green-400 border-green-400/30 bg-green-400/5'
                      : 'text-cyan-400 border-cyan-400/30 bg-cyan-400/5'}`}>
                    {mod.status}
                  </div>
                </div>
                <LiveBar label="Load" value={mod.load} color={mod.color} />
                <div className="flex justify-between font-mono text-[10px] text-cyan-400/40 uppercase tracking-widest">
                  <span>Uptime</span><span className="text-green-400">{mod.uptime}</span>
                </div>
              </BentoCard>
            ))}
          </div>
        </div>

        {/* Image + architecture split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-cyan-900/40 group overflow-hidden">
          <div className="relative h-[380px]">
            <CyberImg src={IMGS.circuit} alt="System circuit architecture" className="w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#00050a]/80" />
          </div>
          <div className="bg-[#00080f]/80 border-l border-cyan-900/40 p-10 space-y-6">
            <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase">// Architecture</div>
            <h2 className="font-['Sora'] text-3xl font-bold text-white">
              Distributed.<br /><span className="text-cyan-400">Redundant. Eternal.</span>
            </h2>
            <p className="text-sm text-cyan-100/40 leading-relaxed">
              Triple-redundant mesh topology ensures zero downtime. Even catastrophic node failure across
              an entire continent triggers seamless rerouting within 0.003ms.
            </p>
            {[
              ['Topology', 'Quantum Mesh — Distributed'],
              ['Redundancy', 'Triple-layer failover'],
              ['Encryption', '4096-Q Quantum Key'],
              ['Failover Time', '0.003ms automatic'],
            ].map(([k, v]) => (
              <div key={k as string} className="flex justify-between border-b border-cyan-900/30 pb-3">
                <span className="font-mono text-xs text-cyan-400/40 uppercase tracking-widest">{k}</span>
                <span className="font-mono text-xs text-cyan-300">{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Server image card */}
        <BentoCard className="overflow-hidden group">
          <div className="relative h-[280px]">
            <CyberImg src={IMGS.server} alt="Server infrastructure" className="w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#00050a] via-[#00050a]/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 flex items-end justify-between">
              <div>
                <div className="font-mono text-[10px] text-cyan-400/50 tracking-widest uppercase mb-1">Global Infrastructure</div>
                <div className="font-['Sora'] text-2xl font-bold text-white">182 Data Centers — 47 Nations</div>
              </div>
              <div className="font-mono text-right">
                <div className="text-[10px] text-cyan-400/40 uppercase tracking-widest">Total Capacity</div>
                <div className="text-2xl font-bold text-cyan-300">∞ PB</div>
              </div>
            </div>
          </div>
        </BentoCard>
      </div>
    </PageShell>
  );
}
