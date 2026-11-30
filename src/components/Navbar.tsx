import FadeIn from './FadeIn';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Price', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: 'mailto:hello@jack3d.studio' },
];

export default function Navbar() {
  return (
    <FadeIn
      as="nav"
      delay={0}
      y={-20}
      className="relative z-20 flex w-full items-center justify-between px-6 pt-6 text-sm font-medium uppercase tracking-wider md:px-10 md:pt-8 md:text-lg lg:text-[1.4rem]"
      style={{ color: '#D7E2EA' }}
    >
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="transition-opacity duration-200 hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]/70"
        >
          {link.label}
        </a>
      ))}
    </FadeIn>
  );
}
