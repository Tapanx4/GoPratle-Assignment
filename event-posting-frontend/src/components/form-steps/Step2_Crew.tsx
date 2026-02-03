'use client';

import React from 'react';
import { Hammer } from 'lucide-react';
import { StepProps } from '@/types';

export default function Step2_Crew({ formData, handleChange }: StepProps) {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="bg-orange-50 p-4 rounded-lg border border-orange-100 mb-4">
        <h3 className="font-semibold text-orange-800 flex items-center gap-2">
          <Hammer size={20} /> Requirements for Crew
        </h3>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Role Needed</label>
        <select 
          name="crewRole" value={formData.crewRole} onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md"
        >
          <option value="">Select Role</option>
          <option value="Sound Engineer">Sound Engineer</option>
          <option value="Lighting Tech">Lighting Tech</option>
          <option value="Stagehand">Stagehand</option>
          <option value="Security">Security</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Shift Hours</label>
        <input 
          type="text" name="shiftHours" value={formData.shiftHours} onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="e.g. 9am - 5pm"
        />
      </div>
    </div>
  );
}