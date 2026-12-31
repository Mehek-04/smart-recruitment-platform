import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const js = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const css = await readFile(new URL('../styles.css', import.meta.url), 'utf8');
test('TalentDesk page exposes its primary interface', () => { assert.match(html, /id="pipeline"/); assert.match(html, /id="add"/); assert.match(html, /id="candidate-form"/); });
test('TalentDesk JavaScript includes core interactions', () => { assert.match(js, /render/); assert.match(js, /save/); assert.match(js, /profile/); });
test('TalentDesk includes a mobile responsive layout', () => { assert.match(css, /@media/); });
