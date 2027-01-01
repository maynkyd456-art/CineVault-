import test from 'node:test';
import assert from 'node:assert/strict';
import { buildYouTubeEmbedUrl, extractYouTubeId, validateYouTubeInput } from './youtube';

test('extractYouTubeId handles standard watch, short, Shorts, embed, and raw IDs', () => {
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=aqz-KE-bpKQ'), 'aqz-KE-bpKQ');
  assert.equal(extractYouTubeId('https://youtu.be/R6MlUcmOul8?si=abc123'), 'R6MlUcmOul8');
  assert.equal(extractYouTubeId('https://youtube.com/shorts/eRsGyueVLvQ'), 'eRsGyueVLvQ');
  assert.equal(extractYouTubeId('https://www.youtube.com/embed/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeId('dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
});

test('extractYouTubeId rejects invalid or non-YouTube URLs', () => {
  assert.equal(extractYouTubeId(''), null);
  assert.equal(extractYouTubeId('not a url'), null);
  assert.equal(extractYouTubeId('https://vimeo.com/123456789'), null);
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=short'), null);
});

test('validateYouTubeInput returns clear error messages on empty or bad input', () => {
  const empty = validateYouTubeInput('   ');
  assert.equal(empty.ok, false);

  const bad = validateYouTubeInput('https://example.com/video');
  assert.equal(bad.ok, false);

  const valid = validateYouTubeInput('https://youtu.be/aqz-KE-bpKQ');
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.videoId, 'aqz-KE-bpKQ');
    assert.equal(valid.normalizedUrl, 'https://www.youtube.com/watch?v=aqz-KE-bpKQ');
  }
});

test('buildYouTubeEmbedUrl sets expected embed params', () => {
  const url = buildYouTubeEmbedUrl('aqz-KE-bpKQ', { autoplay: true, mute: true });
  assert.ok(url.startsWith('https://www.youtube.com/embed/aqz-KE-bpKQ?'));
  assert.ok(url.includes('autoplay=1'));
  assert.ok(url.includes('mute=1'));
});
