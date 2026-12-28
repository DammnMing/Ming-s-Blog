import { lazy, Suspense, type ReactNode } from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout.js";
import { PersonaProvider } from "./components/PersonaContext.js";
import { RequireAuth } from "./components/RequireAuth.js";
import { Landing } from "./pages/Landing.js";
const Login = lazy(() => import("./pages/Login.js").then((module) => ({ default: module.Login })));
const Register = lazy(() => import("./pages/Register.js").then((module) => ({ default: module.Register })));
const AppHome = lazy(() => import("./pages/AppHome.js").then((module) => ({ default: module.AppHome })));
const ResumeEditor = lazy(() => import("./pages/ResumeEditor.js").then((module) => ({ default: module.ResumeEditor })));
const Settings = lazy(() => import("./pages/Settings.js").then((module) => ({ default: module.Settings })));
const Admin = lazy(() => import("./pages/Admin.js").then((module) => ({ default: module.Admin })));
const PublicResume = lazy(() => import("./pages/PublicResume.js").then((module) => ({ default: module.PublicResume })));
const ShowcasePortfolio = lazy(() => import("./pages/ShowcasePortfolio.js").then((module) => ({ default: module.ShowcasePortfolio })));
const ShowcaseResume = lazy(() => import("./pages/ShowcaseResume.js").then((module) => ({ default: module.ShowcaseResume })));
const NotFound = lazy(() => import("./pages/NotFound.js").then((module) => ({ default: module.NotFound })));

function DeferredPage({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={<div className="min-h-[35vh] flex items-center justify-center text-sm opacity-70" role="status">页面加载中…</div>}
    >
      {children}
    </Suspense>
  );
}

export function App() {
  return (
    <PersonaProvider>
      <Routes>
        {/* 公共分享页：独立布局（无站内导航） */}
        <Route path="/r/:slug" element={<DeferredPage><PublicResume /></DeferredPage>} />
        <Route element={<Layout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/resume" element={<DeferredPage><ShowcaseResume /></DeferredPage>} />
          <Route path="/portfolio" element={<DeferredPage><ShowcasePortfolio /></DeferredPage>} />
          <Route path="/login" element={<DeferredPage><Login /></DeferredPage>} />
          <Route path="/register" element={<DeferredPage><Register /></DeferredPage>} />
          <Route
            path="/app"
            element={
              <RequireAuth>
                <DeferredPage><AppHome /></DeferredPage>
              </RequireAuth>
            }
          />
          <Route
            path="/app/resumes/:id/edit"
            element={
              <RequireAuth>
                <DeferredPage><ResumeEditor /></DeferredPage>
              </RequireAuth>
            }
          />
          <Route
            path="/app/settings"
            element={
              <RequireAuth>
                <DeferredPage><Settings /></DeferredPage>
              </RequireAuth>
            }
          />
          <Route
            path="/admin"
            element={
              <RequireAuth>
                <DeferredPage><Admin /></DeferredPage>
              </RequireAuth>
            }
          />
          <Route path="*" element={<DeferredPage><NotFound /></DeferredPage>} />
        </Route>
      </Routes>
    </PersonaProvider>
  );
}
