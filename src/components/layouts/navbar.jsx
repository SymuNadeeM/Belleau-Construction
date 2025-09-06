"use client";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks } from "@/data/links";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalenderIcon, MenuIcon, SearchIcon } from "../shared/svgs";
import SidebarMenu from "./sidebar-menu";

const Navbar = () => {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "bg-foreground text-background h-[70px] lg:h-[100px] px-6 lg:px-8 2xl:px-16 text-[17px] flex items-center justify-between gap-4 font-jost",
        pathname === "/" && "bg-transparent absolute w-full z-50"
      )}
    >
      {/* Logo area */}
      <div className="inline-flex items-center gap-4">
        <Sheet key={"desktop-menu"}>
          <SheetTrigger className="cursor-pointer hidden xl:inline-block">
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side={"left"}>
            <SheetHeader>
              <SheetTitle />
              <SheetDescription />
            </SheetHeader>
            <SidebarMenu />
          </SheetContent>
        </Sheet>
        <Link
          href="/"
          className="inline-block max-w-[151px]  lg:max-w-[161px]"
        >
          <Image
            src="/logo-wh.webp"
            alt="logo"
            width={302}
            height={46}
            className="cursor-pointer w-full object-contain"
          />
        </Link>
      </div>

      {/* Dynamic navigation links */}
      <ul className="hidden xl:flex items-center gap-4">
        {navLinks.map((link) => (
          <li key={link.path}>
            <Link
              className={cn("nav-link", pathname === link.path && "active")}
              href={link.path}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* buttons area */}
      <div className="hidden xl:flex items-center gap-4">
        <Link
          className="inline-block py-3 px-3 rounded border shadow-dark bg-transparent hover:bg-primary hover:border-primary hover:text-black transition-all duration-300 ease-in-out uppercase text-sm"
          href="/contact/?service=apres-vente#Formulaire"
        >
          APRÈS-VENTE
        </Link>
        <Link
          className="inline-block py-3 px-3 rounded border shadow-dark bg-primary text-black hover:bg-black border-primary hover:text-primary transition-all duration-300 ease-in-out uppercase text-sm"
          href="/contact/?service=rendez-vous#rendez-vous"
        >
          RENDEZ-VOUS
        </Link>
      </div>

      {/* Mobile navigation */}
      <div className="xl:hidden flex items-center gap-2.5">
        <button className="cursor-pointer">
          <SearchIcon />
        </button>{" "}
        <button className="cursor-pointer">
          <CalenderIcon />
        </button>{" "}
        <Sheet key={"mobile-menu"}>
          <SheetTrigger className="cursor-pointer">
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side={"left"}>
            <SheetHeader>
              <SheetTitle />
              <SheetDescription />
            </SheetHeader>
            <SidebarMenu />
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

export default Navbar;
