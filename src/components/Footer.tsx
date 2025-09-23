import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-primary-100 border-t border-primary">
      <div className="content-wrapper wrapper ">
        <div className="py-8 md:py-12 text-secondary-100 [&_h3]:font-bold [&_h3]:text-1.8xl [&_h3]:font-space-mono [&_h3]:text-white flex flex-col lg:flex-row lg:justify-between gap-8 border-b border-secondary-200">
          <div>
            <Image
              src={'/icons/logo.png'}
              aria-label="logo"
              alt="Logo"
              width={243}
              height={32}
              priority
              className="w-[243px] h-8 lg:w-auto lg:h-auto mb-5"
            />
            <ul>
              <li className="mb-4">NFT marketplace UI created with Anima for Figma.</li>
              <li>Join our community</li>
              <li className="flex items-center gap-2 mt-4">
                <Image
                  src={'/icons/discord.png'}
                  alt="discord"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
                <Image
                  src={'/icons/youtube.png'}
                  alt="youtube"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
                <Image
                  src={'/icons/twitter.png'}
                  alt="twitter"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
                <Image
                  src={'/icons/instagram.png'}
                  alt="instagram"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-5">Explore</h3>
            <ul className="flex flex-col gap-4">
              <li>Marketplace</li>
              <li>Rankings</li>
              <li>Connect a wallet</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-5">Join our weekly digest</h3>
            <ul className="flex flex-col gap-4">
              <li>Get exclusive promotions & updates straight to your inbox.</li>
              <li className="flex flex-col md:flex-row md:gap-0 gap-5">
                <input
                  type="text"
                  placeholder="Enter Your Email Address"
                  className="px-6 md:pr-12 py-4 bg-white rounded-btn border-none outline-none max-w-full md:max-w-[400px] lg:max-w-[500px] text-primary"
                />
                <button className="primary-btn lg:px-12 md:-ml-10">
                  <Image src={'/icons/message.png'} alt="rocket" width={20} height={20} />
                  <span>Subscribe</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-secondary-100 text-xs pt-6">
          <p>Ⓒ NFT Market. Use this template freely.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
