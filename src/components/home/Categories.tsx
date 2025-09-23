import Category from './Category';

const Categories = () => {
  return (
    <section className="content-wrapper wrapper">
      <h2 className="title">Browse Categories</h2>
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5 lg:gap-7">
        <Category />
        <Category />
        <Category />
        <Category />
      </div>
    </section>
  );
};

export default Categories;
