import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import { AppProvider } from './hooks/useAppContext';

const HomePage = lazy(() => import('./pages/HomePage'));
const LiveMapPage = lazy(() => import('./pages/LiveMapPage'));
const DatasetExplorerPage = lazy(() => import('./pages/DatasetExplorerPage'));
const TemporalComparisonPage = lazy(() => import('./pages/TemporalComparisonPage'));
const RoadAnalysisPage = lazy(() => import('./pages/RoadAnalysisPage'));
const AlertsPage = lazy(() => import('./pages/AlertsPage'));
const ReportsPage = lazy(() => import('./pages/ReportsPage'));

function PageLoader() {
  return (
    <div className="flex h-full items-center justify-center text-sm text-cyan-400" role="status">
      Loading page…
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppLayout>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/map" element={<LiveMapPage />} />
              <Route path="/dataset" element={<DatasetExplorerPage />} />
              <Route path="/comparison" element={<TemporalComparisonPage />} />
              <Route path="/analysis" element={<RoadAnalysisPage />} />
              <Route path="/alerts" element={<AlertsPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AppLayout>
      </Router>
    </AppProvider>
  );
}

export default App;
