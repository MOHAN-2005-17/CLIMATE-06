import { Suspense, lazy } from 'react';
import InfoPanel from '../components/Sidebar/InfoPanel';
import { useAppContext } from '../hooks/useAppContext';
import { Loader2 } from 'lucide-react';

const InteractiveMap = lazy(() => import('../components/Map/InteractiveMap'));

function MapLoader() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-navy-900">
      <div className="text-center">
        <Loader2 size={32} className="text-cyan-400 spinner mx-auto mb-3" />
        <div className="text-sm text-slate-400">Loading map...</div>
      </div>
    </div>
  );
}

export default function LiveMapPage() {
  const { selectedLocation, infoPanelOpen } = useAppContext();

  return (
    <div className="relative w-full h-full overflow-hidden">
      <Suspense fallback={<MapLoader />}>
        <InteractiveMap />
      </Suspense>
    </div>
  );
}
