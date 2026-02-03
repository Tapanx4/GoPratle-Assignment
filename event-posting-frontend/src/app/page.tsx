// 'use client';

// import React, { useEffect, useState } from 'react';
// import { 
//   Briefcase, 
//   Music, 
//   Hammer, 
//   MapPin, 
//   Calendar, 
//   Filter, 
//   Loader2,
//   PlusCircle // Imported for the button icon
// } from 'lucide-react';
// import Link from 'next/link'; // Imported for navigation

// interface Requirement {
//   _id: string;
//   eventName: string;
//   eventType: string;
//   eventDate: string;
//   location: string;
//   hiringCategory: 'planner' | 'performer' | 'crew';
//   specificDetails: Record<string, string>;
//   createdAt: string;
// }

// export default function ListingsPage() {
//   const [requirements, setRequirements] = useState<Requirement[]>([]);
//   const [categoryFilter, setCategoryFilter] = useState<string>('all');
//   const [loading, setLoading] = useState(true);

//   // Fetch data when filter changes
//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         // Construct URL based on filter
//         let url = 'http://localhost:5000/api/requirements';
//         if (categoryFilter !== 'all') {
//           url += `?category=${categoryFilter}`;
//         }

//         const res = await fetch(url);
//         const data = await res.json();
        
//         if (data.success) {
//           setRequirements(data.data);
//         }
//       } catch (error) {
//         console.error("Failed to fetch listings:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [categoryFilter]);

//   // Helper to render icon based on category
//   const getCategoryIcon = (category: string) => {
//     switch (category) {
//       case 'planner': return <Briefcase size={18} />;
//       case 'performer': return <Music size={18} />;
//       case 'crew': return <Hammer size={18} />;
//       default: return <Briefcase size={18} />;
//     }
//   };

//   // Helper for category badge color
//   const getCategoryColor = (category: string) => {
//     switch (category) {
//       case 'planner': return 'bg-indigo-100 text-indigo-800';
//       case 'performer': return 'bg-purple-100 text-purple-800';
//       case 'crew': return 'bg-orange-100 text-orange-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-8">
//       <div className="max-w-6xl mx-auto">
        
//         {/* Header & Filter */}
//         <div className="flex flex-col md:flex-row justify-between items-center mb-8">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">Open Requirements</h1>
//             <p className="text-gray-500 mt-1">Browse active event needs.</p>
//           </div>

//           <div className="flex items-center gap-3 mt-4 md:mt-0">
//             {/* Added: Post Requirement Button */}
//             <Link 
//               href="/post-job" 
//               className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm text-sm font-medium"
//             >
//               <PlusCircle size={16} className="mr-2" />
//               Post Requirement
//             </Link>

//             <div className="flex items-center gap-2 bg-white p-1 rounded-lg border shadow-sm">
//               <Filter size={16} className="ml-2 text-gray-400" />
//               <select 
//                 value={categoryFilter}
//                 onChange={(e) => setCategoryFilter(e.target.value)}
//                 className="p-2 bg-transparent outline-none text-sm font-medium text-gray-700"
//               >
//                 <option value="all">All Categories</option>
//                 <option value="planner">Event Planners</option>
//                 <option value="performer">Performers</option>
//                 <option value="crew">Logistics / Crew</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* Loading State */}
//         {loading ? (
//           <div className="flex justify-center py-20">
//             <Loader2 size={40} className="animate-spin text-indigo-600" />
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {requirements.map((req) => (
//               <div key={req._id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
                
//                 {/* Card Header */}
//                 <div className="p-5 border-b border-gray-50">
//                   <div className="flex justify-between items-start mb-3">
//                     <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getCategoryColor(req.hiringCategory)}`}>
//                       {getCategoryIcon(req.hiringCategory)}
//                       {req.hiringCategory}
//                     </span>
//                     <span className="text-xs text-gray-400">
//                       {new Date(req.createdAt).toLocaleDateString()}
//                     </span>
//                   </div>
//                   <h3 className="text-lg font-bold text-gray-800 truncate">{req.eventName}</h3>
//                   <p className="text-sm text-gray-500">{req.eventType}</p>
//                 </div>

//                 {/* Card Body */}
//                 <div className="p-5 space-y-3">
//                   <div className="flex items-center text-sm text-gray-600">
//                     <Calendar size={16} className="mr-2 text-gray-400" />
//                     {new Date(req.eventDate).toLocaleDateString()}
//                   </div>
//                   <div className="flex items-center text-sm text-gray-600">
//                     <MapPin size={16} className="mr-2 text-gray-400" />
//                     {req.location}
//                   </div>

//                   {/* Dynamic Details Block */}
//                   <div className="mt-4 pt-4 border-t border-gray-50 text-sm bg-gray-50/50 p-3 rounded-md">
//                     {req.hiringCategory === 'planner' && (
//                       <>
//                         <div className="flex justify-between mb-1">
//                           <span className="text-gray-500">Budget:</span>
//                           <span className="font-medium">${req.specificDetails?.budget || 'N/A'}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span className="text-gray-500">Guests:</span>
//                           <span className="font-medium">{req.specificDetails?.guestCount || 'N/A'}</span>
//                         </div>
//                       </>
//                     )}
//                     {req.hiringCategory === 'performer' && (
//                       <>
//                         <div className="flex justify-between mb-1">
//                           <span className="text-gray-500">Genre:</span>
//                           <span className="font-medium">{req.specificDetails?.genre || 'N/A'}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span className="text-gray-500">Duration:</span>
//                           <span className="font-medium">{req.specificDetails?.duration || 'N/A'}</span>
//                         </div>
//                       </>
//                     )}
//                     {req.hiringCategory === 'crew' && (
//                       <>
//                         <div className="flex justify-between mb-1">
//                           <span className="text-gray-500">Role:</span>
//                           <span className="font-medium">{req.specificDetails?.role || 'N/A'}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span className="text-gray-500">Shift:</span>
//                           <span className="font-medium">{req.specificDetails?.shiftHours || 'N/A'}</span>
//                         </div>
//                       </>
//                     )}
//                   </div>
//                 </div>

//                 {/* Action Footer */}
//                 <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex justify-end">
//                   <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
//                     View Details &rarr;
//                   </button>
//                 </div>
//               </div>
//             ))}

//             {requirements.length === 0 && (
//               <div className="col-span-full text-center py-12 text-gray-500">
//                 No requirements found for this category.
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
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

    console.log("🚀 Payload:", payload);

    try {
      const res = await fetch('http://localhost:5000/api/requirements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setSubmitStatus('success');
        setStep(3);
      } else {
        setSubmitStatus('error');
        alert("Failed to submit. Check backend console.");
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus('error');
      alert("Network Error. Ensure Backend is running on port 5000.");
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