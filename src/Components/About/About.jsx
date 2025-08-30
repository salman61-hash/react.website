import React from 'react';
import about01 from '../../assets/img/about-img/about-01.png';
import about02 from '../../assets/img/about-img/about-02.png';
import about03 from '../../assets/img/about-img/about-03.png';
import about04 from '../../assets/img/about-img/about-04.png';
import about05 from '../../assets/img/about-img/about-05.png';

const About = () => {
  return (
    <section className=" bg-[#0c0514]">
      <div className="container mx-auto px-4">
        {/* Title */}
        <h2 className="text-center text-4xl md:text-5xl font-bold text-white mb-12">
          Explore Feature
        </h2>

        {/* Images Grid */}
        <div className="flex flex-wrap -mx-2">
          <div className="w-full lg:w-7/12 px-2 mb-4">
            <img
              src={about05}
              alt="About 05"
              className="w-full mb-2 rounded-lg object-cover"
            />
          </div>
          <div className="w-full lg:w-5/12 px-2 mb-4">
            <img
              src={about03}
              alt="About 03"
              className="w-full mb-2 rounded-lg object-cover"
            />
          </div>
          <div className="w-1/3 px-2 mb-4">
            <img
              src={about02}
              alt="About 02"
              className="w-full mb-2 rounded-lg object-cover"
            />
          </div>
          <div className="w-1/3 px-2 mb-4">
            <img
              src={about04}
              alt="About 04"
              className="w-full mb-2 rounded-lg object-cover"
            />
          </div>
          <div className="w-1/3 px-2 mb-4">
            <img
              src={about01}
              alt="About 01"
              className="w-full mb-2 rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
