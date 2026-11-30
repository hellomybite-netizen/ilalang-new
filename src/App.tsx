import { BrowserRouter as Router, useRoutes, type RouteObject } from 'react-router-dom';
import Layout from './components/layout/Layout';
import MetaPixelTracker from './components/analytics/MetaPixelTracker';
import { locales } from './i18n/locales';

// Pages
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';
import Services from './pages/Services';
import Inspiration from './pages/Inspiration';
import ArticleDetail from './pages/ArticleDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import LuxuryHouseArchitect from './pages/LuxuryHouseArchitect';

const pages: RouteObject[] = [
  { index: true, element: <Home /> },
  { path: 'portfolio', element: <Portfolio /> },
  { path: 'portfolio/:id', element: <ProjectDetail /> },
  { path: 'services', element: <Services /> },
  { path: 'inspiration', element: <Inspiration /> },
  { path: 'inspiration/:id', element: <ArticleDetail /> },
  { path: 'about', element: <About /> },
  { path: 'contact', element: <Contact /> },
  { path: 'arsitek-rumah-mewah', element: <LuxuryHouseArchitect /> },
];

const routes: RouteObject[] = locales.map(locale => ({
  path: locale === 'en' ? '/' : `/${locale}`,
  element: <Layout />,
  children: pages,
}));

function SiteRoutes() {
  return useRoutes(routes);
}

export default function App() {
  return (
    <Router>
      <MetaPixelTracker />
      <SiteRoutes />
    </Router>
  );
}
