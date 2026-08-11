import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadEnv() {
  try {
    const envPath = fs.existsSync(path.join(__dirname, '..', '.env'))
      ? path.join(__dirname, '..', '.env')
      : path.join(__dirname, '..', '.env.local');
    const raw = fs.readFileSync(envPath, 'utf-8');
    for (const line of raw.split('\n')) {
      const [key, ...rest] = line.split('=');
      if (key && rest.length) process.env[key.trim()] = rest.join('=').trim();
    }
  } catch (_) {}
}
loadEnv();

const phrases = [
  // Intro Phase
  { text: "Welcome to Blueprint Builders! Let's master Area and Perimeter together!", style: 'celebration' },
  { text: "Explore shapes, build real-world farms and rooms, and solve fun challenges!", style: 'instruction' },

  // Wonder Phase
  { text: "A classroom floor is 6 tiles long and 4 tiles wide. How many tiles cover the floor?", style: 'question' },
  { text: "Counting tiles inside a shape — that's called area!", style: 'statement' },
  { text: "Amazing thinking! Let's explore Area and Perimeter!", style: 'celebration' },

  // Story Phase
  { text: "Maya wants to build a beautiful new community garden! She has a perfect rectangular piece of land, but she needs a plan before she starts planting.", style: 'statement' },
  { text: "First, Maya needs a fence all the way around the garden to keep the bunnies out. We have to measure the total distance around the edge.", style: 'statement' },
  { text: "Now the fence is done! Maya wants to cover the inside with grass and plant pretty flowers. We need to measure how much flat space is inside the fence.", style: 'statement' },
  { text: "Remember: The distance around the boundary is the Perimeter. The space covering the inside is the Area. They are two different things!", style: 'emphasis' },
  { text: "Now you know the difference between Area and Perimeter! Let's head over to the simulator and try building some gardens of our own.", style: 'instruction' },

  // Simulate Phase
  { text: "Work through each station to discover Area and Perimeter hands-on!", style: 'instruction' },
  { text: "Build a pen with the exact grass area required using the least fence possible!", style: 'instruction' },
  { text: "Awesome job! You fenced the farm perfectly!", style: 'celebration' },

  // Station 2 — UPDATED (clearer, no "ahh" phrasing)
  { text: "First, make a guess. Then choose Walk the Dog to measure the perimeter, or Roll the Paint to measure the area.", style: 'instruction' },
  { text: "Well done! You explored area and perimeter on all three shapes!", style: 'celebration' },

  { text: "Adjust the length and width sliders to match the carpet area and trim perimeter for each client!", style: 'instruction' },
  { text: "Bravo! The clients love your room designs!", style: 'celebration' },

  // All stations complete — UPDATED (single segment, no cut)
  { text: "Amazing work! You completed all three stations. You have mastered the simulations and you are ready for the Practice phase!", style: 'celebration' },

  // Practice Phase
  { text: "Put your knowledge to the test with real challenges!", style: 'instruction' },
  { text: "Correct! Great job!", style: 'celebration' },
  { text: "Brilliant! You got it right!", style: 'celebration' },
  { text: "Spot on! Excellent work!", style: 'celebration' },
  { text: "Awesome! That's correct!", style: 'celebration' },
  { text: "Sorry, that's wrong! Try again!", style: 'encouragement' },
  { text: "Not quite! Give it another try!", style: 'encouragement' },
  { text: "Oops, that's not right. Check the solution!", style: 'encouragement' },

  // Reflect Phase
  { text: "Fill in the blanks to show what you've learned!", style: 'instruction' },
  { text: "Outstanding work! You've mastered Area and Perimeter!", style: 'celebration' },

  // Per-round cheers — Station 1
  { text: "Great job! The pen is the perfect size!", style: 'encouragement' },
  { text: "Well done! You matched the target area!", style: 'encouragement' },
  { text: "Excellent! That fence is just right!", style: 'encouragement' },

  // Per-round cheers — Station 2
  { text: "Nice work! Your guess was spot on!", style: 'encouragement' },
  { text: "Good job! You read that shape well!", style: 'encouragement' },
  { text: "Brilliant! Area and perimeter checked!", style: 'encouragement' },

  // Per-round cheers — Station 3
  { text: "Perfect! The client loves the room!", style: 'encouragement' },
  { text: "Great job! Both area and trim match!", style: 'encouragement' },
  { text: "Wonderful! The design is complete!", style: 'encouragement' },
];

const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

const ALICE_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_FILE = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/(^_|_$)/g, '').substring(0, 50);
}

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function generateAudio() {
  const apiKey = process.env.VITE_ELEVENLABS_API_KEY;
  console.log('Using API key:', apiKey ? `${apiKey.substring(0, 8)}...` : 'NONE');

  const audioMap = {};
  
  if (!fs.existsSync(AUDIO_DIR)) {
    fs.mkdirSync(AUDIO_DIR, { recursive: true });
  }

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const filename = `audio_${slugify(text)}_${i}.mp3`;
    const filepath = path.join(AUDIO_DIR, filename);
    const publicPath = `/assets/audio/${filename}`;
    
    audioMap[text] = publicPath;

    if (apiKey) {
      if (!fs.existsSync(filepath)) {
        console.log(`Generating audio for: "${text}"`);
        try {
          const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ALICE_VOICE_ID}`, {
            method: 'POST',
            headers: {
              'xi-api-key': apiKey,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              text,
              model_id: 'eleven_multilingual_v2',
              voice_settings: STYLE_SETTINGS[style] || STYLE_SETTINGS.statement,
            }),
          });

          if (!response.ok) {
            console.error(`Error generating ${filename}: ${response.status} ${response.statusText}`);
          } else {
            const arrayBuffer = await response.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);
            fs.writeFileSync(filepath, buffer);
            console.log(`Saved ${filename}`);
          }
        } catch (error) {
          console.error(`Failed to fetch for ${filename}:`, error);
        }
        await wait(500); // rate limiting
      } else {
        console.log(`Skipping (already exists): ${filename}`);
      }
    }
  }

  // Generate audioMap.js
  const mapContent = `// auto-generated\nexport const audioMap = ${JSON.stringify(audioMap, null, 2)};\n`;
  fs.writeFileSync(MAP_FILE, mapContent);
  console.log('Successfully updated src/utils/audioMap.js');
}

generateAudio();
