import React from 'react';
import { config } from './config';

import HeroSky from './components/HeroSky';
import FunFacts from './components/FunFacts';
import PolaroidGallery from './components/PolaroidGallery';
import StickyNotes from './components/StickyNotes';
import ConfettiAction from './components/ConfettiAction';

function App() {
  return (
    <main className="min-h-screen bg-gradient-to-tr from-indigo-200 via-purple-100 to-sky-100 overflow-x-hidden font-quicksand pb-32">
      <HeroSky config={config} />
      <FunFacts config={config} />
      <PolaroidGallery config={config} />
      <StickyNotes config={config} />
      <ConfettiAction config={config} />
    </main>
  );
}

export default App;
