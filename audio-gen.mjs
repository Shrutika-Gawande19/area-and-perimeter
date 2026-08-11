/**
 * audio-gen.mjs
 * Pre-generates all ElevenLabs Alice voiceovers and saves them as MP3 files
 * under public/assets/audio/.
 *
 * Usage: node audio-gen.mjs
 *
 * Files generated:
 *   public/assets/audio/intro.mp3
 *   public/assets/audio/wonder.mp3
 *   public/assets/audio/story-scene-1.mp3  ... story-scene-N.mp3
 */

import fs from 'fs';
import https from 'https';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

// Read API key from .env file directly (dotenv not installed, so parse manually)
function loadEnv() {
  try {
    const raw = fs.readFileSync('.env', 'utf-8');
    for (const line of raw.split('\n')) {
      const [key, ...rest] = line.split('=');
      if (key && rest.length) process.env[key.trim()] = rest.join('=').trim();
    }
  } catch {
    // .env not found — fall back to existing env
  }
}
loadEnv();

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || 'sk_7ef27dccb32144843f8ee5068dfd4223a85326c56c14b00a';
const ALICE_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const OUTPUT_DIR = 'public/assets/audio';

// ── Story scenes ──────────────────────────────────────────────────────────────
const scenes = require('./src/content/storyScenes.json');

// ── Static narration tracks ───────────────────────────────────────────────────
const STATIC_TRACKS = [
  {
    filename: 'intro.mp3',
    text: "Blueprint Builders — Area and Perimeter. Let's explore shapes! Learn to measure the space inside shapes, walk along their boundaries, discover area and perimeter, and solve real-world design challenges!",
  },
  {
    filename: 'wonder.mp3',
    text: "Hmm... I wonder... A classroom floor is 6 tiles long and 4 tiles wide. How many tiles cover the floor? Counting tiles inside a shape — that's called area!",
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function generateAudio(text, filename) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      text,
      model_id: 'eleven_multilingual_v2',
      voice_settings: { stability: 0.5, similarity_boost: 0.75 },
    });

    const options = {
      hostname: 'api.elevenlabs.io',
      path: `/v1/text-to-speech/${ALICE_VOICE_ID}`,
      method: 'POST',
      headers: {
        Accept: 'audio/mpeg',
        'xi-api-key': API_KEY,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };

    const req = https.request(options, res => {
      if (res.statusCode !== 200) {
        let errData = '';
        res.on('data', chunk => (errData += chunk));
        res.on('end', () => reject(new Error(`HTTP ${res.statusCode}: ${errData}`)));
        return;
      }

      if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

      const dest = path.join(OUTPUT_DIR, filename);
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`  ✓  ${dest}`);
        resolve();
      });
      file.on('error', reject);
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

// ── Main ──────────────────────────────────────────────────────────────────────
async function run() {
  console.log(`\nElevenLabs Audio Generator — Alice (${ALICE_VOICE_ID})\n`);

  // Static tracks
  console.log('Generating static tracks...');
  for (const track of STATIC_TRACKS) {
    await generateAudio(track.text, track.filename);
  }

  // One MP3 per story scene
  console.log('\nGenerating story scene narrations...');
  for (const scene of scenes) {
    const filename = `story-${scene.id}.mp3`;          // e.g. story-scene-1.mp3
    const text = `${scene.title}. ${scene.text}. ${scene.mascotText}`;
    await generateAudio(text, filename);
  }

  console.log('\nAll audio files generated successfully.\n');
}

run().catch(err => {
  console.error('\nFailed:', err.message || err);
  process.exit(1);
});
