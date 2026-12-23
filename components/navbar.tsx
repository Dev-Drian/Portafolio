"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { itemsNavbar } from "@/data";
import { isActive } from "@/utils/is-active";

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-linea bg-panel pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {itemsNavbar.map(({ id, title, icon, link }) => {
        const active = isActive(pathname, link);
        return (
          <Link
            key={id}
            href={link}
            aria-current={active ? "page" : undefined}
            className={`flex h-16 flex-col items-center justify-center gap-1 text-xs ${
              active ? "font-semibold text-ocre" : "text-tenue"
            }`}
          >
            {icon}
            {title}
          </Link>
        );
      })}
    </nav>
  );
};

export default Navbar;
