'use client';

import React from 'react';
import { Briefcase } from 'lucide-react';
import { StepProps } from '@/types';

export default function Step2_Planner({ formData, handleChange }: StepProps) {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100 mb-4">
        <h3 className="font-semibold text-indigo-800 flex items-center gap-2">
          <Briefcase size={20} /> Requirements for Event Planner
        </h3>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Budget ($)</label>
        <input 
          type="number" name="budget" value={formData.budget} onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="5000"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Expected Guest Count</label>
        <input 
          type="number" name="guestCount" value={formData.guestCount} onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="100"
        />
      </div>
    </div>
  );
}