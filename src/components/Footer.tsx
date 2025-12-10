import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#e8e8e8] py-3 px-4 relative z-50">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Left section - Copyright and links */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-700">
          <span className="whitespace-nowrap">© 2022 Breathe Green</span>
          <Link 
            href="/privacy-policy" 
            className="hover:underline whitespace-nowrap"
          >
            Privacy Policy
          </Link>
          <a 
            href="mailto:team@breathegreencorp.com" 
            className="hover:underline whitespace-nowrap"
          >
            team@breathegreencorp.com
          </a>
          <a 
            href="tel:+16179221005" 
            className="hover:underline whitespace-nowrap"
          >
            +1 (617) 922-1005
          </a>
        </div>

        {/* Right section - Mission Video and LinkedIn */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link 
            href="/mission-video" 
            className="text-xs sm:text-sm text-gray-700 hover:underline whitespace-nowrap"
          >
            Mission Video
          </Link>
          <a
            href="https://www.linkedin.com/company/breathe-green-design-corp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:opacity-80 transition-opacity"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="24"
              height="24"
              viewBox="0 0 48 48"
            >
              <path
                fill="#101a2c"
                d="M24 4A20 20 0 1 0 24 44A20 20 0 1 0 24 4Z"
              ></path>
              <path
                fill="#fff"
                d="M14 19H18V34H14zM15.988 17h-.022C14.772 17 14 16.11 14 14.999 14 13.864 14.796 13 16.011 13c1.217 0 1.966.864 1.989 1.999C18 16.11 17.228 17 15.988 17zM35 24.5c0-3.038-2.462-5.5-5.5-5.5-1.862 0-3.505.928-4.5 2.344V19h-4v15h4v-8c0-1.657 1.343-3 3-3s3 1.343 3 3v8h4C35 34 35 24.921 35 24.5z"
              ></path>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
