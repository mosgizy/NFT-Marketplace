import SectionAnimation from '../SectionAnimation';
import Category from './Category';

const Categories = () => {
  return (
    <SectionAnimation>
      <h2 className="title">Browse Categories</h2>
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5 lg:gap-7">
        <Category />
        <Category />
        <Category />
        <Category />
      </div>
    </SectionAnimation>
  );
};

export default Categories;
