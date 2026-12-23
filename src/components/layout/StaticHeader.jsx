import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function StaticHeader() {
  const { user, logout } = useAuth();

  return (
    <header className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3 tw-border-b tw-border-slate-200 tw-bg-white tw-px-5 tw-py-3">
      <div className="tw-flex tw-items-center tw-gap-4">
        <Link to="/" className="tw-text-base tw-font-bold tw-text-slate-900">
          Enterprise CMS
        </Link>
        <nav className="tw-flex tw-gap-3 tw-text-sm tw-text-slate-600">
          <Link to="/dashboard" className="hover:text-blue-600">
            Dashboard
          </Link>
          <Link to="/validate" className="hover:text-blue-600">
            Validate
          </Link>
          <Link to="/editor" className="hover:text-blue-600">
            Editor
          </Link>
          <Link to="/readonly" className="hover:text-blue-600">
            ReadOnly
          </Link>
          <Link to="/b/chapters?key=xxx" className="hover:text-blue-600">
            Books Chapters
          </Link>
          <Link to="/j/issue?key=xxx" className="hover:text-blue-600">
            Journal Issue
          </Link>
        </nav>
      </div>
      <div className="tw-flex tw-items-center tw-gap-3 tw-text-xs">
        {user ? (
          <>
            <span className="tw-rounded-full tw-bg-blue-50 tw-px-2.5 tw-py-1 tw-font-medium tw-text-blue-700">
              {user.name} ({user.role})
            </span>
            <button
              type="button"
              onClick={logout}
              className="tw-rounded tw-border tw-border-slate-300 tw-px-2.5 tw-py-1 tw-hover:bg-slate-50"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="tw-rounded tw-bg-blue-600 tw-px-3 tw-py-1 tw-font-medium tw-text-white"
          >
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
