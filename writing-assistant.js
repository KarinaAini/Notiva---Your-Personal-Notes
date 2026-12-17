(function (global) {
  'use strict';

  const SPELLING_DICT = {
    acommodate: 'accommodate',
    acheive: 'achieve',
    acknowlege: 'acknowledge',
    acquaintence: 'acquaintance',
    acquiantance: 'acquaintance',
    adress: 'address',
    agressive: 'aggressive',
    alot: 'a lot',
    amature: 'amateur',
    anual: 'annual',
    aparent: 'apparent',
    apparant: 'apparent',
    appologize: 'apologize',
    arguement: 'argument',
    athiest: 'atheist',
    awfull: 'awful',
    becuase: 'because',
    becomming: 'becoming',
    begining: 'beginning',
    beleive: 'believe',
    belive: 'believe',
    buisness: 'business',
    calender: 'calendar',
    catagory: 'category',
    cemetary: 'cemetery',
    changable: 'changeable',
    cheif: 'chief',
    collegue: 'colleague',
    colum: 'column',
    comming: 'coming',
    commited: 'committed',
    commitee: 'committee',
    compair: 'compare',
    completly: 'completely',
    concious: 'conscious',
    consistant: 'consistent',
    curiousity: 'curiosity',
    decieve: 'deceive',
    definately: 'definitely',
    definatly: 'definitely',
    definitly: 'definitely',
    dependance: 'dependence',
    develope: 'develop',
    diffrence: 'difference',
    diffrent: 'different',
    dilema: 'dilemma',
    disapear: 'disappear',
    disapoint: 'disappoint',
    dissapoint: 'disappoint',
    documentery: 'documentary',
    doesnt: "doesn't",
    dosent: "doesn't",
    didnt: "didn't",
    dont: "don't",
    embarass: 'embarrass',
    enviroment: 'environment',
    equiptment: 'equipment',
    exagerate: 'exaggerate',
    excede: 'exceed',
    existance: 'existence',
    exmaple: 'example',
    experiance: 'experience',
    explaination: 'explanation',
    familar: 'familiar',
    finaly: 'finally',
    flourescent: 'fluorescent',
    foriegn: 'foreign',
    fourty: 'forty',
    freind: 'friend',
    futher: 'further',
    goverment: 'government',
    grammer: 'grammar',
    gratefull: 'grateful',
    greatful: 'grateful',
    gaurd: 'guard',
    happend: 'happened',
    harrass: 'harass',
    havent: "haven't",
    heigth: 'height',
    heirarchy: 'hierarchy',
    humourous: 'humorous',
    hygeine: 'hygiene',
    ignorence: 'ignorance',
    imediately: 'immediately',
    immediatly: 'immediately',
    importent: 'important',
    independant: 'independent',
    indispensible: 'indispensable',
    infomation: 'information',
    inoculate: 'inoculate',
    inteligence: 'intelligence',
    intresting: 'interesting',
    irresistable: 'irresistible',
    isnt: "isn't",
    jealousy: 'jealousy',
    judgement: 'judgment',
    knowlege: 'knowledge',
    langauge: 'language',
    leasure: 'leisure',
    lenght: 'length',
    liason: 'liaison',
    libary: 'library',
    lisence: 'license',
    lightening: 'lightning',
    loley: 'lonely',
    maintainance: 'maintenance',
    managment: 'management',
    millenium: 'millennium',
    miniscule: 'minuscule',
    mispell: 'misspell',
    mischievious: 'mischievous',
    neccessary: 'necessary',
    necesary: 'necessary',
    nieghbor: 'neighbor',
    noticable: 'noticeable',
    occassion: 'occasion',
    occured: 'occurred',
    occuring: 'occurring',
    occurrance: 'occurrence',
    omision: 'omission',
    oportunity: 'opportunity',
    oppurtunity: 'opportunity',
    paralell: 'parallel',
    parliment: 'parliament',
    particulary: 'particularly',
    passtime: 'pastime',
    percieve: 'perceive',
    persistant: 'persistent',
    personel: 'personnel',
    pharoah: 'pharaoh',
    peice: 'piece',
    plagarism: 'plagiarism',
    playwrite: 'playwright',
    posession: 'possession',
    potatos: 'potatoes',
    preceed: 'precede',
    prefered: 'preferred',
    privelege: 'privilege',
    proffesor: 'professor',
    pronounciation: 'pronunciation',
    publically: 'publicly',
    questionaire: 'questionnaire',
    realy: 'really',
    recieve: 'receive',
    reccomend: 'recommend',
    recomend: 'recommend',
    refered: 'referred',
    relevent: 'relevant',
    religous: 'religious',
    rember: 'remember',
    repitition: 'repetition',
    resistence: 'resistance',
    responsiblity: 'responsibility',
    rythm: 'rhythm',
    scedule: 'schedule',
    seige: 'siege',
    sence: 'sense',
    seperate: 'separate',
    sergeant: 'sergeant',
    shouldnt: "shouldn't",
    similer: 'similar',
    sincerly: 'sincerely',
    speach: 'speech',
    strenght: 'strength',
    succesful: 'successful',
    successfull: 'successful',
    suprise: 'surprise',
    teh: 'the',
    temperture: 'temperature',
    tendancy: 'tendency',
    thier: 'their',
    throught: 'through',
    tomatos: 'tomatoes',
    tommorow: 'tomorrow',
    tomorow: 'tomorrow',
    tounge: 'tongue',
    truely: 'truly',
    tyrany: 'tyranny',
    underate: 'underrate',
    untill: 'until',
    unfortunatly: 'unfortunately',
    usefull: 'useful',
    vaccum: 'vacuum',
    vegtable: 'vegetable',
    vehical: 'vehicle',
    visious: 'vicious',
    wasnt: "wasn't",
    weather: 'weather',
    wierd: 'weird',
    werent: "weren't",
    whitch: 'which',
    wich: 'which',
    wont: "won't",
    wouldnt: "wouldn't",
    writting: 'writing',
    youre: "you're",
    theyre: "they're"
  };

  const VOCAB_THESAURUS = {
    'very good': {
      reason: 'Use a more precise adjective instead of "very good".',
      alternatives: ['excellent', 'outstanding', 'remarkable', 'exceptional']
    },
    'very bad': {
      reason: 'Use a stronger adjective instead of "very bad".',
      alternatives: ['terrible', 'severe', 'dismal', 'unfavorable']
    },
    'very big': {
      reason: 'Use a more vivid adjective instead of "very big".',
      alternatives: ['enormous', 'massive', 'substantial', 'immense']
    },
    'very small': {
      reason: 'Use a more exact adjective instead of "very small".',
      alternatives: ['tiny', 'minimal', 'minute', 'negligible']
    },
    'very happy': {
      reason: 'Use a richer adjective instead of "very happy".',
      alternatives: ['delighted', 'thrilled', 'elated', 'overjoyed']
    },
    'very sad': {
      reason: 'Use a more expressive adjective instead of "very sad".',
      alternatives: ['heartbroken', 'somber', 'melancholy', 'sorrowful']
    },
    'very fast': {
      reason: 'Use a sharper word instead of "very fast".',
      alternatives: ['rapid', 'swift', 'brisk', 'expeditious']
    },
    'very slow': {
      reason: 'Use a more descriptive word instead of "very slow".',
      alternatives: ['sluggish', 'gradual', 'unhurried', 'leisurely']
    },
    'very important': {
      reason: 'Use a stronger word to emphasize importance.',
      alternatives: ['crucial', 'essential', 'vital', 'paramount']
    },
    'very interesting': {
      reason: 'Use a more engaging adjective instead of "very interesting".',
      alternatives: ['fascinating', 'compelling', 'intriguing', 'captivating']
    },
    'very tired': {
      reason: 'Use a stronger adjective instead of "very tired".',
      alternatives: ['exhausted', 'fatigued', 'drained', 'weary']
    },
    'very hard': {
      reason: 'Use a more specific adjective instead of "very hard".',
      alternatives: ['challenging', 'arduous', 'demanding', 'rigorous']
    },
    'very easy': {
      reason: 'Use a clearer alternative instead of "very easy".',
      alternatives: ['effortless', 'straightforward', 'seamless', 'uncomplicated']
    },
    'a lot of': {
      reason: 'Consider a more formal quantifier in structured writing.',
      alternatives: ['numerous', 'abundant', 'countless', 'a wealth of']
    },
    'in order to': {
      reason: 'Can often be made more concise.',
      alternatives: ['to']
    },
    'due to the fact that': {
      reason: 'Replace wordy phrasing with a concise conjunction.',
      alternatives: ['because', 'since']
    },
    good: {
      reason: 'Consider a more specific word depending on your context.',
      alternatives: ['effective', 'beneficial', 'favorable', 'commendable']
    },
    bad: {
      reason: 'Consider a more precise word for clarity.',
      alternatives: ['unfavorable', 'detrimental', 'inadequate', 'flawed']
    },
    big: {
      reason: 'Consider a more descriptive word for scale or impact.',
      alternatives: ['significant', 'substantial', 'major', 'considerable']
    },
    small: {
      reason: 'Consider a more precise word for size or degree.',
      alternatives: ['minor', 'modest', 'compact', 'minimal']
    },
    get: {
      reason: '"Get" is versatile but often vague; choose a more exact verb.',
      alternatives: ['obtain', 'acquire', 'receive', 'achieve']
    },
    make: {
      reason: 'Consider a more specific action verb.',
      alternatives: ['create', 'produce', 'establish', 'develop']
    },
    use: {
      reason: 'Consider a stronger verb in formal or academic notes.',
      alternatives: ['utilize', 'employ', 'apply', 'leverage']
    },
    show: {
      reason: 'Consider a more analytical verb.',
      alternatives: ['demonstrate', 'illustrate', 'reveal', 'indicate']
    },
    help: {
      reason: 'Consider a more formal or specific verb.',
      alternatives: ['assist', 'support', 'facilitate', 'enable']
    },
    start: {
      reason: 'Consider a stronger alternative for beginning something.',
      alternatives: ['initiate', 'commence', 'launch', 'establish']
    },
    end: {
      reason: 'Consider a more formal alternative for finishing.',
      alternatives: ['conclude', 'finalize', 'complete', 'terminate']
    },
    think: {
      reason: 'Consider a more precise verb for expressing an opinion.',
      alternatives: ['believe', 'consider', 'assume', 'conclude']
    },
    say: {
      reason: 'Consider a more specific reporting verb.',
      alternatives: ['state', 'express', 'mention', 'note']
    },
    fast: {
      reason: 'Consider a more vivid word for speed.',
      alternatives: ['rapid', 'swift', 'prompt', 'agile']
    },
    hard: {
      reason: 'Consider a more specific word for difficulty.',
      alternatives: ['challenging', 'demanding', 'complex', 'tough']
    },
    easy: {
      reason: 'Consider a more polished adjective.',
      alternatives: ['straightforward', 'accessible', 'simple', 'manageable']
    },
    important: {
      reason: 'Consider a stronger synonym for emphasis.',
      alternatives: ['essential', 'crucial', 'significant', 'vital']
    },
    interesting: {
      reason: 'Consider a more engaging synonym.',
      alternatives: ['compelling', 'intriguing', 'noteworthy', 'fascinating']
    },
    maybe: {
      reason: 'Consider a slightly more formal adverb.',
      alternatives: ['perhaps', 'potentially', 'possibly']
    },
    happy: {
      reason: 'Consider a more expressive synonym.',
      alternatives: ['pleased', 'delighted', 'content', 'grateful']
    },
    sad: {
      reason: 'Consider a more nuanced synonym.',
      alternatives: ['disappointed', 'somber', 'discouraged', 'downcast']
    },
    nice: {
      reason: 'Consider a more descriptive adjective.',
      alternatives: ['pleasant', 'thoughtful', 'refined', 'agreeable']
    },
    thing: {
      reason: 'Replace vague "thing" with a more concrete noun.',
      alternatives: ['aspect', 'element', 'factor', 'matter']
    },
    things: {
      reason: 'Replace vague "things" with a more specific noun.',
      alternatives: ['aspects', 'elements', 'factors', 'details']
    }
  };

  function preserveCase(source, target) {
    if (!source) return target;
    if (source === source.toUpperCase() && source.length > 1) {
      return target.toUpperCase();
    }
    if (source[0] === source[0].toUpperCase() && source[0] !== source[0].toLowerCase()) {
      return target.charAt(0).toUpperCase() + target.slice(1);
    }
    return target;
  }

  function needsAn(nextWord) {
    const w = nextWord.toLowerCase();
    const anExceptions = /^(hour|honest|honor|honour|heir|heiress|herb)/;
    const aExceptions = /^(uni|use|user|usual|utensil|ukulele|eu|one|once|ubiquit)/;
    if (anExceptions.test(w)) return true;
    if (aExceptions.test(w)) return false;
    return /^[aeiou]/.test(w);
  }

  function analyzeText(text, targetField = 'content') {
    const issues = [];
    if (!text || !text.trim()) return issues;

    const seenKeys = new Set();
    function addIssue(issue) {
      const key = `${issue.category}:${issue.start}:${issue.end}:${issue.replacement || ''}`;
      if (seenKeys.has(key)) return;
      seenKeys.add(key);
      issues.push({ ...issue, targetField });
    }

    // 1. Spelling check (dictionary of common misspellings)
    const wordRegex = /\b([A-Za-z]+)\b/g;
    let match;
    while ((match = wordRegex.exec(text)) !== null) {
      const word = match[1];
      const lower = word.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(SPELLING_DICT, lower)) {
        const suggestion = preserveCase(word, SPELLING_DICT[lower]);
        if (suggestion !== word) {
          addIssue({
            category: 'spelling',
            start: match.index,
            end: match.index + word.length,
            original: word,
            replacement: suggestion,
            reason: `"${word}" appears to be misspelled. Suggested correction: "${suggestion}".`
          });
        }
      }
    }

    // 2. Repeated consecutive words (e.g., "the the")
    const repeatRegex = /\b([A-Za-z]+)\s+\1\b/gi;
    while ((match = repeatRegex.exec(text)) !== null) {
      addIssue({
        category: 'grammar',
        start: match.index,
        end: match.index + match[0].length,
        original: match[0],
        replacement: match[1],
        reason: `Repeated word "${match[1]}". Remove the duplicate.`
      });
    }

    // 3. Standalone lowercase "i" pronoun
    const pronounIRegex = /(^|[\s([{"'])i(?=['’](?:m|ve|ll|d)\b|[\s.,!?;:)\]}"']|$)/g;
    while ((match = pronounIRegex.exec(text)) !== null) {
      const iStart = match.index + match[1].length;
      addIssue({
        category: 'grammar',
        start: iStart,
        end: iStart + 1,
        original: 'i',
        replacement: 'I',
        reason: 'The personal pronoun "I" should always be capitalized in English.'
      });
    }

    // 4. Indefinite article "a" vs "an"
    const articleRegex = /\b(a|an)\s+([A-Za-z]+)/gi;
    while ((match = articleRegex.exec(text)) !== null) {
      const article = match[1];
      const nextWord = match[2];
      const shouldBeAn = needsAn(nextWord);
      const isAn = article.toLowerCase() === 'an';
      if (shouldBeAn !== isAn) {
        const fixedArticle = preserveCase(article, shouldBeAn ? 'an' : 'a');
        addIssue({
          category: 'grammar',
          start: match.index,
          end: match.index + article.length,
          original: article,
          replacement: fixedArticle,
          reason: `Use "${fixedArticle}" before "${nextWord}".`
        });
      }
    }

    // 5. Common grammar rules
    const grammarRules = [
      {
        regex: /\b(he|she|it)\s+don['’]?t\b/gi,
        replace: (m, subj) => `${subj} doesn't`,
        reason: 'Use "doesn\'t" with singular third-person subjects (he, she, it).'
      },
      {
        regex: /\b(they|we|you)\s+was\b/gi,
        replace: (m, subj) => `${subj} were`,
        reason: 'Use "were" with "they", "we", or "you".'
      },
      {
        regex: /\b(they|we|you)\s+is\b/gi,
        replace: (m, subj) => `${subj} are`,
        reason: 'Use "are" with "they", "we", or "you".'
      },
      {
        regex: /\bI\s+is\b/g,
        replace: () => 'I am',
        reason: 'Use "am" with the subject "I".'
      },
      {
        regex: /\b(could|would|should|must|might)\s+of\b/gi,
        replace: (m, modal) => `${modal} have`,
        reason: 'Use "have" instead of "of" after modal verbs.'
      },
      {
        regex: /\b(can|could|should|would|must|will|may|might)\s+to\s+([a-z]+)/gi,
        replace: (m, modal, verb) => `${modal} ${verb}`,
        reason: 'Do not use "to" directly after a modal verb.'
      },
      {
        regex: /\bdidn['’]t\s+(went|saw|knew|had|did|came|took|wrote|gave|made)\b/gi,
        replace: (m, past) => {
          const baseMap = {
            went: 'go', saw: 'see', knew: 'know', had: 'have', did: 'do',
            came: 'come', took: 'take', wrote: 'write', gave: 'give', made: 'make'
          };
          return `didn't ${baseMap[past.toLowerCase()] || past}`;
        },
        reason: 'Use the base form of the verb after "didn\'t".'
      },
      {
        regex: /\b(more|better|less|greater|bigger|smaller|faster|slower|higher|lower)\s+then\b/gi,
        replace: (m, comp) => `${comp} than`,
        reason: 'Use "than" (not "then") for comparisons.'
      },
      {
        regex: /\byour\s+welcome\b/gi,
        replace: (m) => preserveCase(m, "you're welcome"),
        reason: 'Use "you\'re" (you are) in "you\'re welcome".'
      },
      {
        regex: /\btheir\s+(is|are|was|were)\b/gi,
        replace: (m, verb) => `${preserveCase(m.split(/\s+/)[0], 'there')} ${verb}`,
        reason: 'Use "there" (not "their") before "is/are/was/were".'
      },
      {
        regex: /\s+([,.;!?])/g,
        replace: (m, punc) => punc,
        reason: 'Remove extra space before punctuation.'
      },
      {
        regex: /([,.;!?])([A-Za-z])/g,
        replace: (m, punc, ch) => `${punc} ${ch}`,
        reason: 'Add a space after punctuation.'
      }
    ];

    for (const rule of grammarRules) {
      let gm;
      while ((gm = rule.regex.exec(text)) !== null) {
        const replacement = rule.replace(...gm);
        if (replacement !== gm[0]) {
          addIssue({
            category: 'grammar',
            start: gm.index,
            end: gm.index + gm[0].length,
            original: gm[0],
            replacement,
            reason: rule.reason
          });
        }
      }
    }

    // 6. Sentence capitalization (start of note or after . ! ?)
    const capRegex = /(?:^|[.!?]\s+)([a-z])/g;
    while ((match = capRegex.exec(text)) !== null) {
      const charIdx = match.index + match[0].length - 1;
      const ch = match[1];
      addIssue({
        category: 'grammar',
        start: charIdx,
        end: charIdx + 1,
        original: ch,
        replacement: ch.toUpperCase(),
        reason: 'Capitalize the first letter of a sentence.'
      });
    }

    // 7. Vocabulary recommendations (multi-word phrases first, then single words)
    const vocabKeys = Object.keys(VOCAB_THESAURUS).sort((a, b) => b.length - a.length);
    const coveredRanges = [];
    const isCovered = (s, e) => coveredRanges.some(([cs, ce]) => s < ce && e > cs);

    for (const key of vocabKeys) {
      const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      const vRegex = new RegExp(`\\b${escaped}\\b`, 'gi');
      let vm;
      while ((vm = vRegex.exec(text)) !== null) {
        const start = vm.index;
        const end = start + vm[0].length;
        if (isCovered(start, end)) continue;
        coveredRanges.push([start, end]);
        const entry = VOCAB_THESAURUS[key];
        addIssue({
          category: 'vocabulary',
          start,
          end,
          original: vm[0],
          alternatives: entry.alternatives.map((alt) => preserveCase(vm[0], alt)),
          reason: entry.reason
        });
      }
    }

    issues.sort((a, b) => a.start - b.start);
    return issues;
  }

  function lookupVocabulary(query) {
    const clean = (query || '').trim().toLowerCase();
    if (!clean) return [];
    const results = [];
    for (const [key, entry] of Object.entries(VOCAB_THESAURUS)) {
      if (key.includes(clean) || entry.alternatives.some((alt) => alt.includes(clean))) {
        results.push({
          word: key,
          reason: entry.reason,
          alternatives: entry.alternatives
        });
      }
    }
    return results.slice(0, 8);
  }

  function getStats(text) {
    const trimmed = (text || '').trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = (text || '').length;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return {
      words,
      chars,
      sentences,
      readingTime: words === 0 ? '0 min read' : `${minutes} min read`
    };
  }

  global.WritingAssistant = {
    analyzeText,
    lookupVocabulary,
    getStats
  };
})(window);
