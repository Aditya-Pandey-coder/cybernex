import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { PageShell, PageHeader, BentoCard, CyberImg, IMGS } from '../components/shared';

const missions = [
  { id: 'MX-741', name: 'Operation NIGHTFALL', location: 'Mumbai, IN', status: 'ACTIVE', operatorCount: 12, threat: 'HIGH', progress: 68 },
  { id: 'MX-739', name: 'Operation CHROMATIC', location: 'Dubai, UAE', status: 'ACTIVE', operatorCount: 7, threat: 'MODERATE', progress: 91 },
  { id: 'MX-736', name: 'Operation SILENT MESH', location: 'Singapore, SG', status: 'STANDBY', operatorCount: 3, threat: 'LOW', progress: 15 },
  { id: 'MX-730', name: 'Operation VERTEX', location: 'Berlin, DE', status: 'COMPLETE', operatorCount: 18, threat: 'LOW', progress: 100 },
];

const operators = [
  { id: 'CX-7741', callsign: 'PHANTOM', location: 'Mumbai', sync: 99.9, status: 'DEPLOYED', aug: 'NeuralBridge X7' },
  { id: 'CX-7702', callsign: 'VECTOR', location: 'Dubai', sync: 98.7, status: 'DEPLOYED', aug: 'CombatCalc Engine' },
  { id: 'CX-7688', callsign: 'CIPHER', location: 'Singapore', sync: 99.97, status: 'STANDBY', aug: 'QuantumStore PB' },
  { id: 'CX-7650', callsign: 'NEXUS', location: 'Berlin', sync: 99.3, status: 'RECALLED', aug: 'ThreatSense 360' },
  { id: 'CX-7621', callsign: 'ORISON', location: 'London', sync: 97.8, status: 'STANDBY', aug: 'GrapheneDerm v3' },
];

const statusColor: Record<string, string> = {
  ACTIVE: 'text-cyan-300 border-cyan-300/40 bg-cyan-300/5',
  STANDBY: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/5',
  COMPLETE: 'text-green-400 border-green-400/30 bg-green-400/5',
  DEPLOYED: 'text-cyan-300 border-cyan-300/30',
  RECALLED: 'text-red-400 border-red-400/30',
};
const threatColor: Record<string, string> = {
  HIGH: 'text-red-400', MODERATE: 'text-yellow-400', LOW: 'text-green-400',
};

