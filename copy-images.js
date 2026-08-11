const fs = require('fs');
const path = require('path');

const srcDir = 'C:/Users/hp/.gemini/antigravity-ide/brain/85716da3-a847-48b2-be07-8533bfb2e24e/';
const destDir = path.join(__dirname, 'public', 'images');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const files = [
  { src: 'story_garden_empty_1784376970600.png', dest: 'story_garden_empty.png' },
  { src: 'story_garden_fence_1784376984981.png', dest: 'story_garden_fence.png' },
  { src: 'story_garden_inside_1784376997709.png', dest: 'story_garden_inside.png' },
  { src: 'story_garden_concept_1784377041830.png', dest: 'story_garden_concept.png' },
  { src: 'story_garden_explore_1784377056895.png', dest: 'story_garden_explore.png' },
];

files.forEach(file => {
  const srcPath = path.join(srcDir, file.src);
  const destPath = path.join(destDir, file.dest);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${file.dest}`);
  } else {
    console.log(`File not found: ${srcPath}`);
  }
});
