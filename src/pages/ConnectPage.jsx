import React from 'react';
import WhatIsConnectSection from '../components/WhatIsConnectSection';
import WhoIsThisForSection from '../components/WhoIsThisForSection';
import SEOHead from '../components/SEOHead';

export default function ConnectPage({ navigateTo }) {
  const connectSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Neo Minds Connect | Students, Colleges & Industry',
    url: 'https://neominds.dev/connect',
    description:
      'Discover Neo Minds Connect, a community bringing students, colleges and industry opportunities together through practical learning and collaboration.',
    publisher: {
      '@type': 'Organization',
      name: 'Neo Minds Tech Hub',
      url: 'https://neominds.dev/',
    },
  };

  return (
    <div className="connect-page" id="connect">
      <SEOHead
        title="Neo Minds Connect | Students, Colleges & Industry"
        description="Discover Neo Minds Connect, a community bringing students, colleges and industry opportunities together through practical learning and collaboration."
        canonicalUrl="/connect"
        schema={connectSchema}
      />

      {/* SECTION 3 — WHAT IS CONNECT? */}
      <WhatIsConnectSection navigateTo={navigateTo} />

      {/* SECTION 4 — WHO IS THIS FOR? */}
      <WhoIsThisForSection navigateTo={navigateTo} />
    </div>
  );
}

