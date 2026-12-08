import React from 'react';
import { StatsBanner } from '../components/StatsBanner';
import { About } from '../components/About';
import { Products } from '../components/Products';
import { FloatingActions } from '../components/FloatingActions';
import { PartnerWithUs } from '../components/PartnerWithUs';
import VideoSlider from '../components/VideoSlider';
import Weoffer from '../components/Weoffer';
import WhyChoose from '../components/WhyChoose';
import Instruction from '../components/Instruction';
import Sustainability from '../components/Sustainability';
import Testimonials from '../components/Testimonials';

interface HomePageProps {
  onNavigate?: (section: string) => void;
}

export const Home: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <>
      {/* Full-width Video Hero Slider running behind the transparent navbar */}
      <VideoSlider
        src="/videoslider.mp4"
        poster="/recycle-slider.png"
        title="Industrial Recycling & Scrap Processing"
        className="w-full"
      />

      {/* Stats Strip */}
      <StatsBanner />

      {/* About Section */}
      <About onNavigate={onNavigate} />

      {/* Weoffer */}
      <Weoffer onNavigate={onNavigate} />

      {/* Products Section */}
      <Products onNavigate={onNavigate} />

      {/* Industries we serve */}
      <Instruction />

      {/* Sustainability Section */}
      <Sustainability />

      {/* Why Choose */}
      <WhyChoose />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Floating Services Carousel */}
      <FloatingActions />

      {/* Partner With Us Section */}
      <PartnerWithUs />
    </>
  );
};

export default Home;
