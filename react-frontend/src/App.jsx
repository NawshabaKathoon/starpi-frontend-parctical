import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Resume from "./components/Resume";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Services from "./components/Services";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
// import Blog from "./components/Blog";

function App() {
  return (
    <>
      <Header />
      <main>
        <Home />
        <About />
        <Resume />
        <Portfolio />
        {/* <Blog /> */}
        <Testimonials />
        <Services />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
