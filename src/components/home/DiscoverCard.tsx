import Image from 'next/image';
import Link from 'next/link';

const DiscoverCard = ({ bg, link }: { bg?: string; link?: string }) => {
  return (
    <Link
      href={link ? link : '/nft/the-orbitians'}
      className={`${bg ? bg : 'bg-primary-100'} rounded-2xl md:max-w-max overflow-hidden`}
    >
      <Image
        src={'/images/discover.png'}
        alt="nft"
        width={510}
        height={401}
        className="w-full lg:h-[280px] object-cover"
      />
      <div className="px-5 py-4">
        <h2 className="font-semibold text-1.8xl">Space Walking</h2>
        <div className="flex items-center gap-3 mt-1 capitalize font-space-mono">
          <Image src={'/images/avatar.png'} alt="author" width={24} height={24} />
          <span>asterisk</span>
        </div>
        <div className="font-space-mono flex justify-between mt-6 text-xs [&>div]:flex [&>div]:flex-col [&>div]:gap-1 [&_h3]:text-primary-200">
          <div>
            <h3>Price</h3>
            <span className="text-base">1.63 ETH</span>
          </div>
          <div className="items-end">
            <h3>Highest Bid</h3>
            <span className="text-base">0.33 wETH</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DiscoverCard;
