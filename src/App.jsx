import React from 'react';
import Home from './Components/Home/Home';



const App = () => {
  return (
    <div>
      <Home/>
    </div>
  //   <div className="min-h-screen bg-gray-900 font-sans relative">
  //     {/* Navbar */}
      

  //     <main
  //       className="relative w-full min-h-screen flex flex-col justify-start items-center overflow-hidden 
  //                  bg-[url('./assets/background.jpg')] bg-cover bg-center"
  //     >
  //       {/* Gradient Overlay */}
  //       <div className="absolute inset-0 bg-gradient-to-b from-purple-900/80 via-purple-800/70 to-purple-900/80" />

  //       {/* Hero Section */}
  //       <div className="relative w-full max-w-[1986px] mx-auto z-20">
  //         {/* Rover Title */}
  //         <div
  //           className="absolute z-30"
  //           style={{
  //             top: '144px',
  //             left: '362px',
  //             width: '539px',
  //           }}
  //         >
  //           <img
  //             src={TitleImg}
  //             alt="Rover N150 Title"
  //             className="w-full h-[144px] object-contain drop-shadow-2xl"
  //           />
  //         </div>

  //         {/* Spark directly under Rover Title */}
  //         <div
  //           className="absolute z-20"
  //          style={{
  //   top: '-170px', // moved 28px up from 288px
    
  //   width: '1369px',
  //   height: '819px',
  //   flexShrink: 0,
  //   aspectRatio: '141/91',
  // }}
  //         >
  //           <img
  //             src={SparkSVG}
  //             alt="Spark under title"
  //             className="w-full h-full object-contain"
  //           />
  //         </div>

  //         {/* Laptop below Spark */}
  //         <div
  //           className="flex justify-center relative z-30"
  //           style={{
  //             marginTop: '300px', // 298px (spark top) + 819px (spark height) + 10px (gap)
  //           }}
  //         >
  //           <img
  //             src={LaptopImg}
  //             alt="Laptop on rocks"
  //             className="w-[700px] aspect-[208/129] object-contain"
  //           />
  //         </div>

  //         {/* Text under laptop */}
  //         <div className="mt-6 text-center px-4 relative z-30">
  //           <h1
  //             className="text-white font-bold text-[30px] leading-[30px] mb-1"
  //             style={{ fontFamily: '"SF Pro Display"', fontWeight: 700 }}
  //           >
  //             Affordable Excellence in Performance
  //           </h1>
  //           <p
  //             className="text-white text-[20px] leading-[24px]"
  //             style={{ fontFamily: '"SF Pro Display"', fontWeight: 400 }}
  //           >
  //             Powered by the 13th Gen Intel® N150 Processor, this affordable device delivers smooth, efficient performance <br />
  //             with 4 cores, speeds up to 3.6 GHz, and ultra-low 6W power consumption.
  //           </p>
  //         </div>
  //       </div>
  //     </main>
  //     <About />
  //   </div>
  );
};

export default App;