import React from 'react';
import Kg from '../../assets/img/product/1kg.png';
import Bodyshape from '../../assets/img/shape/body-shape.png';

const Product2 = () => {
    return (
        <section className="pb-[435px] overflow-hidden relative pt-[200px]">
            <div className="container max-w-[1248px] mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 ">
                    {/* Product Text */}
                    <div className="product_text text-white md:w-1/2 px-4 md:px-8 ml-[90px]">
                        <h1 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-b from-white
                         to-purple-600 bg-clip-text text-transparent">15mm Thin, Under 1kg</h1>
                        <p className="text-base md:text-lg leading-relaxed">
                            At just 15 mm thin and less than 1 kg in weight, the
                            Rover N150 fits your life effortlessly. It slips into any bag,
                            sits lightly in your hand, and looks good on every desk.
                            A precision-crafted metal top cover adds durability and sophistication, without the bulk. <br /><br />

                            The Qbits Rover N150 is built to go wherever your
                            ideas take you. Its metal top cover and slim profile
                            make it durable enough for the road and elegant
                            enough for the desk.
                        </p>
                    </div>

                    {/* Product Image */}
                    <div className="product_img md:w-1/2 flex items-center px-4 md:px-0">
                        <img src={Kg} alt="Rover N150" className="absolute right-0 bottom-0 " />
                        <img src={Bodyshape} alt="Rover N150" className="absolute bottom-[170px] right-[-220px] z-1 " />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Product2;
