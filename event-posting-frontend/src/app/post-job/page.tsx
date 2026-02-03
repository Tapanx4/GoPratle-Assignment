'use client';

import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';
import { FormData } from '@/types'; 

import ProgressBar from '@/components/ProgressBar';
import Step1_Basics from '@/components/form-steps/Step1_Basics';
import Step2_Planner from '@/components/form-steps/Step2_Planner';
import Step2_Performer from '@/components/form-steps/Step2_Performer';
import Step2_Crew from '@/components/form-steps/Step2_Crew';
import Step3_Review from '@/components/form-steps/Step3_Review';

function PostJobPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const [formData, setFormData] = useState<FormData>({
    eventName: '',
    eventType: 'Corporate',
    eventDate: '',
    location: '',
    hiringCategory: '', 
    budget: '',
    guestCount: '',
    genre: '',
    duration: '',
    crewRole: '',
    shiftHours: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCategorySelect = (category: string) => {
    setFormData(prev => ({ ...prev, hiringCategory: category as any }));
  };

  const handleNext = () => {
    if (step === 1 && !formData.hiringCategory) {
      alert("Please select who you want to hire.");
      return;
    }
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Build Specific Details Object
    const specificDetails: any = {};
    if (formData.hiringCategory === 'planner') {
      specificDetails.budget = formData.budget;
      specificDetails.guestCount = formData.guestCount;
    } else if (formData.hiringCategory === 'performer') {
      specificDetails.genre = formData.genre;
      specificDetails.duration = formData.duration;
    } else if (formData.hiringCategory === 'crew') {
      specificDetails.role = formData.crewRole;
      specificDetails.shiftHours = formData.shiftHours;
    }

    const payload = {
      eventName: formData.eventName,
      eventType: formData.eventType,
      eventDate: formData.eventDate,
      location: formData.location,
      hiringCategory: formData.hiringCategory,
      specificDetails
    };

    // Use Environment Variable for Production, fallback to localhost for dev
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    try {
      const res = await fetch(`${API_URL}/api/requirements`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setSubmitStatus('success');
        setStep(3);
      } else {
        setSubmitStatus('error');
        alert("Failed to submit. Check backend connection.");
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus('error');
      alert(`Network Error. Ensure Backend is running at ${API_URL}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-2xl w-full rounded-2xl shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gray-900 p-6 text-white">
          <h1 className="text-2xl font-bold">Post Event Requirement</h1>
          <p className="text-gray-400 text-sm mt-1">Find the perfect talent for your event.</p>
        </div>

        {/* Body */}
        <div className="p-8">
          {submitStatus !== 'success' && <ProgressBar step={step} />}

          {step === 1 && (
            <Step1_Basics 
              formData={formData} 
              handleChange={handleChange} 
              handleCategorySelect={handleCategorySelect} 
            />
          )}
          
          {step === 2 && (
            <>
              {formData.hiringCategory === 'planner' && (
                <Step2_Planner formData={formData} handleChange={handleChange} />
              )}
              {formData.hiringCategory === 'performer' && (
                <Step2_Performer formData={formData} handleChange={handleChange} />
              )}
              {formData.hiringCategory === 'crew' && (
                <Step2_Crew formData={formData} handleChange={handleChange} />
              )}
            </>
          )}

          {step === 3 && (
            <Step3_Review 
              formData={formData} 
              submitStatus={submitStatus} 
              onReset={() => window.location.reload()} 
            />
          )}

          {submitStatus !== 'success' && (
            <div className="mt-8 flex justify-between pt-6 border-t border-gray-100">
              <button 
                onClick={handleBack}
                disabled={step === 1 || isSubmitting}
                className={`flex items-center px-4 py-2 rounded-md text-gray-600 hover:bg-gray-100 ${
                  step === 1 ? 'opacity-0 pointer-events-none' : ''
                }`}
              >
                <ChevronLeft size={16} className="mr-1" /> Back
              </button>

              {step < 3 ? (
                <button 
                  onClick={handleNext}
                  className="flex items-center px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                >
                  Next Step <ChevronRight size={16} className="ml-1" />
                </button>
              ) : (
                <button 
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 shadow-lg shadow-green-200"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="mr-2 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>Confirm & Post Job</>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PostJobPage;