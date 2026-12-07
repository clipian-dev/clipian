import { createRequire } from 'node:module';

const { version } = createRequire(import.meta.url)('../package.json') as { version: string };

export function run(args: string[], log: (line: string) => void): number {
  if (args[0] === '--version' || args[0] === '-v') {
    log(version);
    return 0;
  }
  log(`clipian ${version}`);
  log('The Clipian CLI is not released yet. Follow progress at https://clipian.dev');
  return 0;
}
