// Atalho fino: mantem o comando antigo funcionando.
//   node apostilas/gerar-caderno.mjs 02-governanca-gestao-ti      (nome antigo)
//   node apostilas/gerar-caderno.mjs governanca-gestao-ti         (nome novo)
// Quem faz o trabalho e ferramentas/gerar.mjs.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const gerar = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'ferramentas', 'gerar.mjs');
const r = spawnSync(process.execPath, [gerar, ...process.argv.slice(2)], { stdio: 'inherit' });
if (r.error) console.error(`Nao consegui rodar ferramentas/gerar.mjs: ${r.error.message}`);
else if (r.signal) console.error(`ferramentas/gerar.mjs terminou pelo sinal ${r.signal}`);
process.exit(r.status ?? 1);
