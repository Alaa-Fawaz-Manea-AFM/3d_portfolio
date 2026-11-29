import { logo } from "@/public/assets";
import { NavLink, ToggleNav } from ".";
import Image from "next/image";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-20 w-full bg-primary/95 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="max-w-screen-max mx-auto h-20 px-6 sm:px-16 flex items-center justify-between gap-4"
      >
        <a
          href="/"
          className="flex items-center gap-2.5 text-white font-bold text-lg tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-md"
        >
          <Image
            src={logo}
            alt="Alaa Fawaz logo"
            width={36}
            height={36}
            className="object-contain"
            priority
          />
          <span>Alaa Fawaz</span>
        </a>

        <div className="hidden sm:flex items-center">
          <NavLink />
        </div>

        <ToggleNav />
      </nav>
    </header>
  );
};

export default Navbar;
