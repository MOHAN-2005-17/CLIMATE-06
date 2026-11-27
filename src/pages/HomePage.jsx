import { useNavigate } from 'react-router-dom';
import { Map, Satellite, TrendingUp, AlertTriangle, Database, FileText, ArrowRight, Shield, Zap, Globe } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import analysisData from '../data/analysis_results.json';

const benchmarks = analysisData.referenceBenchmarks.metrics;

function StatCard({ icon: Icon, label, value, unit, color }) {
  return (
    <div className="metric-card flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} bg-opacity-10 flex-shrink-0`}>
        <Icon size={22} className={color} />
      </div>
      <div>
        <div className="text-2xl font-bold text-slate-100">{value}<span className="text-sm font-normal text-slate-500 ml-1">{unit}</span></div>
        <div className="text-xs text-slate-500">{label}</div>
      </div>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc, path, navigate }) {
  return (
    <button
      onClick={() => navigate(path)}
      className="glass-panel rounded-xl p-5 text-left hover:border-cyan-500/40 hover:glow-cyan transition-all duration-200 group"
    >
      <Icon size={22} className="text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
      <div className="text-sm font-semibold text-slate-200 mb-1">{title}</div>
      <div className="text-xs text-slate-500 leading-relaxed">{desc}</div>
      <div className="flex items-center gap-1 mt-3 text-xs text-cyan-500 font-medium">
        Open <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
      </div>
    </button>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const { locations, selectLocation } = useAppContext();
  const roadSegmentCount = locations.reduce((total, location) =>
    total + location.existingRoadSegments + location.newRoadSegments, 0);
  const averageConfidence = (locations.reduce((total, location) => total + location.confidence, 0) / locations.length).toFixed(1);

  return (
    <div className="page-container p-6 h-full overflow-y-auto">
      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden mb-6 p-8 border border-cyan-500/20"
        style={{ background: 'linear-gradient(135deg, #050d1a 0%, #0a1628 50%, #0f1f3d 100%)' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-10 w-40 h-40 bg-cyan-500 rounded-full blur-3xl" />
          <div className="absolute bottom-4 left-10 w-28 h-28 bg-blue-600 rounded-full blur-2xl" />
        </div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-full mb-4">
            <Satellite size={14} className="text-cyan-400" />
            <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wide">Final-Year B.Tech Project</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-100 leading-tight mb-3">
            CLIMATE-06
            <span className="block text-cyan-400 text-glow-cyan">Satellite Road Network Monitor</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xl">
            A geospatial demonstration of road-network extraction and new-road change monitoring
            across predefined urban study areas in India.
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => navigate('/map')} className="btn-primary">
              <Map size={16} /> Open Live Map
            </button>
            <button onClick={() => navigate('/dataset')} className="btn-secondary">
              <Database size={16} /> Explore Dataset
            </button>
            <button onClick={() => navigate('/reports')} className="btn-secondary">
              <FileText size={16} /> View Reports
            </button>
          </div>
          <p className="text-xs text-amber-400/70 mt-4 italic">
            ⚠ Demonstration website with illustrative data. Not connected to live satellite feeds.
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard icon={Globe} label="Study Areas" value={locations.length} unit="" color="text-cyan-400" />
        <StatCard icon={TrendingUp} label="Road Segments" value={roadSegmentCount} unit="" color="text-blue-400" />
        <StatCard icon={AlertTriangle} label="New Road Alerts" value={locations.filter((location) => location.status === 'new_road').length} unit="" color="text-red-400" />
        <StatCard icon={Shield} label="Avg Confidence" value={averageConfidence} unit="%" color="text-green-400" />
      </div>

      {/* Reference Benchmarks */}
      <div className="glass-panel rounded-xl p-5 mb-6">
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp size={16} className="text-cyan-400" />
          <span className="text-sm font-semibold text-slate-200">Reference Benchmark Metrics</span>
          <span className="ml-auto text-xs text-amber-400 italic">Poster benchmarks only — not website measurements</span>
        </div>
        <p className="text-xs text-slate-500 mb-4">
          Performance metrics reported in the CLIMATE-06 project poster. These are reference values from the ML model evaluation, not measurements from this demonstration website.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: 'Road Extraction Accuracy', value: benchmarks.roadExtractionAccuracy },
            { label: 'New-Road Precision', value: benchmarks.newRoadPrecision },
            { label: 'New-Road Recall', value: benchmarks.newRoadRecall },
            { label: 'False Alert Rate', value: benchmarks.falseAlertRate, low: true },
            { label: 'Validation Accuracy', value: benchmarks.independentAreaValidation },
          ].map(m => (
            <div key={m.label} className="bg-navy-800/60 rounded-lg p-3 text-center border border-cyan-500/5">
              <div className={`text-2xl font-bold ${m.low ? 'text-green-400' : 'text-cyan-400'}`}>{m.value}%</div>
              <div className="text-xs text-slate-500 mt-1 leading-tight">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features grid */}
      <div className="mb-6">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3">Navigate</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          <FeatureCard icon={Map} title="Live Map" desc="Interactive map with road overlays and location markers" path="/map" navigate={navigate} />
          <FeatureCard icon={Database} title="Dataset Explorer" desc="Browse all 8 predefined demonstration study areas" path="/dataset" navigate={navigate} />
          <FeatureCard icon={Satellite} title="T1/T2 Comparison" desc="Generated study-area illustrations with road-change overlays" path="/comparison" navigate={navigate} />
          <FeatureCard icon={TrendingUp} title="Road Analysis" desc="Road extraction metrics and change visualizations" path="/analysis" navigate={navigate} />
          <FeatureCard icon={AlertTriangle} title="Alerts" desc="Detected road changes with confidence scores" path="/alerts" navigate={navigate} />
          <FeatureCard icon={FileText} title="Reports" desc="GeoJSON downloads and evaluation reports" path="/reports" navigate={navigate} />
        </div>
      </div>

      {/* Study areas */}
      <div>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3">Study Areas — Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {locations.map(loc => (
            <button
              key={loc.id}
              onClick={() => { selectLocation(loc); navigate('/map'); }}
              className="glass-panel rounded-xl p-4 text-left hover:border-cyan-500/30 transition-all duration-200 flex items-center gap-3"
            >
              <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                loc.status === 'new_road' ? 'bg-red-500' :
                loc.status === 'no_change' ? 'bg-green-500' : 'bg-yellow-400'
              }`} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-200 truncate">{loc.name}</div>
                <div className="text-xs text-slate-500">{loc.state} · Conf: {loc.confidence}%</div>
              </div>
              <ArrowRight size={14} className="text-slate-600 flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
