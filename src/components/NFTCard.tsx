'use client';

import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import Image from 'next/image';

const ROTATION_RANGE = 62.5;
const HALF_ROTATION_RANGE = ROTATION_RANGE / 2;

const NFTCard = () => {
  const ref = useRef<HTMLDivElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x);
  const ySpring = useSpring(y);

  const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return [0, 0];

    const rect = ref.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = (e.clientX - rect.left) * ROTATION_RANGE;
    const mouseY = (e.clientY - rect.top) * ROTATION_RANGE;

    const rX = (mouseY / height - HALF_ROTATION_RANGE) * -1;
    const rY = mouseX / width - HALF_ROTATION_RANGE;

    x.set(rX);
    y.set(rY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        transform,
      }}
      className="bg-primary-100 rounded-2xl md:max-w-max overflow-hidden"
    >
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
    </motion.div>
  );
};

export default NFTCard;
