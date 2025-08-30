import React from "react";
import Hero03 from "../../assets/img/hero-img/hero-03.png";
import HeroTextImg from "../../assets/img/hero-img/hero-text-img.png";
import Hero02 from "../../assets/img/hero-img/hero-02.png";
import HeroLaptop from "../../assets/img/hero-img/hero-laptop-img.png";
import BodyShape from "../../assets/img/shape/body-shape.png";

const Hero = () => {
  return (
    <section className="relative overflow-hidden py-[150px] mb-[120px]">
      <img src={BodyShape} alt="Hero Text" className="absolute  top-[-45px] right-[-180px] z-1" />
      <img src={BodyShape} alt="Hero Text" className="absolute  bottom-[300px] left-[-224px] z-1" />
      {/* Background Shape */}
      <div className="absolute top-[-50px] left-0 z-0 ">
        <img src={Hero03} alt="Hero Background" className="max-w-full" />
      </div>

      <div className="container mx-auto relative px-4 max-w-[1248px]">
        <div className="flex flex-col items-center">
          {/* Hero Text Image */}
          <div className="relative mb-[40px] sm:mb-[50px] md:mb-[67px] w-full xl:w-10/12">
            <img src={HeroTextImg} alt="Hero Text" className="w-full relative" />
            <img
              src={Hero02}
              alt="Hero Shape 2"
              className="absolute top-[-120px] sm:top-[-180px] md:top-[-230px] right-[-30px] hidden lg:block md:right-[-80px] w-[100px] sm:w-[140px] md:w-auto z-1"
            />
          </div>

          {/* Hero Laptop Image */}
          <div className="w-full xl:w-12/12 mb-4 sm:mb-5 md:mb-6">
            <img
              src={HeroLaptop}
              alt="Hero Laptop"
              className="mx-auto w-full max-w-[480px] sm:max-w-[600px] md:max-w-full relative z-1"
            />
          </div>

          {/* Hero Text */}
          <div className="text-center px-2 sm:px-4">
            <h3 className="font-bold text-[20px] sm:text-[24px] md:text-[30px] text-white mb-[15px] sm:mb-[18px] md:mb-[22px]">
              Affordable Excellence in Performance
            </h3>
            <p className="font-normal text-[14px] sm:text-[16px] md:text-[20px] text-white leading-snug">
              Powered by the 13th Gen Intel® N150 Processor, this affordable device delivers smooth,
              efficient performance <br className="hidden sm:block" />
              with 4 cores, speeds up to 3.6 GHz, and ultra-low 6W power consumption.
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
