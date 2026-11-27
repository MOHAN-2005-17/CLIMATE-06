import roadNetworks from '../../data/road_networks.json';

const width = 900;
const height = 560;

function randomGenerator(seed) {
  let value = 0;
  for (let index = 0; index < seed.length; index += 1) {
    value = (value * 31 + seed.charCodeAt(index)) >>> 0;
  }
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function project([longitude, latitude], bounds) {
  const [west, south, east, north] = bounds;
  return [
    ((longitude - west) / (east - west)) * width,
    ((north - latitude) / (north - south)) * height,
  ];
}

export default function IllustrativeSatelliteImage({ location, period, showRoads, zoom = 1 }) {
  const bounds = location.studyAreaBbox;
  const random = randomGenerator(location.id);
  const blocks = Array.from({ length: 68 }, (_, index) => {
    const blockWidth = 18 + random() * 78;
    const blockHeight = 12 + random() * 45;
    return {
      id: index,
      x: random() * width,
      y: random() * height,
      width: blockWidth,
      height: blockHeight,
      opacity: 0.12 + random() * 0.28,
      color: random() > 0.52 ? '#b5aa75' : '#203e35',
      rotation: (random() - 0.5) * 18,
    };
  });
  const features = roadNetworks.features.filter((feature) =>
    feature.properties.locationId === location.id &&
    (period === 't2' || feature.properties.roadType === 'existing')
  );

  return (
    <svg
      className="comparison-image"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Generated illustrative ${period === 't1' ? 'historical' : 'recent'} view for ${location.name}; not satellite imagery`}
      style={{ transform: `scale(${zoom})` }}
    >
      <defs>
        <linearGradient id={`terrain-${location.id}`} x2="1" y2="1">
          <stop offset="0%" stopColor="#354b3a" />
          <stop offset="48%" stopColor="#1c352e" />
          <stop offset="100%" stopColor="#566043" />
        </linearGradient>
        <pattern id={`grain-${location.id}`} width="31" height="31" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="8" r="1.5" fill="#d2c28a" opacity=".16" />
          <circle cx="23" cy="19" r="1" fill="#d2c28a" opacity=".13" />
          <path d="M2 28 14 23" stroke="#101c1b" strokeWidth="2" opacity=".22" />
        </pattern>
      </defs>
      <rect width={width} height={height} fill={`url(#terrain-${location.id})`} />
      {blocks.map((block) => (
        <rect
          key={block.id}
          x={block.x}
          y={block.y}
          width={block.width}
          height={block.height}
          rx="4"
          fill={block.color}
          opacity={block.opacity}
          transform={`rotate(${block.rotation} ${block.x} ${block.y})`}
        />
      ))}
      <path d="M-30 440 C140 370 204 390 330 292 S570 184 938 140" fill="none" stroke="#171e1d" strokeWidth="21" opacity=".62" />
      <path d="M-30 440 C140 370 204 390 330 292 S570 184 938 140" fill="none" stroke="#b09b71" strokeWidth="8" opacity=".76" />
      <path d="M102 590 C202 422 298 360 425 336 S645 311 842 -32" fill="none" stroke="#17201d" strokeWidth="12" opacity=".7" />
      <path d="M102 590 C202 422 298 360 425 336 S645 311 842 -32" fill="none" stroke="#827b5c" strokeWidth="4" opacity=".75" />
      <rect width={width} height={height} fill={`url(#grain-${location.id})`} />
      {showRoads && features.map((feature) => {
        const points = feature.geometry.coordinates.map((coordinate) => project(coordinate, bounds));
        const path = points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
        const isNew = feature.properties.roadType === 'new';
        const roadColor = feature.properties.alertStatus === 'possible_change'
          ? '#facc15'
          : isNew ? '#ff4d55' : '#42e28d';
        return (
          <g key={feature.id}>
            <path d={path} fill="none" stroke="#0a1111" strokeWidth={isNew ? 12 : 9} strokeLinecap="round" strokeLinejoin="round" opacity=".8" />
            <path
              d={path}
              fill="none"
              stroke={roadColor}
              strokeWidth={isNew ? 5 : 3.5}
              strokeDasharray={isNew ? '10 7' : undefined}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      })}
      <g transform={`translate(${width - 166} 22)`}>
        <rect width="144" height="29" rx="8" fill="#07111be8" />
        <circle cx="14" cy="14" r="4" fill="#39d9ef" />
        <text x="25" y="18" fill="#d7e5ea" fontSize="11" fontFamily="Arial, sans-serif">GENERATED ILLUSTRATION</text>
      </g>
      <rect x="1" y="1" width={width - 2} height={height - 2} fill="none" stroke="#b8d7ce" strokeOpacity=".17" />
    </svg>
  );
}
