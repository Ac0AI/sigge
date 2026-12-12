import type { Language } from './locale.js';

// The writer can select a focus from the conversation. These cues are a fallback
// for short requests, never evidence of why a particular reader hesitates.
export const focuses = ['price', 'trust', 'comparison', 'action', 'welcome', 'outreach', 'opening', 'story', 'test', 'offer'] as const;
export type Focus = typeof focuses[number];

type Advice = { title: string; question: string; move: string; check: string };
type Approach = { framework: string; sv: Advice; en: Advice };
const approaches: Record<Focus, Approach> = {
  price: {
    framework: 'hormozi-offer',
    sv: {
      title: 'Förklara priset',
      question: 'Vad jämför kunden priset med, vad ingår och vad kan kosta extra?',
      move: 'Visa vad en kund får för priset. Sätt belopp, period, gräns och eventuella tillägg på samma ställe.',
      check: 'Kan läsaren själv avgöra vad det skulle kosta i just deras fall?',
    },
    en: {
      title: 'Explain the price',
      question: 'What do buyers compare the price with, what does it cover, and what costs extra?',
      move: 'Show what the buyer gets for the price. Keep the amount, billing period, limits, and extra charges together.',
      check: 'Can the reader work out what they would pay in their own situation?',
    },
  },
  trust: {
    framework: 'cialdini-persuasion',
    sv: {
      title: 'Ge läsaren skäl att tro på er',
      question: 'Vilket påstående tvivlar kunden på? Vad kan ni visa för just det påståendet?',
      move: 'Visa ett konkret fall intill påståendet. Ange vem resultatet gäller, under vilken period och under vilka villkor.',
      check: 'Kan läsaren skilja en enskild kunds erfarenhet från vad ni lovar alla?',
    },
    en: {
      title: 'Back up a claim',
      question: 'Which claim do buyers doubt? What can you show them that supports that specific claim?',
      move: 'Place one concrete case next to the claim. Keep the result tied to the customer, time period, and conditions.',
      check: 'Can readers distinguish one customer’s experience from what you promise everyone?',
    },
  },
  comparison: {
    framework: 'dunford-positioning',
    sv: {
      title: 'Hjälp kunden välja',
      question: 'Vad skulle kunden göra annars? När lönar det sig att byta och när passar det gamla sättet bättre?',
      move: 'Jämför samma arbetsmoment i båda alternativen. Visa vad som ändras för kunden och vilken insats bytet kräver.',
      check: 'Kan kunden känna igen det läge där det är värt att byta?',
    },
    en: {
      title: 'Help the buyer choose',
      question: 'What would buyers do instead? When is switching worth it and when is the old way a better fit?',
      move: 'Compare the same task both ways. Show what changes for the buyer and what switching takes.',
      check: 'Can buyers recognize the situation in which a switch makes sense?',
    },
  },
  action: {
    framework: 'fogg-action',
    sv: {
      title: 'Gör nästa steg tydligt',
      question: 'Vid vilket steg stannar folk? Vad behöver de lämna, betala eller binda sig till där?',
      move: 'Sätt det viktigaste villkoret vid knappen. Låt knapptexten beskriva det som faktiskt händer direkt efter klicket.',
      check: 'Följ ett försök hela vägen. Går det att slutföra steget och stämmer nästa vy med knappens löfte?',
    },
    en: {
      title: 'Clarify the next step',
      question: 'Where do people stop? What must they provide, pay, or commit to at that point?',
      move: 'Put the key condition beside the button. Name the immediate result of the click on the button.',
      check: 'Walk through one attempt. Can you finish the step, and does the next screen match the button’s promise?',
    },
  },
  welcome: {
    framework: 'fogg-action',
    sv: {
      title: 'Hjälp en ny användare komma igång',
      question: 'Vad har användaren redan gjort, vilket första steg ger nytta och vad ser man efteråt?',
      move: 'Börja där användaren är nu. Visa en enda uppgift med de ord som står i produkten och säg hur man ser att det gick bra.',
      check: 'Kan en ny användare göra det första momentet utan att leta efter en instruktion till?',
    },
    en: {
      title: 'Help a new user get started',
      question: 'What has the user already done, which first step is useful, and what will they see afterward?',
      move: 'Start where the user is now. Give one task using the product’s own labels and tell them how to recognize success.',
      check: 'Can a new user finish that first task without looking up another instruction?',
    },
  },
  outreach: {
    framework: 'schwartz-awareness',
    sv: {
      title: 'Ge mottagaren skäl att svara',
      question: 'Varför är det här relevant för mottagaren just nu, och vad vill du få svar på?',
      move: 'Öppna med ett arbetsmoment mottagaren känner igen. Knyt ett belägg till det och be om ett svar som ryms på en rad.',
      check: 'Går det att svara direkt utan att boka tid? Stryk all personlig information du inte kan styrka.',
    },
    en: {
      title: 'Give the reader a reason to reply',
      question: 'Why is this relevant to the recipient now, and what do you want to find out from their reply?',
      move: 'Open with a task the reader recognizes. Connect one piece of evidence to it and ask for a one-line reply.',
      check: 'Can they reply without scheduling a call? Remove any personalization you cannot verify.',
    },
  },
  opening: {
    framework: 'ogilvy-headline',
    sv: {
      title: 'Fånga rätt läsare',
      question: 'Vilken konkret uppgift längre ner i texten skulle få rätt person att vilja läsa vidare?',
      move: 'Prova en öppning med läsarens situation och en med den starkaste uppgiften. Välj den som resten av texten bäst infriar.',
      check: 'Får läsaren det rubriken eller ämnesraden lovade redan i första stycket?',
    },
    en: {
      title: 'Reach the right reader',
      question: 'Which specific detail further down would make the right person want to keep reading?',
      move: 'Try leading with the reader’s situation and then with the strongest fact. Keep the opening the rest of the copy delivers on best.',
      check: 'Does the first paragraph deliver on the headline or subject line?',
    },
  },
  story: {
    framework: 'copy-structure',
    sv: {
      title: 'Berätta om ett beslut',
      question: 'Vad hände som fick er att ändra er? Vilken konkret följd fick beslutet för en kund eller för er själva?',
      move: 'Börja i händelsen. Visa beslutet och en följd som läsaren kan bedöma själv. Låt den få bli slutpunkten.',
      check: 'Finns händelsen i underlaget? Går det att stryka den avslutande lärdomen och ändå förstå poängen?',
    },
    en: {
      title: 'Tell the story of a decision',
      question: 'What happened that changed your mind? What was one concrete consequence for a customer or for you?',
      move: 'Open with the incident. Show the decision and end on a consequence the reader can judge for themselves.',
      check: 'Is the incident documented? Does the point still land if you cut the closing lesson?',
    },
  },
  test: {
    framework: 'hopkins-testing',
    sv: {
      title: 'Pröva två argument',
      question: 'Vilken handling vill ni se mer av, hur ofta sker den i dag och hur följer ni upp den?',
      move: 'Behåll målgrupp, erbjudande och kanal. Variera ett argument och skriv vilken tvekan varje version ska besvara.',
      check: 'Bestäm hur ni jämför andelen som slutför handlingen. Om målet är bokningar räcker inte fler klick.',
    },
    en: {
      title: 'Test two arguments',
      question: 'Which action do you want more people to take, how often does it happen now, and how do you track it?',
      move: 'Hold the audience, offer, and channel steady. Vary one argument and name the doubt each version addresses.',
      check: 'Decide how to compare completion rates. More clicks alone cannot establish that bookings increased.',
    },
  },
  offer: {
    framework: 'copy-structure',
    sv: {
      title: 'Gör erbjudandet konkret',
      question: 'Vad fick den senaste kunden att höra av sig, och vad fick kunden faktiskt hjälp med?',
      move: 'Börja med situationen kunden känner igen. Visa vad ni gör i det läget, vad som ingår och hur kunden går vidare.',
      check: 'Kan läsaren efter de första två meningarna förklara vad ni gör och för vem?',
    },
    en: {
      title: 'Make the offer concrete',
      question: 'What prompted the last customer to get in touch, and what did you actually help them do?',
      move: 'Start with the situation the customer recognizes. Show what you do in that situation, what is included, and how to proceed.',
      check: 'After two sentences, can readers explain what you do and who it is for?',
    },
  },
};