export default function FieldOps() {
  const [tick, setTick] = useState(0);
  useEffect(() => { const id = setInterval(() => setTick(t => t + 1), 2000); return () => clearInterval(id); }, []);

  const time = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';

  return (
    <PageShell>
      <PageHeader
        tag="// Field Operations Command — Live"
        title="Global"
        accent="Command Grid."
        sub="Real-time mission telemetry and operator status across all active theatres. 47 nations. Continuous coverage."
      />

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">

        {/* Live clock + stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Missions', v: '4', glow: true },
            { label: 'Operators Deployed', v: '19', glow: false },
            { label: 'Threat Incidents', v: '0', glow: false },
            { label: 'System Time', v: time.slice(11, 19), glow: true },
          ].map(({ label, v, glow }) => (
            <BentoCard key={label} className="p-5 text-center">
              <div className={`font-mono text-2xl font-bold mb-1 ${glow ? 'text-cyan-300' : 'text-white'}`}
                style={glow ? { textShadow: '0 0 15px rgba(0,255,200,0.5)' } : {}}>
                {v}
              </div>
              <div className="font-mono text-[9px] text-cyan-400/40 tracking-widest uppercase">{label}</div>
            </BentoCard>
          ))}
        </div>

        {/* Tactical image banner */}
        <BentoCard className="overflow-hidden group">
          <div className="relative h-[260px]">
            <CyberImg src={IMGS.tactical} alt="Global field operations" className="w-full h-full" overlay={false} />
            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,10,15,0.6)', mixBlendMode: 'multiply' }} />
            <div className="absolute inset-0 mix-blend-color" style={{ backgroundColor: 'rgba(0,180,160,0.2)' }} />
            <div className="absolute inset-0"
              style={{ backgroundImage: 'repeating-linear-gradient(0deg,rgba(0,0,0,0.12) 0px,rgba(0,0,0,0.12) 1px,transparent 1px,transparent 3px)' }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="font-mono text-[10px] text-cyan-400/50 tracking-[0.5em] uppercase mb-2">// Global Theater</div>
                <div className="font-['Sora'] text-4xl font-bold text-white">
                  <span className="text-cyan-400">47</span> Active Nations
                </div>
              </div>
            </div>
            {/* Animated crosshair dots */}
            {[
              { top: '28%', left: '22%' }, { top: '42%', left: '48%' },
              { top: '35%', left: '72%' }, { top: '55%', left: '61%' }, { top: '30%', left: '85%' },
            ].map((pos, i) => (
              <div key={i} className="absolute" style={pos}>
                <div className="relative w-3 h-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{ boxShadow: '0 0 8px rgba(0,255,200,1)', animationDelay: `${i * 0.4}s` }} />
                  <div className="absolute inset-0 rounded-full border border-cyan-400/50 animate-ping" />
                </div>
              </div>
            ))}
          </div>
        </BentoCard>

        {/* Active missions */}
        <div>
          <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase mb-6">// Active Mission Log</div>
          <div className="space-y-3">
            {missions.map((m) => (
              <BentoCard key={m.id} className="p-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-5">
                    <div className="font-mono text-[10px] text-cyan-400/30 tracking-widest">{m.id}</div>
                    <div>
                      <div className="font-['Sora'] font-bold text-white">{m.name}</div>
                      <div className="font-mono text-[10px] text-cyan-400/40 tracking-widest uppercase mt-0.5">
                        {m.location} — {m.operatorCount} operators
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`font-mono text-[10px] tracking-widest uppercase ${threatColor[m.threat]}`}>
                      ● {m.threat}
                    </span>
                    <span className={`font-mono text-[10px] px-3 py-1 border tracking-widest ${statusColor[m.status]}`}>
                      {m.status}
                    </span>
                    <div className="w-24">
                      <div className="h-px bg-cyan-900/40">
                        <div className="h-full bg-cyan-400 transition-all duration-1000"
                          style={{ width: `${m.progress}%`, boxShadow: '0 0 4px rgba(0,255,200,0.6)' }} />
                      </div>
                      <div className="font-mono text-[9px] text-cyan-400/40 mt-1 tracking-widest">{m.progress}%</div>
                    </div>
                  </div>
                </div>
              </BentoCard>
            ))}
          </div>
        </div>

        {/* Operator roster */}
        <div>
          <div className="font-mono text-[10px] text-cyan-400/40 tracking-[0.5em] uppercase mb-6">// Operator Roster</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {operators.map((op) => (
              <BentoCard key={op.id} className="p-5 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-mono text-lg font-bold text-cyan-300" style={{ textShadow: '0 0 12px rgba(0,255,200,0.5)' }}>
                      {op.callsign}
                    </div>
                    <div className="font-mono text-[10px] text-cyan-400/40 tracking-widest">{op.id}</div>
                  </div>
                  <span className={`font-mono text-[9px] px-2.5 py-1 border tracking-widest ${statusColor[op.status]}`}>{op.status}</span>
                </div>
                <div className="space-y-1.5 font-mono text-[10px] text-cyan-400/40 uppercase tracking-widest">
                  <div className="flex justify-between"><span>Location</span><span className="text-cyan-300">{op.location}</span></div>
                  <div className="flex justify-between"><span>Sync</span><span className="text-green-400">{op.sync}%</span></div>
                  <div className="flex justify-between"><span>Primary Aug</span><span className="text-cyan-300 normal-case">{op.aug}</span></div>
                </div>
              </BentoCard>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-8">
          <Link to="/verify"
            className="relative overflow-hidden font-mono text-sm tracking-widest text-[#00050a] bg-cyan-400
              px-10 py-4 uppercase hover:bg-cyan-300 transition-all duration-300 inline-block
              hover:shadow-[0_0_50px_rgba(0,255,200,0.5)]">
            Deploy — Request Operator Profile →
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
