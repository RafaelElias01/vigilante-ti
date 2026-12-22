import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { abrirPrivada, criarChave } from '../apostilas/modelo/cofre.mjs';
import { trocarSenha } from '../apostilas/senha.mjs';

test('trocar a senha cria chave nova por padrão; --mesma-chave mantém a chave pública', async () => {
  const pasta = await mkdtemp(path.join(os.tmpdir(), 'senha-'));
  const arq = path.join(pasta, 'chave.json');
  const ler = async () => JSON.parse(await readFile(arq, 'utf8'));
  try {
    await writeFile(arq, JSON.stringify(await criarChave('senha-antiga-1', 1000)));
    const antes = await ler();
    await assert.rejects(trocarSenha({ arq, nova: 'curta' }), /curta/);
    await assert.rejects(trocarSenha({ arq, atual: 'errada', nova: 'senha-nova-123', mesmaChave: true }), /errada/);
    assert.deepEqual(await ler(), antes, 'falha não pode gravar');

    await trocarSenha({ arq, atual: 'senha-antiga-1', nova: 'senha-nova-123', mesmaChave: true });
    const mesma = await ler();
    assert.deepEqual(mesma.publica, antes.publica);
    await abrirPrivada(mesma, 'senha-nova-123');

    await trocarSenha({ arq, nova: 'outra-senha-456' });
    const nova = await ler();
    assert.notDeepEqual(nova.publica, antes.publica);
    await abrirPrivada(nova, 'outra-senha-456');
    await assert.rejects(abrirPrivada(nova, 'senha-nova-123'));
  } finally {
    await rm(pasta, { recursive: true, force: true });
  }
});
