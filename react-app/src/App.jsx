import { DeckProvider } from './hooks/useDeck';
import { Calc2Provider } from './hooks/useCalc2';
import NavBar from './components/NavBar';
import FrankOrigin from './components/slides/FrankOrigin';
import CryptoNativeResearchV2 from './components/slides/CryptoNativeResearchV2';
import PortfolioBuilder from './components/slides/PortfolioBuilder';
import CryptoLandscapeScatter from './components/slides/CryptoLandscapeScatter';
import ConsultantBios from './components/slides/ConsultantBios';
import { Retune } from 'retune';
import './App.css';

const TOTAL_SLIDES = 5;

export default function App() {
  return (
    <DeckProvider totalSlides={TOTAL_SLIDES}>
      <Calc2Provider>
        <div className="logo-mark">YIELDSCHOOL</div>
        <div className="deck" id="deck">
          <PortfolioBuilder />
          <CryptoLandscapeScatter />
          <FrankOrigin />
          <CryptoNativeResearchV2 />
          <ConsultantBios />
        </div>
        <NavBar />
        <Retune force />
      </Calc2Provider>
    </DeckProvider>
  );
}
