import Hero from '../sections/Hero';
import Services from '../sections/Services';
import Stats from '../sections/Stats';
import Process from '../sections/Process';
import Portfolio from '../sections/Portfolio';
import Testimonials from '../sections/Testimonials';
import Pricing from '../sections/Pricing';
import FAQ from '../sections/FAQ';
import CTA from '../sections/CTA';
import Footer from '../sections/Footer';

const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <Stats />
      <Process />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
};

export default Home;
