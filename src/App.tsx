import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";

const HomePage = lazy(() => import("./pages/Home/HomePage"));
const RoadmapPage = lazy(() => import("./pages/Roadmap/RoadmapPage"));
const TopicPage = lazy(() => import("./pages/Topic/TopicPage"));
const ProblemsPage = lazy(() => import("./pages/Problems/ProblemsPage"));
const ProblemDetailPage = lazy(() => import("./pages/ProblemDetail/ProblemDetailPage"));
const PatternsPage = lazy(() => import("./pages/Patterns/PatternsPage"));
const PatternDetailPage = lazy(() => import("./pages/PatternDetail/PatternDetailPage"));
const VisualizersPage = lazy(() => import("./pages/Visualizers/VisualizersPage"));
const VisualizerDetailPage = lazy(() => import("./pages/Visualizers/VisualizerDetailPage"));
const DashboardPage = lazy(() => import("./pages/Dashboard/DashboardPage"));
const NotFoundPage = lazy(() => import("./pages/NotFound/NotFoundPage"));

function PageFallback() {
  return (
    <div className="container-page py-16 text-sm" style={{ color: "var(--fg-muted)" }}>
      Loading...
    </div>
  );
}

export function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/roadmap" element={<RoadmapPage />} />
            <Route path="/topics/:slug" element={<TopicPage />} />
            <Route path="/problems" element={<ProblemsPage />} />
            <Route path="/problems/:slug" element={<ProblemDetailPage />} />
            <Route path="/patterns" element={<PatternsPage />} />
            <Route path="/patterns/:slug" element={<PatternDetailPage />} />
            <Route path="/visualizers" element={<VisualizersPage />} />
            <Route path="/visualizers/:slug" element={<VisualizerDetailPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
