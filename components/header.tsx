"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { itemsNavbar, socialNetworks } from "@/data";
import { isActive } from "@/utils/is-active";

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-linea bg-tinta">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-lg font-bold">
          Adrian Castro
        </Link>

        <nav aria-label="Principal" className="hidden gap-8 md:flex">
          {itemsNavbar.map(({ id, title, link }) => {
            const active = isActive(pathname, link);
            return (
              <Link
                key={id}
                href={link}
                aria-current={active ? "page" : undefined}
                className={active ? "font-semibold text-ocre" : "text-tenue hover:text-niebla"}
              >
                {title}
              </Link>
            );
          })}
        </nav>

        <div className="-mr-2.5 flex">
          {socialNetworks.map(({ id, name, logo, src }) => (
            <a
              key={id}
              href={src}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="grid h-11 w-11 place-items-center text-tenue hover:text-niebla"
            >
              {logo}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
