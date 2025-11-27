'use client'
import React, { useEffect, useRef, useState } from "react";
import Game from "./Game";

const Popup = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    const popupRef = useRef(null);

  useEffect(() => {
    // Event listener for click outside of the popup
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        onClose(); // Call onClose to close the popup if clicked outside
      }
    };
    document.addEventListener('mousedown', handleClickOutside); // Add event listener

    return () => {
      document.removeEventListener('mousedown', handleClickOutside); // Cleanup event listener
    };
  }, [onClose]);

  if (!isOpen) return null; // Hide popup when it's not open


  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      {/* Prevent click inside modal from closing it */}
      <div
        ref={popupRef}
        className="relative bg-[#FFE7F3] p-4 rounded-lg shadow-lg z-10 w-1/3"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-3xl font-bold text-center capitalize text-title font-title">Your turn</h2>
        <div>
            <Game />
        </div>
        <button
          className="absolute top-1 font-bold right-1 text-xl text-subtitle font-subtitle rounded-lg p-3"
          onClick={onClose} // This correctly closes the modal
        >
          X
        </button>
      </div>
    </div>
  );
};

export default Popup;

