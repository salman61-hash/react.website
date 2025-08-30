import React from 'react';
import Processor1 from '../assets/processor 1.svg';
import RAM1 from '../assets/RAM 1.svg';
import GPU1 from '../assets/GPU 1.svg';
import Display1 from '../assets/Display 1.svg';
import Webcam1 from '../assets/Webcam 1.svg';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-900 font-sans relative">
      <main
        className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden 
                   bg-gradient-to-b from-purple-900 via-purple-800 to-purple-900"
      >
        {/* About Section */}
        <div className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 z-20 text-center">
          {/* Title */}
          <h2 className="text-white text-3xl sm:text-4xl font-bold mb-12">About Us</h2>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Team Card */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg shadow-lg transform hover:scale-105 transition duration-300">
              <img src={Processor1} alt="Our Team" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2">Our Team</h3>
              <p className="text-gray-300 text-sm">
                A dedicated group of innovators driving AI advancements with passion and expertise.
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg shadow-lg transform hover:scale-105 transition duration-300">
              <img src={RAM1} alt="Our Vision" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2">Our Vision</h3>
              <p className="text-gray-300 text-sm">
                To advance our understanding of the universe through AI, accessible to all.
              </p>
            </div>

            {/* Mission Card */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg shadow-lg transform hover:scale-105 transition duration-300">
              <img src={GPU1} alt="Our Mission" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2">Our Mission</h3>
              <p className="text-gray-300 text-sm">
                To create AI tools that enhance human discovery and efficiency worldwide.
              </p>
            </div>

            {/* Innovation Card */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg shadow-lg transform hover:scale-105 transition duration-300">
              <img src={Webcam1} alt="Innovation" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2">Innovation</h3>
              <p className="text-gray-300 text-sm">
                Pioneering cutting-edge technology for a smarter future.
              </p>
            </div>

            {/* Support Card */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg shadow-lg transform hover:scale-105 transition duration-300">
              <img src={Display1} alt="Customer Support" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2">Customer Support</h3>
              <p className="text-gray-300 text-sm">
                Dedicated assistance to ensure your experience is seamless.
              </p>
            </div>
          </div>

          {/* Footer Text */}
          <div className="mt-12 text-center max-w-3xl mx-auto">
            <h4 className="text-white text-lg sm:text-xl font-semibold mb-2">Powerfully Efficient. Quietly Brilliant.</h4>
            <p className="text-gray-300 text-sm sm:text-base">
              At xAI, we leverage the 13th Gen Intel® N150 Processor with a 4-core design, speeds up to 3.6 GHz, and
              ultra-low 6W power consumption to deliver innovative solutions. Our commitment to advancing human
              discovery shines through every product we create.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;
