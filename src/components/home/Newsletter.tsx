import Image from 'next/image';

const Newsletter = () => {
  return (
    <section className="content-wrapper wrapper">
      <div className="md:bg-primary-100 rounded-btn md:px-6 md:py-7 lg:px-12 lg:pr-18 lg:py-9 md:grid grid-cols-2 items-center gap-10 lg:gap-14">
        <Image
          src={'/images/astronaut.png'}
          alt="rocket"
          width={525}
          height={310}
          className="w-full lg:h-[500px] object-contain"
        />
        <div className="md:justify-self-end">
          <h2 className="font-semibold text-2.5xl lg:text-4.5xl mb-2 mt-10 md:mt-0">
            Join our weekly digest
          </h2>
          <p>Get exclusive promotions & updates straight to your inbox.</p>
          <div className="flex flex-col lg:flex-row lg:gap-0 gap-5 mt-10">
            <input
              type="text"
              placeholder="Enter Your Email Address"
              className="px-6 lg:pr-12 py-4 bg-white rounded-btn border-none outline-none max-w-full md:max-w-[400px] lg:max-w-[500px] text-primary"
            />
            <button className="primary-btn lg:px-12 lg:-ml-10">
              <Image src={'/icons/message.png'} alt="rocket" width={20} height={20} />
              <span>Subscribe</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