const cues: [Focus, RegExp][] = [
  ['test', /\b(?:a[/ -]?b[- ]?test\w*|split test\w*|experiment\w*)\b/],
  ['welcome', /välkomst|välkomna nya|\bwelcome (?:e-?mail|message|sequence)|onboarding|after (?:signing up|signup)|efter registrering/],
  ['action', /(?:klick|click).{0,55}(?:men|but|utan|without|ingen|no one)|överger|avbryter|hoppar av|i kassan|checkout|abandon|drop[- ]?off|\bcta\b|knapp(?:en|text)?\b|\bbutton\b/],
  ['opening', /ämnesrad|\bsubject lines?\b|öppna (?:vårt|mitt|fler)|open rates?|rubrik|headline|\bhook\b/],
  ['outreach', /(?:kall[at]? |sälj)(?:mejl|mail)|cold (?:e-?mail|outreach)|sales e-?mail|prospektering/],
  ['trust', /tror inte på|litar inte|trovärdig|bevisa|kundomdöm|förtroende|trygghet|skepti|don.t believe|trust|social proof|testimonial/],
  ['comparison', /jämför|konkurrent|alternativ till|skiljer (?:oss|er)|positionering|\bvs\b|compared? (?:to|with)|competitor|instead of|alternative to|switch from/],
  ['price', /för dyr|\bpris(?:et|er|erna)?\b|prissid|prisvär|prisinvänd|oroar sig för kostnad|\b(?:pricing|expensive|price|costly)\b|worry about the cost/],
  ['story', /\bslutat|\bslutade|ändrade oss|we stopped|changed (?:our|my) mind/],
];

export function suggestFocus(task: string, audience = ''): Focus | undefined {
  for (const input of [task, audience]) {
    const normalized = input.toLowerCase().replace(/\s+/g, ' ');
    const match = cues.find(([, pattern]) => pattern.test(normalized));
    if (match) return match[0];
  }
}

export function approach(focus: Focus, language: Language) {
  const advice = approaches[focus];
  return { framework: advice.framework, ...advice[language] };
}
