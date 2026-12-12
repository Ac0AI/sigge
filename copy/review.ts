import type { Language } from './locale.js';

// These are prompts for the writer to verify against their own material.
// A match is neither a factual verdict nor an AI-writing pattern.
const checks = [
  {
    match: /(?<![\p{L}-])(?:alltid|aldrig|garanterat|garanterar|alla kunder|varje gång|inget krångel|utan risk|slipp(?:er)? helt|inga fler|behöver (?:du )?inte|always|never|guarantee[ds]?|every customer|every time|no more|no need to|don[’']t need to|nothing to|risk-free)(?![\p{L}-])/iu,
    sv: 'Gäller löftet i varje enskilt fall? Om stödet är en kundberättelse, knyt resultatet till den kunden även i rubriken.',
    en: 'Does this hold in every case? If the evidence is one customer’s story, attribute the result to that customer even in the headline.',
  },
  {
    match: /(?<![\p{L}-])(?:gratis|kostnadsfri(?:tt|a)?|utan kostnad|ingen bindningstid|inga avgifter|free trial|no (?:contract|fees?|credit card|setup)|at no cost|cancel anytime)(?![\p{L}-])/iu,
    sv: 'Kontrollera villkoret ord för ord. Ange vad som ingår, hur länge det gäller och vad kunden betalar eller förbinder sig till sedan.',
    en: 'Check the exact terms. State what is included, how long it lasts, and what the customer pays or commits to afterward.',
  },
  {
    match: /(?<![\p{L}\d])(?:\d+(?:[.,]\d+)?[ \t]?(?:%|procent\b|percent\b)|fördubblar|halverar|doubles? your|cuts? your)(?![\p{L}])/iu,
    sv: 'Vad jämförs, under vilken period och för vilka kunder? Behåll avgränsningen intill siffran eller stryk påståendet om stöd saknas.',
    en: 'What is being compared, over which period, and for which customers? Keep the scope beside the number or remove the unsupported claim.',
  },
  {
    match: /(?<![\p{L}-])(?:läs mer|klicka här|kom igång|learn more|click here|get started)(?![\p{L}-])/iu,
    sv: 'Vad öppnas när man klickar? Pröva att namnge nästa steg på knappen så att läsaren kan förutse vad som händer.',
    en: 'What opens on click? Try naming the next step on the button so readers know what to expect.',
  },
  {
    match: /\{\{[^{}\n]{1,60}\}\}|\[(?:förnamn|namn|företag|pris|first ?name|name|company|price|[^\]\n]{1,120}\?|[^\]\n]{0,80}(?:välj |stryk |fyll i|ersätt |infoga |choose |remove |fill in|replace |insert )[^\]\n]{0,120})\](?!\()/iu,
    sv: 'Är det här ett fält eller en redaktörsanteckning? Kontrollera att fältet fylls i och flytta instruktioner utanför texten före publicering.',
    en: 'Is this a field or an editing note? Verify that the field gets filled and move instructions out of the copy before publishing.',
  },
];

export function reviewCopy(text: string, language: Language) {
  // Show one example per issue so repeated buttons or terms do not crowd out the rest.
  return checks.flatMap(check => {
    const match = check.match.exec(text);
    return match ? [{
      quote: match[0], start: match.index, end: match.index + match[0].length, question: check[language],
    }] : [];
  });
}
