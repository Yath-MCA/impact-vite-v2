import React from 'react';
import { Link } from 'react-router-dom';
import StaticHeader from '../../components/layout/StaticHeader';
import StaticFooter from '../../components/layout/StaticFooter';
import styles from './Landing.module.css';

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col">
      <StaticHeader />
      <main className="flex-1 px-4">
        <div className={styles.hero}>
          <h1 className="text-3xl font-bold text-slate-900">
            Enterprise CMS Workspace
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            React 19.3 + Vite + Java + MongoDB 3.6 starter configured for ES2019
            browsers, Tomcat sub-paths, zero-CDN vendor assets, and dynamic AG Grid views.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/dashboard"
              className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white"
            >
              Open Dashboard
            </Link>
            <Link
              to="/login"
              className="rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium"
            >
              Sign In
            </Link>
          </div>
        </div>
      </main>
      <StaticFooter />
    </div>
  );
}
