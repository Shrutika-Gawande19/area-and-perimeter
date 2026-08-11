import { useEffect } from 'react';
import PracticeArena from '../practice/PracticeArena';
import PhaseTopNav from '../layout/PhaseTopNav';
import { narrate, stopNarration } from '../../utils/audio';
import { practiceIntroNarration } from '../../utils/narration';
import './PlayPhase.css';

export default function PlayPhase({ onContinue, onHome, voiceEnabled, setVoiceEnabled }) {

  useEffect(() => {
    stopNarration();
    if (voiceEnabled) {
      narrate(practiceIntroNarration(), true);
    }
    return () => stopNarration();
  }, [voiceEnabled]);

  return (
    <div className="play-phase-wrapper">
      {/* Top Nav — Home & Voice side-by-side on left */}
      <PhaseTopNav
        onHome={onHome}
        voiceEnabled={voiceEnabled}
        setVoiceEnabled={setVoiceEnabled}
      />

      {/* Practice Arena */}
      <div className="play-phase-content">
        <PracticeArena onComplete={onContinue} voiceEnabled={voiceEnabled} />
      </div>
    </div>
  );
}
