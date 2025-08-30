import React from 'react'
import Payment from "../../assets/img/payment/payment.png";

const Footer = () => {
  return (
    <div className="bg-black py-10">
      <div className="container mx-auto px-4 max-w-[1248px] text-white grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        <div>
          <h1 className="font-bold text-lg mb-2">Contact us</h1>
          <p className="text-sm leading-6">
            Level 11, <br />
            Mirpur Shopping Center, <br />
            Mirpur 2, Dhaka <br />
            01312145675, +880258051021 <br />
            info@myqbits.com
          </p>
        </div>

        <div>
          <h1 className="font-bold text-lg mb-2">Customer Service</h1>
          <p className="text-sm leading-6">
            Register My Product <br />
            Ordering & Payment <br />
            Shipping Policy <br />
            Return Policy <br />
            Warranty Policy <br />
            Affiliate Program
          </p>
        </div>

        <div>
          <h1 className="font-bold text-lg mb-2">Information</h1>
          <p className="text-sm leading-6">
            About us <br />
            Contact <br />
            Offers & Coupons <br />
            Privacy Policy <br />
            Terms & Conditions <br />
            FAQ
          </p>
        </div>

        <div>
          <h1 className="font-bold text-lg mb-2">Payment With</h1>
          <img src={Payment} alt="payment" className="w-[200px] mt-2" />
        </div>
      </div>
    </div>
  )
}

export default Footer
