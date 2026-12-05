import assert from 'node:assert/strict';
import { test } from 'node:test';
import { projectFiles, resolveTerminalFile } from '../src/lib/terminal-files.ts';

test('each advertised project filename opens its corresponding project', () => {
  for (const file of projectFiles) {
    assert.equal(resolveTerminalFile(file.filename), file.id);
  }
});

test("L'Opinion title shortcut and migration filename resolve consistently", () => {
  assert.equal(resolveTerminalFile("l'opinion"), 'lopinion');
  assert.equal(resolveTerminalFile('lopinion-migration.md'), 'lopinion');
});

test('command input accepts case and surrounding whitespace', () => {
  assert.equal(resolveTerminalFile('  EFOOTBALLDB.MD  '), 'efootball');
});

test('unknown filenames cannot accidentally match projects or object prototypes', () => {
  for (const name of [
    '', 'invalid.md', 'evaluation.md', 'automatic.txt', 'about-me.md', 'constructor', '__proto__',
    'video-auto-poster.py', 'video-auto-poster', 'shorts', 'video',
    'autoreliability.md', 'autoreliability', 'auto',
    'british-arab-community.md', 'british-arab-community', 'streaming', 'british',
  ]) {
    assert.equal(resolveTerminalFile(name), undefined);
  }
});

test('profile files remain available alongside project files', () => {
  assert.equal(resolveTerminalFile('about.md'), 'about');
  assert.equal(resolveTerminalFile('skills.json'), 'skills');
  assert.equal(resolveTerminalFile('experience.md'), 'experience');
  assert.equal(resolveTerminalFile('contact.sh'), 'contact');
});
