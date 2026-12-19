(function () {
  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function highlightDecisiveTerms(text) {
    let html = escapeHtml(text);
    const terms = [
      'Plátce DPH',
      'plátce DPH',
      'neplátce DPH',
      'způsobem A',
      'způsobem B',
      'způsobu A',
      'způsobu B',
      'Způsob A',
      'Způsob B',
      'přímo na majetkový účet',
      'přímo na příslušný majetkový účet',
      'bez vedlejších výdajů',
      'bez souvisejících výdajů',
      'vlastní autodopravou',
      'v rámci norem přirozených úbytků',
      'nad rámec norem přirozených úbytků',
      '1\\. krok prodeje',
      '2\\. krok prodeje',
      'vystavená faktura',
      'přijatá faktura',
      'výdajový pokladní doklad',
      'příjmový pokladní doklad',
      'vnitřní účetní doklad',
      'skladová výdejka',
      'skladová příjemka',
      've snížené sazbě',
      'v základní sazbě',
      'stranu MD',
      'straně MD',
      'stranu D',
      'straně D',
      'straně DAL',
      'straně MÁ DÁTI',
    ];
    const pattern = new RegExp(`(${terms.join('|')})`, 'g');
    html = html.replace(pattern, '<strong>$1</strong>');
    return html.replaceAll('\n', '<br />');
  }

  function pickBlockPositions() {
    // 3 non-adjacent positions from 1..25, not all at the start, at least one in 13..25
    for (let attempt = 0; attempt < 500; attempt += 1) {
      const candidates = shuffle(Array.from({ length: 25 }, (_, i) => i + 1)).slice(0, 3).sort((a, b) => a - b);
      const [p1, p2, p3] = candidates;
      if (p2 - p1 < 2 || p3 - p2 < 2) continue;
      if (p3 < 13) continue;
      if (p1 <= 3 && p2 <= 6 && p3 <= 9) continue;
      return candidates;
    }
    return [4, 11, 19];
  }

  function buildBlock1(allQuestions) {
    const pool = allQuestions.filter((q) => q.blockGroup === 'blok1');
    const trues = shuffle(pool.filter((q) => q.options.find((o) => o.correct)?.text === 'Pravda'));
    const falses = shuffle(pool.filter((q) => q.options.find((o) => o.correct)?.text === 'Nepravda'));
    const trueCount = Math.random() < 0.5 ? 2 : 3;
    const falseCount = 5 - trueCount;
    const chosen = shuffle([...trues.slice(0, trueCount), ...falses.slice(0, falseCount)]);
    return {
      kind: 'block',
      blockType: 'blok1',
      title: 'Blok 1 – Změny rozvahových položek (ANO / NE ke konkrétním situacím)',
      instruction: 'Určete pravdivost následujících 5 tvrzení o účtování na straně MD a D.',
      subquestions: chosen.map((q, idx) => ({
        letter: String.fromCharCode(97 + idx),
        prompt: q.prompt.replace(/^\d+\s*\([AB]\)\s*\d+:\s*/i, ''),
        type: 'boolean',
        answer: q.options.find((o) => o.correct)?.text === 'Pravda' ? 'ANO' : 'NE',
        source: q.source,
        explanation: 'Aktivní účty mají počáteční stav a přírůstky na MD, úbytky na D. Pasivní účty mají počáteční stav a přírůstky na D, úbytky na MD.',
      })),
    };
  }

  function buildBlock2(allQuestions) {
    const chains = ['blok2-zbozi', 'blok2-material', 'blok2-sklizen', 'blok2-zvirata'];
    const pickedChain = chains[Math.floor(Math.random() * chains.length)];
    const steps = allQuestions
      .filter((q) => q.blockGroup === pickedChain)
      .sort((a, b) => (a.stepOrder || 0) - (b.stepOrder || 0))
      .slice(0, 5);

    // Randomize numbers in 2-step inventory acquisition chains so each test has fresh numbers
    let basePrice = 100 + Math.floor(Math.random() * 8) * 50;
    let transport = 10 + Math.floor(Math.random() * 5) * 10;

    return {
      kind: 'block',
      blockType: 'blok2',
      title: 'Blok 2 – Vícekrokový postup účtování (způsob A)',
      instruction: 'Zaúčtujte navazující kroky ve tvaru MD / D (u výpočtu napište jen číslo).',
      subquestions: steps.map((q, idx) => {
        let prompt = q.prompt.replace(/^\d+[a-e]\s*(\(Způsob A\))?:\s*/i, '');
        let answer = q.answer;
        if (pickedChain === 'blok2-zbozi' || pickedChain === 'blok2-material') {
          if (idx === 0) prompt = prompt.replace(/částka \d+\s*Kč/i, `částka ${basePrice} Kč`);
          if (idx === 1) prompt = prompt.replace(/\d+\s*Kč/, `${transport} Kč`);
          if (idx === 3) {
            prompt = `Napište částku (pořizovací cenu), ve které se zásoby převzaly na sklad (${basePrice} Kč + ${transport} Kč doprava, jen číslo bez Kč).`;
            answer = String(basePrice + transport);
          }
        }
        return {
          letter: String.fromCharCode(97 + idx),
          prompt,
          type: q.category === 'calc' ? 'number' : 'entry',
          answer,
          source: q.source,
          explanation: q.category === 'calc'
            ? 'Pořizovací cena = cena pořízení + vedlejší náklady spojené s pořízením (např. doprava).'
            : `Správný účtovací předpis dle účtového rozvrhu je "${answer}".`,
        };
      }),
    };
  }

  function buildBlock3(allQuestions) {
    const pool = allQuestions.filter((q) => q.blockGroup === 'blok3');
    const trues = shuffle(pool.filter((q) => q.options.find((o) => o.correct)?.text === 'Pravda'));
    const falses = shuffle(pool.filter((q) => q.options.find((o) => o.correct)?.text === 'Nepravda'));
    const trueCount = Math.random() < 0.5 ? 2 : 3;
    const chosen = shuffle([...trues.slice(0, trueCount), ...falses.slice(0, 5 - trueCount)]);
    return {
      kind: 'block',
      blockType: 'blok3',
      title: 'Blok 3 – Teorie účetnictví (ANO / NE)',
      instruction: 'Posuďte pravdivost následujících 5 teoretických výroků z databanky.',
      subquestions: chosen.map((q, idx) => ({
        letter: String.fromCharCode(97 + idx),
        prompt: q.prompt.replace(/^\d+[a-e]:\s*/i, ''),
        type: 'boolean',
        answer: q.options.find((o) => o.correct)?.text === 'Pravda' ? 'ANO' : 'NE',
        source: q.source,
        explanation: 'Ověřte v příslušném okruhu databanky (účetní závěrka, DPH, dlouhodobý majetek, zásoby, zaměstnanci).',
      })),
    };
  }

  function pickRemainingItems(allQuestions) {
    // Exclude block1 and block2 items so they don't duplicate blocks; keep ~60% (13) procedural/entry and ~40% (9) theory/calc
    const nonBlock = allQuestions.filter((q) => !q.blockGroup || q.blockGroup === 'blok3');
    const entries = shuffle(nonBlock.filter((q) => q.category === 'entry'));
    const classifications = shuffle(nonBlock.filter((q) => q.category === 'classification'));
    const calcs = shuffle(nonBlock.filter((q) => q.category === 'calc'));
    const theories = shuffle(nonBlock.filter((q) => q.category === 'theory' && q.blockGroup !== 'blok3'));
    const block3Unused = shuffle(nonBlock.filter((q) => q.blockGroup === 'blok3'));

    // 13 procedural/entry (max 2 simple classifications per rule) + 9 theory/calc
    const pickedEntries = [...entries.slice(0, 11), ...classifications.slice(0, 2)];
    const pickedCalcs = calcs.slice(0, 3);
    const pickedTheories = [...theories, ...block3Unused].slice(0, 22 - pickedEntries.length - pickedCalcs.length);

    return shuffle([...pickedEntries, ...pickedCalcs, ...pickedTheories]).slice(0, 22).map((q) => ({
      kind: 'single',
      question: q,
    }));
  }

  function generateSharpTest(subjects) {
    const summary = subjects.find((s) => s.isSummary) || { questions: subjects.flatMap((s) => s.questions || []) };
    const allQuestions = summary.questions || [];
    const blockPositions = pickBlockPositions();
    const blocks = [buildBlock1(allQuestions), buildBlock2(allQuestions), buildBlock3(allQuestions)];
    const singles = pickRemainingItems(allQuestions);

    const items = [];
    let blockIdx = 0;
    let singleIdx = 0;
    for (let pos = 1; pos <= 25; pos += 1) {
      if (blockPositions.includes(pos)) {
        items.push({ number: pos, ...blocks[blockIdx++] });
      } else {
        items.push({ number: pos, ...singles[singleIdx++] });
      }
    }
    return {
      createdAt: new Date().toISOString(),
      blockPositions,
      items,
    };
  }

  function normalizeText(value) {
    return String(value || '')
      .trim()
      .replace(/\s+/g, ' ');
  }

  function stripDiacritics(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function evaluateEntryAnswer(userRaw, expectedRaw) {
    const user = normalizeText(userRaw);
    const expected = normalizeText(expectedRaw);
    if (!user) return { ok: false, formalWarning: 'Nevyplněno.' };

    if (user === expected) return { ok: true, formalWarning: '' };

    // Check formal issues: missing space around /, case/diacritics, or swapped DPH order
    const canonicalUser = stripDiacritics(user.toLowerCase()).replace(/\s*\/\s*/g, ' / ').replace(/\s*,\s*/g, ', ');
    const canonicalExpected = stripDiacritics(expected.toLowerCase()).replace(/\s*\/\s*/g, ' / ').replace(/\s*,\s*/g, ', ');

    if (canonicalUser === canonicalExpected) {
      const warnings = [];
      if (/[^\s]\/|\/[^\s]/.test(user)) warnings.push('chybí mezera před nebo za lomítkem (`MD / D`)');
      if (user.toLowerCase() === expected.toLowerCase() && user !== expected) warnings.push('rozdíl ve velikosti písmen');
      if (stripDiacritics(user.toLowerCase()) === stripDiacritics(expected.toLowerCase()) && user.toLowerCase() !== expected.toLowerCase()) {
        warnings.push('chybějící nebo jiná diakritika');
      }
      return {
        ok: true,
        formalWarning: warnings.length ? `Moodle by mohl strhnout body za formát: ${warnings.join(', ')}.` : '',
      };
    }

    // Check swapped DPH order (e.g. "DPH, Materiál / Dodavatelé" instead of "Materiál, DPH / Dodavatelé")
    const partsUser = canonicalUser.split(' / ');
    const partsExpected = canonicalExpected.split(' / ');
    if (partsUser.length === 2 && partsExpected.length === 2) {
      const sortSide = (s) => s.split(', ').sort().join(', ');
      if (sortSide(partsUser[0]) === sortSide(partsExpected[0]) && sortSide(partsUser[1]) === sortSide(partsExpected[1])) {
        return {
          ok: false,
          formalWarning: 'Špatné pořadí účtů na jedné straně – podle pravidel Moodlu musí být DPH vždy na druhém místě (např. `Materiál, DPH / Dodavatelé`).',
        };
      }
    }

    return { ok: false, formalWarning: '' };
  }

  function evaluateSingleAnswer(item, formValues) {
    const q = item.question;
    const key = `item-${item.number}`;
    if (q.type === 'choice') {
      const chosenKey = formValues[key] || '';
      const chosenOpt = (q.options || []).find((o) => o.key === chosenKey);
      const correctOpt = (q.options || []).find((o) => o.correct);
      const ok = Boolean(chosenOpt && chosenOpt.correct);
      return {
        ok,
        userText: chosenOpt ? chosenOpt.text : 'Nevyplněno',
        expectedText: correctOpt ? correctOpt.text : '',
        formalWarning: '',
        explanation: ok ? '' : `Správná volba vychází z pravidel okruhu "${q.source}".`,
      };
    }
    if (q.type === 'multi') {
      const chosenKeys = Array.isArray(formValues[key]) ? formValues[key] : [];
      const correctKeys = (q.options || []).filter((o) => o.correct).map((o) => o.key);
      const ok = chosenKeys.length === correctKeys.length && correctKeys.every((k) => chosenKeys.includes(k));
      return {
        ok,
        userText: chosenKeys.length
          ? chosenKeys.map((k) => q.options.find((o) => o.key === k)?.text).filter(Boolean).join(', ')
          : 'Nevyplněno',
        expectedText: (q.options || []).filter((o) => o.correct).map((o) => o.text).join(', '),
        formalWarning: '',
        explanation: ok ? '' : 'U otázek s více správnými odpověďmi je nutné označit všechny správné možnosti a žádnou chybnou.',
      };
    }
    // open (entry, classification, calc)
    const userRaw = normalizeText(formValues[key] || '');
    if (q.category === 'entry') {
      const res = evaluateEntryAnswer(userRaw, q.answer);
      return {
        ok: res.ok,
        userText: userRaw || 'Nevyplněno',
        expectedText: q.answer,
        formalWarning: res.formalWarning,
        explanation: res.ok ? '' : `Předpis "${q.answer}" vyjadřuje stranu Má dáti (MD) a stranu Dal (D) dle účtového rozvrhu.`,
      };
    }
    if (q.category === 'calc') {
      const cleanUser = userRaw.replace(/\s+/g, '').replace(/kč/gi, '');
      const cleanExpected = normalizeText(q.answer).replace(/\s+/g, '').replace(/kč/gi, '');
      const ok = cleanUser === cleanExpected;
      const spaceWarning = !ok ? '' : (/\d{4,}/.test(q.answer) || /\d+\s\d{3}/.test(q.answer)) && !/\d+\s\d{3}/.test(userRaw) && /\d{4,}/.test(userRaw)
        ? 'Pozor na formát čísel v Moodlu (některé úlohy vyžadují mezeru mezi tisíci, jiné bez mezer dle zadání).'
        : '';
      return {
        ok,
        userText: userRaw || 'Nevyplněno',
        expectedText: q.answer,
        formalWarning: spaceWarning,
        explanation: ok ? '' : `Zkontrolujte postup výpočtu podle zadání (${q.source}).`,
      };
    }
    const ok = stripDiacritics(userRaw.toLowerCase()) === stripDiacritics(normalizeText(q.answer).toLowerCase());
    return {
      ok,
      userText: userRaw || 'Nevyplněno',
      expectedText: q.answer,
      formalWarning: '',
      explanation: ok ? '' : `Rozvahová položka patří mezi ${q.answer === 'aktivum' ? 'aktiva (majetek)' : 'pasiva (zdroje financování)'}.`,
    };
  }

  function testToMarkdown(test) {
    const lines = [
      '# Ostrý zápočtový test – Ekopod',
      '',
      `Pozice bloků: ${test.blockPositions.join(', ')}`,
      '',
    ];
    test.items.forEach((item) => {
      if (item.kind === 'block') {
        lines.push(`## ${item.number}. ${item.title}`);
        lines.push(item.instruction);
        item.subquestions.forEach((sub) => {
          lines.push(`- **${sub.letter})** ${sub.prompt}`);
        });
        lines.push('');
      } else {
        const q = item.question;
        lines.push(`**${item.number}.** ${q.prompt}`);
        if (q.options?.length) {
          q.options.forEach((opt) => lines.push(`- ${opt.key}) ${opt.text}`));
        }
        lines.push('');
      }
    });
    lines.push('---', '', '## Řešení (nečíst dopředu)', '');
    test.items.forEach((item) => {
      if (item.kind === 'block') {
        lines.push(`### Položka ${item.number} (${item.title})`);
        item.subquestions.forEach((sub) => {
          lines.push(`- **${sub.letter})** ${sub.answer}`);
        });
        lines.push('');
      }
    });
    lines.push('| # | Odpověď |', '|---|---|');
    test.items.forEach((item) => {
      if (item.kind === 'single') {
        const q = item.question;
        const ans = q.options?.length
          ? q.options.filter((o) => o.correct).map((o) => o.text).join(', ')
          : q.answer;
        lines.push(`| ${item.number} | ${ans} |`);
      }
    });
    return lines.join('\n');
  }

  function renderSharpTestView(container, subjects, onExitHome) {
    let currentTest = generateSharpTest(subjects);
    let graded = null;
    const formValues = {};

    function collectFormValues() {
      currentTest.items.forEach((item) => {
        if (item.kind === 'block') {
          item.subquestions.forEach((sub) => {
            const name = `item-${item.number}-${sub.letter}`;
            if (sub.type === 'boolean') {
              const checked = container.querySelector(`input[name="${name}"]:checked`);
              formValues[name] = checked ? checked.value : '';
            } else {
              const input = container.querySelector(`input[name="${name}"]`);
              formValues[name] = input ? input.value : '';
            }
          });
        } else {
          const name = `item-${item.number}`;
          const q = item.question;
          if (q.type === 'choice') {
            const checked = container.querySelector(`input[name="${name}"]:checked`);
            formValues[name] = checked ? checked.value : '';
          } else if (q.type === 'multi') {
            const checked = Array.from(container.querySelectorAll(`input[name="${name}"]:checked`));
            formValues[name] = checked.map((el) => el.value);
          } else {
            const input = container.querySelector(`input[name="${name}"]`);
            formValues[name] = input ? input.value : '';
          }
        }
      });
    }

    function gradeTest() {
      collectFormValues();
      let earned = 0;
      let total = 0;
      const results = currentTest.items.map((item) => {
        if (item.kind === 'block') {
          const subResults = item.subquestions.map((sub) => {
            total += 1;
            const name = `item-${item.number}-${sub.letter}`;
            const userRaw = normalizeText(formValues[name] || '');
            let ok = false;
            let formalWarning = '';
            if (sub.type === 'boolean') {
              ok = userRaw === sub.answer;
            } else if (sub.type === 'entry') {
              const res = evaluateEntryAnswer(userRaw, sub.answer);
              ok = res.ok;
              formalWarning = res.formalWarning;
            } else {
              ok = userRaw.replace(/\s+/g, '') === normalizeText(sub.answer).replace(/\s+/g, '');
            }
            if (ok) earned += 1;
            return {
              letter: sub.letter,
              ok,
              userText: userRaw || 'Nevyplněno',
              expectedText: sub.answer,
              formalWarning,
              explanation: ok ? '' : sub.explanation,
            };
          });
          return { number: item.number, kind: 'block', title: item.title, subResults };
        }
        total += 1;
        const evalRes = evaluateSingleAnswer(item, formValues);
        if (evalRes.ok) earned += 1;
        return { number: item.number, kind: 'single', ...evalRes };
      });
      graded = { earned, total, percent: Math.round((earned / total) * 100), results };
      draw();
      container.querySelector('#sharpResults')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function draw() {
      const itemsHtml = currentTest.items.map((item) => {
        if (item.kind === 'block') {
          const subsHtml = item.subquestions.map((sub) => {
            const name = `item-${item.number}-${sub.letter}`;
            const val = formValues[name] || '';
            const inputHtml = sub.type === 'boolean'
              ? `
                <div class="sharp-radio-row">
                  <label class="sharp-pill"><input type="radio" name="${name}" value="ANO" ${val === 'ANO' ? 'checked' : ''} /> ANO (Pravda)</label>
                  <label class="sharp-pill"><input type="radio" name="${name}" value="NE" ${val === 'NE' ? 'checked' : ''} /> NE (Nepravda)</label>
                </div>
              `
              : `<input class="sharp-input" type="text" name="${name}" value="${escapeHtml(val)}" placeholder="${sub.type === 'number' ? 'Číslo...' : 'MD / D...'}" />`;
            return `
              <div class="sharp-subquestion">
                <p class="sharp-subprompt"><strong>${sub.letter})</strong> ${highlightDecisiveTerms(sub.prompt)}</p>
                ${inputHtml}
              </div>
            `;
          }).join('');
          return `
            <article class="sharp-item is-block">
              <div class="sharp-item-head">
                <span class="badge">Položka ${item.number} / 25 · BLOK</span>
                <span class="muted">5 podotázek</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="muted">${escapeHtml(item.instruction)}</p>
              <div class="sharp-sublist">${subsHtml}</div>
            </article>
          `;
        }

        const q = item.question;
        const name = `item-${item.number}`;
        const val = formValues[name];
        let controlHtml = '';
        if (q.type === 'choice') {
          controlHtml = `<div class="sharp-radio-col">${q.options.map((opt) => `
            <label class="sharp-option">
              <input type="radio" name="${name}" value="${escapeHtml(opt.key)}" ${val === opt.key ? 'checked' : ''} />
              <span>${escapeHtml(opt.text)}</span>
            </label>
          `).join('')}</div>`;
        } else if (q.type === 'multi') {
          const arr = Array.isArray(val) ? val : [];
          controlHtml = `<div class="sharp-radio-col">${q.options.map((opt) => `
            <label class="sharp-option">
              <input type="checkbox" name="${name}" value="${escapeHtml(opt.key)}" ${arr.includes(opt.key) ? 'checked' : ''} />
              <span>${escapeHtml(opt.text)}</span>
            </label>
          `).join('')}</div>`;
        } else {
          const placeholder = q.category === 'entry' ? 'MD / D (např. Materiál, DPH / Dodavatelé)' : 'Vaše odpověď...';
          controlHtml = `<input class="sharp-input" type="text" name="${name}" value="${escapeHtml(val || '')}" placeholder="${placeholder}" />`;
        }

        return `
          <article class="sharp-item">
            <div class="sharp-item-head">
              <span class="badge">Položka ${item.number} / 25</span>
              <span class="muted">${escapeHtml(q.source)}</span>
            </div>
            <p class="sharp-prompt">${highlightDecisiveTerms(q.prompt)}</p>
            ${controlHtml}
          </article>
        `;
      }).join('');

      let solutionHtml = '';
      if (graded) {
        const blockRows = graded.results
          .filter((r) => r.kind === 'block')
          .map((r) => `
            <div class="sharp-solution-block">
              <h4>Položka ${r.number} – ${escapeHtml(r.title)}</h4>
              ${r.subResults.map((sub) => `
                <div class="sharp-eval-row ${sub.ok ? 'is-ok' : 'is-err'}">
                  <div>
                    <strong>${sub.letter}) ${sub.ok ? 'Správně' : 'Chyba'}</strong>
                    <span> · Tvoje odpověď: <code>${escapeHtml(sub.userText)}</code></span>
                    <span> · Správně: <code>${escapeHtml(sub.expectedText)}</code></span>
                  </div>
                  ${sub.formalWarning ? `<p class="sharp-warn">${escapeHtml(sub.formalWarning)}</p>` : ''}
                  ${sub.explanation ? `<p class="muted">${escapeHtml(sub.explanation)}</p>` : ''}
                </div>
              `).join('')}
            </div>
          `).join('');

        const tableRows = graded.results
          .filter((r) => r.kind === 'single')
          .map((r) => `
            <tr class="${r.ok ? 'is-ok' : 'is-err'}">
              <td><strong>${r.number}</strong></td>
              <td>${r.ok ? 'Správně' : 'Chyba'}</td>
              <td><code>${escapeHtml(r.userText)}</code></td>
              <td><code>${escapeHtml(r.expectedText)}</code></td>
              <td>${escapeHtml(r.formalWarning || r.explanation || 'OK')}</td>
            </tr>
          `).join('');

        solutionHtml = `
          <section id="sharpResults" class="sharp-results">
            <div class="summary-banner">
              <p class="eyebrow">Vyhodnocení ostrého testu</p>
              <h2>Skóre: ${graded.earned} / ${graded.total} (${graded.percent} %)</h2>
              <p class="muted">Pozice bloků v tomto testu: ${currentTest.blockPositions.join(', ')}</p>
            </div>
            <h3>Řešení (nečíst dopředu)</h3>
            ${blockRows}
            <div class="sharp-table-wrap">
              <table class="sharp-table">
                <thead>
                  <tr><th>#</th><th>Stav</th><th>Tvoje odpověď</th><th>Správná odpověď</th><th>Poznámka / princip</th></tr>
                </thead>
                <tbody>${tableRows}</tbody>
              </table>
            </div>
          </section>
        `;
      }

      container.innerHTML = `
        <section class="sharp-shell">
          <div class="sharp-toolbar">
            <div>
              <p class="eyebrow">Moodle simulace · 25 položek · 3 bloky po 5 podotázkách</p>
              <h2>Ostrý zápočtový test</h2>
              <p class="muted">Pozice bloků (náhodné, nesousedící): ${currentTest.blockPositions.join(', ')}. Tučně jsou zvýrazněny rozhodující údaje.</p>
            </div>
            <div class="sharp-actions">
              <button id="sharpRegenBtn" class="button button-secondary" type="button">Vygenerovat nový test</button>
              <button id="sharpExportBtn" class="button button-ghost" type="button">Stáhnout Markdown</button>
              <button id="sharpBackBtn" class="button button-ghost" type="button">Zpět na rozcestník</button>
            </div>
          </div>

          <form id="sharpForm" class="sharp-list">
            ${itemsHtml}
            <div class="sharp-submit-bar">
              <button class="button button-primary" type="submit">Vyhodnotit ostrý test</button>
            </div>
          </form>

          ${solutionHtml}
        </section>
      `;

      container.querySelector('#sharpForm').addEventListener('submit', (e) => {
        e.preventDefault();
        gradeTest();
      });

      container.querySelector('#sharpRegenBtn').addEventListener('click', () => {
        Object.keys(formValues).forEach((k) => delete formValues[k]);
        graded = null;
        currentTest = generateSharpTest(subjects);
        draw();
      });

      container.querySelector('#sharpExportBtn').addEventListener('click', () => {
        const md = testToMarkdown(currentTest);
        const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ostry-test-ekopod.md';
        a.click();
        URL.revokeObjectURL(url);
      });

      container.querySelector('#sharpBackBtn').addEventListener('click', onExitHome);
    }

    draw();
  }

  window.OSTRY_TEST = {
    generateSharpTest,
    renderSharpTestView,
  };
})();
