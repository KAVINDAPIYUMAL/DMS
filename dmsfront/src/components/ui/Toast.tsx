'use client';

import React from 'react';
import { CheckCircleIcon } from './Icons';

interface ToastProps {
  message: string | null;
  id?: string;
}

export function Toast({ message, id = 'toast-notification' }: ToastProps) {
  if (!message) return null;

  return (
    <div
      id={id}
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-slate-900 text-white border border-slate-700 shadow-2xl flex items-center gap-2.5 text-xs font-semibold animate-fade-in"
    >
      <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
