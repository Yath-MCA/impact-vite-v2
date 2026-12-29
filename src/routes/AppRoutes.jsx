import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import RoleGuard from './RoleGuard';
import { landingPageConfig } from '../pages/landing/page.config';
import { loginPageConfig } from '../pages/login/page.config';
import { dashboardPageConfig } from '../pages/dashboard/page.config';
import { editorPageConfig } from '../pages/editor/page.config';
import { readOnlyPageConfig } from '../pages/readonly/page.config';

const Landing = lazy(function () { return import('../pages/landing'); });
const Login = lazy(function () { return import('../pages/login'); });
const Dashboard = lazy(function () { return import('../pages/dashboard'); });
const Validate = lazy(function () { return import('../pages/validate'); });
const Editor = lazy(function () { return import('../pages/editor'); });
const ReadOnly = lazy(function () { return import('../pages/readonly'); });

const DEPLOYMENT_CONTEXTS = ['/react-app', '/vite', '/impact_vite_new'];

function getRouterBasename() {
  if (typeof window === 'undefined') return '';

  const configured = import.meta.env.VITE_BASE_PATH;
  if (configured) {
    return configured.replace(/\/$/, '') || '';
  }

  const pathname = window.location.pathname;
  return DEPLOYMENT_CONTEXTS.find((context) =>
    pathname === context || pathname.startsWith(`${context}/`)
  ) || '';
}

export default function AppRoutes() {
  const hasKeyQuery =
    typeof window !== 'undefined' &&
    window.location.search.indexOf('key=') !== -1;

  return (
    <BrowserRouter basename={getRouterBasename()}>
      <Suspense fallback={<div className="p-6 text-sm">Loading...</div>}>
        <Routes>
          <Route
            path={landingPageConfig.path}
            element={
              hasKeyQuery ? (
                <Navigate to={'/validate' + window.location.search} replace />
              ) : (
                <Landing />
              )
            }
          />
          <Route path={loginPageConfig.path} element={<Login />} />

          {/* Public token-validated entry point (no ProtectedRoute redirect to /login) */}
          <Route path="/validate" element={<Validate />} />

          <Route
            path={dashboardPageConfig.path}
            element={
              <ProtectedRoute>
                <RoleGuard allowedRoles={dashboardPageConfig.allowedRoles}>
                  <Dashboard />
                </RoleGuard>
              </ProtectedRoute>
            }
          />
          <Route
            path={editorPageConfig.path}
            element={
              <ProtectedRoute>
                <RoleGuard allowedRoles={editorPageConfig.allowedRoles}>
                  <Editor />
                </RoleGuard>
              </ProtectedRoute>
            }
          />
          <Route
            path={readOnlyPageConfig.path}
            element={
              <ProtectedRoute>
                <RoleGuard allowedRoles={readOnlyPageConfig.allowedRoles}>
                  <ReadOnly />
                </RoleGuard>
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
