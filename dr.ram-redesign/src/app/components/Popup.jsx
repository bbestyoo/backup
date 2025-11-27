'use client'
import Image from 'next/image';
import React, { useRef } from 'react';

const Popup = ({ setIsOpen }) => {

  const popupRef = useRef(null)

  function handleClose(e){
    console.log("e",e.target)
    console.log("popup",popupRef.current)
    if (popupRef.current && !popupRef.current.contains(e.target)) {
      setIsOpen(false)
    }
    }


  return (
    <div onClick={handleClose} className="fixed top-0 inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 translate-y-[100%]">
      <div ref={popupRef} className="bg-white rounded-lg w-full max-w-4xl overflow-hidden shadow-2xl animate-fadeIn">
        <div className="flex flex-col lg:flex-row h-[570px]">
          {/* Left Section - Image */}
          <div className="hidden lg:block lg:w-1/2 relative">
            <Image
              height={1000}
              width={1000}
              src="/pictures/appointment.avif" 
              alt="Appointment" 
              className="object-cover h-full w-full"
            />
            {/* Optional overlay for better text visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          {/* Right Section - Form */}
          <div className="lg:w-1/2 bg-white p-8 overflow-y-auto">
            {/* Close Button */}
            <div className="flex justify-end mb-2">
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Form Content */}
            <div className="max-w-md mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Book Appointment</h2>
              
              <form className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                    placeholder="+977-980123987"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="date" className="text-sm font-medium text-gray-700">Preferred Date</label>
                  <input
                    id="date"
                    type="date"
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="category" className="text-sm font-medium text-gray-700">Category</label>
                  <select 
                    id="category"
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                  >
                    <option value="" disabled selected>Select a category</option>
                    <option value="consultation">Consultation</option>
                    <option value="checkup">Check-up</option>
                    <option value="followup">Follow-up</option>
                    <option value="treatment">Treatment</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-purple-600 text-white py-2.5 px-4 rounded-lg hover:bg-purple-700 focus:ring-4 focus:ring-purple-500/50 transition-colors mt-6"
                >
                  Book Appointment
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Popup;