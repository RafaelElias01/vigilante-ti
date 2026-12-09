import assert from 'node:assert/strict';
import { test } from 'node:test';
import { decodificarEntidades, normalizar, textoDeHtml } from '../src/texto.mjs';

test('entidades: acentos do português, maiúscula e minúscula', () => {
  assert.equal(decodificarEntidades('Inscri&ccedil;&atilde;o &Agrave; &Atilde; &eacute; &Ccedil;'), 'Inscrição À Ã é Ç');
  assert.equal(decodificarEntidades('1&ordm; &#233; &#xE9; &amp;'), '1º é é &');
  assert.equal(decodificarEntidades('&naoexiste; &#0;'), '&naoexiste; &#0;');
  assert.equal(decodificarEntidades('A &ndash; B &rsquo;&hellip;'), 'A – B ’…');
});

test('textoDeHtml tira scripts e tags e separa itens', () => {
  assert.equal(textoDeHtml('<p>A<br>B</p><script>x()</script><ul><li>C</li><li>D</li></ul>'), 'A · B · C · D');
});

test('normalizar tira acento e põe em minúscula', () => {
  assert.equal(normalizar('Técnico em INFORMÁTICA'), 'tecnico em informatica');
});
