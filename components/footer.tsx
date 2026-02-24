"use client";

import {
  FacebookLogo,
  GoogleLogo,
  InstagramLogo,
  TwitterLogo,
} from "phosphor-react";

export default function Footer() {
  return (
    <>
      <footer className="bg-gray-100 py-10 px-6 md:px-12 mt-20">
        <section className="flex flex-col md:flex-row gap-8 justify-between text-gray-600">
          <div className="w-full md:w-1/3">
            {/* <img src="/images/logo4.svg" className="mb-10"> */}
            <div className="text-[36px] font-bold italic">MBejet</div>

            <p className="mb-6">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore.
            </p>
            {/* <p className="mb-6 font-bold text-black text-lg">
              Join Our Email List
            </p> */}
          </div>

          <div>
            <h3 className="font-bold text-lg mb-2">About Us</h3>
            <ul>
              <li className="mb-2">Policy Priorities</li>
              <li className="mb-2">Careers</li>
              <li className="mb-2">Internships</li>
              <li className="mb-2">Financial reports</li>
              <li className="mb-2">Contact Us</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-2">Support Us</h3>
            <ul>
              <li className="mb-2">Donate now</li>
              <li className="mb-2">Store</li>
              <li className="mb-2">Reports</li>
              <li className="mb-2">Press Release</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-2">Get In Touch</h3>
            <p className="text-[#BF6028] font-bold mb-2 text-1xl">
              +(84) - 1800 - 4635
            </p>
            <p className="mb-5">abdulsamadhussaini001@gmail.com</p>
            <div className="flex flex-row gap-5">
              <a href="#">
                <FacebookLogo size={24} />
              </a>
              <a href="#">
                <TwitterLogo size={24} />
              </a>
              <a href="#">
                <GoogleLogo size={24} />
              </a>
              <a href="#">
                <InstagramLogo size={24} />
              </a>
            </div>
          </div>
        </section>
        <hr className="opacity-15 my-6" />
        <section className="text-gray-600">
          <div className="flex flex-col md:flex-row gap-6 justify-between">
            <p>Copyright © 2026 Mbejet. All Rights Reserved</p>
            <div className="flex flex-col md:flex-row gap-3 md:gap-5">
              <a href="#">Privacy </a>
              <a href="#">Policy</a>
              <a href="#">About Us</a>
              <a href="#">Support</a>
              <a href="#">FAQ</a>
              <a href="#">Blog</a>
            </div>
          </div>
        </section>
      </footer>
    </>
  );
}
