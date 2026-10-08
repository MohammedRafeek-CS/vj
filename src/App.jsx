import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

const About = lazy(() => import('./components/About'));
const Services = lazy(() => import('./components/Services'));
const BridalSection = lazy(() => import('./components/BridalSection'));
const Academy = lazy(() => import('./components/Academy'));
const Gallery = lazy(() => import('./components/Gallery'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const WhatsAppChatbot = lazy(() => import('./components/WhatsAppChatbot'));
const BottomActionBar = lazy(() => import('./components/BottomActionBar'));

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>}>
          <About />
          <Services />
          <BridalSection />
          <Academy />
          <Gallery />
          <Testimonials />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <WhatsAppChatbot />
        <BottomActionBar />
      </Suspense>
    </>
  );
}

export default App;
