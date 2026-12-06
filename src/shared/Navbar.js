"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  ShoppingCart,
  Menu,
  ChevronDown,
  ChevronRight,
  Orbit,
} from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";
import MobileMenu from "./MobileMenu";
import { menu } from "@/data/menu";

const itemClass =
  "flex items-center justify-between gap-3 rounded-md px-3 py-2 font-semibold text-navy transition-colors hover:bg-soft hover:text-primary";

const DropdownItem = ({ child }) => {
  const content = (
    <>
      <span className="flex items-center gap-2">
        <Orbit size={16} className="text-primary" />
        {child.title}
      </span>
      {child.children && <ChevronRight size={16} />}
    </>
  );

  return (
    <li className="group/sub relative">
      {child.href ? (
        <Link href={child.href} className={itemClass}>
          {content}
        </Link>
      ) : (
        <div className={`${itemClass} cursor-pointer`}>{content}</div>
      )}

      {child.children && (
        <ul className="invisible absolute left-full top-0 w-52 rounded-lg bg-white p-3 opacity-0 shadow-xl transition-all duration-300 group-hover/sub:visible group-hover/sub:opacity-100">
          {child.children.map((sub) => (
            <li key={sub.title}>
              <Link href={sub.href} className={itemClass}>
                <span className="flex items-center gap-2">
                  <Orbit size={16} className="text-primary" />
                  {sub.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          sticky ? "bg-white shadow-lg" : "bg-soft"
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <div className="py-4">
            <Logo />
          </div>

       
          <nav className="hidden items-center gap-8 lg:flex">
            {menu.map((item) => (
              <div key={item.title} className="group relative">
                {item.href ? (
                  <Link
                    href={item.href}
                    className={`block py-7 text-sm font-semibold uppercase transition-colors hover:text-primary ${
                      pathname === item.href ? "text-primary" : "text-navy"
                    }`}
                  >
                    {item.title}
                  </Link>
                ) : (
                  <button className="flex items-center gap-1 py-7 text-sm font-semibold uppercase text-navy transition-colors group-hover:text-primary">
                    {item.title}
                    <ChevronDown size={16} />
                  </button>
                )}

                {item.children && (
                  <ul className="invisible absolute left-0 top-full w-56 translate-y-3 rounded-lg bg-white p-3 opacity-0 shadow-xl transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((child) => (
                      <DropdownItem key={child.title} child={child} />
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              aria-label="Search"
              className="grid h-10 w-10 place-items-center rounded-full text-primary hover:bg-white"
            >
              <Search size={20} />
            </button>
            <Link
              href="/shop"
              aria-label="Cart"
              className="relative grid h-10 w-10 place-items-center rounded-full bg-white text-navy"
            >
              <ShoppingCart size={18} />
              <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-white">
                0
              </span>
            </Link>
            {/* <Button href="/contact" className="hidden">
              Make Appointment
            </Button> */}
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-md bg-primary text-white lg:hidden"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default Navbar;
