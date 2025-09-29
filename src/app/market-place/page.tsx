'use client';

import DiscoverCard from '@/components/home/DiscoverCard';
import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'motion/react';

const MarketPlace = () => {
  const [selected, setSelected] = useState<string>('NFTs');

  const toggle = (type: string) => {
    setSelected(type);
  };

  const navs = [
    { type: 'NFTs', count: 302 },
    { type: 'collections', count: 67 },
  ];

  return (
    <section>
      <header className="border-b border-primary-100">
        <div className="content-wrapper wrapper">
          <motion.div
            initial={{ transform: 'translateX(-110%)' }}
            animate={{ transform: 'translateX(0px)' }}
            transition={{ type: 'spring' }}
          >
            <h2 className="text-2.5xl md:text-4.5xl lg:text-5.5xl font-semibold">
              Browse Marketplace
            </h2>
            <p className="lg:text-1.8xl mt-1">
              Browse through more than 50k NFTs on the NFT Marketplace.
            </p>
          </motion.div>
          <label
            htmlFor="search"
            className="flex items-center gap-3 rounded-btn px-5 py-4 mt-7 w-full border border-primary-100"
          >
            <input
              type="text"
              id="search"
              name="search"
              placeholder="Search your favourite NFTs"
              className="flex-1 outline-none border-none placeholder-primary-200 text-white"
            />
            <Image src={'/icons/search.png'} alt="search" width={24} height={24} className="" />
          </label>
        </div>
      </header>

      <section className="">
        <div className="flex justify-between items-center gap-6 wrapper content-wrapper pt-4 lg:pt-2 pb-0">
          {navs.map((item, index) => {
            const active = selected === item.type;
            return (
              <button
                onClick={() => toggle(item.type)}
                key={index}
                className={`${
                  active && 'border-primary-200 text-white'
                } flex-1 flex items-center justify-center gap-2 font-semibold capitalize text-primary-200 px-6 py-4 border-b-2 border-primary`}
              >
                <span className="lg:text-1.8xl">{item.type}</span>
                <span
                  className={`${
                    active && 'bg-primary-200'
                  } hidden md:block text-xs bg-primary-100 px-2 py-1 rounded-full text-white font-space-mono font-normal`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
        <div className="bg-primary-100 py-12 md:py-4">
          <div className="wrapper content-wrapper grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <DiscoverCard bg="bg-primary" />
            <DiscoverCard bg="bg-primary" />
            <DiscoverCard bg="bg-primary" />
            <DiscoverCard bg="bg-primary" />
            <DiscoverCard bg="bg-primary" />
            <DiscoverCard bg="bg-primary" />
          </div>
        </div>
      </section>
    </section>
  );
};

export default MarketPlace;
