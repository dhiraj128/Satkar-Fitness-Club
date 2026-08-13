import React from 'react';
import { SATKAR_DATA } from '@/data/satkarFitnessData';

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    "name": SATKAR_DATA.businessName,
    "alternateName": "SFC Muzaffarpur",
    "description": "Satkar Fitness Club in Purani Bazar, Muzaffarpur offers CrossFit, weight training, personal training, aerobics, Zumba, yoga, kickboxing, cycling and more with modern equipment and supportive trainers.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Satkar Complex, Sabji Mandi Rd, opposite Central Bank of India, Purani Bazar, Musahri",
      "addressLocality": "Muzaffarpur",
      "addressRegion": "Bihar",
      "postalCode": "842001",
      "addressCountry": "IN"
    },
    "telephone": SATKAR_DATA.primaryPhone,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": SATKAR_DATA.rating,
      "reviewCount": SATKAR_DATA.reviewCount
    },
    "sameAs": [
      SATKAR_DATA.instagramUrl
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Fitness Services",
      "itemListElement": SATKAR_DATA.services.map((service, index) => ({
        "@type": "OfferCatalog",
        "name": service.name,
        "description": service.description,
        "position": index + 1
      }))
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
