import { useState } from 'react';
import { useProgress } from './state/ProgressContext';
import IntroPhase from './components/intro/IntroPhase';
import WonderPhase from './components/wonder/WonderPhase';
import StoryPhase from './components/story/StoryPhase';
import SimulatePhase from './components/simulate/SimulatePhase';
import PlayPhase from './components/play/PlayPhase';
import ReflectPhase from './components/reflect/ReflectPhase';
import './App.css';

const JOURNEY_ITEMS = [
  { icon: '🔍', label: 'Wonder', stage: 'wonder' },
  { icon: '📖', label: 'Story', stage: 'story' },
  { icon: '🧪', label: 'Simulate', stage: 'simulate' },
  { icon: '🎮', label: 'Practice', stage: 'play' },
  { icon: '📓', label: 'Reflect', stage: 'reflect' },
];

const PHASE_ORDER = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];

function JourneyBar({ currentStage, stagesCompleted }) {
  const currentIdx = PHASE_ORDER.indexOf(currentStage);

  return (
    <div className="journey-bar" role="navigation" aria-label="Lesson progress">
      {JOURNEY_ITEMS.map((item, i) => {
        const stageIdx = PHASE_ORDER.indexOf(item.stage);
        const isActive = currentStage === item.stage;
        const isCompleted = currentIdx > stageIdx && stageIdx !== -1;
        const showConnector = i < JOURNEY_ITEMS.length - 1;
        return (
          <div key={item.stage} style={{ display: 'flex', alignItems: 'center' }}>
            <div className={`journey-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
              <div className="journey-step-dot">
                {isCompleted ? '✓' : item.icon}
              </div>
              <span className="journey-step-label">{item.label}</span>
            </div>
            {showConnector && (
              <div className={`journey-connector ${isCompleted ? 'filled' : ''}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function App() {
  const { state, dispatch } = useProgress();
  const [voiceEnabled, setVoiceEnabled] = useState(true); // ON by default

  function advance(stage, from) {
    dispatch({ type: 'ADVANCE_STAGE', stage, from });
  }

  const { currentStage, stagesCompleted } = state;

  // Show journey bar for all learning phases (not on intro)
  const showJourneyBar = ['wonder', 'story', 'simulate', 'play', 'reflect'].includes(currentStage);

  return (
    <main className="app-container">
      {showJourneyBar && (
        <JourneyBar currentStage={currentStage} stagesCompleted={stagesCompleted} />
      )}

      {/* 1. INTRO */}
      {currentStage === 'intro' && (
        <IntroPhase onStart={() => advance('wonder', 'intro')} voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />
      )}

      {/* 2. WONDER */}
      {currentStage === 'wonder' && (
        <WonderPhase onContinue={() => advance('story', 'wonder')} onHome={() => advance('intro', 'wonder')} voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />
      )}

      {/* 3. STORY */}
      {currentStage === 'story' && (
        <StoryPhase
          onContinue={() => advance('simulate', 'story')}
          onBack={() => advance('wonder', 'story')}
          onHome={() => advance('intro', 'story')}
          voiceEnabled={voiceEnabled}
          setVoiceEnabled={setVoiceEnabled}
        />
      )}

      {/* 4. SIMULATE */}
      {currentStage === 'simulate' && (
        <SimulatePhase onContinue={() => advance('play', 'simulate')} onHome={() => advance('intro', 'simulate')} voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />
      )}

      {/* 5. PRACTICE */}
      {currentStage === 'play' && (
        <PlayPhase onContinue={() => advance('reflect', 'play')} onHome={() => advance('intro', 'play')} voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />
      )}

      {/* 6. REFLECT */}
      {currentStage === 'reflect' && (
        <ReflectPhase onComplete={() => advance('intro', 'reflect')} onHome={() => advance('intro', 'reflect')} voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />
      )}
    </main>
  );
}
