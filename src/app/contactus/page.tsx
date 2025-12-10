"use client";

import React from 'react';
import Image from 'next/image';
import SideWrapper from '@/src/components/SideWrapper';

const ContactUs = () => {
  return (
    <SideWrapper name="CONTACT US">
      <div className="w-full bg-white min-h-screen">
        {/* Hero Section */}
        <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/contact/banner.jpeg"
              alt="Contact Us Banner"
              fill
              className="object-cover"
              priority
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-4xl mx-auto mt-0 md:mt-[-50px]">
            <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-bold tracking-wide mb-6 font-roboto uppercase drop-shadow-lg">
              Contact Us
            </h1>
            <div className="flex flex-col items-center gap-2 md:gap-3 text-white font-roboto">
              <p className="text-lg md:text-2xl font-medium drop-shadow-md">
                +1 (617) 922-100
              </p>
              <p className="text-lg md:text-2xl font-medium drop-shadow-md">
                team@breathegreencorp.com
              </p>
              <p className="text-lg md:text-2xl font-medium drop-shadow-md">
                Boston, USA
              </p>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="w-full max-w-3xl mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 font-roboto">
              Write us
            </h2>
            {/* Wavy Line Decoration */}
            <svg width="40" height="10" viewBox="0 0 40 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 5C3 1 7 1 9 5C11 9 15 9 17 5C19 1 23 1 25 5C27 9 31 9 33 5C35 1 39 1 41 5" stroke="black" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>

          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Name"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-gray-400 focus:ring-0 transition-colors text-gray-800 placeholder-gray-500 font-roboto"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="sr-only">E-mail</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="E-mail"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-gray-400 focus:ring-0 transition-colors text-gray-800 placeholder-gray-500 font-roboto"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Message"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-gray-400 focus:ring-0 transition-colors text-gray-800 placeholder-gray-500 font-roboto resize-none"
              ></textarea>
            </div>

            <div className="flex justify-center pt-4">
              <button
                type="submit"
                className="bg-[#1a1a1a] text-white px-12 py-4 text-sm md:text-base font-bold tracking-widest uppercase hover:bg-black transition-colors duration-300 font-roboto"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </SideWrapper>
  );
};

export default ContactUs;