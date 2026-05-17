import React from 'react'
import facebook from '../../assets/images/Home/fb.png';
import instagram from '../../assets/images/Home/insta.png' ;
import twitter from '../../assets/images/Home/twitter.png';
import { Link } from "react-router-dom";

function Footer() {
  return ( 
    <footer className='container mt-10 overflow-hidden rounded-t-[36px] border border-[#d9cbb8] bg-[linear-gradient(135deg,#21342d_0%,#2d4a3f_55%,#8a633d_100%)] text-white shadow-[0_-10px_40px_rgba(55,38,24,0.10)]'>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-10 md:py-[85px] px-8 md:px-6 py-16 ">
        
       <div className='md:px-4 '>
        <header>
          <h1 className='text-3xl font-bold tracking-[0.08em] uppercase'>Hekto</h1>
          </header>
        
        <div className='mt-4 space-y-4'>
          <div className='flex items-center'>
              <input placeholder='Enter Your Email' className='h-10 px-3 rounded-l-xl border border-white/20 bg-white/95 text-[#21312a] focus:outline-none focus:ring-2 focus:ring-[#d6b07a]'></input>
              <Link to ="signup">
                <button button className='h-10 rounded-r-xl rounded-l-none px-6 secondary-btn whitespace-nowrap'>Sign up</button>
              </Link>

          </div>
          <div className='flex flex-col text-sm'>
            <p>Contact Info</p>
            <p>Ktm Lalitpur -Ganesh Margh Near Ganesh Mandir</p>
          </div>  
        </div>
       </div>


       <div className='md:px-10 '>
        <header>
          <h1 className='text-xl font-bold '>Categories</h1>
        </header>
          <div className='mt-4 text-sm'>
          <nav>
            <ul >
              <li className='py-1'><a href="/product">Beds</a></li>
              <li className='py-1'><a href="/product">Chairs</a></li>
              <li className='py-1'><a href="/product">Wardrobes</a></li>
              <li className='py-1'><a href="/product">Dining Table</a></li>
              <li className='py-1'><a href="/product">Door Frames</a></li>
            </ul>
          </nav>
          </div>
       </div>


       <div className='md:px-10 '>
        <header>
          <h1 className='text-xl font-bold '>Customer Care</h1>
        </header>
          <div className='mt-4 text-sm'>
          <nav>
            <ul >
              <li className='py-1'><a href="#">My Account</a></li>
              <li className='py-1'><a href="#">Discount</a></li>
              <li className='py-1'><a href="#">Returns</a></li>
              <li className='py-1'><a href="#">Orders History</a></li>
              <li className='py-1'><a href="#">Order Tracking</a></li>
            </ul>
          </nav>
          </div>
       </div>


      <div className='md:px-10 '>
              <header>
                <h1 className='text-xl font-bold '>Company</h1>
              </header>
                <div className='mt-4 text-sm'>
                <nav>
                  <ul >
                    <li className='py-1'><Link to="/about">About Us</Link></li>
                    <li className='py-1'><Link to="/product">Browse the Shop</Link></li>
                    <li className='py-1'><Link to="/contact">Contact</Link></li>
                    <li className='py-1'><Link to="/signup">Create Account</Link></li> 
                    <li className='py-1'><Link to="/login">Login</Link></li>
                    <li className='py-1'><Link to="/product">Collections</Link></li>
                  </ul>
                </nav>
                </div>
            </div>
            


      </div>



     <div className='flex flex-col items-center justify-between gap-4 border-t border-white/10 bg-[rgba(16,24,21,0.25)] px-6 py-4 md:flex-row'>
      <div className='ml-2 text-white'>
        <p>&copy;Hekto -All Right Reserved .</p>
      </div>


      

        <div className='flex flex-row gap-2 mr-4'>
          <a href="https://www.facebook.com/shrestha.surajan">
            <img src={facebook} alt= "fb-logo" className='w-6 h-6 '/>
          </a>
          
          <a href="https://www.facebook.com/shrestha.surajan">
           <img src={instagram} alt= "insta-logo" className='w-6 h-6 '/>
          </a>

         <a href="https://www.facebook.com/shrestha.surajan">
          <img src={twitter} alt= "twitter-logo" className='w-6 h-6 '/>
         </a>
          
        </div>
   </div>
    
    </footer>
  )
}

export default Footer
