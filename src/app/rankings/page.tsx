'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'motion/react';

const Rangings = () => {
  const [selected, setSelected] = useState<string>('today');

  const toggle = (type: string) => {
    setSelected(type);
  };

  const navs = [
    { type: 'today', other: '1d' },
    { type: 'this week', other: '7d' },
    { type: 'this month', other: '30d' },
    { type: 'all time', other: 'all time' },
  ];

  return (
    <section>
      <header className="border-b border-primary-100">
        <motion.div
          initial={{ transform: 'translateX(-110%)' }}
          animate={{ transform: 'translateX(0px)' }}
          transition={{ type: 'spring' }}
          className="content-wrapper wrapper"
        >
          <h2 className="text-2.5xl md:text-4.5xl lg:text-5.5xl font-semibold">Top Creators</h2>
          <p className="lg:text-1.8xl mt-1">
            Check out top ranking NFT artists on the NFT Marketplace.
          </p>
        </motion.div>
      </header>
      <section>
        <div className="grid grid-cols-5 md:flex justify-between items-center gap-6 wrapper content-wrapper pt-4 lg:pt-2 pb-0">
          {navs.map((item, index) => {
            const active = selected === item.type;
            return (
              <button
                onClick={() => toggle(item.type)}
                key={index}
                className={`${active && 'border-primary-200 text-white'} ${
                  index === 3 && 'col-span-2'
                } flex-1 flex items-center justify-center gap-2 font-semibold capitalize text-primary-200 px-6 py-4 border-b-2 border-primary`}
              >
                <span className="lg:text-1.8xl hidden md:block">{item.type}</span>
                <span className="md:hidden">{item.other}</span>
              </button>
            );
          })}
        </div>
        <div className="wrapper content-wrapper font-space-mono capitalize text-white flex flex-col gap-6 py-12">
          <ul className="text-primary-200 text-xs md:text-base grid grid-cols-5 md:grid-cols-6 lg:grid-cols-7 items-center px-8 py-3 rounded-full border border-primary-100">
            <li className="col-span-4 flex items-center gap-7">
              <span className="lg:h-[30px] lg:w-[30px] grid place-items-center">#</span>
              <span>Artist</span>
            </li>
            <li>Change</li>
            <li className="hidden lg:block">NFTs Sold</li>
            <li className="hidden md:block">Volume</li>
          </ul>
          <ul className="grid grid-cols-5 md:grid-cols-6 lg:grid-cols-7 items-center px-5 md:px-8 py-3 md:py-4 rounded-3xl bg-primary-100">
            <li className="col-span-4 flex items-center gap-4 lg:gap-7">
              <span className="lg:h-[30px] lg:w-[30px] text-xs md:text-base rounded-full lg:bg-primary grid place-items-center">
                1
              </span>
              <div className="flex items-center gap-3">
                <Image
                  src={'/images/avatar.png'}
                  alt="artist"
                  width={60}
                  height={60}
                  className="rounded-full w-6 h-6 lg:w-[60px] lg:h-[60px] object-cover"
                />
                <span className="md:text-1.8xl md:font-semibold">Zain Dokidis</span>
              </div>
            </li>
            <li className="text-[#00AC4F]">+1.41%</li>
            <li className="hidden lg:block">602</li>
            <li className="hidden md:block text-xs md:text-base">12.4 ETH</li>
          </ul>
          <ul className="grid grid-cols-5 md:grid-cols-6 lg:grid-cols-7 items-center px-5 md:px-8 py-3 md:py-4 rounded-3xl bg-primary-100">
            <li className="col-span-4 flex items-center gap-4 lg:gap-7">
              <span className="lg:h-[30px] lg:w-[30px] text-xs md:text-base rounded-full lg:bg-primary grid place-items-center">
                1
              </span>
              <div className="flex items-center gap-3">
                <Image
                  src={'/images/avatar.png'}
                  alt="artist"
                  width={60}
                  height={60}
                  className="rounded-full w-6 h-6 lg:w-[60px] lg:h-[60px] object-cover"
                />
                <span className="md:text-1.8xl md:font-semibold">Zain Dokidis</span>
              </div>
            </li>
            <li className="text-[#00AC4F]">+1.41%</li>
            <li className="hidden lg:block">602</li>
            <li className="hidden md:block text-xs md:text-base">12.4 ETH</li>
          </ul>
          <ul className="grid grid-cols-5 md:grid-cols-6 lg:grid-cols-7 items-center px-5 md:px-8 py-3 md:py-4 rounded-3xl bg-primary-100">
            <li className="col-span-4 flex items-center gap-4 lg:gap-7">
              <span className="lg:h-[30px] lg:w-[30px] text-xs md:text-base rounded-full lg:bg-primary grid place-items-center">
                1
              </span>
              <div className="flex items-center gap-3">
                <Image
                  src={'/images/avatar.png'}
                  alt="artist"
                  width={60}
                  height={60}
                  className="rounded-full w-6 h-6 lg:w-[60px] lg:h-[60px] object-cover"
                />
                <span className="md:text-1.8xl md:font-semibold">Zain Dokidis</span>
              </div>
            </li>
            <li className="text-[#00AC4F]">+1.41%</li>
            <li className="hidden lg:block">602</li>
            <li className="hidden md:block text-xs md:text-base">12.4 ETH</li>
          </ul>
          <ul className="grid grid-cols-5 md:grid-cols-6 lg:grid-cols-7 items-center px-5 md:px-8 py-3 md:py-4 rounded-3xl bg-primary-100">
            <li className="col-span-4 flex items-center gap-4 lg:gap-7">
              <span className="lg:h-[30px] lg:w-[30px] text-xs md:text-base rounded-full lg:bg-primary grid place-items-center">
                1
              </span>
              <div className="flex items-center gap-3">
                <Image
                  src={'/images/avatar.png'}
                  alt="artist"
                  width={60}
                  height={60}
                  className="rounded-full w-6 h-6 lg:w-[60px] lg:h-[60px] object-cover"
                />
                <span className="md:text-1.8xl md:font-semibold">Zain Dokidis</span>
              </div>
            </li>
            <li className="text-[#00AC4F]">+1.41%</li>
            <li className="hidden lg:block">602</li>
            <li className="hidden md:block text-xs md:text-base">12.4 ETH</li>
          </ul>
          <ul className="grid grid-cols-5 md:grid-cols-6 lg:grid-cols-7 items-center px-5 md:px-8 py-3 md:py-4 rounded-3xl bg-primary-100">
            <li className="col-span-4 flex items-center gap-4 lg:gap-7">
              <span className="lg:h-[30px] lg:w-[30px] text-xs md:text-base rounded-full lg:bg-primary grid place-items-center">
                1
              </span>
              <div className="flex items-center gap-3">
                <Image
                  src={'/images/avatar.png'}
                  alt="artist"
                  width={60}
                  height={60}
                  className="rounded-full w-6 h-6 lg:w-[60px] lg:h-[60px] object-cover"
                />
                <span className="md:text-1.8xl md:font-semibold">Zain Dokidis</span>
              </div>
            </li>
            <li className="text-[#00AC4F]">+1.41%</li>
            <li className="hidden lg:block">602</li>
            <li className="hidden md:block text-xs md:text-base">12.4 ETH</li>
          </ul>
        </div>
      </section>
    </section>
  );
};

export default Rangings;
