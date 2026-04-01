import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Locations from './components/Locations';
import Rooms from './components/Rooms';
import Facilities from './components/Facilities';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Locations />
      <Rooms />
      <Facilities />
      {/* <Pricing /> */}
      <Contact />
      <Footer />
    </>
  );
}

export default App;
