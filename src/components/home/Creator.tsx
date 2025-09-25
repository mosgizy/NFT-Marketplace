import Image from 'next/image';
import Link from 'next/link';

const Creator = () => {
  return (
    <Link
      href={'/artist'}
      className="bg-primary-100 rounded-btn px-5 lg:px-7 py-6 flex lg:flex-col gap-4"
    >
      <div className="relative lg:flex justify-center">
        <span className="absolute -top-2 -left-2 w-[30px] h-[30px] rounded-full bg-primary grid place-items-center text-primary-200">
          1
        </span>
        <Image
          src={'/images/artist.png'}
          alt="artist"
          width={120}
          height={120}
          className="w-[60px] h-[60px] lg:w-[120px] lg:h-[120px]"
        />
      </div>
      <div className="flex flex-col justify-between lg:text-center">
        <h2 className="text-1.8xl font-semibold">Keepitreal</h2>
        <div>
          <span className="text-primary-200">Total Sales:</span>
          <span className="font-space-mono pl-2">34.53 ETH</span>
        </div>
      </div>
    </Link>
  );
};

export default Creator;
