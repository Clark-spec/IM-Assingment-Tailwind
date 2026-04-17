import Image from "next/image";
import Link from "next/link";

const nav = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Rebleza"
            width={120}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium text-sm">
          {nav.map((item, index) => (
            <li key={index}>
              <Link href={item.href}>{item.name}</Link>
            </li>
          ))}
        </ul>

        {/* Button */}
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full shadow-md text-sm font-semibold transition">
          Get Started
        </button>
      </div>
    </nav>
  );
}