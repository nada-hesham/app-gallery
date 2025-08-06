
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-100 border-gray-200 shadow fixed top-0 end-0 start-0 z-[999]">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
       
        <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-2xl p-2 rounded">
          Product Gallery
        </span>

       
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="md:hidden text-purple-600 p-2 w-10 h-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
          aria-label="Toggle menu"
        >
          <svg
            className="w-5 h-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

       
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } w-full md:flex md:w-auto md:items-center`}
        >
          <ul className="flex flex-col md:flex-row text-purple-500 font-medium text-lg gap-4 mt-4 md:mt-0">
            <li>
              <NavLink to="/" className="px-3 py-2 hover:text-purple-700">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/AllProduct" className="px-3 py-2 hover:text-purple-700">
                Products
              </NavLink>
            </li>
            <li>
              <a href="#footer" className="px-3 py-2 hover:text-purple-700">
                Content
              </a>
            </li>
          </ul>
        </div>

    
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 640 640"
          className="size-8 cursor-pointer ml-4"
        >
          <path
          
            fill="#a800b7"
            d="M320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576C388.8 576 451.3 548.8 497.3 504.6C504.6 497.6 506.7 486.7 502.6 477.5C498.5 468.3 488.9 462.6 478.8 463.4C473.9 463.8 469 464 464 464C362.4 464 280 381.6 280 280C280 207.9 321.5 145.4 382.1 115.2C391.2 110.7 396.4 100.9 395.2 90.8C394 80.7 386.6 72.5 376.7 70.3C358.4 66.2 339.4 64 320 64z"
          />
        </svg>
      </div>
    </nav>
  );
}
