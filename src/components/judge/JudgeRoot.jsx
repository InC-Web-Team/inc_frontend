import { Route, Routes, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { muiTheme } from '../../lib/muiTheme';
import ProtectedRoute from '../../ProtectedRoute';
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import JudgeDashboard from './JudgeDashboard';


const JudgeEvaluate = lazy(() => import("./JudgeEvaluate"));
const JudgeProfile = lazy(() => import("./JudgeProfile"));
const EvaluateConcepts = lazy(() => import("./EvaluateConcepts"));
const EvaluateImpetus = lazy(() => import("./EvaluateImpetus"));

const Judge = () => {
  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <div className="min-h-[80vh] px-4 pb-24 pt-28 sm:px-8">
        <Routes>
          {/* Protected Judge Routes */}
          <Route element={<ProtectedRoute path={"/auth/login"} navigate={"/judge"}/>}>
            <Route path="/" element={<JudgeDashboard />} />
            <Route path="/evaluate" element={<Suspense fallback={<p style={{textAlign: 'center', padding: '150px 0'}}>Loading…</p>}><JudgeEvaluate /></Suspense>} />
            <Route path="/evaluate/impetus/:pid" element={<Suspense fallback={<p style={{textAlign: 'center', padding: '150px 0'}}>Loading…</p>}><EvaluateImpetus /></Suspense>} />
            <Route path="/evaluate/concepts/:pid" element={<Suspense fallback={<p style={{textAlign: 'center', padding: '150px 0'}}>Loading…</p>}><EvaluateConcepts /></Suspense>} />
            <Route path="/profile" element={<Suspense fallback={<p style={{textAlign: 'center', padding: '150px 0'}}>Loading…</p>}><JudgeProfile /></Suspense>} />
          </Route>
          {/* Catch-all for undefined judge routes */}
          <Route path="*" element={<Navigate to="/judge" replace />} />
        </Routes>
      </div>
    </ThemeProvider>
  );
};

export default Judge;
