import { Download, FileText, ExternalLink, Info, CheckCircle, BarChart3 } from 'lucide-react';
import analysisData from '../data/analysis_results.json';
import roadNetworks from '../data/road_networks.json';
import roadChanges from '../data/road_changes.json';
import locations from '../data/locations.json';

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function DownloadCard({ icon: Icon, title, desc, format, size, onDownload, color = 'cyan' }) {
  const colorMap = {
    cyan: 'border-cyan-500/30 hover:border-cyan-500/50',
    green: 'border-green-500/30 hover:border-green-500/50',
    blue: 'border-blue-500/30 hover:border-blue-500/50',
  };
  return (
    <div className={`glass-panel rounded-xl p-4 border ${colorMap[color]} transition-all`}>
      <div className="flex items-start gap-3 mb-3">
        <Icon size={18} className="text-cyan-400 flex-shrink-0 mt-0.5" />
        <div>
          <div className="text-sm font-semibold text-slate-200">{title}</div>
          <div className="text-xs text-slate-500 mt-0.5">{desc}</div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="px-1.5 py-0.5 bg-navy-800 rounded text-cyan-400 font-mono">{format}</span>
          <span>{size}</span>
        </div>
        <button
          onClick={onDownload}
          className="btn-primary text-xs py-1.5"
        >
          <Download size={12} />
          Download
        </button>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const benchmarks = analysisData.referenceBenchmarks.metrics;
  const summary = analysisData.demonstrationSummary;

  return (
    <div className="page-container p-6 h-full overflow-y-auto page-enter">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-slate-100 mb-1 flex items-center gap-2">
          <FileText size={20} className="text-cyan-400" />
          Reports & Downloads
        </h1>
        <p className="text-sm text-slate-500">
          Download GeoJSON datasets and view evaluation reports for the CLIMATE-06 demonstration.
        </p>
      </div>

      {/* Warning */}
      <div className="flex items-start gap-2 bg-amber-900/20 border border-amber-500/20 rounded-xl p-3 mb-5 text-xs text-amber-400">
        <Info size={14} className="flex-shrink-0 mt-0.5" />
        <span>
          All downloaded files contain <strong>illustrative demonstration data</strong> generated for the CLIMATE-06 B.Tech project website.
          They are not actual satellite-based detections.
        </span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Downloads */}
        <div>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3">GeoJSON Downloads</h2>
          <div className="space-y-3">
            <DownloadCard
              icon={FileText}
              title="Road Networks GeoJSON"
              desc="All existing and new road segments across 8 study areas"
              format="GeoJSON"
              size="~24 KB"
              color="cyan"
              onDownload={() => downloadJSON(roadNetworks, 'climate06_road_networks.geojson')}
            />
            <DownloadCard
              icon={FileText}
              title="Road Changes GeoJSON"
              desc="Change polygons marking detected road construction areas"
              format="GeoJSON"
              size="~8 KB"
              color="green"
              onDownload={() => downloadJSON(roadChanges, 'climate06_road_changes.geojson')}
            />
            <DownloadCard
              icon={FileText}
              title="Study Area Locations"
              desc="All 8 predefined study areas with metadata"
              format="JSON"
              size="~6 KB"
              color="blue"
              onDownload={() => downloadJSON(locations, 'climate06_locations.json')}
            />
            <DownloadCard
              icon={BarChart3}
              title="Analysis Results"
              desc="Illustrative metrics and reference benchmarks"
              format="JSON"
              size="~5 KB"
              color="cyan"
              onDownload={() => downloadJSON(analysisData, 'climate06_analysis_results.json')}
            />
          </div>
        </div>

        {/* Report */}
        <div>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3">Evaluation Report</h2>
          <div className="glass-panel rounded-xl p-5">
            <div className="text-sm font-bold text-slate-100 mb-1">CLIMATE-06 — Project Summary Report</div>
            <div className="text-xs text-slate-500 mb-4">Satellite Imagery Road Network Extraction & New-Road Change Detection</div>

            <div className="space-y-3 mb-4">
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Summary Statistics</div>
              {[
                ['Total Study Areas', summary.totalStudyAreas],
                ['Total Road Segments', summary.totalRoadSegments],
                ['New Road Alerts', summary.newRoadAlerts],
                ['Possible Change Alerts', summary.possibleChangeAlerts],
                ['No-Change Areas', summary.noChangeAreas],
                ['Average Confidence', `${summary.averageConfidence}%`],
                ['Total Road Length', `${summary.totalRoadLength} km`],
                ['New Road Length', `${summary.newRoadLengthKm} km`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-xs border-b border-cyan-500/5 pb-2">
                  <span className="text-slate-500">{k}</span>
                  <span className="text-slate-200 font-medium">{v}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 mb-4">
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Reference Benchmarks</div>
              <p className="text-xs text-amber-400 italic">From project poster — not website measurements</p>
              {[
                ['Road Extraction Accuracy', `${benchmarks.roadExtractionAccuracy}%`],
                ['New-Road Precision', `${benchmarks.newRoadPrecision}%`],
                ['New-Road Recall', `${benchmarks.newRoadRecall}%`],
                ['False Alert Rate', `${benchmarks.falseAlertRate}%`],
                ['Validation Accuracy', `${benchmarks.independentAreaValidation}%`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-xs border-b border-cyan-500/5 pb-2">
                  <span className="text-slate-500">{k}</span>
                  <span className="text-cyan-400 font-bold">{v}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => downloadJSON({ ...analysisData, locations, roadSummary: summary }, 'climate06_full_report.json')}
              className="w-full btn-primary justify-center text-sm"
            >
              <Download size={14} /> Download Full Report (JSON)
            </button>
          </div>

          {/* System info */}
          <div className="glass-panel rounded-xl p-4 mt-3">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">System Information</div>
            {[
              ['Platform', 'CLIMATE-06 Demo v1.0.0'],
              ['Map Provider', 'OpenStreetMap + Esri World Imagery'],
              ['Road Visualization', 'Leaflet GeoJSON'],
              ['Analysis Mode', 'Demonstration (Illustrative)'],
              ['Generated', '2024-11-27'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-xs mb-2">
                <span className="text-slate-500">{k}</span>
                <span className="text-slate-300">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

