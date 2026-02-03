'use client';

import React from 'react';

interface ProgressBarProps {
  step: number;
}

export default function ProgressBar({ step }: ProgressBarProps) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
      <div 
        className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300" 
        style={{ width: step === 1 ? '33%' : step === 2 ? '66%' : '100%' }}
      ></div>
    </div>
  );
}