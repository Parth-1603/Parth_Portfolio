import React from 'react';

export function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="toast px-corners" role="status" aria-live="polite">
      {message}
    </div>
  );
}
