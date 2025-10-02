import { NAVBAR_LINKS } from "@/constant";
import { MaxWidthWrapper } from "./max-width-wrapper";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="flex flex-col w-full">
      <div className="w-full bg-black py-6">
        <MaxWidthWrapper classNames="flex items-center justify-between flex-col sm:flex-row">
          <img src="/logo-white.svg" alt="Logo" className="w-20" />
          <div className="flex items-center gap-3">
            <div>
              <FaFacebook className="text-white size-6" />
            </div>
            <div>
              <FaTwitter className="text-white size-6" />
            </div>
            <div>
              <FaInstagram className="text-white size-6" />
            </div>
          </div>
        </MaxWidthWrapper>
      </div>
      <div className="w-full bg-white py-6">
        <MaxWidthWrapper classNames="flex items-center justify-between flex-col sm:flex-row">
          <div className="flex flex-col gap-3 items-center">
            <h1 className="text-xl text-black font-medium">Quick Links</h1>
            <div className="flex flex-col gap-1 items-center">
              {NAVBAR_LINKS.map((item) => (
                <Link
                  key={item.id}
                  to={item.href}
                  className="text-gray-800 text-base"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 items-center">
            <h1 className="text-xl text-black font-medium">Services</h1>
            <div className="flex flex-col gap-1 items-center">
              <Link to="/terms-conditions" className="text-gray-800 text-base">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </MaxWidthWrapper>
      </div>
      <div className="w-full bg-black py-6">
        <p className="text-white text-base text-center">
          Copyright © 2025 Seerat International LLC | All Right Reserved.
        </p>
      </div>
    </footer>
  );
};
