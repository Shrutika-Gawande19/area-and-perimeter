import { say, ask, cheer, emphasize, celebrate, instruct } from './audio';

export function introNarration() {
  return [
    celebrate("Welcome to Blueprint Builders! Let's master Area and Perimeter together!"),
    instruct("Explore shapes, build real-world farms and rooms, and solve fun challenges!")
  ];
}

export function wonderInitialNarration() {
  return [
    ask("A classroom floor is 6 tiles long and 4 tiles wide. How many tiles cover the floor?"),
    say("Counting tiles inside a shape — that's called area!")
  ];
}

export function wonderRevealNarration() {
  return [
    celebrate("Amazing thinking! Let's explore Area and Perimeter!")
  ];
}

export function storySceneNarration(index) {
  const scripts = [
    say("Maya wants to build a beautiful new community garden! She has a perfect rectangular piece of land, but she needs a plan before she starts planting."),
    say("First, Maya needs a fence all the way around the garden to keep the bunnies out. We have to measure the total distance around the edge."),
    say("Now the fence is done! Maya wants to cover the inside with grass and plant pretty flowers. We need to measure how much flat space is inside the fence."),
    emphasize("Remember: The distance around the boundary is the Perimeter. The space covering the inside is the Area. They are two different things!"),
    instruct("Now you know the difference between Area and Perimeter! Let's head over to the simulator and try building some gardens of our own.")
  ];
  return [scripts[index] || scripts[0]];
}

export function simulateIntroNarration() {
  return [
    instruct("Work through each station to discover Area and Perimeter hands-on!")
  ];
}

export function simulateStation1Intro() {
  return [
    instruct("Build a pen with the exact grass area required using the least fence possible!")
  ];
}

export function simulateStation1Complete() {
  return [
    celebrate("Awesome job! You fenced the farm perfectly!")
  ];
}

export function simulateStation2Intro() {
  return [
    instruct("First, make a guess. Then choose Walk the Dog to measure the perimeter, or Roll the Paint to measure the area.")
  ];
}

export function simulateStation2Complete() {
  return [
    celebrate("Well done! You explored area and perimeter on all three shapes!")
  ];
}

export function simulateStation3Intro() {
  return [
    instruct("Adjust the length and width sliders to match the carpet area and trim perimeter for each client!")
  ];
}

export function simulateStation3Complete() {
  return [
    celebrate("Bravo! The clients love your room designs!")
  ];
}

export function simulateCompleteNarration() {
  return [
    celebrate("Amazing work! You completed all three stations. You have mastered the simulations and you are ready for the Practice phase!")
  ];
}

export function practiceIntroNarration() {
  return [
    instruct("Put your knowledge to the test with real challenges!")
  ];
}

// Per-round cheers for simulation stations (non-overlapping, called after correct answer)
const STATION1_CHEERS = [
  "Great job! The pen is the perfect size!",
  "Well done! You matched the target area!",
  "Excellent! That fence is just right!",
];

const STATION2_CHEERS = [
  "Nice work! Your guess was spot on!",
  "Good job! You read that shape well!",
  "Brilliant! Area and perimeter checked!",
];

const STATION3_CHEERS = [
  "Perfect! The client loves the room!",
  "Great job! Both area and trim match!",
  "Wonderful! The design is complete!",
];

let _s1idx = 0, _s2idx = 0, _s3idx = 0;

export function simulateStation1RoundCheer() {
  const msg = STATION1_CHEERS[_s1idx % STATION1_CHEERS.length];
  _s1idx++;
  return [cheer(msg)];
}

export function simulateStation2RoundCheer() {
  const msg = STATION2_CHEERS[_s2idx % STATION2_CHEERS.length];
  _s2idx++;
  return [cheer(msg)];
}

export function simulateStation3RoundCheer() {
  const msg = STATION3_CHEERS[_s3idx % STATION3_CHEERS.length];
  _s3idx++;
  return [cheer(msg)];
}

const CORRECT_STATEMENTS = [
  "Correct! Great job!",
  "Brilliant! You got it right!",
  "Spot on! Excellent work!",
  "Awesome! That's correct!"
];

export function practiceCorrectNarration() {
  const randomStr = CORRECT_STATEMENTS[Math.floor(Math.random() * CORRECT_STATEMENTS.length)];
  return [celebrate(randomStr)];
}

const WRONG_STATEMENTS = [
  "Sorry, that's wrong! Try again!",
  "Not quite! Give it another try!",
  "Oops, that's not right. Check the solution!"
];

export function practiceWrongNarration() {
  const randomStr = WRONG_STATEMENTS[Math.floor(Math.random() * WRONG_STATEMENTS.length)];
  return [cheer(randomStr)];
}

export function reflectIntroNarration() {
  return [
    instruct("Fill in the blanks to show what you've learned!")
  ];
}

export function reflectCompleteNarration() {
  return [
    celebrate("Outstanding work! You've mastered Area and Perimeter!")
  ];
}
