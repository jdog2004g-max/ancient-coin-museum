import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { buildNarrationChunks } from '../src/lib/narration.mjs';

const execFileAsync = promisify(execFile);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const COINS_PATH = path.join(ROOT, 'src', 'data', 'coins.json');
const AUDIO_DIR = path.join(ROOT, 'public', 'audio');
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'audio-manifest.json');

const FORCE = process.argv.includes('--force');
const CONCURRENCY = 6;
const SPEECH_RATE = '175';

async function pickMacVoice() {
  const { stdout } = await execFileAsync('say', ['-v', '?']);
  const available = stdout
    .split('\n')
    .map((line) => line.trim().match(/^([^\s(]+)/)?.[1] || '')
    .filter(Boolean);
  for (const preferred of ['Daniel', 'Samantha', 'Karen', 'Moira']) {
    if (available.includes(preferred)) return preferred;
  }
  return available[0] || '';
}

async function fileExists(p) {
  try {
    const stat = await fs.stat(p);
    return stat.size > 1024;
  } catch {
    return false;
  }
}

async function probeMp4Opus(tmpDir, voice) {
  const testTxt = path.join(tmpDir, 'probe.txt');
  const testM4a = path.join(tmpDir, 'probe.m4a');
  const testMp4 = path.join(tmpDir, 'probe.mp4');
  await fs.writeFile(testTxt, 'Museum audio probe.', 'utf8');

  const voiceArgs = voice ? ['-v', voice] : [];
  await execFileAsync('say', [...voiceArgs, '-r', SPEECH_RATE, '--file-format=m4af', '--data-format=aac', '-f', testTxt, '-o', testM4a]);
  if (!(await fileExists(testM4a))) {
    throw new Error('macOS say produced empty m4a audio output (SpeechSynthesis service may be blocked).');
  }

  try {
    await execFileAsync('afconvert', ['-f', 'mp4f', '-d', 'opus@48000', '-c', '1', '-b', '24000', testM4a, testMp4]);
    if (await fileExists(testMp4)) return true;
  } catch {
    // MP4/Opus unavailable
  }

  return false;
}

async function runPool(items, concurrency, worker) {
  let idx = 0;
  const runners = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (idx < items.length) {
      const current = items[idx++];
      await worker(current);
    }
  });
  await Promise.all(runners);
}

async function main() {
  const raw = await fs.readFile(COINS_PATH, 'utf8');
  const data = JSON.parse(raw);
  const coins = data.coins || [];
  if (!coins.length) throw new Error('No coins found in src/data/coins.json');

  await fs.mkdir(AUDIO_DIR, { recursive: true });
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'coin-audio-'));

  try {
    const voice = await pickMacVoice();
    const hasMp4Opus = await probeMp4Opus(tmpDir, voice);
    const formats = hasMp4Opus ? ['m4a', 'mp4'] : ['m4a'];
    console.log(`Using voice="${voice}" rate=${SPEECH_RATE} formats=${formats.join(',')}`);

    const voiceArgs = voice ? ['-v', voice] : [];
    const coinIds = [];
    let generated = 0;
    let skipped = 0;

    await runPool(coins, CONCURRENCY, async (coin) => {
      const id = coin.id;
      const m4aPath = path.join(AUDIO_DIR, `coin-${id}.m4a`);
      const mp4Path = path.join(AUDIO_DIR, `coin-${id}.mp4`);
      const needM4a = FORCE || !(await fileExists(m4aPath));
      const needMp4 = hasMp4Opus && (FORCE || !(await fileExists(mp4Path)));

      if (!needM4a && !needMp4) {
        coinIds.push(id);
        skipped++;
        return;
      }

      const script = buildNarrationChunks(coin).join(' ');
      const txtPath = path.join(tmpDir, `coin-${id}.txt`);
      await fs.writeFile(txtPath, script, 'utf8');

      if (needM4a) {
        await execFileAsync('say', [...voiceArgs, '-r', SPEECH_RATE, '--file-format=m4af', '--data-format=aac', '-f', txtPath, '-o', m4aPath]);
        if (!(await fileExists(m4aPath))) {
          throw new Error(`Empty m4a generated for coin #${id}`);
        }
      }

      if (needMp4) {
        await execFileAsync('afconvert', ['-f', 'mp4f', '-d', 'opus@48000', '-c', '1', '-b', '24000', m4aPath, mp4Path]);
        if (!(await fileExists(mp4Path))) {
          throw new Error(`Empty mp4 (opus) generated for coin #${id}`);
        }
      }

      await fs.rm(txtPath, { force: true });
      coinIds.push(id);
      generated++;
    });

    coinIds.sort((a, b) => a - b);
    const manifest = {
      voice,
      rate: Number(SPEECH_RATE),
      formats,
      coinIds,
    };
    await fs.writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

    // Compute total size per format
    const sizes = {};
    for (const fmt of formats) {
      let bytes = 0;
      for (const id of coinIds) {
        const stat = await fs.stat(path.join(AUDIO_DIR, `coin-${id}.${fmt}`));
        bytes += stat.size;
      }
      sizes[fmt] = `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    console.log(`Done: ${coinIds.length} coins (${generated} generated, ${skipped} skipped). Sizes:`, sizes);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
