'use client';

import Header from '@/components/artist/Header';
import DiscoverCard from '@/components/home/DiscoverCard';
import { useState } from 'react';

const Artist = () => {
  const [selected, setSelected] = useState<string>('created');

  const toggle = (type: string) => {
    setSelected(type);
  };

  const navs = [
    { type: 'created', count: 302 },
    { type: 'owned', count: 67 },
    { type: 'collection', count: 4 },
  ];

  return (
    <section>
      <Header />
      <section>
        <div className="flex justify-between items-center wrapper content-wrapper pt-4 lg:pt-2 pb-0">
          {navs.map((item, index) => {
            const active = selected === item.type;
            return (
              <button
                onClick={() => toggle(item.type)}
                key={index}
                className={`${
                  active && 'border-primary-200 text-white'
                } flex items-center gap-2 font-semibold capitalize text-primary-200 px-6 py-4 border-b-2 border-primary`}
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

export default Artist;
