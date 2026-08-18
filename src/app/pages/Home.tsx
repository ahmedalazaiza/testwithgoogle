import { Hero } from "../components/Hero";
import { ProductsGrid } from "../components/ProductsGrid";
import { Showcase } from "../components/Showcase";
import { WhyLayerat } from "../components/WhyLayerat";
import { Process } from "../components/Process";
import { Testimonials } from "../components/Testimonials";
import { ContactForm } from "../components/ContactForm";
import { Footer } from "../components/Footer";

export function Home() {
  return (
    <>
      <Hero />
      <ProductsGrid />
      <Showcase />
      <WhyLayerat />
      <Process />
      <Testimonials />
      <ContactForm />
      <Footer />
    </>
  );
}
