import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroLoader } from './components/IntroLoader/IntroLoader';
import { WelcomeScreen } from './components/WelcomeScreen/WelcomeScreen';
import './styles/global.scss';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-loading', !introComplete);
    return () => document.body.classList.remove('is-loading');
  }, [introComplete]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <WelcomeScreen active={introComplete} />
        {!introComplete && <IntroLoader onComplete={handleIntroComplete} />}
      </div>
    </MotionConfig>
  );
}
