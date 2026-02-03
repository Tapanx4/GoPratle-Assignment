'use client';

import React from 'react';
import { CheckCircle, List } from 'lucide-react';
import Link from 'next/link'; // Import Link for navigation
import { FormData } from '@/types';

interface ReviewProps {
  formData: FormData;
  submitStatus: 'idle' | 'success' | 'error';
  onReset: () => void;
}

export default function Step3_Review({ formData, submitStatus, onReset }: ReviewProps) {
  if (submitStatus === 'success') {
    return (
      <div className="text-center py-12 animate-in zoom-in duration-300">
        <div className="flex justify-center mb-4">
          <CheckCircle size={64} className="text-green-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Requirement Posted!</h2>
        <p className="text-gray-600 mb-8">We have notified all relevant {formData.hiringCategory}s in {formData.location}.</p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={onReset}
            className="px-6 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors shadow-lg"
          >
            Post Another Job
          </button>
          
          <Link 
            href="/listings" 
            className="flex items-center justify-center px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors shadow-sm bg-white"
          >
            <List size={18} className="mr-2" />
            View All Listings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">Review Details</h2>
      
      <div className="bg-gray-50 p-4 rounded-lg space-y-3 text-sm border border-gray-200">
        <div className="grid grid-cols-2">
          <span className="text-gray-500">Event Name:</span>
          <span className="font-medium">{formData.eventName}</span>
        </div>
        <div className="grid grid-cols-2">
          <span className="text-gray-500">Date & Location:</span>
          <span className="font-medium">{formData.eventDate}, {formData.location}</span>
        </div>
        <div className="grid grid-cols-2">
          <span className="text-gray-500">Hiring:</span>
          <span className="font-bold capitalize text-indigo-600">{formData.hiringCategory}</span>
        </div>
        
        <div className="border-t border-gray-200 my-2 pt-2">
          {formData.hiringCategory === 'planner' && (
             <>
              <div className="grid grid-cols-2"><span className="text-gray-500">Budget:</span><span>${formData.budget}</span></div>
              <div className="grid grid-cols-2"><span className="text-gray-500">Guests:</span><span>{formData.guestCount}</span></div>
             </>
          )}
          {formData.hiringCategory === 'performer' && (
             <>
              <div className="grid grid-cols-2"><span className="text-gray-500">Genre:</span><span>{formData.genre}</span></div>
              <div className="grid grid-cols-2"><span className="text-gray-500">Duration:</span><span>{formData.duration}</span></div>
             </>
          )}
          {formData.hiringCategory === 'crew' && (
             <>
              <div className="grid grid-cols-2"><span className="text-gray-500">Role:</span><span>{formData.crewRole}</span></div>
              <div className="grid grid-cols-2"><span className="text-gray-500">Shift:</span><span>{formData.shiftHours}</span></div>
             </>
          )}
        </div>
      </div>
    </div>
  );
}