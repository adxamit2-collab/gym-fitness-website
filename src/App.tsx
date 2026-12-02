import Header from './components/Header';
import Hero from './components/Hero';
import PricingPlans from './components/PricingPlans';
import Schedule from './components/Schedule';
import BmiCalculator from './components/BmiCalculator';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PricingPlans />
        <Schedule />
        <BmiCalculator />
      </main>
      <Footer />
    </>
  );
}

export default App;
