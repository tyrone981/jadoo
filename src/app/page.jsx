import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Category from '../components/Category';
import Topselling from './../components/Topselling';
import Bookings from '../components/Bookings';
import Testimonials from './../components/Testimonials';
import Subscribe from '../components/Subscribe';
import Footer from '../components/Footer';
import { ThemeProvider } from '../components/theme-provider';
const Page = () => {
  return (
<div className="px-20">
  {/* Page content here */}

      <Navbar />
      <Hero />
      <Category />
      <Topselling />
      <Bookings />
      <Testimonials />
      <Subscribe />
      <Footer />
      <ThemeProvider />
    </div>
  );
};

export default Page;

