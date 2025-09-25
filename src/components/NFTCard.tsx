import Image from 'next/image';

const NFTCard = () => {
  return (
    <div className="bg-primary-100 rounded-2xl md:max-w-max overflow-hidden">
      <Image
        src={'/images/nft.png'}
        alt="nft"
        width={510}
        height={401}
        priority
        className="w-full lg:w-[510px] lg:h-[401px] object-cover"
      />
      <div className="px-5 py-7">
        <h2 className="font-semibold text-1.8xl">Space Walking</h2>
        <div className="flex items-center gap-3 mt-3 capitalize">
          <Image src={'/images/avatar.png'} alt="author" width={24} height={24} />
          <span>asterisk</span>
        </div>
      </div>
    </div>
  );
};

export default NFTCard;
