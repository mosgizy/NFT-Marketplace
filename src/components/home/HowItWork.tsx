import SectionAnimation from '../SectionAnimation';
import HowToCard from './HowToCard';

const HowItWork = () => {
  return (
    <SectionAnimation>
      <div>
        <h2 className="title">How it works</h2>
        <p className="sub-title">Find out how to get started</p>
      </div>
      <div className="mt-10 grid md:grid-cols-3 gap-4 md:gap-8">
        <HowToCard />
        <HowToCard />
        <HowToCard />
      </div>
    </SectionAnimation>
  );
};

export default HowItWork;
