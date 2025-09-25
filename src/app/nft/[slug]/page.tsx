import DiscoverCard from '@/components/home/DiscoverCard';
import Image from 'next/image';

const NFT = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  console.log(slug);

  return (
    <section>
      <header>
        <Image
          src={'/images/nft-cover.png'}
          alt="nft cover"
          height={1440}
          width={560}
          priority
          className="w-full hidden lg:block h-[700px] object-cover"
        />
        <Image
          src={'/images/nft-cover-tablet.png'}
          alt="nft cover"
          height={1050}
          width={480}
          priority
          className="w-full hidden md:block lg:hidden"
        />
        <Image
          src={'/images/nft-cover-mobile.png'}
          alt="nft cover"
          height={600}
          width={320}
          priority
          className="w-full md:hidden lg:hidden"
        />
      </header>
      <section className="wrapper content-wrapper">
        <div className="flex gap-12">
          <div className="flex flex-col gap-5">
            <div>
              <h2 className="font-semibold text-2.5xl">The Orbitians</h2>
              <p className="text-primary-200">Minted on Sep 30, 2022</p>
            </div>
            <div className="md:hidden font-space-mono text-xs px-7 py-7 rounded-btn bg-primary-100">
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
              <button className="primary-btn w-full mt-6">Place Bid</button>
            </div>
            <div>
              <h3 className="text-primary-200 font-space-mono">Created By</h3>
              <div className="flex items-center gap-2 mt-2">
                <Image src={'/images/artist.png'} alt="artist" height={24} width={24} />
                <span>Dish Studio</span>
              </div>
            </div>
            <div>
              <h3 className="text-primary-200 font-space-mono">Description</h3>
              <div className="mt-2 flex flex-col gap-3">
                <p>
                  The Orbitians is a collection of 10,000 unique NFTs on the Ethereum blockchain.
                </p>
                <p>
                  There are all sorts of beings in the NFT Universe. The most advanced and friendly
                  of the bunch are Orbitians.
                </p>
                <div>
                  <p>
                    They live in a metal space machines, high up in the sky and only have one foot
                    on Earth.
                  </p>
                  <p>
                    These Orbitians are a peaceful race, but they have been at war with a group of
                    invaders for many generations. The invaders are called Upside-Downs, because of
                    their inverted bodies that live on the ground, yet do not know any other way to
                    be. Upside-Downs believe that they will be able to win this war if they could
                    only get an eye into Orbitian territory, so they&apos;ve taken to make human
                    beings their target.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-primary-200 font-space-mono">Details</h3>
              <div className="mt-3">
                <div className="flex items-center gap-3">
                  <Image src={'/icons/globe.png'} alt="globe" height={24} width={24} />
                  <span>View on Etherscan</span>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <Image src={'/icons/globe.png'} alt="globe" height={24} width={24} />
                  <span>View Original</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-primary-200 font-space-mono">Tags</h3>
              <div className="mt-3 flex flex-col lg:flex-row gap-4">
                <div className="px-7 py-2 rounded-btn bg-primary-100 max-w-max font-semibold uppercase">
                  Animation
                </div>
                <div className="px-7 py-2 rounded-btn bg-primary-100 max-w-max font-semibold uppercase">
                  illustration
                </div>
                <div className="px-7 py-2 rounded-btn bg-primary-100 max-w-max font-semibold uppercase">
                  Moon
                </div>
                <div className="px-7 py-2 rounded-btn bg-primary-100 max-w-max font-semibold uppercase">
                  Moon
                </div>
              </div>
            </div>
          </div>
          <div className="hidden md:block max-h-max font-space-mono text-xs px-7 py-7 rounded-btn bg-primary-100">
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
            <button className="primary-btn w-full mt-6">Place Bid</button>
          </div>
        </div>
        <div className="mt-20">
          <div className="flex justify-between">
            <h2 className="font-semibold text-2.5xl text-center">More from this artist</h2>
            <button className="secondary-btn max-w-max hidden md:flex px-16">
              <Image src={'/icons/arrow-right.png'} alt="arrow right" width={20} height={20} />
              <span>View Rankings</span>
            </button>
          </div>
          <div className="mt-8 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-y-12">
            <DiscoverCard />
            <DiscoverCard />
            <DiscoverCard />
            <DiscoverCard />
            <DiscoverCard />
            <DiscoverCard />
          </div>
          <button className="secondary-btn w-full mt-12 md:hidden">
            <Image src={'/icons/arrow-right.png'} alt="arrow right" width={20} height={20} />
            <span>View Rankings</span>
          </button>
        </div>
      </section>
    </section>
  );
};

export default NFT;
