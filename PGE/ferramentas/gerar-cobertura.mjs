// Gera concursos/<id>/COBERTURA.md a partir de cobertura.json + programa. Uso: node ferramentas/gerar-cobertura.mjs <id-do-concurso>
// O .md e GERADO: nao editar a mao (o conferir.mjs --concurso falha se estiver desatualizado).
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { carregarConcurso, gerarCoberturaMd, dirConcurso } from './lib/cobertura.mjs';

const id = process.argv[2];
if (!id) { console.error('Uso: node ferramentas/gerar-cobertura.mjs <id-do-concurso>'); process.exit(2); }
const dados = await carregarConcurso(id);
const destino = path.join(dirConcurso(id), 'COBERTURA.md');
await writeFile(destino, gerarCoberturaMd(dados));
console.log(`gravado ${destino}`);
