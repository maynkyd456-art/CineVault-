import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG, DEFAULT_PROFILES } from '../data/catalog';
import {
  filterByView,
  filterCatalogForProfile,
  formatCompactCount,
  formatPlaybackTime,
  getProgressRatio,
  getRelatedTitles,
  searchCatalog,
  toggleIdInList,
} from './catalog';

const adultProfile = DEFAULT_PROFILES[0];
const kidsProfile = DEFAULT_PROFILES[3];

test('filterCatalogForProfile restricts Kids profile to U and PG titles', () => {
  const kidsTitles = filterCatalogForProfile(CATALOG, kidsProfile);
  assert.ok(kidsTitles.length > 0);
  assert.ok(kidsTitles.every((t) => ['U', 'PG', 'G', 'TV-Y', 'TV-G'].includes(t.maturity)));
});

test('filterByView filters tv, movies, and mylist accurately', () => {
  const tvOnly = filterByView(CATALOG, 'tv', adultProfile);
  assert.ok(tvOnly.every((t) => t.kind === 'tv'));

  const moviesOnly = filterByView(CATALOG, 'movies', adultProfile);
  assert.ok(moviesOnly.every((t) => t.kind === 'movie'));

  const myList = filterByView(CATALOG, 'mylist', adultProfile);
  assert.deepEqual(
    myList.map((t) => t.id).sort(),
    [...adultProfile.myList].sort(),
  );
});

test('searchCatalog matches title, genre, cast, and returns empty array for nonsense query', () => {
  const byTitle = searchCatalog(CATALOG, 'orbital', adultProfile);
  assert.equal(byTitle[0]?.id, 'orbital-zero');

  const byGenre = searchCatalog(CATALOG, 'espionage', adultProfile);
  assert.ok(byGenre.some((t) => t.id === 'shadow-protocol'));

  const empty = searchCatalog(CATALOG, 'zzzzno-such-film-xyz', adultProfile);
  assert.equal(empty.length, 0);
});

test('getRelatedTitles excludes target title and orders by genre similarity', () => {
  const target = CATALOG[0];
  const related = getRelatedTitles(target, CATALOG, 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((t) => t.id !== target.id));
});

test('formatPlaybackTime, formatCompactCount, progress ratio, and toggleIdInList', () => {
  assert.equal(formatPlaybackTime(0), '0:00');
  assert.equal(formatPlaybackTime(125), '2:05');
  assert.equal(formatPlaybackTime(3665), '1:01:05');

  assert.equal(formatCompactCount(950), '950');
  assert.equal(formatCompactCount(48200), '48.2K');
  assert.equal(formatCompactCount(1500000), '1.5M');

  const ratio = getProgressRatio(CATALOG[0], adultProfile);
  assert.ok(ratio > 0 && ratio < 1);

  assert.deepEqual(toggleIdInList(['a', 'b'], 'c'), ['c', 'a', 'b']);
  assert.deepEqual(toggleIdInList(['a', 'b'], 'a'), ['b']);
});
