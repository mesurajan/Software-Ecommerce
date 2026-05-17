// src/components/Header.jsx
import React, { useState } from "react";
import { CiMail, CiSearch } from "react-icons/ci";
import { MdOutlinePhoneInTalk } from "react-icons/md";
import { BsCart } from "react-icons/bs";
import { FaChevronDown, FaRegUser } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { clearUser } from "../../Apps/Reducers/UserSlice";
import hetkologo from "../../assets/images/Home/logo.png";


function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const user = useSelector((state) => state.user.user);
  const cartCount = useSelector((state) => state.cart.count);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);

  const dispatch = useDispatch();
  const navigate = useNavigate();



  // ✅ Logout handler: clear session but stay on same page
  const handleLogout = () => {
    dispatch(clearUser());
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    setProfileOpen(false);
    navigate("/");
  };

  const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};


  return (
    <div className="w-full">
      {/* Top Contact Bar */}
      <header className="text-sm fixed top-0 left-0 right-0 z-50 mb-40">
        <div className="border-b border-white/10 bg-[linear-gradient(90deg,#20352d_0%,#2d4a3f_60%,#8a633d_100%)] shadow-lg">
          <div className="site-shell flex flex-col gap-2 py-2 text-white/90 md:flex-row md:items-center md:justify-between">
            {/* Left contact info */}
            <div className="flex flex-wrap items-center gap-4 md:gap-8">
              <div className="flex items-center gap-1 md:gap-4 cursor-pointer ">
                <CiMail />
                <a href="mailto:hetkofurniture@gmail.com">
                  <p className="break-all sm:break-normal">hetkofurniture@gmail.com</p>
                </a>
              </div>
              <div className="flex items-center gap-1">
                <MdOutlinePhoneInTalk className="cursor-pointer" />
                <a href="tel:+1234567890"> +977 9816413787</a>
              </div>
            </div>

            {/* Right side actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 md:justify-end">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1 cursor-pointer">
                  <p>English</p>
                  <FaChevronDown />
                </div>
                <div className="flex items-center gap-2">
                  <p>USD</p>
                  <FaChevronDown />
                </div>
                
                <div className="flex items-center gap-2">
                 <Link to="/wishlist">
                    <button className="flex items-center gap-1 relative">
                      <span>Wishlist</span>
                      <FaRegHeart />
                      {wishlistCount > 0 && (
                        <span className="absolute -top-2 -right-2 flex items-center justify-center h-4 w-4 text-xs text-white bg-red-500 rounded-full">
                          {wishlistCount}
                        </span>
                      )}
                    </button>
                  </Link>
                </div>
              </div>

                   {/* Cart */}
              <div className="relative h-[40px] w-[40px] md:h-[50px] md:w-[50px] flex items-center justify-center rounded cursor-pointer">
                <Link
                  to="/cart"
                  className="flex items-center justify-center w-full h-full"
                >
                  <BsCart />
                  {cartCount > 0 && (
                    <div className="absolute flex items-center justify-center h-4 w-4 text-xs text-white bg-red-500 rounded-full top-1 right-1">
                      {cartCount}
                    </div>
                  )}
                </Link>
              </div>

                {/* Profile Section */}
                {user ? (
                  <div className="relative">
                    <button
                      onClick={() => setProfileOpen(!profileOpen)}
                      className="flex items-center gap-1"
                    >
                      <FaRegUser />
                      <FaChevronDown />
                    </button>

                    {profileOpen && (
                      <div className="absolute right-0 mt-2 w-40 bg-white text-black shadow-lg rounded z-50">
                        <Link
                          to="/profile"
                          className="block px-4 py-2 hover:bg-gray-100"
                          onClick={() => setProfileOpen(false)}
                        >
                          Profile Settings
                        </Link>
                        <Link
                          to="/myorders"
                          className="block px-4 py-2 hover:bg-gray-100"
                          onClick={() => setProfileOpen(false)}
                        >
                          Orders
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 hover:bg-gray-100"
                        >
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link to="/login" className="flex items-center gap-1">
                    Login <FaRegUser />
                  </Link>
                )}
              </div>
            </div>
          </div>


        {/* Main Navigation */}
        <nav className="site-shell relative mt-2 flex items-center justify-between rounded-b-[28px] border border-white/70 bg-[rgba(255,249,242,0.94)] py-3 text-black shadow-[0_14px_40px_rgba(47,35,22,0.10)] backdrop-blur-xl">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#234038_0%,#406253_100%)] shadow-md">
              <img src={hetkologo} alt="Hekto logo" className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-[25px] font-extrabold ml-0 text-primary tracking-[0.08em] uppercase">
                Hekto
              </h1>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#8a633d]">
                Crafted Living
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6 justify-end items-center flex-1 text-[13px] md:px-10 lg:px-16 xl:px-24">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-primary font-semibold border-b-2 border-secondary pb-1"
                    : "text-[#3f3a34] hover:text-primary"
                }
                onClick={(e) => {
                  // If already on home, scroll to top
                  if (window.location.pathname === "/") {
                    e.preventDefault(); // Prevent React Router re-navigation
                    scrollToTop();
                  }
                }}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/product"
                className={({ isActive }) =>
                  isActive
                    ? "text-primary font-semibold border-b-2 border-secondary pb-1"
                    : "text-[#3f3a34] hover:text-primary"
                }
              >
                Products
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "text-primary font-semibold border-b-2 border-secondary pb-1"
                    : "text-[#3f3a34] hover:text-primary"
                }
              >
                About Us
              </NavLink>
            </li>
        

            <li>
              <NavLink
                to="/Contact"
                className={({ isActive }) =>
                  isActive
                    ? "text-primary font-semibold border-b-2 border-secondary pb-1"
                    : "text-[#3f3a34] hover:text-primary"
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Search Bar - Desktop */}
          <div className="items-center justify-end flex-1 hidden max-w-xs gap-0 lg:flex">
            <input
              type="text"
              className="h-10 w-full rounded-l-xl border border-[#dccdb9] bg-white/85 px-3 focus:outline-none focus:ring-2 focus:ring-[#b47b39]/40"
              placeholder="Search..."
            />
            <div className="flex h-10 items-center justify-center rounded-r-xl px-4 cursor-pointer bg-primary">
              <CiSearch color="white" size={20} />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="text-2xl lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="absolute left-0 z-50 mt-2 w-full rounded-[24px] border border-[#e1d3c0] bg-[#fffaf4] p-5 text-black shadow-xl top-full lg:hidden">
              <ul className="flex flex-col gap-4 text-sm text-center">
                <li>
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      isActive
                        ? "text-primary font-semibold border-b-2 border-secondary pb-1"
                        : "text-[#3f3a34] hover:text-primary"
                    }
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/product"
                    className={({ isActive }) =>
                      isActive
                        ? "text-primary font-semibold border-b-2 border-secondary pb-1"
                        : "text-[#3f3a34] hover:text-primary"
                    }
                  >
                    Products
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/about"
                    className={({ isActive }) =>
                      isActive
                        ? "text-primary font-semibold border-b-2 border-secondary pb-1"
                        : "text-[#3f3a34] hover:text-primary"
                    }
                  >
                    About US
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/Contact"
                    className={({ isActive }) =>
                      isActive
                        ? "text-primary font-semibold border-b-2 border-secondary pb-1"
                        : "text-[#3f3a34] hover:text-primary"
                    }
                  >
                    Contact
                  </NavLink>
                </li>
              </ul>

              <div className="flex gap-2 mt-4">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full px-2 py-1 border rounded"
                />
                <button className="px-3 py-1 text-white rounded bg-background">
                  <CiSearch />
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>
    </div>
  );
}

export default Header;
