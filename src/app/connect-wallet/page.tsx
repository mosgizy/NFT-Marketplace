'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

const ConnectWallet = () => {
  return (
    <section>
      <div className="md:flex gap-2">
        <div>
          <Image
            src={'/images/connect-wallet.png'}
            alt="sign Up"
            height={691}
            width={610}
            priority
            className="w-full md:w-auto h-[232px] md:h-full lg:h-[691px] object-cover"
          />
        </div>
        <motion.div
          initial={{ transform: 'translateX(110%)' }}
          animate={{ transform: 'translateX(0px)' }}
          transition={{ type: 'spring' }}
          className="wrapper content-wrapper lg:px-6"
        >
          <div>
            <h1 className="font-bold text-4.5xl lg:text-[51px]">Connect wallet</h1>
            <p className="lg:text-1.8xl lg:max-w-[50ch]">
              Choose a wallet you want to connect. There are several wallet providers.
            </p>
          </div>
          <div className="flex flex-col gap-5 mt-8 lg:max-w-[25ch] font-bold text-1.8xl">
            <div className="flex items-center gap-4 px-9 py-4 border border-secondary rounded-btn cursor-pointer">
              <Image src={'/icons/metamask.png'} alt="" height={40} width={40} />
              <span>Metamask</span>
            </div>
            <div className="flex items-center gap-4 px-9 py-4 border border-secondary rounded-btn cursor-pointer">
              <Image src={'/icons/wallet-connect.png'} alt="" height={40} width={40} />
              <span>Wallet Connect</span>
            </div>
            <div className="flex items-center gap-4 px-9 py-4 border border-secondary rounded-btn cursor-pointer">
              <Image src={'/icons/coinbase.png'} alt="" height={40} width={40} />
              <span>Coinbase</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ConnectWallet;
