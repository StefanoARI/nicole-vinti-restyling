import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { TransitionProvider } from './context/TransitionContext';
import { IntroSplash } from './components/IntroSplash';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const ChiSonoPage = lazy(() =>
  import('./pages/ChiSonoPage').then((m) => ({ default: m.ChiSonoPage }))
);
const ServiziPage = lazy(() =>
  import('./pages/ServiziPage').then((m) => ({ default: m.ServiziPage }))
);
const MatrimoniPage = lazy(() =>
  import('./pages/MatrimoniPage').then((m) => ({ default: m.MatrimoniPage }))
);
const AbbigliamentoPage = lazy(() =>
  import('./pages/AbbigliamentoPage').then((m) => ({ default: m.AbbigliamentoPage }))
);
const GalleriaPage = lazy(() =>
  import('./pages/GalleriaPage').then((m) => ({ default: m.GalleriaPage }))
);
const ContattiPage = lazy(() =>
  import('./pages/ContattiPage').then((m) => ({ default: m.ContattiPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const CookiePolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.CookiePolicyPage }))
);

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#F6F1E7] text-[#8F6C35] text-xs uppercase tracking-[0.24em]">
      Caricamento...
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <TransitionProvider>
          <IntroSplash />
          <Layout>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/chi-sono" element={<ChiSonoPage />} />
                <Route path="/servizi" element={<ServiziPage />} />
                <Route path="/matrimoni" element={<MatrimoniPage />} />
                <Route path="/abbigliamento" element={<AbbigliamentoPage />} />
                <Route path="/galleria" element={<GalleriaPage />} />
                <Route path="/contatti" element={<ContattiPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/cookie-policy" element={<CookiePolicyPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </Layout>
        </TransitionProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
