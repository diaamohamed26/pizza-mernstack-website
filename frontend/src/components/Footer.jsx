/* eslint-disable no-unused-vars */
import { NavLink } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaRegHeart, FaRegUser } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* Logo & About */}
        <div>
          <h1 className="text-2xl font-bold text-red-500 mb-4">PIZZA</h1>
          <p className="text-sm leading-relaxed">
            Serving delicious pizzas made with fresh ingredients 🍕. 
            Taste the tradition with every slice.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><NavLink to="/" className="hover:text-red-500">Home</NavLink></li>
            <li><NavLink to="/about" className="hover:text-red-500">About</NavLink></li>
            <li><NavLink to="/menu" className="hover:text-red-500">Menu</NavLink></li>
            <li><NavLink to="/services" className="hover:text-red-500">Services</NavLink></li>
            <li><NavLink to="/blog" className="hover:text-red-500">Blog</NavLink></li>
            <li><NavLink to="/gallery" className="hover:text-red-500">Gallery</NavLink></li>
            <li><NavLink to="/testimonials" className="hover:text-red-500">Testimonials</NavLink></li>
            <li><NavLink to="/contact" className="hover:text-red-500">Contact</NavLink></li>
          </ul>
        </div>

        {/* Customer Area */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Customer</h2>
          <ul className="space-y-2">
            <li>
              <NavLink to="/wishlist" className="flex items-center gap-2 hover:text-red-500">
                <FaRegHeart /> Wishlist
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" className="flex items-center gap-2 hover:text-yellow-500">
                <MdOutlineShoppingCart /> Cart
              </NavLink>
            </li>
            <li>
              <NavLink to="/auth" className="flex items-center gap-2 hover:text-red-400">
                <FaRegUser /> Login
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-500"><FaFacebookF /></a>
            <a href="#" className="hover:text-pink-500"><FaInstagram /></a>
            <a href="#" className="hover:text-sky-400"><FaTwitter /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} PIZZA Restaurant. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
