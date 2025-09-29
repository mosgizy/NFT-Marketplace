'use client';

import Image from 'next/image';
import Creator from './Creator';
import SectionAnimation from '../SectionAnimation';

const TopCreator = () => {
  return (
    <SectionAnimation>
      <div className="flex justify-between items-end">
        <div>
          <h2 className="title">Top creators</h2>
          <p className="sub-title">Checkout Top Rated Creators on the NFT Marketplace</p>
        </div>
        <button className="secondary-btn mt-12 max-w-max hidden md:flex px-16">
          <Image src={'/icons/rocket-sec.png'} alt="rocket" width={20} height={20} />
          <span>Get Started</span>
        </button>
      </div>
      <div className="mt-12 md:mt-8 lg:mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7 lg:gap-6">
        <Creator />
        <Creator />
        <Creator />
        <Creator />
        <Creator />
        <Creator />
        <Creator />
      </div>
      <button className="secondary-btn w-full mt-12 md:hidden">
        <Image src={'/icons/rocket-sec.png'} alt="rocket" width={20} height={20} />
        <span>Get Started</span>
      </button>
    </SectionAnimation>
  );
};

export default TopCreator;
