import { HelmetProvider, Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { PopupFormProvider } from './context/PopupFormContext';

import Home from './pages/Home';
import InsightsPage from './pages/InsightsPage';
import InsightsPostPage from './pages/InsightsPostPage';
import ComingSoon from './components/layout/ComingSoon';
import NotFound from './pages/not-found';
import B2bLeadGenerationForManufacturingCompaniesPage from './pages/B2bLeadGenerationForManufacturingCompaniesPage';
import AccountBasedMarketingForIndustrialCompaniesPage from './pages/AccountBasedMarketingForIndustrialCompaniesPage';
import Layout from './components/layout/Layout';

function Router() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25 }}
        className="flex-1 flex flex-col min-h-screen"
      >
        <Switch location={location}>
          <Route path="/" component={Home} />
          
          <Route path="/services">
            <Layout><ComingSoon /></Layout>
          </Route>
          
          <Route path="/industries">
            <Layout><ComingSoon /></Layout>
          </Route>
          
          <Route path="/projects">
            <Layout><ComingSoon /></Layout>
          </Route>
          
          <Route path="/insights" component={InsightsPage} />
          <Route path="/insights/b2b-lead-generation-for-manufacturing-companies" component={B2bLeadGenerationForManufacturingCompaniesPage} />
          <Route path="/insights/account-based-marketing-for-industrial-companies" component={AccountBasedMarketingForIndustrialCompaniesPage} />
          <Route path="/insights/:slug" component={InsightsPostPage} />
          
          <Route path="/about">
            <Layout><ComingSoon /></Layout>
          </Route>
          
          <Route path="/contact">
            <Layout><ComingSoon /></Layout>
          </Route>
          
          <Route component={NotFound} />
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>MOTM Technologies — B2B Lead Generation for Industrial & Engineering Companies</title>
        <meta name="description" content="MOTM Technologies builds structured B2B growth systems for industrial and engineering businesses — generating qualified leads, pipeline, and measurable sales outcomes." />
        <link rel="canonical" href="/" />
        <meta property="og:title" content="MOTM Technologies — B2B Lead Generation" />
        <meta property="og:description" content="Structured B2B growth systems for industrial and engineering businesses." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/images/og-image.webp" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <PopupFormProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
      </PopupFormProvider>
    </HelmetProvider>
  );
}

export default App;
