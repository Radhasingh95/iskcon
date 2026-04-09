import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-purple-700 text-white py-1 mt-1">
      <div className="max-w-6xl mx-auto px-4 text-center">
        
        {/* Title */}
        {/* <h2 className="text-2xl md:text-3xl font-semibold tracking-wide">
          Iskcon Ghaziabad
        </h2> */}

        {/* Decorative Divider */}
        <div className="flex items-center justify-center my-4">
          <span className="w-10 h-[2px] bg-white"></span>
          <span className="mx-2 text-white text-lg">✦</span>
          <span className="w-10 h-[2px] bg-white"></span>
        </div>

        {/* Mantra */}
        <p className="text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
          Hare Krishna Hare Krishna Krishna Krishna Hare Hare <br />
          Hare Rama Hare Rama Rama Rama Hare Hare
        </p>

        {/* Footer Bottom */}
        <p className="text-xs mt-6 opacity-80">
          © {new Date().getFullYear()} Iskcon Ghaziabad. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;