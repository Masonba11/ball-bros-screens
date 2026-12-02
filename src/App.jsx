import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LpLayout from './components/LpLayout';
import { CITIES } from './data/site';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const ServiceAreas = lazy(() => import('./pages/ServiceAreas'));
const Installation = lazy(() => import('./pages/Installation'));
const Calculator = lazy(() => import('./pages/Calculator'));
const CityPage = lazy(() => import('./pages/CityPage'));
const ThankYou = lazy(() => import('./pages/ThankYou'));
const Warranty = lazy(() => import('./pages/Warranty'));
const QueenCreekLp = lazy(() => import('./pages/QueenCreekLp'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Suspense fallback={<div className="route-loading" aria-live="polite">Loading page…</div>}>
      <Routes>
        <Route element={<LpLayout />}>
          <Route path="lp/queen-creek-solar-screens" element={<QueenCreekLp />} />
        </Route>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="thank-you" element={<ThankYou />} />
          <Route path="warranty" element={<Warranty />} />
          <Route path="service-areas" element={<ServiceAreas />} />
          <Route path="solar-screen-installation" element={<Installation />} />
          <Route path="calculator" element={<Calculator />} />
          {CITIES.map((city) => (
            <Route
              key={city.path}
              path={city.path.replace(/^\//, '')}
              element={<CityPage slug={city.slug} />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
