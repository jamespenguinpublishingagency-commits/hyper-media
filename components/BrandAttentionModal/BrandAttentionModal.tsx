"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function BrandAttentionModal({
  showModal,
  setShowModal,
}: {
  showModal: boolean;
  setShowModal: any;
}) {
  const [isVisible, setIsVisible] = useState(false);

  // useEffect(() => {
  //   if (showModal) {
  //     setTimeout(() => setIsVisible(true), 50);
  //   }
  // }, [showModal]);

  const closeModal = () => {
    // setTimeout(() => setShowModal(false), 300); // matches animation duration
    setShowModal(false);
  };

  if (!showModal) return null;

  return (
    <div
      className={`fixed inset-0 z-50  flex items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
        showModal ? "opacity-100" : "opacity-0"
      }`}
      onClick={closeModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative bg-muted rounded-xl shadow-2xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden transform transition-all duration-300 ${
          showModal ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        {/* Close button */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-black text-2xl font-bold z-10"
        >
          ✕
        </button>

        {/* Left Side - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left mb-2">
            Get More Attention For Your Brand
          </h2>
          <p className="text-center md:text-left text-gray-400 mb-6">
            Want everyone to know about your brand? We’ve got you covered!
          </p>

          <form className="space-y-3">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="tel"
              placeholder="Phone No"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              placeholder="What is your industry and website link?"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              placeholder="What are your current business goals?"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            {/* reCAPTCHA Placeholder */}
            {/* <div className="bg-gray-100 border border-gray-300 rounded-lg py-3 text-center text-sm text-gray-500">
              [reCAPTCHA placeholder]
            </div> */}

            <button
              type="submit"
              className="w-full mt-10 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
            >
              Submit Now
            </button>
          </form>
        </div>

        {/* Right Side - Image */}
        <div className="w-full md:w-1/2 bg-muted/20 hidden md:flex flex-col items-center justify-center p-6 relative ">
          <div className="relative w-72 h-72 md:h-72">
            <Image
              src={"./about-mock.png"}
              alt="Brand promotion illustration"
              fill
              className="object-contain"
            />
          </div>
          <div className="mt-4 w-full flex flex-wrap justify-center gap-3 text-gray-500 text-xs text-center px-4">
            <span>Forbes</span>•<span>The Guardian</span>•<span>USA Today</span>
            •<span>Billboard</span>•<span>Vogue</span>•<span>NY Times</span>
          </div>
        </div>
      </div>
    </div>
  );
}
