import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Portfolio from '@/components/Portfolio';
import About from '@/components/About';
import BookingForm from '@/components/BookingForm';
import Footer from '@/components/Footer';

export default function TattooStudioPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Portfolio />
      <About />
      <BookingForm />
      <Footer />
    </div>
  );
}
