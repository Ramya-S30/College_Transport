import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 glass-dark shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <span className="text-white text-xl font-bold">CollegeBus</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white hover:text-primary-300 transition-all duration-300 font-medium">Home</a>
            <a href="#features" className="text-white hover:text-primary-300 transition-all duration-300 font-medium">Features</a>
            <a href="#about" className="text-white hover:text-primary-300 transition-all duration-300 font-medium">About</a>
            <a href="#contact" className="text-white hover:text-primary-300 transition-all duration-300 font-medium">Contact</a>
            <button className="px-6 py-2 bg-gradient-primary text-white rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300">
              Login
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass-dark animate-slide-up">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#home" className="block px-3 py-2 text-white hover:bg-white/10 rounded-lg transition-all">Home</a>
            <a href="#features" className="block px-3 py-2 text-white hover:bg-white/10 rounded-lg transition-all">Features</a>
            <a href="#about" className="block px-3 py-2 text-white hover:bg-white/10 rounded-lg transition-all">About</a>
            <a href="#contact" className="block px-3 py-2 text-white hover:bg-white/10 rounded-lg transition-all">Contact</a>
            <button className="w-full mt-2 px-6 py-2 bg-gradient-primary text-white rounded-full font-semibold">
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
