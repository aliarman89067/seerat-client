import { NAVBAR_LINKS } from "@/constant";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { MenuIcon } from "lucide-react";

export const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="fixed top-2 left-1/2 -translate-x-1/2 z-50 max-w-[90%] md:max-w-[1050px] w-full flex items-center justify-between py-2 px-4 bg-white shadow-lg rounded-lg">
      <Link to="/" className="flex items-center gap-2">
        <img src="/logo.svg" alt="Logo" className="w-20  object-contain" />
      </Link>
      <div className="hidden md:flex items-center gap-4">
        {NAVBAR_LINKS.map((item) => (
          <Link
            key={item.id}
            to={item.href}
            className="text-base text-gray-700"
          >
            {item.label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <Button onClick={() => navigate("/contact")}>Contact Us</Button>
        <Sheet>
          <SheetTrigger className="block md:hidden">
            <MenuIcon />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-1">
              {NAVBAR_LINKS.map((item) => (
                <Link
                  key={item.id}
                  to={item.href}
                  className="text-white text-lg w-full h-12 bg-primary flex items-center px-4 hover:bg-gray-900 transition-all duration-200 ease-in-out"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};
