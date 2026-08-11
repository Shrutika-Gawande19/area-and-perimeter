import StoryCarousel from '../story/StoryCarousel';

export default function StoryPhase({ onContinue, onBack, onHome, voiceEnabled, setVoiceEnabled }) {
  return <StoryCarousel onComplete={onContinue} onBack={onBack} onHome={onHome} voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />;
}
