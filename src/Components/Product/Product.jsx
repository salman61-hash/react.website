import React from "react";
import Processor from "../../assets/img/product/processor.png";
import Kg from "../../assets/img/product/1kg.png";
const ProductSection = () => {
  const features = [
    { title: "4 Cores", subtitle: "4 Threads" },
    { title: "4 Cores", subtitle: "4 Threads" },
    { title: "4 Cores", subtitle: "4 Threads" },
    { title: "4 Cores", subtitle: "4 Threads" },
  ];

  

  return (
    <section className="py-10 bg-[#0c0514]">
      <div className="container mx-auto px-4 max-w-[1248px]">
        {/* Title + Text */}
        <div className="text-center mb-10">
          <h5 className="mt-5 text-white text-lg md:text-xl font-medium">
            Powerfully Efficient. Quietly Brilliant.
          </h5>
          <h2 className="text-[#d9b8fe] text-3xl md:text-5xl font-bold my-4">
            13th Gen Intel® N150 Processor
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-sm md:text-base">
            Inside is the 13th Gen Intel® Processor N150, a 4-core chip designed for
            balance. With speeds up to 3.6 GHz and a base power draw of just 6W, it delivers
            fluid performance without the heat or fan noise. Perfect for focused productivity,
            creative flow, and everyday multitasking.
          </p>
        </div>

        {/* Main Image */}
        <div className="text-center mb-10">
          <img src={Processor} alt="Processor" className="mx-auto max-w-full" />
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
    </section>
  );
};

export default ProductSection;
