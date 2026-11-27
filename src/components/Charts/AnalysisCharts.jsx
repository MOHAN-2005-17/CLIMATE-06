import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from 'recharts';
import analysisData from '../../data/analysis_results.json';
import locations from '../../data/locations.json';

const COLORS = {
  cyan: '#22d3ee',
  blue: '#3b82f6',
  red: '#ef4444',
  green: '#22c55e',
  yellow: '#eab308',
  purple: '#a855f7',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel rounded-lg p-3 text-xs shadow-xl">
        <p className="text-cyan-400 font-semibold mb-1">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color }}>
            {entry.name}: <span className="font-bold">{entry.value}{typeof entry.value === 'number' && entry.value <= 100 && entry.name?.includes('%') ? '%' : ''}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function MonthlyAlertsChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={analysisData.monthlyAlerts} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1a3158" />
        <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 10 }} />
        <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
        <Bar dataKey="newRoad" name="New Roads" fill={COLORS.red} radius={[2, 2, 0, 0]} />
        <Bar dataKey="possibleChange" name="Possible Change" fill={COLORS.yellow} radius={[2, 2, 0, 0]} />
        <Bar dataKey="noChange" name="No Change" fill={COLORS.green} radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ConfidenceDistChart() {
  const ranges = [
    { range: '60-70%', min: 60, max: 70 },
    { range: '70-80%', min: 70, max: 80 },
    { range: '80-85%', min: 80, max: 85 },
    { range: '85-90%', min: 85, max: 90 },
    { range: '90-95%', min: 90, max: 95 },
    { range: '95-100%', min: 95, max: 101 },
  ];
  const data = ranges.map(({ range, min, max }) => ({
    range,
    count: locations.filter(({ confidence }) => confidence >= min && confidence < max).length,
  }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1a3158" />
        <XAxis dataKey="range" tick={{ fill: '#64748b', fontSize: 10 }} />
        <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="count" name="Locations" fill={COLORS.cyan} radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function StatusPieChart() {
  const data = [
    { name: 'New Road', value: locations.filter(({ status }) => status === 'new_road').length },
    { name: 'Possible Change', value: locations.filter(({ status }) => status === 'possible_change').length },
    { name: 'No Change', value: locations.filter(({ status }) => status === 'no_change').length },
  ];
  const colors = [COLORS.red, COLORS.yellow, COLORS.green];
  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          paddingAngle={3}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={colors[index]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function PerformanceRadarChart() {
  const data = [
    { metric: 'Road F1', value: 82.4 },
    { metric: 'Precision', value: 78.6 },
    { metric: 'Recall', value: 81.1 },
    { metric: 'IoU', value: 76.2 },
    { metric: 'mAP', value: 80.1 },
    { metric: 'Validation', value: 96.3 },
  ];
  return (
    <ResponsiveContainer width="100%" height={220}>
      <RadarChart data={data}>
        <PolarGrid stroke="#1a3158" />
        <PolarAngleAxis dataKey="metric" tick={{ fill: '#64748b', fontSize: 10 }} />
        <Radar name="Benchmarks" dataKey="value" stroke={COLORS.cyan} fill={COLORS.cyan} fillOpacity={0.15} />
        <Tooltip content={<CustomTooltip />} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function ConfidenceLineChart() {
  const data = analysisData.perLocationResults.map(r => ({
    name: r.name.split(' ').slice(0, 2).join(' '),
    confidence: r.changeDetectionAccuracy,
    f1: r.roadExtractionF1,
  }));
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1a3158" />
        <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 9 }} />
        <YAxis domain={[60, 100]} tick={{ fill: '#64748b', fontSize: 10 }} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
        <Line type="monotone" dataKey="confidence" name="Confidence%" stroke={COLORS.cyan} strokeWidth={2} dot={{ fill: COLORS.cyan, r: 3 }} />
        <Line type="monotone" dataKey="f1" name="Road F1%" stroke={COLORS.blue} strokeWidth={2} dot={{ fill: COLORS.blue, r: 3 }} strokeDasharray="4 2" />
      </LineChart>
    </ResponsiveContainer>
  );
}
