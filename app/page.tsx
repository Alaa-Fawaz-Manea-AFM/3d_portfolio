import { About, Contact, Hero, Navbar, Stars, Tech, Works } from "@/components";

const HomePage = () => {
  return (
    <div className="relative z-0 min-h-screen w-full max-w-screen-max mx-auto overflow-x-clip">
      <Navbar />
      <main id="main-content" className="relative z-0">
        <Hero />
        <About />
        <Tech />
        <Works />
        <section id="contact" className="relative z-0 w-full py-12">
          <Contact />
          <Stars />
        </section>
      </main>
    </div>
  );
};

export default HomePage;
