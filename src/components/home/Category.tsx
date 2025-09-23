import Image from 'next/image';

const Category = () => {
  return (
    <div className="rounded-btn overflow-hidden">
      <div className="relative isolate grid place-items-center h-[162px] lg:h-[280px]">
        <div className="absolute inset-0 blur-sm bg-[url('/images/bg.png')] bg-no-repeat bg-cover"></div>
        <div className="z-10">
          <Image src={'/images/brush.png'} alt="brush" width={80} height={80} />
        </div>
      </div>
      <div className="px-6 py-8 lg:px-8 bg-primary-100 ">
        <p className="font-semibold lg:text-1.8xl">Art</p>
      </div>
    </div>
  );
};

export default Category;
