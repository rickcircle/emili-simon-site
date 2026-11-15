import { Analytics } from '@vercel/analytics/react';
import { LanguageProvider } from './LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Writing, { AcademicWriting } from './components/Writing';
import Teaching from './components/Teaching';
import Illustrations from './components/Illustrations';
import Quotes from './components/Quotes';
import Travel from './components/Travel';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <Writing />
        <Teaching />
        <About />
        <Illustrations />
        <Quotes />
        <Travel />
        <AcademicWriting />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </LanguageProvider>
  );
}

export default App;
