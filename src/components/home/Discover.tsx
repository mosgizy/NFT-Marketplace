import Image from 'next/image';
import DiscoverCard from './DiscoverCard';
import SectionAnimation from '../SectionAnimation';

const Discover = () => {
  return (
    <SectionAnimation>
      <div className="flex justify-between items-end">
        <div>
          <h2 className="title">Discover More NFTs</h2>
          <p className="sub-title">Explore new trending NFTs</p>
        </div>
        <button className="secondary-btn mt-12 max-w-max hidden md:flex px-16">
          <Image src={'/icons/eye.png'} alt="rocket" width={20} height={20} />
          <span>See All</span>
        </button>
      </div>
      <div className="mt-12 md:mt-8 lg:mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7 lg:gap-6">
        <DiscoverCard />
        <DiscoverCard />
        <DiscoverCard />
      </div>
      <button className="secondary-btn w-full mt-12 md:hidden">
        <Image src={'/icons/eye.png'} alt="rocket" width={20} height={20} />
        <span>See All</span>
      </button>
    </SectionAnimation>
  );
};

export default Discover;
