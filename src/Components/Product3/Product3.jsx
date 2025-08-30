import React from 'react'
import Display from "../../assets/img/product/display.png";

const Product3 = () => {

    const features = [
        { title: "60Hz", subtitle: "Refresh Rate" },
        { title: "16:10", subtitle: "Aspect Ratio" },
        { title: "NITs: 260", subtitle: "SRGB 99%" },
        { title: "1920 X 1200", subtitle: "FHD IPS Display" },
    ];
    return (
        <div>
            <div className="container mx-auto px-4 max-w-[1248px]">
                <div className="text-center mb-10">
                    <h4 className="text-lg font-medium text-white">See More. Do More.</h4>
                    <h2 className="text-3xl md:text-3xl font-bold bg-gradient-to-l from-white
                         to-purple-600 bg-clip-text text-transparent">14 inch Narrow Bezel Screen</h2>
                </div>
                {/* Features Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    {features.map((feature, index) => (
                        <div key={index} className="mb-4">
                            <h3 className=" text-xl md:text-2xl font-semibold bg-gradient-to-b from-white to-purple-600 bg-clip-text text-transparent">
                                {feature.title}
                            </h3>
                            <p className="text-gray-300">{feature.subtitle}</p>
                        </div>
                    ))}
                </div>


            </div>
            <div className="w-full flex flex-col items-center justify-center ">
                <img
                    src={Display}
                    alt="Display"
                    className="w-[90%] md:w-full h-auto mt-[-100px] md:mt-[-150px]"
                />

                <p className="
      text-white text-center 
      max-w-[90%] md:max-w-[800px] 
      px-4 mt-[230px] 
      text-sm md:text-base lg:text-lg absolute
  ">
                    A 14-inch IPS display with 1920×1200 resolution gives you sharper visuals and more space to think vertically.
                    The 16:10 aspect ratio adds breathing room for browsing, writing, and multitasking. More screen, less bezel.
                    The 16:10 aspect ratio gives you room to write, sketch, scroll, and create without feeling cramped.
                    Crisp resolution, lifelike color, and a matte finish make everything more readable, more beautiful, and more comfortable for long sessions.
                </p>
            </div>


        </div>
    )
}

export default Product3
