export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { href: "/",            label: "HOME" },
  { href: "/#experiences", label: "EXPERIENCES" },
  { href: "/about",       label: "ABOUT" },
  { href: "/faq",         label: "FAQ" },
];
