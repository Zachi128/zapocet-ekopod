(function () {
  const loadedSubjects = window.EXAM_SUBJECTS || window.EXAM_DATA?.subjects || [];
  const rawData = loadedSubjects.length ? { subjects: loadedSubjects } : (window.EXAM_DATA || { questions: [] });

  const elements = {
    topEyebrow: document.querySelector('#topEyebrow'),
    appTitle: document.querySelector('#appTitle'),
    homeBtn: document.querySelector('#homeBtn'),
    themeToggleBtn: document.querySelector('#themeToggleBtn'),
    scorebar: document.querySelector('#scorebar'),
    answeredCount: document.querySelector('#answeredCount'),
    correctCount: document.querySelector('#correctCount'),
    wrongCount: document.querySelector('#wrongCount'),
    successCount: document.querySelector('#successCount'),
    layout: document.querySelector('#layout'),
    sidePanel: document.querySelector('#sidePanel'),
    filterHost: document.querySelector('#filterHost'),
    sourceList: document.querySelector('#sourceList'),
    resetBtn: document.querySelector('#resetBtn'),
    answersBtn: document.querySelector('#answersBtn'),
    progressSavePanel: document.querySelector('#progressSavePanel'),
    quizHead: document.querySelector('#quizHead'),
    progressTrack: document.querySelector('#progressTrack'),
    questionMeta: document.querySelector('#questionMeta'),
    questionCounter: document.querySelector('#questionCounter'),
    sourceBadge: document.querySelector('#sourceBadge'),
    progressBar: document.querySelector('#progressBar'),
    questionHost: document.querySelector('#questionHost'),
    navRow: document.querySelector('#navRow'),
    prevBtn: document.querySelector('#prevBtn'),
    skipBtn: document.querySelector('#skipBtn'),
    previousModal: document.querySelector('#previousModal'),
    previousModalPanel: document.querySelector('#previousModalPanel'),
    previousModalBody: document.querySelector('#previousModalBody'),
    previousCloseBtn: document.querySelector('#previousCloseBtn'),
  };

  const PROGRESS_STORAGE_KEY = 'zapocet-ekopod-progress-v1';
  const THEME_STORAGE_KEY = 'zapocet-ekopod-theme-v1';
  const defaultSets = {
    statistika: [
      { id: 'all', label: 'Vše', types: ['choice', 'open'] },
      { id: 'choice', label: 'Výběr', types: ['choice'] },
      { id: 'open', label: 'Otevřené', types: ['open'] },
    ],
    informacniSystemy: [
      { id: 'all', label: 'Vše', types: ['choice', 'multi'] },
      { id: 'choice', label: 'Jedna správná', types: ['choice'] },
      { id: 'multi', label: 'Více správných', types: ['multi'] },
    ],
  };

  const SUBJECT_GROUPS = [
    {
      id: 'ekopod',
      name: 'Ekonomika podniku',
      eyebrow: 'Databanka Ekopod · 14 PDF + 2 souhrny + Ostrý test',
      description: 'Všech 14 okruhů z účetnictví a ekonomiky podniku, souhrnný okruh, souhrn teorie a generátor ostrého zápočtového testu.',
    },
    {
      id: 'web-design',
      name: 'Web design',
      eyebrow: 'Databanka Web design · 4 PDF + souhrn',
      description: 'Přípravný test na zápočet, hlavní databanka Web design, zkouška 2026, zkouškové otázky v TC a souhrnný okruh.',
    },
  ];

  const subjects = normalizeSubjects(rawData);
  const savedProgress = loadSavedProgress();

  const state = {
    view: 'home',
    mode: 'practice',
    group: null,
    subject: null,
    filter: 'all',
    queue: [],
    current: null,
    currentAnswer: null,
    attempts: [],
    mastered: new Set(),
    initialTotal: 0,
    transitionTimer: null,
  };

  function normalizeSubjects(data) {
    if (Array.isArray(data.subjects)) {
      return data.subjects.map((subject) => ({
        ...subject,
        subjectGroup: subject.subjectGroup || 'ekopod',
        sets: subject.sets || defaultSets.statistika,
        questions: normalizeQuestions(subject.questions || [], subject.id),
      }));
    }

    return [
      {
        id: 'statistika',
        name: 'Statistika',
        description: 'Aktuální sada z PDF: výběr jedné odpovědi a otevřené otázky.',
        sets: defaultSets.statistika,
        questions: normalizeQuestions(data.questions || [], 'statistika'),
      },
      {
        id: 'informacni-systemy',
        name: 'Informační systémy',
        description: 'Připraveno pro dvě sady: jedna správná odpověď a více správných odpovědí.',
        sets: defaultSets.informacniSystemy,
        questions: [],
      },
    ];
  }

  function normalizeQuestions(questions, subjectId) {
    return questions.map((question) => {
      const type = normalizeQuestionType(question);
      return {
        ...question,
        subjectId,
        type,
        prompt: normalizeQuestionText(question.prompt),
        answer: question.answer ? normalizeQuestionText(question.answer) : question.answer,
        options: (question.options || []).map((option, index) => ({
          ...option,
          letter: option.letter || option.key || String.fromCharCode(97 + index),
          text: normalizeQuestionText(option.text),
        })),
      };
    });
  }

  function normalizeQuestionType(question) {
    if (question.multiple === true) return 'multi';
    if (['multi', 'multiple', 'multichoice'].includes(question.type)) return 'multi';
    return question.type;
  }

  function normalizeQuestionText(value) {
    if (!value) return value;

    const gluedWordFixes = [
      ['jejížpořadí', 'jejíž pořadí'],
      ['adresněoslovuje', 'adresně oslovuje'],
      ['vybranoučást', 'vybranou část'],
      ['postupněse', 'postupně se'],
      ['Průměrnáabsolutníodchylka', 'Průměrná absolutní odchylka'],
      ['absolutníodchylka', 'absolutní odchylka'],
      ['patřimezi', 'patří mezi'],
      ['mírašikmosti', 'míra šikmosti'],
      ['míryšpičatosti', 'míry špičatosti'],
      ['hodnotařady', 'hodnota řady'],
      ['nejčetnějšíhodnota', 'nejčetnější hodnota'],
      ['Jakéznáte', 'Jaké znáte'],
      ['Jakýzávěr', 'Jaký závěr'],
      ['jakýtest', 'jaký test'],
      ['učinitžádné', 'učinit žádné'],
      ['nověformulovat', 'nově formulovat'],
      ['silnězešikmené', 'silně zešikmené'],
      ['změněznaku', 'změně znaku'],
      ['hodnotyči', 'hodnoty či'],
      ['hladiněvýznamnosti', 'hladině významnosti'],
      ['významnostiαlfa', 'významnosti alfa'],
      ['významnostiα', 'významnosti α'],
      ['relativníchčetností', 'relativních četností'],
      ['rozděleníčetností', 'rozdělení četností'],
      ['vyjadřeníhladiny', 'vyjádření hladiny'],
      ['nezamítnutíH0', 'nezamítnutí H0'],
      ['kdyžje', 'když je'],
      ['kdyžnení', 'když není'],
      ['kdyžneznáme', 'když neznáme'],
      ['kdyžznáme', 'když známe'],
      ['tvrzení,že', 'tvrzení, že'],
      ['B.Říkáme,že', 'B. Říkáme, že'],
      ['souborůstatistické', 'souborů statistické'],
      ['souborůa', 'souborů a'],
      ['souborůjsou', 'souborů jsou'],
      ['souborůse', 'souborů se'],
      ['souborůs ', 'souborů s '],
      ['průměrůa', 'průměrů a'],
      ['víme,že', 'víme, že'],
      ['Modusřadíme', 'Modus řadíme'],
      ['velkýrozptyl', 'velký rozptyl'],
      ['máze', 'má ze'],
      ['odhadůnejvětšírozptyl', 'odhadů největší rozptyl'],
      ['odhadůnejmenšírozptyl', 'odhadů nejmenší rozptyl'],
      ['testováníshody', 'testování shody'],
      ['testováníhodnota', 'testování hodnota'],
      ['třia více', 'tři a více'],
      ['Včem', 'V čem'],
      ['metodřadíme', 'metod řadíme'],
      ['testůna', 'testů na'],
      ['testůje', 'testů je'],
      ['jevůA', 'jevů A'],
      ['jevůse', 'jevů se'],
      ['jevůje', 'jevů je'],
      ['alespoňjednoho', 'alespoň jednoho'],
      ['alespoňjeden', 'alespoň jeden'],
      ['současněvyskytnout', 'současně vyskytnout'],
      ['zákonem vzácných jevůse', 'zákonem vzácných jevů se'],
      ['používáv', 'používá v'],
      ['jednostrannáhypotéza', 'jednostranná hypotéza'],
      ['Korelačníanalýza', 'Korelační analýza'],
      ['Dvěproměnnéjsou', 'Dvě proměnné jsou'],
      ['proměnnénemajítendenci', 'proměnné nemají tendenci'],
      ['společněs', 'společně s'],
      ['druhéproměnné', 'druhé proměnné'],
      ['určitéhodnoty', 'určité hodnoty'],
      ['Jednotlivýprvek', 'Jednotlivý prvek'],
      ['spolurozhodujírůzná', 'spolurozhodují různá'],
      ['logickáhlediska', 'logická hlediska'],
      ['mechanickývýběr', 'mechanický výběr'],
      ['vznikuČSÚ', 'vzniku ČSÚ'],
      ['opakovatelnáčinnost', 'opakovatelná činnost'],
      ['němžnastane', 'němž nastane'],
      ['současněnenastane', 'současně nenastane'],
      ['základníčíselné', 'základní číselné'],
      ['připustnéchyby', 'přípustné chyby'],
      ['nezávisína', 'nezávisí na'],
      ['předpokládá,že', 'předpokládá, že'],
      ['aže', 'a že'],
      ['stejněmožné', 'stejně možné'],
      ['stejněpravděpodobné', 'stejně pravděpodobné'],
    ];

    return gluedWordFixes
      .reduce((text, [from, to]) => text.replaceAll(from, to), String(value))
      .replace(/\u0000/gu, '')
      .replace(/\s+([,.;:!?])/gu, '$1')
      .replace(/([,;:!?])(?=\p{L}|\d)/gu, '$1 ')
      .replace(/(\d)\.(?=\p{L})/gu, '$1. ')
      .replace(/\s{2,}/gu, ' ')
      .trim();
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function shuffled(items) {
    return items
      .map((item) => ({ item, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ item }) => item);
  }

  function shuffledOptionOrder(question) {
    if (question.preserveOrder) return question.options.map((option) => option.letter);
    return shuffled(question.options).map((option) => option.letter);
  }

  function orderedOptions(question, answer) {
    const optionsByLetter = new Map(question.options.map((option) => [option.letter, option]));
    const ordered = (answer.optionOrder || [])
      .map((letter) => optionsByLetter.get(letter))
      .filter(Boolean);
    const usedLetters = new Set(ordered.map((option) => option.letter));

    return [
      ...ordered,
      ...question.options.filter((option) => !usedLetters.has(option.letter)),
    ];
  }

  function ensureSelectableAnswer(question) {
    if (state.currentAnswer?.question?.id === question.id) {
      if (!Array.isArray(state.currentAnswer.optionOrder)) {
        state.currentAnswer = {
          ...state.currentAnswer,
          optionOrder: shuffledOptionOrder(question),
        };
      }
      return state.currentAnswer;
    }

    state.currentAnswer = {
      type: question.type,
      question,
      selected: question.type === 'multi' ? [] : '',
      wrongSelected: [],
      completed: false,
      hadWrong: false,
      optionOrder: shuffledOptionOrder(question),
    };

    return state.currentAnswer;
  }

  function currentSubjectQuestions() {
    return state.subject?.questions || [];
  }

  function currentSet() {
    return state.subject.sets.find((set) => set.id === state.filter) || state.subject.sets[0];
  }

  function matchesSet(question, set) {
    if (!set.types.includes(question.type)) return false;
    if (set.subtype && question.subtype !== set.subtype) return false;
    return true;
  }

  function filteredQuestions() {
    const set = currentSet();
    return currentSubjectQuestions().filter((question) => matchesSet(question, set));
  }

  function takeRandomQuestion() {
    if (!state.queue.length) return null;
    const index = Math.floor(Math.random() * state.queue.length);
    const [question] = state.queue.splice(index, 1);
    return question;
  }

  function setHidden(element, hidden) {
    element.classList.toggle('is-hidden', hidden);
  }

  function loadSavedProgress() {
    try {
      const parsed = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || '{}');
      if (!parsed || typeof parsed !== 'object') return { subjects: {} };
      return {
        subjects: parsed.subjects && typeof parsed.subjects === 'object' ? parsed.subjects : {},
      };
    } catch {
      return { subjects: {} };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(savedProgress));
    } catch {
      // Local storage can be unavailable in private windows; the quiz still works without persistence.
    }
  }

  function ensureSubjectProgress(subject = state.subject) {
    savedProgress.subjects = savedProgress.subjects || {};
    if (!savedProgress.subjects[subject.id]) {
      savedProgress.subjects[subject.id] = {
        mastered: [],
        updatedAt: null,
      };
    }
    return savedProgress.subjects[subject.id];
  }

  function savedMasteredSet(subject = state.subject) {
    if (!subject) return new Set();
    const progress = savedProgress.subjects?.[subject.id];
    return new Set(Array.isArray(progress?.mastered) ? progress.mastered : []);
  }

  function savedMasteredForQuestions(subject, questions) {
    const mastered = savedMasteredSet(subject);
    return questions.filter((question) => mastered.has(question.id)).length;
  }

  function savedMasteredForCurrentSet() {
    const questionIds = new Set(filteredQuestions().map((question) => question.id));
    return new Set([...savedMasteredSet()].filter((questionId) => questionIds.has(questionId)));
  }

  function saveMasteredQuestion(question) {
    const progress = ensureSubjectProgress(state.subject);
    const mastered = new Set(progress.mastered || []);
    mastered.add(question.id);
    progress.mastered = [...mastered];
    progress.updatedAt = new Date().toISOString();
    saveProgress();
  }

  function clearCurrentProgress() {
    clearSavedProgressForCurrentSet();
    renderProgressPanel();
    resetSession();
  }

  function clearSavedProgressForCurrentSet() {
    const progress = ensureSubjectProgress(state.subject);
    const currentQuestionIds = new Set(filteredQuestions().map((question) => question.id));
    progress.mastered = (progress.mastered || []).filter((questionId) => !currentQuestionIds.has(questionId));
    progress.updatedAt = new Date().toISOString();
    saveProgress();
  }

  function startNewTest() {
    clearSavedProgressForCurrentSet();
    renderProgressPanel();
    resetSession();
  }

  function latestAttempt() {
    return state.attempts[state.attempts.length - 1] || null;
  }

  function updatePreviousButton() {
    elements.prevBtn.textContent = 'Předchozí otázka';
    elements.prevBtn.disabled = !latestAttempt();
  }

  function updateSkipButton() {
    elements.skipBtn.disabled = !canSkipCurrentQuestion();
  }

  function successRate(correct, total) {
    if (!total) return 0;
    return Math.round((correct / total) * 100);
  }

  function scoredAnswers() {
    const answers = [...state.attempts];
    if (typeof state.currentAnswer?.correct === 'boolean') answers.push(state.currentAnswer);
    return answers;
  }

  function updateStats() {
    const scored = scoredAnswers();
    const correct = scored.filter((answer) => answer.correct).length;
    const wrong = scored.length - correct;

    elements.answeredCount.textContent = scored.length;
    elements.correctCount.textContent = correct;
    elements.wrongCount.textContent = wrong;
    elements.successCount.textContent = `${successRate(correct, scored.length)} %`;
  }

  function currentGroupMeta() {
    return SUBJECT_GROUPS.find((g) => g.id === state.group) || null;
  }

  function updateHeader() {
    if (state.view === 'home') {
      const group = currentGroupMeta();
      if (group) {
        elements.topEyebrow.textContent = 'Předmět';
        elements.appTitle.textContent = group.name;
      } else {
        elements.topEyebrow.textContent = 'Rozcestník';
        elements.appTitle.textContent = 'Předměty a testy';
      }
      setHidden(elements.homeBtn, !group);
      elements.homeBtn.textContent = group ? 'Všechny předměty' : 'Rozcestník';
      setHidden(elements.scorebar, true);
      return;
    }

    if (state.view === 'sharp-test') {
      elements.topEyebrow.textContent = 'Ekonomika podniku · Moodle simulace';
      elements.appTitle.textContent = 'Ostrý zápočtový test';
      elements.homeBtn.textContent = 'Rozcestník';
      setHidden(elements.homeBtn, false);
      setHidden(elements.scorebar, true);
      return;
    }

    const group = SUBJECT_GROUPS.find((g) => g.id === state.subject?.subjectGroup);
    elements.topEyebrow.textContent = `${group ? `${group.name} · ` : ''}${state.subject?.isSummary ? 'Souhrnný okruh' : 'Okruh z databanky'}`;
    elements.appTitle.textContent = state.subject.name;
    elements.homeBtn.textContent = 'Rozcestník';
    setHidden(elements.homeBtn, false);
    setHidden(elements.scorebar, false);
  }

  function renderGroupCard(group) {
    const groupSubjects = subjects.filter((s) => s.subjectGroup === group.id);
    const nonSummary = groupSubjects.filter((s) => !s.isSummary);
    const totalQuestions = nonSummary.reduce((sum, s) => sum + s.questions.length, 0);
    const masteredQuestions = nonSummary.reduce((sum, s) => sum + savedMasteredForQuestions(s, s.questions), 0);
    const percent = successRate(masteredQuestions, totalQuestions);

    return `
      <article class="subject-card">
        <div>
          <p class="eyebrow">${escapeHtml(group.eyebrow)}</p>
          <h3>${escapeHtml(group.name)}</h3>
          <p class="muted">${escapeHtml(group.description)}</p>
          <p class="subject-progress">Uloženo: ${masteredQuestions} / ${totalQuestions} (${percent} %)</p>
        </div>
        <dl class="mini-stats">
          <div><dt>Sad k procvičení</dt><dd>${groupSubjects.length}</dd></div>
          <div><dt>Unikátních otázek v databance</dt><dd>${totalQuestions}</dd></div>
        </dl>
        <button class="button button-primary" type="button" data-group="${escapeHtml(group.id)}">
          Otevřít předmět
        </button>
      </article>
    `;
  }

  function openSubjectGroup(groupId, options = {}) {
    state.group = groupId;
    if (!options.fromPopState) {
      history.pushState({ view: 'home', group: groupId }, '', `#predmet/${groupId}`);
    }
    renderHome(true);
  }

  function renderHome(fromPopState = false) {
    clearPendingAdvance();
    closePreviousModal();
    state.view = 'home';
    state.mode = 'practice';
    if (!fromPopState) {
      const targetHash = state.group ? `#predmet/${state.group}` : '#';
      if ((window.location.hash || '#') !== targetHash) {
        history.pushState({ view: 'home', group: state.group }, '', targetHash);
      }
    }
    updateHeader();
    elements.layout.classList.add('is-home');
    setHidden(elements.sidePanel, true);
    setHidden(elements.quizHead, true);
    setHidden(elements.progressTrack, true);
    setHidden(elements.navRow, true);

    if (!state.group) {
      elements.questionHost.innerHTML = `
        <section class="home-panel">
          <div class="home-copy">
            <p class="eyebrow">Vyber předmět</p>
            <h2>Co chceš studovat?</h2>
          </div>
          <div class="subject-grid">
            ${SUBJECT_GROUPS.map(renderGroupCard).join('')}
          </div>
        </section>
      `;

      elements.questionHost.querySelectorAll('[data-group]').forEach((button) => {
        button.addEventListener('click', () => openSubjectGroup(button.dataset.group));
      });
      return;
    }

    const group = currentGroupMeta();
    const groupSubjects = subjects.filter((s) => s.subjectGroup === state.group);
    const sharpBannerHtml = state.group === 'ekopod'
      ? `
        <div class="sharp-banner">
          <div>
            <p class="eyebrow">Simulace zápočtu podle Moodlu</p>
            <h2>Ostrý zápočtový test (25 položek)</h2>
            <p class="muted">Náhodně sestavený test výhradně z databanky: 3 bloky po 5 podotázkách (ANO/NE změny rozvahových položek, vícekrokový postup, teorie ANO/NE) na náhodných nesousedících pozicích + 22 otázek (60 % předpisy/postupy, 40 % teorie a výpočty).</p>
          </div>
          <button id="startSharpTestBtn" class="button button-primary" type="button">Vygenerovat ostrý test</button>
        </div>
      `
      : '';

    elements.questionHost.innerHTML = `
      <section class="home-panel">
        ${sharpBannerHtml}
        <div class="home-copy">
          <p class="eyebrow">${escapeHtml(group?.eyebrow || '')}</p>
          <h2>Co chceš procvičovat?</h2>
        </div>
        <div class="subject-grid">
          ${groupSubjects.map(renderSubjectCard).join('')}
        </div>
      </section>
    `;

    elements.questionHost.querySelector('#startSharpTestBtn')?.addEventListener('click', () => startSharpTest());

    elements.questionHost.querySelectorAll('[data-subject]').forEach((button) => {
      button.addEventListener('click', () => {
        const subject = subjects.find((candidate) => candidate.id === button.dataset.subject);
        if (subject) startSubject(subject.id);
      });
    });
  }

  function startSharpTest(options = {}) {
    clearPendingAdvance();
    closePreviousModal();
    state.view = 'sharp-test';
    state.group = 'ekopod';
    state.subject = null;
    if (!options.fromPopState) {
      history.pushState({ view: 'sharp-test' }, '', '#ostry-test');
    }
    updateHeader();
    elements.layout.classList.add('is-home');
    setHidden(elements.sidePanel, true);
    setHidden(elements.quizHead, true);
    setHidden(elements.progressTrack, true);
    setHidden(elements.navRow, true);
    if (window.OSTRY_TEST) {
      window.OSTRY_TEST.renderSharpTestView(elements.questionHost, subjects, () => renderHome());
    }
  }

  function renderSubjectCard(subject) {
    const total = subject.questions.length;
    const disabled = total === 0;
    const mastered = savedMasteredForQuestions(subject, subject.questions);
    const percent = successRate(mastered, total);
    const setRows = subject.sets
      .filter((set) => set.id !== 'all')
      .map((set) => ({
        label: set.label,
        count: subject.questions.filter((question) => matchesSet(question, set)).length,
      }));

    return `
      <article class="subject-card ${disabled ? 'is-disabled' : ''}">
        <div>
          <p class="eyebrow">${total ? `${total} otázek` : 'Čeká na otázky'}</p>
          <h3>${escapeHtml(subject.name)}</h3>
          <p class="muted">${escapeHtml(subject.description || '')}</p>
          ${total ? `<p class="subject-progress">Uloženo: ${mastered} / ${total} (${percent} %)</p>` : ''}
        </div>
        <dl class="mini-stats">
          ${setRows.map((row) => `<div><dt>${escapeHtml(row.label)}</dt><dd>${row.count}</dd></div>`).join('')}
        </dl>
        <button class="button ${disabled ? 'button-ghost' : 'button-primary'}" type="button" data-subject="${escapeHtml(subject.id)}">
          ${disabled ? 'Připraveno' : 'Spustit'}
        </button>
      </article>
    `;
  }

  function startSubject(subjectId, options = {}) {
    const subject = subjects.find((candidate) => candidate.id === subjectId);
    if (!subject) return;

    state.group = subject.subjectGroup || 'ekopod';
    if (!options.fromPopState) {
      history.pushState({ view: 'quiz', subjectId }, '', `#${subjectId}`);
    }
    state.view = 'quiz';
    state.subject = subject;
    state.filter = subject.sets[0]?.id || 'all';
    elements.layout.classList.remove('is-home');
    setHidden(elements.sidePanel, false);
    setHidden(elements.quizHead, false);
    setHidden(elements.progressTrack, false);
    setHidden(elements.navRow, false);
    updateHeader();
    renderFilters();
    renderTotals();
    resetSession();
  }

  function renderFilters() {
    elements.filterHost.innerHTML = state.subject.sets
      .map((set) => `
        <button class="segment ${set.id === state.filter ? 'is-active' : ''}" type="button" data-filter="${escapeHtml(set.id)}">
          ${escapeHtml(set.label)}
        </button>
      `)
      .join('');

    elements.filterHost.querySelectorAll('[data-filter]').forEach((button) => {
      button.addEventListener('click', () => {
        state.filter = button.dataset.filter;
        renderFilters();
        renderTotals();
        if (state.mode === 'answers') {
          renderAnswerOverview();
        } else {
          resetSession();
        }
      });
    });
  }

  function renderTotals() {
    elements.sourceList.innerHTML = state.subject.sets
      .map((set) => {
        const count = state.subject.questions.filter((question) => matchesSet(question, set)).length;
        return `
          <div>
            <dt>${escapeHtml(set.label)}</dt>
            <dd>${count}</dd>
          </div>
        `;
      })
      .join('');
    renderProgressPanel();
  }

  function renderProgressPanel() {
    const questions = filteredQuestions();
    const mastered = savedMasteredForQuestions(state.subject, questions);
    const percent = successRate(mastered, questions.length);
    const disabled = mastered === 0 ? 'disabled' : '';

    elements.progressSavePanel.innerHTML = `
      <div class="local-progress-card">
        <div>
          <p class="eyebrow">Lokální progres</p>
          <strong>${mastered} / ${questions.length}</strong>
          <span class="muted">${percent} % hotovo v téhle sadě</span>
        </div>
        <button id="clearProgressBtn" class="button button-ghost" type="button" ${disabled}>Smazat progres sady</button>
      </div>
    `;

    elements.progressSavePanel.querySelector('#clearProgressBtn').addEventListener('click', clearCurrentProgress);
  }

  function resetSession() {
    clearPendingAdvance();
    closePreviousModal();
    state.mode = 'practice';
    setHidden(elements.scorebar, false);
    setHidden(elements.quizHead, false);
    setHidden(elements.progressTrack, false);
    setHidden(elements.navRow, false);
    const baseDeck = filteredQuestions();
    const savedMastered = savedMasteredForCurrentSet();
    const pendingDeck = baseDeck.filter((question) => !savedMastered.has(question.id));
    state.queue = shuffled(pendingDeck);
    state.current = takeRandomQuestion();
    state.currentAnswer = null;
    state.attempts = [];
    state.mastered = savedMastered;
    state.initialTotal = baseDeck.length;
    renderQuiz();
  }

  function showAnswerOverview() {
    clearPendingAdvance();
    closePreviousModal();
    state.mode = 'answers';
    state.current = null;
    state.currentAnswer = null;
    renderAnswerOverview();
  }

  function renderAnswerOverview() {
    const questions = filteredQuestions();
    const set = currentSet();

    setHidden(elements.scorebar, true);
    setHidden(elements.quizHead, false);
    setHidden(elements.progressTrack, true);
    setHidden(elements.navRow, true);

    elements.questionMeta.textContent = 'Přehled odpovědí';
    elements.questionCounter.textContent = `${set.label}: ${questions.length} otázek`;
    elements.sourceBadge.textContent = state.subject.name;
    elements.progressBar.style.width = '0%';

    if (!questions.length) {
      elements.questionHost.innerHTML = `
        <section class="empty-state">
          <h3>${escapeHtml(state.subject.name)}</h3>
          <p class="muted">V téhle sadě zatím nejsou žádné otázky.</p>
        </section>
      `;
      return;
    }

    elements.questionHost.innerHTML = `
      <section class="answers-view">
        <ol class="answers-list">
          ${questions.map(renderAnswerCard).join('')}
        </ol>
      </section>
    `;
  }

  function renderAnswerCard(question, index) {
    const typeLabels = {
      choice: 'Jedna správná',
      multi: 'Více správných',
      open: 'Otevřená',
    };
    const source = question.source ? ` · ${question.source}` : '';
    const answers = studyAnswers(question);

    return `
      <li class="answer-card">
        <div class="answer-card-head">
          <span class="answer-number">${index + 1}</span>
          <p class="eyebrow">${escapeHtml(typeLabels[question.type] || 'Otázka')}${escapeHtml(source)}</p>
        </div>
        <h3>${escapeHtml(question.prompt)}</h3>
        <div class="correct-answer">
          ${answers.map((answer) => `<p>${formatAnswerText(answer)}</p>`).join('')}
        </div>
      </li>
    `;
  }

  function studyAnswers(question) {
    if (question.type === 'open') return [question.answer || 'Bez odpovědi'];

    return question.options
      .filter((option) => option.correct)
      .map((option) => `${option.letter}) ${option.text}`);
  }

  function formatAnswerText(value) {
    return escapeHtml(value || 'Bez odpovědi').replace(/\n/g, '<br>');
  }

  function remainingCount() {
    return state.queue.length + (state.current ? 1 : 0);
  }

  function currentIsScored() {
    return typeof state.currentAnswer?.correct === 'boolean';
  }

  function currentAnswerTouched() {
    const answer = state.currentAnswer;
    if (!answer) return false;
    if (Array.isArray(answer.selected) && answer.selected.length) return true;
    if (typeof answer.selected === 'string' && answer.selected) return true;
    if (Array.isArray(answer.wrongSelected) && answer.wrongSelected.length) return true;
    if (typeof answer.text === 'string' && answer.text.trim()) return true;
    return Boolean(answer.revealed || answer.completed || typeof answer.correct === 'boolean');
  }

  function canSkipCurrentQuestion() {
    return Boolean(state.current && state.queue.length && !currentAnswerTouched());
  }

  function clearPendingAdvance() {
    if (!state.transitionTimer) return;
    window.clearTimeout(state.transitionTimer);
    state.transitionTimer = null;
  }

  function renderQuiz() {
    updateStats();
    elements.questionHost.onkeydown = null;

    if (!state.initialTotal) {
      renderEmpty();
      return;
    }

    if (!state.current) {
      renderSummary();
      return;
    }

    const mastered = state.mastered.size;
    const progress = (mastered / state.initialTotal) * 100;
    const question = state.current;
    const set = currentSet();

    elements.questionMeta.textContent = `${set.label} otázky`;
    elements.questionCounter.textContent = `Zbývá ${remainingCount()} / ${state.initialTotal}`;
    elements.sourceBadge.textContent = sourceBadge(question);
    elements.progressBar.style.width = `${progress}%`;
    updatePreviousButton();
    updateSkipButton();

    elements.navRow.querySelector('#revealAnswerBtn')?.remove();
    setHidden(elements.prevBtn, false);
    if (question.type === 'choice') renderChoice(question);
    if (question.type === 'open') renderOpen(question);
    if (question.type === 'multi') renderMulti(question);
  }

  function sourceBadge(question) {
    if (question.type === 'choice') return `Jedna správná · ${question.source || 'sada'}`;
    if (question.type === 'multi') return `Více správných · ${question.source || 'sada'}`;
    return `Otevřená · ${question.source || 'sada'}`;
  }

  function renderEmpty() {
    elements.questionMeta.textContent = currentSet()?.label || 'Otázka';
    elements.questionCounter.textContent = '0 / 0';
    elements.sourceBadge.textContent = state.subject.name;
    elements.progressBar.style.width = '0%';
    updatePreviousButton();
    updateSkipButton();
    elements.questionHost.innerHTML = `
      <section class="empty-state">
        <h3>${escapeHtml(state.subject.name)}</h3>
        <p class="muted">Tahle sada je připravená, ale zatím v ní nejsou žádné otázky.</p>
      </section>
    `;
  }

  function renderChoice(question) {
    const answer = ensureSelectableAnswer(question);
    const selected = answer.selected || '';
    const wrongSelected = new Set(answer.wrongSelected || []);
    const completed = Boolean(answer.completed);

    const optionMarkup = orderedOptions(question, answer)
      .map((option) => {
        const isSelected = selected === option.letter;
        const isCorrect = isSelected && option.correct;
        const isWrong = wrongSelected.has(option.letter);
        return renderOptionButton(option, {
          selected: isSelected,
          correct: isCorrect,
          wrong: isWrong,
          disabled: completed || isWrong || isCorrect,
        });
      })
      .join('');

    const resultMarkup = completed
      ? `
        <span class="result-pill ${answer.hadWrong ? 'is-wrong' : 'is-correct'}">
          ${answer.hadWrong ? 'K opakování' : 'Správně'}
        </span>
      `
      : '';

    elements.questionHost.innerHTML = `
      <article>
        <h3 class="question-title">${escapeHtml(question.prompt)}</h3>
        <ul class="option-list">${optionMarkup}</ul>
        ${completed ? `<div class="answer-row">${resultMarkup}</div>` : ''}
      </article>
    `;

    elements.questionHost.querySelectorAll('[data-option]').forEach((button) => {
      button.addEventListener('click', () => {
        if (completed) return;
        const selectedOption = question.options.find((option) => option.letter === button.dataset.option);
        const isCorrect = Boolean(selectedOption?.correct);
        const nextWrongSelected = new Set(wrongSelected);
        let hadWrong = Boolean(answer.hadWrong);

        if (!isCorrect && selectedOption) {
          nextWrongSelected.add(selectedOption.letter);
          hadWrong = true;
        }

        state.currentAnswer = {
          ...answer,
          type: 'choice',
          question,
          selected: isCorrect ? button.dataset.option : selected,
          wrongSelected: [...nextWrongSelected],
          completed: isCorrect,
          hadWrong,
          correct: isCorrect ? !hadWrong : undefined,
        };
        renderQuiz();

        if (isCorrect) {
          clearPendingAdvance();
          state.transitionTimer = window.setTimeout(() => {
            state.transitionTimer = null;
            completeCurrentAttempt();
          }, 550);
        }
      });
    });
  }

  function renderMulti(question) {
    const answer = ensureSelectableAnswer(question);
    const selected = new Set(answer.selected || []);
    const wrongSelected = new Set(answer.wrongSelected || []);
    const completed = Boolean(answer.completed);
    const correctLetters = question.options.filter((option) => option.correct).map((option) => option.letter);

    const optionMarkup = orderedOptions(question, answer)
      .map((option) => {
        const isSelected = selected.has(option.letter);
        const isCorrect = isSelected && option.correct;
        const isWrong = wrongSelected.has(option.letter);
        return renderOptionButton(option, {
          selected: isSelected,
          correct: isCorrect,
          wrong: isWrong,
          disabled: completed || isWrong || isCorrect,
          multi: true,
        });
      })
      .join('');

    const resultMarkup = completed
      ? `
        <span class="result-pill ${answer.hadWrong ? 'is-wrong' : 'is-correct'}">
          ${answer.hadWrong ? 'K opakování' : 'Správně'}
        </span>
        <span class="muted">Všechny správné odpovědi jsou označené.</span>
      `
      : '';

    elements.questionHost.innerHTML = `
      <article>
        <h3 class="question-title">${escapeHtml(question.prompt)}</h3>
        <ul class="option-list">${optionMarkup}</ul>
        ${resultMarkup ? `<div class="answer-row">${resultMarkup}</div>` : ''}
      </article>
    `;

    elements.questionHost.querySelectorAll('[data-option]').forEach((button) => {
      button.addEventListener('click', () => {
        if (completed) return;
        const option = question.options.find((candidate) => candidate.letter === button.dataset.option);
        const nextSelected = new Set(selected);
        const nextWrongSelected = new Set(wrongSelected);
        let hadWrong = Boolean(answer.hadWrong);

        if (option?.correct) {
          nextSelected.add(option.letter);
        } else if (option) {
          nextWrongSelected.add(option.letter);
          hadWrong = true;
        }

        const allCorrectSelected = correctLetters.every((letter) => nextSelected.has(letter));

        state.currentAnswer = {
          ...answer,
          type: 'multi',
          question,
          selected: [...nextSelected],
          wrongSelected: [...nextWrongSelected],
          completed: allCorrectSelected,
          hadWrong,
          correct: allCorrectSelected ? !hadWrong : undefined,
        };

        renderQuiz();

        if (allCorrectSelected) {
          clearPendingAdvance();
          state.transitionTimer = window.setTimeout(() => {
            state.transitionTimer = null;
            completeCurrentAttempt();
          }, 550);
        }
      });
    });
  }

  function renderOptionButton(option, stateForOption) {
    const classes = [
      'option-button',
      stateForOption.selected ? 'is-selected' : '',
      stateForOption.correct ? 'is-correct' : '',
      stateForOption.wrong ? 'is-wrong' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return `
      <li>
        <button class="${classes}" type="button" data-option="${escapeHtml(option.letter)}" ${stateForOption.disabled ? 'disabled' : ''}>
          <span class="option-letter ${stateForOption.multi ? 'is-square' : ''}">${escapeHtml(option.letter)}</span>
          <span>${escapeHtml(option.text)}</span>
        </button>
      </li>
    `;
  }

  function formatCorrectOptions(question) {
    return question.options
      .filter((option) => option.correct)
      .map((option) => `${option.letter}) ${option.text}`)
      .join('; ');
  }

  function renderQuestionTable(question) {
    if (!question?.table?.rows?.length) return '';
    const headers = question.table.headers || [];
    const rows = question.table.rows || [];
    return `
      <div class="balance-table-wrap">
        <table class="balance-table">
          ${headers.length ? `<thead><tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>` : ''}
          <tbody>
            ${rows
              .map((row) => {
                const isTotal = String(row[0] || '').toLowerCase() === 'součet';
                return `<tr class="${isTotal ? 'is-total' : ''}">${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderOpen(question) {
    const answer = state.currentAnswer || {
      type: 'open',
      question,
      text: '',
      revealed: false,
    };
    const revealed = Boolean(answer.revealed);
    const trimmedUser = String(answer.text || '').trim();
    const trimmedExpected = String(question.answer || '').trim();
    const isExactMatch = trimmedUser === trimmedExpected;

    const answerMarkup = revealed
      ? `
        <div class="answer-panel">
          <h3>Správná odpověď</h3>
          <p>${escapeHtml(question.answer)}</p>
          <p class="result-pill ${isExactMatch ? 'is-correct' : 'is-wrong'}" style="margin-top: 10px; display: inline-block;">
            ${isExactMatch ? 'Tvoje odpověď sedí na znak přesně' : 'Tvoje odpověď nesedí na znak přesně'}
          </p>
        </div>
        <div class="answer-row open-result-row" tabindex="-1">
          <button class="button button-danger" type="button" data-open-result="false">← Neumím</button>
          <button class="button button-success" type="button" data-open-result="true" ${isExactMatch ? '' : 'disabled'}>Umím →</button>
        </div>
      `
      : '';

    elements.questionHost.innerHTML = `
      <article>
        <h3 class="question-title">${escapeHtml(question.prompt)}</h3>
        ${renderQuestionTable(question)}
        <textarea id="openAnswer" class="open-answer" placeholder="Moje odpověď">${escapeHtml(answer.text || '')}</textarea>
        <div class="answer-row">
          <button id="prevInlineBtn" class="button button-ghost" type="button" ${latestAttempt() ? '' : 'disabled'}>
            Předchozí otázka
          </button>
          ${
            typeof answer.correct === 'boolean'
              ? `<span class="result-pill ${answer.correct ? 'is-correct' : 'is-wrong'}">${answer.correct ? 'Správně' : 'K opakování'}</span>`
              : ''
          }
        </div>
        ${answerMarkup}
      </article>
    `;

    setHidden(elements.prevBtn, true);
    const revealBtn = document.createElement('button');
    revealBtn.id = 'revealAnswerBtn';
    revealBtn.className = 'button button-soft';
    revealBtn.type = 'button';
    revealBtn.disabled = revealed;
    revealBtn.textContent = revealed ? 'Odpověď zobrazena' : 'Zobrazit odpověď';
    elements.navRow.insertBefore(revealBtn, elements.skipBtn);

    const textarea = elements.questionHost.querySelector('#openAnswer');
    const focusOpenResults = () => {
      elements.questionHost.querySelector('.open-result-row')?.focus();
    };
    const revealAnswer = () => {
      state.currentAnswer = {
        ...answer,
        type: 'open',
        question,
        text: textarea.value,
        revealed: true,
      };
      renderQuiz();
      focusOpenResults();
    };
    const submitOpenResult = (isCorrect) => {
      state.currentAnswer = {
        ...answer,
        type: 'open',
        question,
        text: textarea.value,
        revealed: true,
        correct: isCorrect,
      };
      completeCurrentAttempt();
    };

    textarea.addEventListener('input', () => {
      state.currentAnswer = {
        ...answer,
        type: 'open',
        question,
        text: textarea.value,
      };
    });

    textarea.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' || event.shiftKey) return;
      event.preventDefault();
      event.stopPropagation();
      if (revealed) {
        submitOpenResult(String(textarea.value || '').trim() === String(question.answer || '').trim());
      } else {
        revealAnswer();
      }
    });

    elements.questionHost.querySelector('#prevInlineBtn').addEventListener('click', openPreviousModal);
    revealBtn.addEventListener('click', revealAnswer);

    elements.questionHost.querySelectorAll('[data-open-result]').forEach((button) => {
      button.addEventListener('click', () => {
        submitOpenResult(button.dataset.openResult === 'true');
      });
    });

    if (revealed) {
      focusOpenResults();
      elements.questionHost.onkeydown = (event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          submitOpenResult(false);
        }

        if (event.key === 'ArrowRight') {
          event.preventDefault();
          if (String(textarea.value || '').trim() === String(question.answer || '').trim()) {
            submitOpenResult(true);
          }
        }

        if (event.key === 'Enter' && !event.shiftKey && event.target?.dataset?.openResult !== 'false') {
          event.preventDefault();
          event.stopPropagation();
          submitOpenResult(String(textarea.value || '').trim() === String(question.answer || '').trim());
        }
      };
    } else {
      elements.questionHost.onkeydown = null;
    }
  }

  function completeCurrentAttempt() {
    clearPendingAdvance();
    if (!state.current || !currentIsScored()) return;

    const attempt = {
      ...state.currentAnswer,
      question: state.current,
    };
    state.attempts.push(attempt);

    if (attempt.correct) {
      state.mastered.add(state.current.id);
      saveMasteredQuestion(state.current);
      renderProgressPanel();
    } else {
      state.queue.push(state.current);
      state.queue = shuffled(state.queue);
    }

    state.current = takeRandomQuestion();
    state.currentAnswer = null;
    renderQuiz();
  }

  function skipCurrentQuestion() {
    clearPendingAdvance();
    if (!canSkipCurrentQuestion()) return;

    const skippedQuestion = state.current;
    state.current = takeRandomQuestion();
    state.queue.push(skippedQuestion);
    state.currentAnswer = null;
    renderQuiz();
  }

  function renderSummary() {
    const scored = [...state.attempts];
    const correct = scored.filter((answer) => answer.correct).length;
    const wrong = scored.length - correct;
    const completedFromSavedProgress = state.initialTotal > 0 && state.mastered.size >= state.initialTotal && scored.length === 0;
    const percent = completedFromSavedProgress ? 100 : successRate(correct, scored.length);
    const repeatedQuestions = [
      ...new Map(
        scored
          .filter((answer) => !answer.correct)
          .map((answer) => [answer.question.id, answer.question]),
      ).values(),
    ];

    elements.questionMeta.textContent = 'Shrnutí';
    elements.questionCounter.textContent = `${state.initialTotal} / ${state.initialTotal}`;
    elements.sourceBadge.textContent = `${percent} % úspěšnost`;
    elements.progressBar.style.width = '100%';
    updatePreviousButton();
    updateSkipButton();

    const reviewMarkup = completedFromSavedProgress
      ? '<p class="muted">Všechny otázky v téhle sadě už máš uložené jako hotové.</p>'
      : repeatedQuestions.length
      ? `
        <h3>Otázky, které se opakovaly</h3>
        <ul class="review-list">
          ${repeatedQuestions.map(renderReviewItem).join('')}
        </ul>
      `
      : '<p class="muted">Všechno prošlo napoprvé.</p>';

    elements.questionHost.innerHTML = `
      <section class="summary">
        <div class="summary-grid">
          <div class="summary-tile">
            <span class="muted">Úspěšnost</span>
            <strong>${percent} %</strong>
          </div>
          <div class="summary-tile">
            <span class="muted">Pokusy</span>
            <strong>${scored.length}</strong>
          </div>
          <div class="summary-tile">
            <span class="muted">Chybné pokusy</span>
            <strong>${wrong}</strong>
          </div>
        </div>
        ${reviewMarkup}
        <button id="summaryResetBtn" class="button button-secondary" type="button">Nový test</button>
      </section>
    `;

    elements.questionHost.querySelector('#summaryResetBtn').addEventListener('click', startNewTest);
  }

  function renderReviewItem(question) {
    let correctText = question.answer;
    if (question.type === 'choice') {
      const correctOption = question.options.find((option) => option.correct);
      correctText = `${correctOption.letter}) ${correctOption.text}`;
    }
    if (question.type === 'multi') {
      correctText = formatCorrectOptions(question);
    }

    return `
      <li class="review-item">
        <p><strong>${escapeHtml(question.prompt)}</strong></p>
        <p class="muted">${escapeHtml(correctText)}</p>
      </li>
    `;
  }

  function openPreviousModal() {
    const attempt = latestAttempt();
    if (!attempt) return;

    renderPreviousModal(attempt);
    setHidden(elements.previousModal, false);
    document.body.classList.add('has-modal');
    elements.previousModalPanel.focus();
  }

  function closePreviousModal() {
    setHidden(elements.previousModal, true);
    document.body.classList.remove('has-modal');
  }

  function renderPreviousModal(attempt) {
    const question = attempt.question;
    const resultLabel = previousResultLabel(attempt);

    elements.previousModalBody.innerHTML = `
      <div class="previous-question-meta">
        <span class="badge">${escapeHtml(sourceBadge(question))}</span>
        <span class="result-pill ${attempt.correct ? 'is-correct' : 'is-wrong'}">${resultLabel}</span>
      </div>
      <h3 class="question-title">${escapeHtml(question.prompt)}</h3>
      ${renderPreviousAnswer(attempt)}
    `;
  }

  function previousResultLabel(attempt) {
    if (attempt.question.type === 'open') return attempt.correct ? 'Umím' : 'Neumím';
    return attempt.correct ? 'Správně' : 'K opakování';
  }

  function renderPreviousAnswer(attempt) {
    const question = attempt.question;

    if (question.type === 'open') {
      return `
        <label class="previous-answer-label" for="previousOpenAnswer">Správná odpověď</label>
        <textarea id="previousOpenAnswer" class="open-answer previous-open-answer" readonly>${escapeHtml(question.answer || '')}</textarea>
      `;
    }

    return `
      ${renderPreviousOptions(attempt)}
      <div class="correct-answer">
        ${studyAnswers(question).map((answer) => `<p>${formatAnswerText(answer)}</p>`).join('')}
      </div>
    `;
  }

  function renderPreviousOptions(attempt) {
    const question = attempt.question;
    const selectedLetters = new Set(
      Array.isArray(attempt.selected) ? attempt.selected : [attempt.selected].filter(Boolean),
    );
    const wrongLetters = new Set(attempt.wrongSelected || []);

    return `
      <ul class="option-list previous-option-list">
        ${orderedOptions(question, attempt)
          .map((option) => {
            const isWrong = !option.correct && (wrongLetters.has(option.letter) || selectedLetters.has(option.letter));
            const classes = [
              'option-button',
              option.correct ? 'is-correct' : '',
              isWrong ? 'is-wrong' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return `
              <li>
                <div class="${classes}">
                  <span class="option-letter ${question.type === 'multi' ? 'is-square' : ''}">${escapeHtml(option.letter)}</span>
                  <span>${escapeHtml(option.text)}</span>
                </div>
              </li>
            `;
          })
          .join('')}
      </ul>
    `;
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (elements.themeToggleBtn) {
      elements.themeToggleBtn.textContent = isDark ? '☀️ Světlý' : '🌙 Tmavý';
      elements.themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      saved = null;
    }
    const preferredDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (preferredDark ? 'dark' : 'light'));
  }

  elements.themeToggleBtn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  });

  initTheme();

  elements.homeBtn.addEventListener('click', () => {
    if (state.view === 'home' && state.group) {
      state.group = null;
      renderHome();
      return;
    }
    renderHome();
  });
  elements.resetBtn.addEventListener('click', startNewTest);
  elements.answersBtn.addEventListener('click', showAnswerOverview);
  elements.prevBtn.addEventListener('click', openPreviousModal);
  elements.skipBtn.addEventListener('click', skipCurrentQuestion);
  elements.previousCloseBtn.addEventListener('click', closePreviousModal);
  elements.previousModal.addEventListener('click', (event) => {
    if (event.target.matches('[data-close-previous]')) closePreviousModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !elements.previousModal.classList.contains('is-hidden')) closePreviousModal();
  });

  function navigateFromHash(hashValue) {
    const hash = String(hashValue || '').replace(/^#/, '');
    if (hash === 'ostry-test') {
      startSharpTest({ fromPopState: true });
      return;
    }
    if (hash.startsWith('predmet/')) {
      const groupId = hash.slice('predmet/'.length);
      if (SUBJECT_GROUPS.some((g) => g.id === groupId)) {
        state.group = groupId;
        renderHome(true);
        return;
      }
    }
    if (hash && subjects.some((s) => s.id === hash)) {
      startSubject(hash, { fromPopState: true });
      return;
    }
    state.group = null;
    renderHome(true);
  }

  window.addEventListener('popstate', (event) => {
    const navState = event.state;
    if (navState?.view === 'quiz' && navState.subjectId) {
      startSubject(navState.subjectId, { fromPopState: true });
      return;
    }
    if (navState?.view === 'sharp-test') {
      startSharpTest({ fromPopState: true });
      return;
    }
    if (navState?.view === 'home') {
      state.group = navState.group || null;
      renderHome(true);
      return;
    }
    navigateFromHash(window.location.hash);
  });

  history.replaceState({ view: 'home', group: null }, '', window.location.hash || '#');
  navigateFromHash(window.location.hash);
})();
