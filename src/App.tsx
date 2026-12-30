import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Work from './components/Work';
import Services from './components/Services';
import Inquiry from './components/Inquiry';
import IntakeForm from './components/IntakeForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-tech-bg font-sans">
      <Navigation />
      <main>
        <Hero />
        <Work />
        <Services />
        <Inquiry />
        <IntakeForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
