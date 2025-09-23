'use client';

import Categories from '@/components/home/Categories';
import Discover from '@/components/home/Discover';
import Hero from '@/components/home/Hero';
import HowItWork from '@/components/home/HowItWork';
import Newsletter from '@/components/home/Newsletter';
import NFTHighlight from '@/components/home/NFTHighlight';
import TopCreator from '@/components/home/TopCreator';
import Trending from '@/components/home/Trending';

export default function Home() {
  return (
    <section>
      <Hero />
      <Trending />
      <TopCreator />
      <Categories />
      <Discover />
      <NFTHighlight />
      <HowItWork />
      <Newsletter />
    </section>
  );
}
