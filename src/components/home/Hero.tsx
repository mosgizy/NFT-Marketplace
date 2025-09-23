import Image from 'next/image';
import NFTCard from '../NFTCard';

const Hero = () => {
  return (
    <header className="wrapper content-wrapper md:grid md:grid-cols-2 md:gap-10 item-start">
      <div>
        <h1 className="font-semibold text-2.5xl capitalize md:text-4.5xl lg:text-[67px] lg:leading-tight">
          Discover digital art & Collect NFTs
        </h1>
        <p className="py-4 mb-7 md:mb-0">
          NFT marketplace UI created with Anima for Figma. Collect, buy and sell art from more than
          20k NFT artists.
        </p>
        <div className="md:hidden mt-7">
          <NFTCard />
        </div>
        <button className="primary-btn w-full md:w-max mt-12 md:mt-1 px-14">
          <Image src={'/icons/rocket.png'} alt="rocket" width={20} height={20} />
          <span>Get Started</span>
        </button>
        <div className="flex items-center justify-between mt-10 md:mt-4">
          <div>
            <h2 className="font-bold text-1.8xl">240k+ </h2>
            <span>Total Sale</span>
          </div>
          <div>
            <h2 className="font-bold text-1.8xl">100k+</h2>
            <span>Auctions</span>
          </div>
          <div>
            <h2 className="font-bold text-1.8xl">240k+ </h2>
            <span>Artists</span>
          </div>
        </div>
      </div>
      <div className="hidden md:block mx-auto">
        <NFTCard />
      </div>
    </header>
  );
};

export default Hero;
