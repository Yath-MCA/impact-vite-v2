import React from 'react';
import { useRole } from '../hooks/useRole';

export default function RoleGuard({ allowedRoles = [], children }) {
  const role = useRole();
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return (
      <div className="m-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        Access restricted for role <strong>{role}</strong>. Allowed:{' '}
        {allowedRoles.join(', ')}.
      </div>
    );
  }
  return children;
}
