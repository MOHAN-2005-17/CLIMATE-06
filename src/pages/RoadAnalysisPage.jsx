import { TrendingUp, BarChart3, Target, AlertTriangle, Info } from 'lucide-react';
import {
  MonthlyAlertsChart,
  ConfidenceDistChart,
  StatusPieChart,
  PerformanceRadarChart,
  ConfidenceLineChart
} from '../components/Charts/AnalysisCharts';
import analysisData from '../data/analysis_results.json';

function ChartCard({ title, subtitle, children }) {
  return (
    <div className="glass-panel rounded-xl p-4">
      <div className="mb-1">
        <h3 className="text-sm font-semibold text-slate-200">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function MetricBar({ label, value, max = 100, color = 'cyan' }) {
  const colorMap = { cyan: 'from-cyan-500 to-blue-500', green: 'from-green-500 to-emerald-400', red: 'from-red-500 to-orange-400', yellow: 'from-yellow-400 to-orange-400' };
  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-400">{label}</span>
        <span className="text-cyan-400 font-bold">{value}%</span>
      </div>
      <div className="h-2 bg-navy-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colorMap[color]} transition-all duration-700`}
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default function RoadAnalysisPage() {
  const benchmarks = analysisData.referenceBenchmarks.metrics;
  const summary = analysisData.demonstrationSummary;
  const perLoc = analysisData.perLocationResults;

  return (
    <div className="page-container p-6 h-full overflow-y-auto page-enter">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-slate-100 mb-1">Road Analysis</h1>
        <p className="text-sm text-slate-500">
          Road extraction and change detection metrics.
          <span className="ml-1 text-amber-400 italic">
            Reference benchmarks are from the project poster, not website measurements.
          </span>
        </p>
      </div>

      {/* Warning banner */}
      <div className="flex items-start gap-2 bg-amber-900/20 border border-amber-500/20 rounded-xl p-3 mb-5 text-xs text-amber-400">
        <Info size={14} className="flex-shrink-0 mt-0.5" />
        <span>
          All performance metrics shown below are <strong>illustrative demonstration values</strong> or 
          <strong> reference benchmarks from the CLIMATE-06 project poster</strong>. 
          They are not live satellite-based measurements from this website.
        </span>
      </div>

      {/* Reference Benchmarks */}
      <div className="glass-panel rounded-xl p-5 mb-5">
        <div className="flex items-center gap-2 mb-4">
          <Target size={16} className="text-cyan-400" />
          <span className="text-sm font-semibold text-slate-200">Reference Benchmark Metrics</span>
          <span className="ml-auto text-xs text-amber-400 italic">Poster benchmarks only</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="text-xs text-slate-500 uppercase tracking-wide mb-3">Road Extraction</div>
            <MetricBar label="Road Extraction Accuracy" value={benchmarks.roadExtractionAccuracy} color="cyan" />
            <MetricBar label="F1 Score" value={benchmarks.f1Score} color="cyan" />
            <MetricBar label="Mean IoU" value={benchmarks.iou} color="cyan" />
            <MetricBar label="Mean Average Precision" value={benchmarks.meanAveragePrecision} color="cyan" />
          </div>
          <div>
            <div className="text-xs text-slate-500 uppercase tracking-wide mb-3">Change Detection</div>
            <MetricBar label="New-Road Precision" value={benchmarks.newRoadPrecision} color="green" />
            <MetricBar label="New-Road Recall" value={benchmarks.newRoadRecall} color="green" />
            <MetricBar label="Validation Accuracy" value={benchmarks.independentAreaValidation} color="green" />
            <MetricBar label="False Alert Rate" value={benchmarks.falseAlertRate} max={20} color="red" />
          </div>
        </div>
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-5">
        <ChartCard title="Monthly Detection Alerts" subtitle="Illustrative demo data · Jan–Nov 2024">
          <MonthlyAlertsChart />
        </ChartCard>
        <ChartCard title="Detection Status Distribution" subtitle="Across 8 study areas">
          <StatusPieChart />
        </ChartCard>
        <ChartCard title="Confidence Distribution" subtitle="Study area confidence ranges">
          <ConfidenceDistChart />
        </ChartCard>
        <ChartCard title="Performance Radar" subtitle="Benchmark reference metrics">
          <PerformanceRadarChart />
        </ChartCard>
        <div className="md:col-span-2 xl:col-span-2">
          <ChartCard title="Per-Location Confidence & F1" subtitle="Illustrative demo accuracy per study area">
            <ConfidenceLineChart />
          </ChartCard>
        </div>
      </div>

      {/* Per-location table */}
      <div className="glass-panel rounded-xl p-4 overflow-x-auto">
        <div className="text-sm font-semibold text-slate-200 mb-3">Per-Location Results (Illustrative)</div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-cyan-500/10">
              <th className="text-left text-slate-500 pb-2 font-medium">Location</th>
              <th className="text-right text-slate-500 pb-2 font-medium">Road F1</th>
              <th className="text-right text-slate-500 pb-2 font-medium">Change Acc.</th>
              <th className="text-right text-slate-500 pb-2 font-medium">Precision</th>
              <th className="text-right text-slate-500 pb-2 font-medium">Recall</th>
              <th className="text-right text-slate-500 pb-2 font-medium">IoU</th>
              <th className="text-right text-slate-500 pb-2 font-medium">Time (s)</th>
            </tr>
          </thead>
          <tbody>
            {perLoc.map(r => (
              <tr key={r.locationId} className="border-b border-cyan-500/5 hover:bg-navy-800/40 transition-colors">
                <td className="py-2 text-slate-300 font-medium pr-4">{r.name}</td>
                <td className="py-2 text-right text-cyan-400">{r.roadExtractionF1}%</td>
                <td className="py-2 text-right text-green-400">{r.changeDetectionAccuracy}%</td>
                <td className="py-2 text-right text-slate-300">{r.precision}%</td>
                <td className="py-2 text-right text-slate-300">{r.recall}%</td>
                <td className="py-2 text-right text-slate-300">{r.iou}%</td>
                <td className="py-2 text-right text-slate-400">{r.processingTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-slate-600 italic mt-3">⚠ All values are illustrative demonstration data.</p>
      </div>
    </div>
  );
}
