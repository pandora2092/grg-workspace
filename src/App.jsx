import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import RecentWorks from './components/RecentWorks';
import Services from './components/Services';
import Footer from './components/Footer';
import LegalPage from './components/LegalPage';

export default function App() {
  const page = new URLSearchParams(window.location.search).get('page');
  if (page === 'privacy' || page === 'terms') {
    return <LegalPage page={page} />;
  }

  return (
    <div className="min-h-screen bg-cocoa text-cream font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <RecentWorks />
        <Services />
      </main>
      <Footer />
    </div>
  );
}
