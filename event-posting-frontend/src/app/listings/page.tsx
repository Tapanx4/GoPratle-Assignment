'use client';

import React, { useEffect, useState } from 'react';
import { 
  Briefcase, 
  Music, 
  Hammer, 
  MapPin, 
  Calendar, 
  Filter, 
  Loader2,
  PlusCircle
} from 'lucide-react';
import Link from 'next/link';

interface Requirement {
  _id: string;
  eventName: string;
  eventType: string;
  eventDate: string;
  location: string;
  hiringCategory: 'planner' | 'performer' | 'crew';
  specificDetails: Record<string, string>;
  createdAt: string;
}

export default function ListingsPage() {
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  // Use Environment Variable for Production, fallback to localhost for dev
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

  // Fetch data when filter changes
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Construct URL based on filter
        let url = `${API_URL}/api/requirements`;
        if (categoryFilter !== 'all') {
          url += `?category=${categoryFilter}`;
        }

        const res = await fetch(url);
        const data = await res.json();
        
        if (data.success) {
          setRequirements(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch listings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [categoryFilter, API_URL]);

  // Helper to render icon based on category
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'planner': return <Briefcase size={18} />;
      case 'performer': return <Music size={18} />;
      case 'crew': return <Hammer size={18} />;
      default: return <Briefcase size={18} />;
    }
  };

  // Helper for category badge color
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'planner': return 'bg-indigo-100 text-indigo-800';
      case 'performer': return 'bg-purple-100 text-purple-800';
      case 'crew': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header & Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Open Requirements</h1>
            <p className="text-gray-500 mt-1">Browse active event needs.</p>
          </div>

          <div className="flex items-center gap-3 mt-4 md:mt-0">
            {/* Post Requirement Button */}
            <Link 
              href="/post-job" 
              className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm text-sm font-medium"
            >
              <PlusCircle size={16} className="mr-2" />
              Post Requirement
            </Link>

            <div className="flex items-center gap-2 bg-white p-1 rounded-lg border shadow-sm">
              <Filter size={16} className="ml-2 text-gray-400" />
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="p-2 bg-transparent outline-none text-sm font-medium text-gray-700"
              >
                <option value="all">All Categories</option>
                <option value="planner">Event Planners</option>
                <option value="performer">Performers</option>
                <option value="crew">Logistics / Crew</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 size={40} className="animate-spin text-indigo-600" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requirements.map((req) => (
              <div key={req._id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
                
                {/* Card Header */}
                <div className="p-5 border-b border-gray-50">
                  <div className="flex justify-between items-start mb-3">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getCategoryColor(req.hiringCategory)}`}>
                      {getCategoryIcon(req.hiringCategory)}
                      {req.hiringCategory}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(req.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 truncate">{req.eventName}</h3>
                  <p className="text-sm text-gray-500">{req.eventType}</p>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar size={16} className="mr-2 text-gray-400" />
                    {new Date(req.eventDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin size={16} className="mr-2 text-gray-400" />
                    {req.location}
                  </div>

                  {/* Dynamic Details Block */}
                  <div className="mt-4 pt-4 border-t border-gray-50 text-sm bg-gray-50/50 p-3 rounded-md">
                    {req.hiringCategory === 'planner' && (
                      <>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-500">Budget:</span>
                          <span className="font-medium">${req.specificDetails?.budget || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Guests:</span>
                          <span className="font-medium">{req.specificDetails?.guestCount || 'N/A'}</span>
                        </div>
                      </>
                    )}
                    {req.hiringCategory === 'performer' && (
                      <>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-500">Genre:</span>
                          <span className="font-medium">{req.specificDetails?.genre || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Duration:</span>
                          <span className="font-medium">{req.specificDetails?.duration || 'N/A'}</span>
                        </div>
                      </>
                    )}
                    {req.hiringCategory === 'crew' && (
                      <>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-500">Role:</span>
                          <span className="font-medium">{req.specificDetails?.role || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Shift:</span>
                          <span className="font-medium">{req.specificDetails?.shiftHours || 'N/A'}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex justify-end">
                  <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
                    View Details &rarr;
                  </button>
                </div>
              </div>
            ))}

            {requirements.length === 0 && (
              <div className="col-span-full text-center py-12 text-gray-500">
                No requirements found for this category.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}