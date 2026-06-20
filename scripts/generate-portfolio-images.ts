import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

type Job = {
  name: string;
  prompt: string;
  size: string;
};

// Aixom portfolio — premium AI visual innovation aesthetic.
// All prompts share a coherent art direction: warm gold + coral,
// cinematic lighting, editorial / gallery-grade finish.
const jobs: Job[] = [
  {
    name: 'aurum-gold.jpg',
    prompt:
      'Editorial fine-art photograph of liquid gold flowing across black marble, single beam of warm directional light, ultra-detailed surface texture, museum-quality, shot on Hasselblad, shallow depth of field, premium luxury aesthetic, deep shadows, golden highlights, atmospheric, no text',
    size: '768x1344',
  },
  {
    name: 'helix-film.jpg',
    prompt:
      'Cinematic film still of a luminous DNA helix floating in a dark biotech laboratory, volumetric god rays, deep teal and warm amber color grade, anamorphic lens flare, shallow focus, sci-fi elegance, no text',
    size: '1344x768',
  },
  {
    name: 'mira-social.jpg',
    prompt:
      'High-end beauty product photography of a frosted glass skincare bottle on a soft peach background, gentle warm key light, dewdrops, fresh botanical leaves, minimalist composition, premium editorial style, square format, no text',
    size: '1024x1024',
  },
  {
    name: 'verde-identity.jpg',
    prompt:
      'Architectural photograph of a minimalist concrete building facade with warm sunset light casting long shadows, modern brutalist aesthetic, sage green accents, professional architectural photography, no text',
    size: '1344x768',
  },
  {
    name: 'solace-editorial.jpg',
    prompt:
      'Fine-art editorial portrait of a solitary figure in a flowing ivory garment standing in a vast empty hall, candlelight warmth, deep shadows, painterly Rembrandt lighting, contemplative mood, magazine cover quality, no text',
    size: '768x1344',
  },
  {
    name: 'noir-product.jpg',
    prompt:
      'Premium product photograph of matte black over-ear headphones on a dark slate surface, dramatic rim lighting with warm gold accents, water droplets, studio quality, luxury audio brand aesthetic, no text',
    size: '1024x1024',
  },
  {
    name: 'elan-campaign.jpg',
    prompt:
      'Cinematic wide shot of a sleek electric vehicle on a coastal highway at golden hour, lens flare, motion blur on the road, warm cinematic color grade, automotive advertising hero shot, no text',
    size: '1344x768',
  },
  {
    name: 'atlas-social.jpg',
    prompt:
      'Editorial finance magazine composition with abstract golden geometric data visualizations floating over deep navy background, sophisticated, minimalist, premium B2B aesthetic, no text',
    size: '1344x768',
  },
  {
    name: 'mirage-surreal.jpg',
    prompt:
      'Surreal architectural fine-art photograph of impossible desert architecture with floating staircases and warm sunset light, golden sand, deep blue sky, dreamlike, gallery print quality, no text',
    size: '768x1344',
  },
];

async function main() {
  const outDir = path.join(process.cwd(), 'public', 'portfolio');
  fs.mkdirSync(outDir, { recursive: true });

  console.log(`Generating ${jobs.length} portfolio images → ${outDir}\n`);

  const zai = await ZAI.create();
  let succeeded = 0;
  let failed = 0;

  for (const job of jobs) {
    const outPath = path.join(outDir, job.name);
    // Skip if already exists
    if (fs.existsSync(outPath)) {
      console.log(`✓ ${job.name} (skipped, already exists)`);
      succeeded++;
      continue;
    }

    try {
      const t0 = Date.now();
      const response = await zai.images.generations.create({
        prompt: job.prompt,
        size: job.size,
      });

      const imageBase64 = response.data[0].base64;
      if (!imageBase64) throw new Error('No base64 in response');
      const buffer = Buffer.from(imageBase64, 'base64');
      fs.writeFileSync(outPath, buffer);
      const dt = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`✓ ${job.name}  (${(buffer.length / 1024).toFixed(0)} KB, ${dt}s)`);
      succeeded++;
    } catch (err) {
      console.error(`✗ ${job.name}  — ${(err as Error).message}`);
      failed++;
    }
  }

  console.log(`\nDone. ${succeeded} succeeded, ${failed} failed.`);
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
