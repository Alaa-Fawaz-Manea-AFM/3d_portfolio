import { navLinks } from "@/constant";

interface NavLinkProps {
  onSelect?: () => void;
  className?: string;
}

const formatHref = (id: string) => {
  if (id.startsWith("#") || id.startsWith("/")) {
    return id;
  }
  return `#${id}`;
};

const NavLink = ({ onSelect, className = "" }: NavLinkProps) => {
  return (
    <ul
      className={`flex flex-col sm:flex-row items-center gap-6 sm:gap-10 text-secondary ${className}`}
    >
      {navLinks.map((link) => (
        <li key={link.id}>
          <a
            href={formatHref(link.id)}
            onClick={onSelect}
            className="text-secondary hover:text-white focus:text-white text-[17px] sm:text-[18px] font-medium transition-colors duration-300 relative py-1 hover:underline hover:decoration-neon-purple hover:underline-offset-8 focus:outline-none"
          >
            {link.title}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default NavLink;
