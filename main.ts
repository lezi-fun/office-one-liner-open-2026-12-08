import { chmod, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const entry = 'My manager asked me to track interruptions; her invite to review the tracker became its first entry.';
const outputDir = process.env.OUTPUT_DIR ?? '/output';

await mkdir(outputDir, { recursive: true });
const outputFile = path.join(outputDir, 'entry.txt');
await writeFile(outputFile, `${entry}\n`, 'utf8');
await chmod(outputFile, 0o644);
