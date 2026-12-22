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
  LogOut,
  User,
} from "lucide-react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { menu } from "@/data/menu";
import { useAuth } from "@/context/AuthContext";

const itemClass =
  "flex items-center justify-between gap-3 rounded-md px-3 py-2 font-semibold text-navy transition-colors hover:bg-soft hover:text-primary";

const DropdownItem = ({ child }) => {
  const { t } = useLanguage();

  const content = (
    <>
      <span className="flex items-center gap-2">
        <Orbit size={16} className="text-primary" />
        {t.menu[child.key]}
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
            <li key={sub.key}>
              <Link href={sub.href} className={itemClass}>
                <span className="flex items-center gap-2">
                  <Orbit size={16} className="text-primary" />
                  {t.menu[sub.key]}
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
  const { t } = useLanguage();
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 py-5 ${
          sticky ? "bg-[#E1EAFF] shadow-lg" : "bg-[#E1EAFF]"
        }`}
      >
        <div className="container-x flex items-center justify-between gap-2">
          <div className="py-4">
            <Logo />
          </div>

          <nav className="hidden items-center gap-8 lg:flex">
            {menu.map((item) => (
              <div key={item.key} className="group relative">
                {item.href ? (
                  <Link
                    href={item.href}
                    className={`block py-7 text-sm font-semibold uppercase transition-colors hover:text-primary ${
                      pathname === item.href ? "text-primary" : "text-navy"
                    }`}
                  >
                    {t.menu[item.key]}
                  </Link>
                ) : (
                  <button className="flex items-center gap-1 py-7 text-sm font-semibold uppercase text-navy transition-colors group-hover:text-primary">
                    {t.menu[item.key]}
                    <ChevronDown size={16} />
                  </button>
                )}

                {item.children && (
                  <ul className="invisible absolute left-0 top-full w-56 translate-y-3 rounded-lg bg-white p-3 opacity-0 shadow-xl transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((child) => (
                      <DropdownItem key={child.key} child={child} />
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageToggle />
            <button
              aria-label={t.common.search}
              className="hidden h-10 w-10 place-items-center rounded-full text-primary hover:bg-white sm:grid"
            >
              <Search size={20} />
            </button>
            <Link
              href="/shop"
              aria-label={t.common.cart}
              className="relative hidden h-10 w-10 place-items-center rounded-full bg-white text-navy sm:grid"
            >
              <ShoppingCart size={18} />
              <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-white">
                0
              </span>
            </Link>

            {user ? (
              <div className="flex items-center gap-2 hidden lg:flex">
                <div className="pr-4 border-r border-slate-200">
                  <p className="text-sm font-medium text-navy">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
                <button
                  onClick={logout}
                  className="h-10 w-10 place-items-center rounded-full bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 transition-colors"
                  aria-label="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 hidden lg:flex">
                <Link
                  href="/auth/login"
                  className="h-10 w-10 place-items-center rounded-full bg-primary text-white hover:bg-navy"
                >
                  <User size={20} />
                </Link>
              </div>
            )}
            <button
              onClick={() => setOpen(true)}
              aria-label={t.common.openMenu}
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
