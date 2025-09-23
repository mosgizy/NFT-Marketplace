import Carousel from 'react-multi-carousel';
import TrendingCard from './TrendingCard';

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
    partialVisibilityGutter: 30,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
    partialVisibilityGutter: 30,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
    partialVisibilityGutter: 30,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

const Trending = () => {
  return (
    <section className="content-wrapper wrapper">
      <div>
        <h2 className="title">Trending Collection</h2>
        <p className="sub-title">Checkout our weekly updated trending collection.</p>
      </div>
      <div className="mt-10">
        <Carousel
          // swipeable={false}
          partialVisible={true}
          arrows={true}
          removeArrowOnDeviceType={['mobile']}
          draggable={false}
          showDots={false}
          itemClass="carousel-item"
          containerClass="carousel-container"
          ssr={true} // means to render carousel on server-side.
          // infinite={true}
          autoPlaySpeed={1000}
          responsive={responsive}
        >
          <TrendingCard />
          <TrendingCard />
          <TrendingCard />
          <TrendingCard />
        </Carousel>
      </div>
    </section>
  );
};

export default Trending;
