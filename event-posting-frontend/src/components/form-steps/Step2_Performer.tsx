'use client';

import React from 'react';
import { Music } from 'lucide-react';
import { StepProps } from '@/types';

export default function Step2_Performer({ formData, handleChange }: StepProps) {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 mb-4">
        <h3 className="font-semibold text-purple-800 flex items-center gap-2">
          <Music size={20} /> Requirements for Performer
        </h3>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Performance Genre</label>
        <input 
          type="text" name="genre" value={formData.genre} onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="Jazz, Rock, Magician, etc."
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Duration (Hours)</label>
        <input 
          type="text" name="duration" value={formData.duration} onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="2 hours"
        />
      </div>
    </div>
  );
}