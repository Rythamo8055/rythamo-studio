'use client';

import React from 'react';
import { MascotTraceLoop } from '@/components/MascotTraceLoader';

export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161968] text-[#F2E7E1] px-6"
      role="status"
      aria-live="polite"
      aria-label="Loading Rythamo Studio"
    >
      <MascotTraceLoop size={160} />
    </div>
  );
}
