import Image from 'next/image';

const NFTHighlight = () => {
  return (
    <section className='bg-[url("/images/nft-highlight-mob.png")] md:bg-[url("/images/nft-highlight-tab.png")] lg:bg-[url("/images/nft-highlight.png")] bg-no-repeat bg-cover md:h-[640px] xl:h-[750px]'>
      <div className="bg-gradient-3 h-full">
        <div className="content-wrapper wrapper pt-34 lg:pt-40 md:flex flex-row items-end justify-between md:h-full">
          <div>
            <div className="bg-primary-100 rounded-btn px-5 py-3 flex items-center gap-2 max-w-max">
              <Image src={'/images/avatar.png'} alt="avatar" width={24} height={24} />{' '}
              <span>Shroomie</span>
            </div>
            <h3 className="text-4.5xl lg:text-[51px] font-semibold my-5">Magic Mashrooms</h3>
            <button className="secondary-btn px-12 hidden md:flex max-w-max text-primary border-none bg-white">
              <Image src={'/icons/eye.png'} alt="rocket" width={20} height={20} />
              <span>See NFT</span>
            </button>
          </div>
          <div className="font-space-mono text-xs px-7 py-7 rounded-btn bg-primary-100/50">
            <p>Auction ends in:</p>
            <div className="flex justify-between gap-4 [&>span]:text-2.5xl mt-2">
              <div>
                <div className="text-4.5xl font-bold mb-1">59</div>
                <span>Hours</span>
              </div>
              <span className="pt-1">:</span>
              <div>
                <div className="text-4.5xl font-bold mb-1">59</div>
                <span>Minutes</span>
                <span>:</span>
              </div>
              <span className="pt-1">:</span>
              <div>
                <div className="text-4.5xl font-bold mb-1">59</div>
                <span>Seconds</span>
              </div>
            </div>
          </div>
          <button className="secondary-btn w-full mt-8 md:hidden text-primary border-none bg-white">
            <Image src={'/icons/eye.png'} alt="rocket" width={20} height={20} />
            <span>See NFT</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default NFTHighlight;
