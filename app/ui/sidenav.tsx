'use client';
import { UserGroupIcon, HomeIcon, DocumentDuplicateIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

// Navigation links configuration
const links = [
  { name: 'Home', href: '/', icon: HomeIcon },
  { name: 'About', href: '/about', icon: UserGroupIcon },
  { name: 'Projects', href: '/projects', icon: DocumentDuplicateIcon },
];

function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="space-y-2">
      {links.map((link) => {
        const LinkIcon = link.icon;
        const isActive = pathname === link.href;
        
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
              {
                'bg-blue-600 text-white shadow-lg': isActive,
                'text-gray-300 hover:bg-gray-700 hover:text-white': !isActive,
              }
            )}
          >
            <LinkIcon className="h-4 w-4" />
            <span className="font-medium">{link.name}</span>
          </Link>
        );
      })}
    </div>
  );
}

export default function SideNav() {
  return (
    <div className="flex h-full flex-col bg-gray-900 px-3 py-4 md:px-2">
      {/* Logo/Brand Section */}
      <Link
        className="mb-8 flex h-16 items-center justify-start rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white shadow-lg transition-transform hover:scale-105"
        href="/"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
            <span className="text-lg font-bold">P</span>
          </div>
          <div className="hidden md:block">
            <h1 className="text-lg font-bold">Portfolio</h1>
            <p className="text-xs text-blue-100">Personal Website</p>
          </div>
        </div>
      </Link>

      {/* Navigation Section */}
      <div className="flex-1">
        <nav className="space-y-1">
          <div className="mb-4">
            <h2 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Navigation
            </h2>
            <NavLinks />
          </div>
        </nav>
      </div>

      {/* Footer Section */}
      <div className="mt-auto border-t border-gray-700 pt-4">
        <div className="flex items-center justify-center md:justify-start">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-400"></div>
            <span className="hidden md:block">Available for work</span>
          </div>
        </div>
      </div>
    </div>
  );
}