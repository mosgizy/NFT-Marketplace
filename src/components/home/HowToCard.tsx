import Image from 'next/image';

const HowToCard = () => {
  return (
    <div className="bg-primary-100 rounded-btn p-5 flex md:flex-col items-center gap-3">
      <Image
        src={'/images/setup-wallet.png'}
        alt="rocket"
        width={250}
        height={250}
        className="w-[100px] h-[100px] md:w-[160px] md:h-[160px] lg:w-[250px] lg:h-[250px]"
      />
      <div className="md:text-center">
        <h3 className="font-bold">Setup Your wallet</h3>
        <p className="text-xs mt-2">
          Set up your wallet of choice. Connect it to the NFT market by clicking the wallet icon in
          the top right corner.
        </p>
      </div>
    </div>
  );
};

export default HowToCard;
