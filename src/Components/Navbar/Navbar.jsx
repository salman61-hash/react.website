import React, { useState } from "react";
import Logo from "../../assets/img/navbar/Logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-[#0c0514]">
      {/* Navbar */}
      <nav className="container mx-auto flex items-center justify-between p-6 relative max-w-[1248px]">
        {/* Logo */}
        <a href="#">
          <img src={Logo} alt="Logo" className="h-10" />
        </a>

        {/* Centered Nav Links */}
        <ul
          className={`absolute left-1/2 transform -translate-x-1/2 lg:static lg:flex lg:gap-8 text-center transition-all duration-300 ${isOpen ? "block top-20 bg-[#0c0514] w-full py-2" : "hidden lg:block"
            }`}
        >
          <li className="py-2 lg:py-0">
            <a href="#" className="text-white font-semibold">
              Laptop
            </a>
          </li>
          <li className="py-2 lg:py-0">
            <a href="#" className="text-white font-semibold">
              Mini Pc
            </a>
          </li>
        </ul>

        {/* Icons */}
        <div className="hidden lg:flex gap-4">
          {/* Cart Icon */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-gray-400"
          >
            <path
              d="M13.235 14.9999C13.234 14.6506 13.321 14.3067 13.488 13.9999H5.451C5.61855 14.3065 5.70592 14.6505 5.705 14.9999C5.71876 15.5141 5.52864 16.013 5.17608 16.3876C4.82353 16.7623 4.33715 16.9824 3.823 16.9999C3.29257 16.9999 2.78386 16.7892 2.40879 16.4141C2.03371 16.039 1.823 15.5303 1.823 14.9999C1.823 14.4694 2.03371 13.9607 2.40879 13.5857C2.78386 13.2106 3.29257 12.9999 3.823 12.9999C3.881 12.9999 3.939 12.9999 3.997 13.0089L4.765 10.9499L3.87 1.99988H1V0.999878H4.295C4.41351 1.00882 4.52522 1.05871 4.61097 1.141C4.69672 1.22328 4.75118 1.33284 4.765 1.45088L4.918 2.99988H16.529C16.5939 2.99792 16.6585 3.00975 16.7184 3.03458C16.7784 3.05941 16.8324 3.09669 16.877 3.14394C16.9215 3.19119 16.9555 3.24735 16.9767 3.30871C16.9979 3.37006 17.0058 3.43522 17 3.49988V8.49988C17.0072 8.6145 16.9732 8.72792 16.904 8.81963C16.8349 8.91133 16.7352 8.97527 16.623 8.99988L5.568 11.4469L5 12.9999H15.117C15.5167 12.9763 15.9144 13.0732 16.2584 13.2781C16.6025 13.483 16.8771 13.7865 17.0467 14.1492C17.2163 14.5119 17.2732 14.9173 17.2098 15.3127C17.1465 15.7081 16.9659 16.0754 16.6915 16.367C16.4171 16.6586 16.0615 16.8612 15.6706 16.9484C15.2798 17.0356 14.8718 17.0035 14.4994 16.8562C14.127 16.7089 13.8074 16.4533 13.582 16.1223C13.3566 15.7913 13.2357 15.4003 13.235 14.9999Z"
              fill="#A1A1A6"
              stroke="#A1A1A6"
              strokeWidth="0.5"
            />
          </svg>

          {/* User Icon */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-gray-400"
          >
            <path
              d="M14.5002 14.5001V13.4027C14.5002 12.2465 13.4558 11.3956 12.8332 10.9912C11.5765 10.1751 9.81492 9.70698 8.0001 9.70698C6.18528 9.70698 4.42369 10.1751 3.16702 10.9912C2.54444 11.3956 1.5 12.2465 1.5 13.4027V14.5001H14.5002ZM8.0001 6.49998C9.37838 6.49998 10.4997 5.37866 10.4997 4.00038C10.4997 2.6216 9.37838 1.49988 8.0001 1.49988C6.62132 1.49988 5.4996 2.6216 5.4996 4.00038C5.4996 5.37866 6.62132 6.49998 8.0001 6.49998Z"
              fill="#A1A1A6"
            />
          </svg>
        </div>

        {/* Mobile Toggler */}
        <button
          className="lg:hidden p-2 text-gray-400"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Lower Section */}
      <div className="bg-[#1d1d1f]/90 backdrop-blur-sm py-2">
        <div className="container mx-auto px-4 max-w-[1248px]">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Left */}
            <div className="text-center md:text-left mb-2 md:mb-0">
              <h4 className="text-white text-lg font-normal">Rover N150</h4>
            </div>

            {/* Right */}
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <div className="flex gap-6 flex-wrap justify-center text-gray-100">
                <span className="text-sm font-normal">Overview</span>
                <span className="text-sm font-normal">Tech Specs</span>
                <span className="text-sm font-normal">Driver</span>
              </div>
              <button className="bg-blue-600 text-white text-sm font-normal px-8 py-1 rounded-full cursor-pointer">
                Buy
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
