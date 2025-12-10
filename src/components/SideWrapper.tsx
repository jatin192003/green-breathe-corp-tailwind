import React from 'react';

interface SideWrapperProps {
  children: React.ReactNode;
  name: string;
}

const SideWrapper: React.FC<SideWrapperProps> = ({ children, name }) => {
  return (
    <div className="relative w-full">
      {/* Left Decorative Element - Fixed */}
      <div className="hidden lg:flex fixed left-0 top-0 h-full w-[90px] bg-white items-center z-40">
        <div className="bg-[#457b2f] h-[200px] w-full flex items-center justify-center shadow-md">
          <span className="text-white font-bold tracking-widest uppercase -rotate-90 whitespace-nowrap text-xs">
            {name}
          </span>
        </div>
      </div>

      {/* Right Decorative Element - Fixed */}
      <div className="hidden lg:block fixed right-0 top-0 h-full w-[90px] bg-white z-40">
      </div>

      {/* Main Content */}
      <div className="w-full lg:px-[90px]">
        {children}
      </div>
    </div>
  );
};

export default SideWrapper;
