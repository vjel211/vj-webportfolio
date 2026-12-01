import { lazy, Suspense } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import RouteEffects from './components/RouteEffects';

const Resume = lazy(() => import('./components/Resume'));
const CV = lazy(() => import('./components/CV'));

const Portfolio = () => (
  <div className="bg-primary">
    <Navbar />
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Projects />
      <About />
      <Experience />
      <Skills />
      <Achievements />
      <Education />
      <Contact />
    </main>
    <Footer />
  </div>
);

const NotFound = () => (
  <main
    id="main-content"
    tabIndex={-1}
    className="min-h-screen flex flex-col items-center justify-center p-6 text-center gap-6"
  >
    <h1 className="text-4xl font-bold">Page not found</h1>
    <p>This address does not match a page in the portfolio.</p>
    <Link to="/" className="btn btn-primary">
      Back to portfolio
    </Link>
  </main>
);

/** Router-agnostic app shell: wrapped by BrowserRouter in the browser and StaticRouter when pre-rendering. */
const AppRoutes = () => (
  <>
    <a className="skip-link" href="#main-content">
      Skip to content
    </a>
    <RouteEffects />
    <Suspense
      fallback={
        <main id="main-content" className="min-h-screen p-8" aria-busy="true">
          Loading page…
        </main>
      }
    >
      <Routes>
        {/* Case-sensitive to match Firebase, which serves 404.html for /Resume. */}
        <Route caseSensitive path="/" element={<Portfolio />} />
        <Route caseSensitive path="/resume" element={<Resume />} />
        <Route caseSensitive path="/cv" element={<CV />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </>
);
export default AppRoutes;
