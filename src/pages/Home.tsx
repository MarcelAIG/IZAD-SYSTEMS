import { Hero } from '../components/Hero';
import { HomeProducts } from '../components/home/HomeProducts';
import { HomeHowItWorks } from '../components/home/HomeHowItWorks';
import { HomeFAQ } from '../components/home/HomeFAQ';
import { HomeCTA } from '../components/home/HomeCTA';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function Home() {
  useDocumentMeta(
    'IZAD SYSTEMS | More Reviews, More Trust, More Customers',
    'No fluff, no BS. We build the systems that win your market. You just commit to using them.'
  );

  return (
    <>
      <Hero />
      <HomeProducts />
      <HomeHowItWorks />
      <HomeFAQ />
      <HomeCTA />
    </>
  );
}
