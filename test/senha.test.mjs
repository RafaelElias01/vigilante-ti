import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { abrirPrivada, criarChave } from '../apostilas/modelo/cofre.mjs';
import { trocarSenha } from '../apostilas/senha.mjs';

test('ferramenta de reserva: troca só a senha, com a mesma chave (chave nova perderia o que já está cifrado)', async () => {
  const pasta = await mkdtemp(path.join(os.tmpdir(), 'senha-'));
  const arq = path.join(pasta, 'chave.json');
  const ler = async () => JSON.parse(await readFile(arq, 'utf8'));
  try {
    await writeFile(arq, JSON.stringify(await criarChave('senha-antiga-1', 1000)));
    const antes = await ler();
    await assert.rejects(trocarSenha({ arq, atual: 'senha-antiga-1', nova: 'curta' }), /curta/);
    await assert.rejects(trocarSenha({ arq, nova: 'senha-nova-123' }), /SENHA_ATUAL/);
    await assert.rejects(trocarSenha({ arq, atual: 'errada', nova: 'senha-nova-123' }), /errada/);
    assert.deepEqual(await ler(), antes, 'falha não pode gravar');

    await trocarSenha({ arq, atual: 'senha-antiga-1', nova: 'senha-nova-123' });
    const depois = await ler();
    assert.equal(depois.publica, antes.publica);
    await abrirPrivada(depois, 'senha-nova-123');
    await assert.rejects(abrirPrivada(depois, 'senha-antiga-1'));
  } finally {
    await rm(pasta, { recursive: true, force: true });
  }
});
