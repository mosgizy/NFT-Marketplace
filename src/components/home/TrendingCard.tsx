import Image from 'next/image';

const TrendingCard = () => {
  return (
    <div className="">
      <Image
        src={'/images/dog.png'}
        alt="dog"
        width={330}
        height={330}
        className="object-cover w-full"
      />
      <div className="grid grid-cols-3 gap-4 mt-4">
        <Image src={'/images/cat.png'} alt="cat" width={100} height={100} className="w-full" />
        <Image src={'/images/cat.png'} alt="cat" width={100} height={100} className="w-full" />
        <div className="bg-secondary rounded-[20px] flex justify-center items-center">1025+</div>
      </div>
      <div className="mt-4">
        <h3 className="font-semibold text-1.8xl">DSGN Animals</h3>
        <div className="flex items-center gap-2 mt-2">
          <Image src={'/images/fox.png'} alt="Mr Fox" width={24} height={24} />
          <span>Mr Fox</span>
        </div>
      </div>
    </div>
  );
};

export default TrendingCard;
