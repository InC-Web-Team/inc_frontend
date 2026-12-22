import { Suspense, lazy, useCallback, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { About, Navbar, Sponsors } from "./components";
import Hero from "./components/HeroParallax";
import Events from "./components/Events";
import Notification from "./components/Modal";
import RegisterHome from "./components/RegisterHome";
import Domains from "./components/Domains";
import AnimatedCounter from "./components/AnimatedCounter";
import { ToastContainer, Zoom } from "react-toastify";
import PageNotFound from "./components/PageNotFound";
import Footer from "./components/footer";
import AdminLogin from "./components/admin/AdminLogin";

import Preloader from "./components/Preloader";

// Loaded on demand, so visitors to the home page do not download the forms and dashboards
const Register = lazy(() => import("./components/Register.jsx"));
const Committee = lazy(() => import("./components/committee"));
const EventDetails = lazy(() => import("./components/EventDetails"));
const Admin = lazy(() => import("./components/admin/AdminRoot"));
const JudgeRegister = lazy(() => import("./components/forms/JudgeRegister"));
const Judge = lazy(() => import("./components/judge/JudgeRoot"));
const GenerateSynopsis = lazy(() => import("./components/GenerateSynopsis"));
const AdminViewAllocations = lazy(() => import("./components/admin/AdminViewAllocation.jsx"));
const ProjectJudgesAllocation = lazy(() => import("./components/admin/ProjectJudgeAllocation.jsx"));
const AnalyticsDashboard = lazy(() => import("./components/admin/AnalyticsDashboard.jsx"));
const AdminReallocate = lazy(() => import("./components/admin/ProjectReallocate.jsx"));
const Attendance = lazy(() => import("./components/admin/Attendance.jsx"));

const PageLoading = () => (
  <p role="status" className="grid min-h-[75vh] place-items-center text-lg text-slate-300">Loading…</p>
);

const App = () => {
  // The introduction plays once per visit, and only on the home page
  const [loading, setLoading] = useState(
    () => window.location.pathname === "/" && !window.sessionStorage.getItem("introSeen")
  );
  const location = useLocation();

  const finishIntro = useCallback(() => {
    window.sessionStorage.setItem("introSeen", "1");
    setLoading(false);
  }, []);

  return (
    <>
      {loading && <Preloader onFinish={finishIntro} />}

      {/* Render the main website AFTER preloader finishes */}
      {!loading && (
        <>
          <ToastContainer
            position="top-right"
            autoClose={4000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            transition={Zoom}
          />

          <Navbar />

          <div className="relative z-0 bg-primary min-h-full" key={location.pathname}>
            <main>
            <Suspense fallback={<PageLoading />}>
            <Routes>
              {/* PUBLIC ROUTES */}
              <Route
                key="home"
                path="/"
                element={
                  <>
                    <Hero key="hero-component" />
                    <About />
                    <Events key="events-component" />
                    <Domains />
                    <AnimatedCounter />
                    <Sponsors />
                    <Notification />
                  </>
                }
              />

              <Route path="/register" element={<RegisterHome />} />
              <Route path="/admin/view/allocation" element={<AdminViewAllocations />} />
              <Route path="/admin/view/project-judge" element={<ProjectJudgesAllocation />} />
              <Route path="/admin/view/analytics" element={<AnalyticsDashboard />} />
              <Route path="/admin/reallocate" element={<AdminReallocate />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route
                path="/register/judge/:event_name"
                element={<JudgeRegister />}
              />

              <Route
                path="/register/:event"
                element={<Register />}
              />

              <Route
                path="/events/:id"
                element={<EventDetails />}
              />

              <Route
                path="/committee/:id"
                element={<Committee />}
              />

              <Route
                path="/generate-synopsis/:event_name"
                element={<GenerateSynopsis />}
              />

              {/* ADMIN ROUTES */}
              <Route path="/auth/login" element={<AdminLogin />} />
              <Route path="/admin/*" element={<Admin />} />

              {/* JUDGE ROUTES */}
              <Route path="/judge/*" element={<Judge />} />

              {/* 404 */}
              <Route path="*" element={<PageNotFound />} />
            </Routes>
            </Suspense>
            </main>

            <Footer />
          </div>
        </>
      )}
    </>
  );
};

export default App;
