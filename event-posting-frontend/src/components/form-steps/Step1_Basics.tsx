'use client';

import React from 'react';
import { Briefcase, Music, Hammer } from 'lucide-react';
import { Step1Props } from '@/types'; // Adjust import path as needed

export default function Step1_Basics({ formData, handleChange, handleCategorySelect }: Step1Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">Event Basic Details</h2>
      
      {/* Basic Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Event Name</label>
          <input 
            type="text" name="eventName" value={formData.eventName} onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g. Summer Gala"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Event Type</label>
          <select 
            name="eventType" value={formData.eventType} onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md"
          >
            <option>Corporate</option>
            <option>Wedding</option>
            <option>Birthday</option>
            <option>Concert</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input 
            type="date" name="eventDate" value={formData.eventDate} onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <input 
            type="text" name="location" value={formData.location} onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md"
            placeholder="City or Venue"
          />
        </div>
      </div>

      {/* Category Selection */}
      <div className="mt-8">
        <label className="block text-lg font-medium text-gray-800 mb-4">Who are you looking to hire?</label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <button 
            type="button" // Prevent form submission if inside a form tag
            onClick={() => handleCategorySelect('planner')}
            className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition-all ${
              formData.hiringCategory === 'planner' 
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                : 'border-gray-200 hover:border-indigo-300'
            }`}
          >
            <Briefcase size={32} />
            <span className="font-semibold">Event Planner</span>
          </button>

          <button 
             type="button"
            onClick={() => handleCategorySelect('performer')}
            className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition-all ${
              formData.hiringCategory === 'performer' 
                ? 'border-purple-600 bg-purple-50 text-purple-700' 
                : 'border-gray-200 hover:border-purple-300'
            }`}
          >
            <Music size={32} />
            <span className="font-semibold">Performer</span>
          </button>

          <button 
             type="button"
            onClick={() => handleCategorySelect('crew')}
            className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition-all ${
              formData.hiringCategory === 'crew' 
                ? 'border-orange-600 bg-orange-50 text-orange-700' 
                : 'border-gray-200 hover:border-orange-300'
            }`}
          >
            <Hammer size={32} />
            <span className="font-semibold">Logistics / Crew</span>
          </button>

        </div>
      </div>
    </div>
  );
}