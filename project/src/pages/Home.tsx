import React from 'react';
import { Hero } from '../components/Hero';
import { ProblemStats } from '../components/ProblemStats';
import { SolutionCards } from '../components/SolutionCards';
import { ReportTeaserForm } from '../components/ReportTeaserForm';
import { Simulator } from '../components/Simulator';
import { Testimonials } from '../components/Testimonials';
import { ContactQuick } from '../components/ContactQuick';

/**
 * Page d'accueil avec toutes les sections principales
 */
export const Home: React.FC = () => {
  return (
    <main>
      <Hero />
      <ProblemStats />
      <SolutionCards />
      <ReportTeaserForm />
      <Simulator />
      <Testimonials />
      <ContactQuick />
    </main>
  );
};