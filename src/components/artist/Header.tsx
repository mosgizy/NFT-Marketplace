import Image from 'next/image';

const Header = () => {
  return (
    <header className="border-b border-primary-100">
      <Image
        src={'/images/artist-cover.png'}
        alt="cover"
        height={1280}
        width={1520}
        priority
        className="h-[250px] w-full object-cover"
      />
      <div className="relative wrapper content-wrapper">
        <Image
          src={'/images/profile.png'}
          alt="profile"
          height={120}
          width={120}
          className="absolute left-1/2 -translate-x-1/2 md:translate-x-0 md:left-16 -top-16"
        />
        <div className="flex flex-col gap-8 md:gap-5 lg:flex-row lg:items-center justify-between mt-7 md:mt-4">
          <div className="text-2.5xl md:text-4.5xl lg:text-5.5xl font-semibold">Asterisk</div>
          <div className="flex flex-col md:flex-row gap-6">
            <button className="primary-btn">
              <Image src={'/icons/copy.png'} alt="copy" height={20} width={20} />
              <span>0xc0E3...B79C</span>
            </button>
            <button className="secondary-btn">
              <Image src={'/icons/plus.png'} alt="plus" height={20} width={20} />
              <span>Follow</span>
            </button>
          </div>
        </div>
        <div className="flex items-center gap-20 [&_h3]:font-space-mono my-9 md:my-7">
          <div>
            <h3 className="font-bold text-1.8xl lg:text-2.5xl">250k+</h3>
            <p className="lg:text-1.8xl">Volume</p>
          </div>
          <div>
            <h3 className="font-bold text-1.8xl lg:text-2.5xl">50+</h3>
            <p className="lg:text-1.8xl">NFTs Sold</p>
          </div>
          <div>
            <h3 className="font-bold text-1.8xl lg:text-2.5xl">3000+</h3>
            <p className="lg:text-1.8xl">Followers</p>
          </div>
        </div>
        <div className="lg:text-1.8xl">
          <h2 className="font-space-mono text-primary-200 mb-2">Bio</h2>
          <p>The internet&apos;s friendliest designer kid.</p>
        </div>
        <div className="lg:text-1.8xl mt-7">
          <h2 className="font-space-mono text-primary-200 mb-2">Links</h2>
          <div className="flex items-center gap-2 mt-4">
            <Image
              src={'/icons/globe.png'}
              alt="discord"
              width={32}
              height={32}
              className="w-6 lg:w-8 h-6 lg:h-8"
            />
            <Image
              src={'/icons/discord.png'}
              alt="discord"
              width={32}
              height={32}
              className="w-6 lg:w-8 h-6 lg:h-8"
            />
            <Image
              src={'/icons/youtube.png'}
              alt="youtube"
              width={32}
              height={32}
              className="w-6 lg:w-8 h-6 lg:h-8"
            />
            <Image
              src={'/icons/twitter.png'}
              alt="twitter"
              width={32}
              height={32}
              className="w-6 lg:w-8 h-6 lg:h-8"
            />
            <Image
              src={'/icons/instagram.png'}
              alt="instagram"
              width={32}
              height={32}
              className="w-6 lg:w-8 h-6 lg:h-8"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
