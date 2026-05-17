import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import G14 from '../assets/images/about/g14.png';
import PageHero from '@/components/PageHero';
import Tel from '../assets/images/about/tel.png'
import Call from "../assets/images/offer/call.png";
import Car from "../assets/images/offer/car.png";
import Location from "../assets/images/about/location.png";
import Warehouse from "../assets/images/about/warehouse.png";
import Whyus from "../assets/images/about/whyus.png";
import BrandPromotion from "../assets/images/Home/BrandPromotion.png";
import { toast } from "react-hot-toast";

function Contact() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Load logged-in user info
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setForm((prev) => ({ ...prev, name: user.name, email: user.email }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login first to submit a message!");
      navigate("/login");
      return;
    }

    const confirm = window.confirm("Do you want to submit this message?");
  if (!confirm) return;

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/contact/submit`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        setForm({ ...form, subject: "", message: "" });
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit message.");
    }
  };

  return (


    <div className='min-h-screen text-mainbackground'>
      <PageHero
        eyebrow="Talk with us"
        title="Contact Hekto Furniture"
        description="Questions, support, delivery details, and design guidance all belong here. This layout is now spaced and styled to stay readable across desktop and mobile."
      />

    {/* main body */}
      <div className='site-shell mt-10 mb-10 grid gap-8 xl:grid-cols-[1.05fr_0.95fr]'>
       <div className='section-shell flex flex-col justify-center gap-4 px-4 py-8 md:px-8 md:py-10'>
        <h1 className='text-2xl font-semibold md:font-bold md:text-4xl'>Information About Us</h1>
        <p className='text-left leading-8 text-[#5e5142]'>
        At Hekto Furniture, we believe every space deserves comfort, elegance, and durability. 
        Our mission is to bring you timeless designs that blend style with functionality, making 
        your home truly yours. From modern essentials to classic favorites, we’re here to craft 
        furniture that reflects your lifestyle and adds warmth to every corner. We are committed 
        to quality craftsmanship and sustainable materials that stand the test of time. With Hekto,
        you don’t just buy furniture—you create a home you’ll love....
        </p>

        <img src={Warehouse } alt='main logo warehouse' 
        className='h-[260px] w-full rounded-[24px] object-cover shadow-[0_18px_45px_rgba(56,40,24,0.10)] transition hover:scale-[1.01] md:h-[440px]'/>
       </div>


        {/* Contact Way */}
        <div className="section-shell flex flex-col items-center gap-4 px-4 py-8 md:px-8 md:py-10">
          <h1 className="text-2xl font-semibold md:font-bold md:text-4xl mb-4">
            Contact Way
          </h1>

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
            {/* first one */}
            <div className="premium-panel flex items-center space-x-3 p-4 transition hover:shadow-md">
              <img 
                src={Call} 
                alt="Call" 
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-sm text-left text-[#5f5244]">
                <p className="font-medium">Tel: +977 9816413787</p>
                <p className="font-medium">Email: hetkofurniture@gmail.com</p>
              </div>
            </div>

            {/* second one */}
            <div className="premium-panel flex items-center space-x-3 p-4 transition hover:shadow-md">
              <img 
                src={Tel} 
                alt="Telephone" 
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-sm text-left text-[#5f5244]">
                <p className="font-medium">Support Forums </p>
                <p className="font-medium">24/7 Open For All</p>
              </div>
            </div>

            {/* third one */}
            <div className="premium-panel flex items-center space-x-3 p-4 transition hover:shadow-md">
              <img 
                src={Location} 
                alt="Location" 
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-sm text-left text-[#5f5244]">
                <p className="font-medium">Sainamaina -10 Saljhandi</p>
                <p className="font-medium">Rupandehi, Mahindra highway</p>
              </div>
            </div>

            {/* fourth one */}
            <div className="premium-panel flex items-center space-x-3 p-4 transition hover:shadow-md">
              <img 
                src={Car} 
                alt="delivery" 
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-sm text-left text-[#5f5244]">
                <p className="font-medium">Free standard Delivery</p>
                <p className="font-medium">all over Nepal</p>
              </div>
            </div>
          </div>

          <section className="mt-14 mb-2 flex flex-col items-center text-center gap-6">
          <h2 className="text-2xl md:text-3xl font-bold">Why Choose Us?</h2>
          <img 
            src={Whyus} 
            alt="Why Choose Us" 
            className="w-full object-contain rounded-[24px] shadow-md hover:scale-[1.01] transition"
          />
          
          <p className="max-w-2xl py-4 text-left leading-8 text-[#5f5244]">
            We combine <span className="font-semibold">craftsmanship, sustainability, and timeless design</span> 
            to deliver furniture that transforms your space into a home. 
            With us, you get more than just furniture — you get comfort, 
            durability, and service that cares about you. 
            Our creations are built to inspire everyday living while adding a touch of elegance. 
            At Hekto Furniture, we turn houses into homes you’ll love coming back to.
          </p>
        </section>

        </div>   
      </div>



      <div className='site-shell mt-10 mb-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]'>
        <div className='section-shell flex flex-col justify-center gap-6 px-4 py-8 md:px-8 md:py-10'> 
          <div>
          <p className='font-bold text-2xl md:text-4xl'>Get In Touch</p>
          <p className='py-6 text-left leading-8 text-[#5f5244] md:py-10'> We’d love to hear from you! Whether you have a 
            question, feedback, or just want to say hello, feel 
            free to reach out. Our team is always ready to assist 
            you and make your experience better.</p>
          </div>

          {/* form section */}
            <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="text"
                name="name"
                placeholder="Your Name*"
                value={form.name}
                onChange={handleChange}
                required
                className="h-12 w-full rounded-2xl border border-[#d7c7b6] bg-white/85 px-4 text-black"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email*"
                value={form.email}
                onChange={handleChange}
                required
                className="h-12 w-full rounded-2xl border border-[#d7c7b6] bg-white/85 px-4 text-black"
              />
            </div>
            <div className="space-y-4">
              <input
                type="text"
                name="subject"
                placeholder="Subject*"
                value={form.subject}
                onChange={handleChange}
                required
                className="h-12 w-full rounded-2xl border border-[#d7c7b6] bg-white/85 px-4 text-black"
              />
              <textarea
                name="message"
                placeholder="Type Your Message*"
                value={form.message}
                onChange={handleChange}
                required
                className="min-h-[180px] w-full rounded-[24px] border border-[#d7c7b6] bg-white/85 p-4 text-black"
              />
            </div>
            <div className="flex justify-start">
              <button
                type="submit"
                className="mt-2 h-12 rounded-2xl bg-mainbackground px-8 text-gray-100 transition-transform hover:scale-[1.01]"
              >
                Submit
              </button>
            </div>
          </form>
        </div>

        <div className='section-shell p-4 md:p-8'>
          <img src={G14} alt="Get In Touch"
           className='h-full min-h-[300px] w-full rounded-[24px] bg-mainbackground object-cover transition hover:scale-[1.01]' />
        </div>
      </div>


        <section className="site-shell">
            <div className="container flex items-center justify-center mt-16 mb-16">
              <img src={BrandPromotion} alt="brandpromotion" className="sm:h-10 md:h-20 sm:px-4 md:px-10"/>
            </div>
        </section>
     
    </div>
  )
}

export default Contact
