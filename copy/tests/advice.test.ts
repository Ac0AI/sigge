import test from 'node:test';
import assert from 'node:assert/strict';
import { buildWritingPrompt } from '../brief.js';
import { buildCopyKit } from '../kit.js';
import { approach, focuses, suggestFocus } from '../focus.js';
import { reviewCopy } from '../review.js';
import { loadCopyLibrary } from '../library.js';

const library = await loadCopyLibrary(undefined, false);

test('the task can be in either language, independently of the output language', () => {
  for (const [focus, sv, en] of [
    ['price', 'Kunderna tycker det är för dyrt', 'We need a pricing page'],
    ['trust', 'Folk tror inte på våra siffror', 'Buyers don’t believe our figures'],
    ['comparison', 'Kunden jämför med Excel', 'Switch from spreadsheets'],
    ['action', 'Folk klickar men ingen bokar', 'People abandon checkout'],
    ['welcome', 'Skriv ett välkomstmejl', 'Write a welcome email'],
    ['outreach', 'Ett kallt mejl till säljchefer', 'Cold email to founders'],
    ['opening', 'Få fler att öppna vårt nyhetsbrev', 'Subject line for a newsletter'],
    ['story', 'Varför vi slutade med timpris', 'We stopped charging by the hour'],
    ['test', 'A/B-testa två rubriker', 'A/B test for pricing'],
  ] as const) {
    assert.equal(suggestFocus(sv), focus, sv);
    assert.equal(suggestFocus(en), focus, en);
  }
  assert.equal(suggestFocus('Skriv om produkten', 'Kunden jämför med Excel'), 'comparison');
  assert.equal(suggestFocus('An article on enterprise software'), undefined);
});

test('each focus supplies the same specific move and check on the web and over MCP', () => {
  for (const language of ['sv', 'en'] as const) {
    const catalog = library.forLanguage(language);
    for (const focus of focuses) {
      const input = { task: 'Folk klickar men ingen bokar', audience: 'Small teams', language, focus };
      const kit = buildCopyKit(library, input);
      const { framework, ...advice } = approach(focus, language);
      assert.equal(kit.frameworks[0].id, framework);
      assert.deepEqual(kit.advice, advice);
      assert.ok(kit.ask.includes(advice.question));
      const web = buildWritingPrompt({
        ...input, channel: 'webb', length: 'kort', voice: '', tone: '', facts: '995 kr/mån', mustKeep: 'Bokslut tillkommer.',
      }, { frameworks: catalog.frameworks, people: catalog.people, guide: catalog.writingGuide, language });
      assert.deepEqual(web.frameworks.map(f => f.id), kit.frameworks.map(f => f.id));
      for (const line of [kit.first, advice.move, advice.question, advice.check, 'Bokslut tillkommer.']) assert.ok(web.prompt.includes(line), line);
      assert.doesNotMatch(web.prompt, /get_brand_file|check_ai_patterns/);
      assert.deepEqual(web.people, []);
    }
  }
});

test('review flags exact passages for verification, once per reason, with correct offsets', () => {
  const draft = '🌱 Alltid gratis. Spara 50 %. Läs mer. Läs mer. Hej [förnamn].';
  const review = reviewCopy(draft, 'sv');
  assert.deepEqual(review.map(r => r.quote), ['Alltid', 'gratis', '50 %', 'Läs mer', '[förnamn]']);
  for (const item of review) assert.equal(draft.slice(item.start, item.end), item.quote);
  assert.match(reviewCopy('No more phone calls. No contract.', 'en')[0].question, /every case/);
  assert.deepEqual(reviewCopy('We sell bikes. [Get a quote](/bikes)', 'en'), []);
  assert.deepEqual(reviewCopy('Kostnadsfriax och 25 kronor.', 'sv'), []);
});

test('editing instructions left inside a draft are distinct from a link or a button', () => {
  const note = '[Välj ett av villkoren och stryk den här raden.]';
  const review = reviewCopy('Priset gäller i juni. ' + note + ' [Boka en tid]', 'sv');
  assert.deepEqual(review.map(r => r.quote), [note]);
  assert.deepEqual(reviewCopy('[Choose a plan](/plans)', 'en'), []);
});
