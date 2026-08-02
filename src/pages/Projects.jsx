import React from 'react';
import ProductSection from '../components/ProductSection';

// The /projects route renders the same Projects section used on the
// Home page — kept as a separate route/page (per the existing site
// structure) while sharing one implementation instead of two copies.
export default function Projects() {
  return <ProductSection />;
}
