'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const Nav = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const path = usePathname();

  const navLinks = [
    { name: 'marketplace', path: '/market-place' },
    { name: 'rankings', path: '/rankings' },
    { name: 'connect a wallet', path: '/connect-wallet' },
  ];

  return (
    <nav className="flex justify-between items-center wrapper">
      <Link href={'/'}>
        <Image
          src={'/icons/logo.png'}
          aria-label="logo"
          alt="Logo"
          width={243}
          height={32}
          priority
          className="w-[182px] h-6 lg:w-auto lg:h-auto"
        />
      </Link>
      <div>
        <Image
          src={'/icons/hamburger.png'}
          alt="menu"
          width={24}
          height={24}
          onClick={() => setToggleMenu(true)}
          className="lg:hidden"
        />
        <div
          className={`${
            toggleMenu ? 'translate-x-0' : 'translate-x-full'
          } fixed inset-0 z-50 lg:relative transition-all lg:translate-x-0`}
        >
          <div className="flex flex-col lg:flex-row items-center gap-4 bg-primary-100 lg:bg-primary max-w-auto md:max-w-2/3 lg:max-w-full md:rounded-bl-3xl ml-auto px-12 py-10 lg:p-0">
            <div className="lg:hidden flex justify-end w-full mb-6">
              <Image
                src={'/icons/xmark.png'}
                alt="x mark"
                height={24}
                width={24}
                onClick={() => setToggleMenu(false)}
              />
            </div>
            <ul className="flex flex-col lg:flex-row gap-12 mr-4 [&>*]:capitalize [&>*]:font-semibold [&>*]:text-center [&>*]:cursor-pointer">
              {navLinks.map((link) => {
                const isActive = path === link.path;
                return (
                  <li
                    key={link.name}
                    onClick={() => setToggleMenu(false)}
                    className={`${isActive ? 'text-secondary' : ''}`}
                  >
                    <Link href={link.path}>{link.name}</Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href={'/sign-up'}
              onClick={() => setToggleMenu(false)}
              className="primary-btn w-full lg:w-max"
            >
              <Image src={'/icons/profile.png'} alt="profile" height={20} width={20} />
              <span>sign up</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
