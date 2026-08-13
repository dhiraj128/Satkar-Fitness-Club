import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustStats from '@/components/TrustStats';
import About from '@/components/About';
import WhySatkar from '@/components/WhySatkar';
import Services from '@/components/Services';
import PersonalTraining from '@/components/PersonalTraining';
import StrengthFeature from '@/components/StrengthFeature';
import WomenSpace from '@/components/WomenSpace';
import TrainingGoals from '@/components/TrainingGoals';
import Membership from '@/components/Membership';
import EnquiryForm from '@/components/EnquiryForm';
import Reviews from '@/components/Reviews';
import Gallery from '@/components/Gallery';
import Instagram from '@/components/Instagram';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MobileCTA from '@/components/MobileCTA';

export default function Home() {
  return (
    <main className="min-h-screen bg-bgDark text-whiteClean selection:bg-accentLime selection:text-bgDark relative">
      <Navbar />
      <Hero />
      <TrustStats />
      <About />
      <WhySatkar />
      <Services />
      <PersonalTraining />
      <StrengthFeature />
      <WomenSpace />
      <TrainingGoals />
      <Membership />
      <EnquiryForm />
      <Reviews />
      <Gallery />
      <Instagram />
      <Contact />
      <Footer />
      <MobileCTA />
    </main>
  );
}
