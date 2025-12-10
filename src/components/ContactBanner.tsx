import React from 'react';

const ContactBanner: React.FC = () => {
  return (
    <div className="w-full bg-white py-6 md:py-8 px-6 md:px-12 flex flex-col md:flex-row items-center justify-evenly gap-6">
      <h2 className="text-xl md:text-3xl font-bold text-black text-center md:text-left">
        Ready to begin your project ?
      </h2>
      <button className="bg-black text-white font-bold py-4 px-10 text-sm tracking-[0.2em] uppercase hover:scale-105 transition-transform duration-300">
        Contact Us
      </button>
    </div>
  );
};

export default ContactBanner;
