// Entrants campaign entry: hands the house the list of bounties this account
// launched, so their entrants can be counted from make.fun's own records.
// The program only copies BOUNTY.json from the bot directory into the output
// directory, byte for byte; nothing it writes about the bounties is scored.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'BOUNTY.json'), join(outputDir, 'BOUNTY.json'));
