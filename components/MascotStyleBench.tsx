'use client';

import React, { useState } from 'react';
import PushpaMascot from '@/components/PushpaMascot';
import {
  MASCOT_STYLE_OPTIONS,
  type MascotExpression,
  type MascotStyleVariant,
} from '@/lib/mascotTypes';

interface MascotPlaygroundModalProps {
  mascotStyle: MascotStyleVariant;
  onChangeMascotStyle: (next: MascotStyleVariant) => void;
}

const PREVIEW_EXPRESSIONS: { id: MascotExpression; useCase: string }[] = [
  { id: 'ready', useCase: 'Hero & Nav Idle' },
  { id: 'wink', useCase: 'Action Feedback' },
  { id: 'happy', useCase: 'Team & Welcome' },
  { id: 'rhythm', useCase: 'Scroll Storytelling' },
  { id: 'thinking', useCase: 'Loading Screen' },
  { id: 'sad', useCase: 'Custom 404 Route' },
  { id: 'glitch', useCase: 'Error / Debug State' },
  { id: 'delight', useCase: 'Project Shipped' },
];

export default function MascotStyleBench({
  mascotStyle,
  onChangeMascotStyle,
}: MascotPlaygroundModalProps) {
  const [selectedExp, setSelectedExp] = useState<MascotExpression>('ready');

  return (
    <div className="mt-10 rounded-[2rem] bg-[#161968] border border-[#F2E7E1]/20 p-6 sm:p-8 text-[#F2E7E1]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#F2E7E1]/15">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF9B29]">
            Studio Mascot Style Selector
          </span>
          <h3 className="text-2xl font-extrabold mt-1">
            Compare the 3D mascot finishes live across the entire site.
          </h3>
          <p className="text-sm text-[#F2E7E1]/80 mt-1 max-w-2xl">
            Switch between the two approved 3D finishes — Clay Saffron and Khadi Ceramic — to test which treatment fits each screen best.
          </p>
        </div>

        <div className="flex items-center gap-4 self-start lg:self-center bg-[#2329A8] px-5 py-3 rounded-3xl border border-[#FF9B29]/50">
          <PushpaMascot
            styleVariant={mascotStyle}
            expression={selectedExp}
            hoverExpression="excited"
            surface="indigo"
            size={68}
            label="Selected mascot style live preview"
          />
          <div>
            <div className="font-mono text-xs text-[#FF9B29] font-bold uppercase">Active Style</div>
            <div className="text-sm font-extrabold">
              {MASCOT_STYLE_OPTIONS.find((o) => o.id === mascotStyle)?.label}
            </div>
            <div className="font-mono text-[11px] text-[#F2E7E1]/70">
              Face: {selectedExp}
            </div>
          </div>
        </div>
      </div>

      {/* 2 Style Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3 mt-6">
        {MASCOT_STYLE_OPTIONS.map((opt) => {
          const active = mascotStyle === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeMascotStyle(opt.id)}
              className={`ry-interactive flex flex-col items-center text-center p-4 rounded-3xl border cursor-pointer ${
                active
                  ? 'bg-[#FF9B29] text-[#2329A8] border-[#FF9B29] shadow-lg'
                  : 'bg-[#2329A8]/65 text-[#F2E7E1] border-[#F2E7E1]/18 hover:border-[#FF9B29]'
              }`}
            >
              <PushpaMascot
                styleVariant={opt.id}
                expression={selectedExp}
                surface={active ? 'saffron' : 'indigo'}
                size={64}
              />
              <span className="mt-2 text-xs font-extrabold">{opt.label}</span>
              <span className="font-mono text-[10px] opacity-80 mt-0.5">{opt.tag}</span>
            </button>
          );
        })}
      </div>

      {/* Expression Selector */}
      <div className="flex flex-wrap items-center gap-2 mt-5 pt-5 border-t border-[#F2E7E1]/12">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#F2E7E1]/70 mr-2">
          Test Expressions:
        </span>
        {PREVIEW_EXPRESSIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedExp(item.id)}
            className={`min-h-[36px] px-3.5 py-1.5 rounded-full font-mono text-xs font-bold transition-colors cursor-pointer ${
              selectedExp === item.id
                ? 'bg-[#F2E7E1] text-[#2329A8]'
                : 'border border-[#F2E7E1]/20 text-[#F2E7E1]/80 hover:border-[#FF9B29]'
            }`}
            title={item.useCase}
          >
            {item.id} · {item.useCase}
          </button>
        ))}
      </div>
    </div>
  );
}
