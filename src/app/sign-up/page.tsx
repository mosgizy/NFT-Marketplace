'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { FormEvent } from 'react';
import { motion } from 'motion/react';

const SignUp = () => {
  const router = useRouter();
  const createAcct = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push('/artist');
  };

  return (
    <section>
      <div className="md:flex gap-2">
        <div>
          <Image
            src={'/images/signup.png'}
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
            <h1 className="font-bold text-4.5xl lg:text-[51px]">Create account</h1>
            <p className="lg:text-1.8xl lg:max-w-[50ch]">
              Welcome! enter your details and start creating, collecting and selling NFTs.
            </p>
          </div>
          <form
            onSubmit={createAcct}
            className="text-primary flex flex-col gap-5 mt-8 lg:max-w-[43ch]"
          >
            <label htmlFor="username" className="input-field">
              <Image src={'/icons/user.png'} alt="user" width={20} height={20} />
              <input type="text" id="username" name="username" placeholder="Username..." />
            </label>
            <label htmlFor="email" className="input-field">
              <Image src={'/icons/envelope.png'} alt="envelope" width={20} height={20} />
              <input type="email" id="email" name="email" placeholder="Email..." />
            </label>
            <label htmlFor="password" className="input-field">
              <Image src={'/icons/lock.png'} alt="lock" width={20} height={20} />
              <input type="password" id="password" name="password" placeholder="Password..." />
            </label>
            <label htmlFor="confirm-password" className="input-field">
              <Image src={'/icons/lock.png'} alt="lock" width={20} height={20} />
              <input
                type="password"
                id="confirm-password"
                name="confirm-password"
                placeholder="Confirm Password..."
              />
            </label>
            <button className="primary-btn rounded-full mt-4 text-white">Create account</button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default SignUp;
