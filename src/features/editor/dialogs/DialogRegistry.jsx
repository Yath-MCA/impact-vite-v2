import React, { Suspense } from 'react';

export default function DialogRegistry({ activeDialog, onClose }) {
  if (!activeDialog) return null;
  return (
    <Suspense fallback={null}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
        <div className="w-full max-w-md rounded-lg bg-white p-5 shadow-lg">
          <h3 className="text-sm font-semibold">{activeDialog}</h3>
          <p className="mt-1 text-xs text-slate-500">
            Lazy-loaded dialog slot ready for your 20+ custom editor dialogs.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-4 rounded bg-blue-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Close
          </button>
        </div>
      </div>
    </Suspense>
  );
}
