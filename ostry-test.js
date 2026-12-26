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

  function pick(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function randInt(min, max, step = 1) {
    const count = Math.floor((max - min) / step) + 1;
    return min + Math.floor(Math.random() * count) * step;
  }

  function fmtNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function highlightDecisiveTerms(text) {
    let html = escapeHtml(text);
    const terms = [
      'Plátce DPH',
      'plátce DPH',
      'neplátce DPH',
      'Neplátce DPH',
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
      'externím dopravcem',
      'v rámci norem přirozených úbytků',
      'nad rámec norem přirozených úbytků',
      '1\\. krok prodeje',
      '2\\. krok prodeje',
      'vystavená faktura',
      'přijatá faktura',
      'výdajový pokladní doklad',
      'příjmový pokladní doklad',
      'vnitřní účetní doklad',
      'výpis z běžného účtu',
      'skladová výdejka',
      'skladová příjemka',
      've snížené sazbě \\(12 %\\)',
      'v základní sazbě \\(21 %\\)',
      'stranu MD',
      'straně MD',
      'stranu D',
      'straně D',
      'straně DAL',
      'straně MÁ DÁTI',
      'za hotové',
      'na fakturu',
      'z běžného účtu',
    ];
    const pattern = new RegExp(`(${terms.join('|')})`, 'g');
    html = html.replace(pattern, '<strong>$1</strong>');
    return html.replaceAll('\n', '<br />');
  }

  function pickBlockPositions(totalItems = 25) {
    const half = Math.ceil(totalItems / 2);
    for (let attempt = 0; attempt < 500; attempt += 1) {
      const candidates = shuffle(Array.from({ length: totalItems }, (_, i) => i + 1)).slice(0, 3).sort((a, b) => a - b);
      const [p1, p2, p3] = candidates;
      if (p2 - p1 < 2 || p3 - p2 < 2) continue;
      if (p3 < half) continue;
      if (p1 <= 3 && p2 <= 6 && p3 <= 9) continue;
      return candidates;
    }
    return [4, Math.floor(totalItems / 2), totalItems - 4];
  }

  // --- Dynamic generators grounded strictly in the 14 PDFs ---

  function generateDynamicBalanceChangeStatements() {
    const activeAccounts = [
      'Pokladna', 'Běžný účet', 'Odběratelé', 'Materiál na skladě',
      'Zboží na skladě', 'Výrobky', 'Hmotné movité věci', 'Software',
      'Pozemky', 'Pohledávky za zaměstnanci', 'Dospělá zvířata', 'Nedokončená výroba',
    ];
    const passiveAccounts = [
      'Dodavatelé', 'Základní kapitál', 'Rezervní fond', 'Dlouhodobé úvěry',
      'Zaměstnanci', 'Závazky vůči finančnímu úřadu', 'Dlouhodobé závazky', 'Jiné závazky',
    ];

    const scenarios = [
      () => {
        const acc = pick(activeAccounts);
        const isTrue = Math.random() < 0.5;
        const side = isTrue ? 'MD' : 'D';
        return {
          prompt: `Přírůstek na účtu ${acc} se účtuje na stranu ${side} účtu.`,
          answer: isTrue ? 'ANO' : 'NE',
          trapWhy: isTrue ? 'Aktivum roste na MD.' : 'Aktivum roste na MD, ne na D.',
        };
      },
      () => {
        const acc = pick(activeAccounts);
        const isTrue = Math.random() < 0.5;
        const side = isTrue ? 'D' : 'MD';
        return {
          prompt: `Úbytek na účtu ${acc} se účtuje na stranu ${side} účtu.`,
          answer: isTrue ? 'ANO' : 'NE',
          trapWhy: isTrue ? 'Aktivum klesá na D.' : 'Aktivum klesá na D, ne na MD.',
        };
      },
      () => {
        const acc = pick(passiveAccounts);
        const isTrue = Math.random() < 0.5;
        const side = isTrue ? 'D' : 'MD';
        return {
          prompt: `Přírůstek na účtu ${acc} se účtuje na stranu ${side} účtu.`,
          answer: isTrue ? 'ANO' : 'NE',
          trapWhy: isTrue ? 'Pasivum roste na D.' : 'Pasivum roste na D, ne na MD.',
        };
      },
      () => {
        const acc = pick(passiveAccounts);
        const isTrue = Math.random() < 0.5;
        const side = isTrue ? 'MD' : 'D';
        return {
          prompt: `Úbytek na účtu ${acc} se účtuje na stranu ${side} účtu.`,
          answer: isTrue ? 'ANO' : 'NE',
          trapWhy: isTrue ? 'Pasivum klesá na MD.' : 'Pasivum klesá na MD, ne na D.',
        };
      },
      () => {
        const isAsset = Math.random() < 0.5;
        const acc = isAsset ? pick(activeAccounts) : pick(passiveAccounts);
        const isTrue = Math.random() < 0.5;
        const side = isAsset ? (isTrue ? 'MD' : 'D') : (isTrue ? 'D' : 'MD');
        return {
          prompt: `Počáteční stav na účtu ${acc} se uvádí na stranu ${side} účtu.`,
          answer: isTrue ? 'ANO' : 'NE',
          trapWhy: isAsset ? 'Počáteční stav aktiva je na MD.' : 'Počáteční stav pasiva je na D.',
        };
      },
    ];

    // Ensure mix of at least 2 ANO and 2 NE
    for (let attempt = 0; attempt < 50; attempt += 1) {
      const picked = [];
      const seen = new Set();
      while (picked.length < 5) {
        const item = pick(scenarios)();
        if (!seen.has(item.prompt)) {
          seen.add(item.prompt);
          picked.push(item);
        }
      }
      const yesCount = picked.filter((x) => x.answer === 'ANO').length;
      if (yesCount >= 2 && yesCount <= 3) return picked;
    }
    return scenarios.slice(0, 5).map((fn) => fn());
  }

  function buildBlock1() {
    const items = generateDynamicBalanceChangeStatements();
    return {
      kind: 'block',
      blockType: 'blok1',
      title: 'Blok 1 – Změny rozvahových položek (ANO / NE ke konkrétním situacím)',
      instruction: 'Určete pravdivost následujících 5 tvrzení o účtování na straně MD a D.',
      subquestions: items.map((item, idx) => ({
        letter: String.fromCharCode(97 + idx),
        prompt: item.prompt,
        type: 'boolean',
        answer: item.answer,
        trapWhy: item.trapWhy,
        source: '4. změny rozvahových položek.pdf',
        explanation: 'Aktivní účty mají počáteční stav a přírůstky na MD, úbytky na D. Pasivní účty mají počáteční stav a přírůstky na D, úbytky na MD.',
      })),
    };
  }

  function buildBlock2() {
    const mode = pick(['zbozi', 'material', 'dhm']);
    if (mode === 'dhm') {
      const asset = pick(['obráběcí stroj', 'vysokozdvižný vozík', 'balicí linku', 'služební dodávku', 'traktor']);
      const price = randInt(120, 650, 10) * 1000;
      const transport = randInt(5, 25, 5) * 1000;
      const ownTransport = Math.random() < 0.5;
      const annualDep = Math.round((price + transport) / 5);
      return {
        kind: 'block',
        blockType: 'blok2',
        title: 'Blok 2 – Vícekrokový postup: pořízení a zařazení dlouhodobého majetku',
        instruction: 'Zaúčtujte navazující kroky ve tvaru MD / D (u výpočtu napište číslo bez Kč).',
        subquestions: [
          {
            letter: 'a',
            prompt: `Nákup majetku (${asset}) od dodavatele na fakturu za ${fmtNum(price)} Kč (přijatá faktura, neplátce DPH).`,
            type: 'entry',
            answer: 'Pořízení DHM / Dodavatelé',
            trapWhy: 'Pořízení přes kalkulační účet.',
            source: '10. dlouhodobý majetek.pdf',
            explanation: 'Při pořízení s vedlejšími náklady se cena účtuje na kalkulační účet Pořízení DHM.',
          },
          {
            letter: 'b',
            prompt: ownTransport
              ? `Zaúčtování dopravy majetku (${asset}) vlastní autodopravou ve výši ${fmtNum(transport)} Kč (vnitřní účetní doklad).`
              : `Přijatá faktura za dopravu majetku (${asset}) externím dopravcem ve výši ${fmtNum(transport)} Kč (přijatá faktura, neplátce DPH).`,
            type: 'entry',
            answer: ownTransport ? 'Pořízení DHM / Aktivace VP služeb' : 'Pořízení DHM / Dodavatelé',
            trapWhy: ownTransport ? 'Vlastní doprava = aktivace.' : 'Externí doprava = Dodavatelé.',
            source: '10. dlouhodobý majetek.pdf',
            explanation: 'Vedlejší náklady pořízení vstupují do Pořízení DHM; vlastní doprava se účtuje proti výnosovému účtu Aktivace VP služeb.',
          },
          {
            letter: 'c',
            prompt: `Zařazení majetku (${asset}) do užívání v podniku (vnitřní účetní doklad).`,
            type: 'entry',
            answer: 'HMV / Pořízení DHM',
            trapWhy: 'Zařazení vyprázdní Pořízení DHM.',
            source: '10. dlouhodobý majetek.pdf',
            explanation: 'Při zařazení se pořizovací cena převede z Pořízení DHM na majetkový účet HMV.',
          },
          {
            letter: 'd',
            prompt: `Určete pořizovací cenu, ve které byl majetek zařazen do užívání (${fmtNum(price)} Kč + ${fmtNum(transport)} Kč, bez mezer a bez Kč).`,
            type: 'number',
            answer: String(price + transport),
            trapWhy: 'Pořizovací cena = cena + doprava.',
            source: '10. dlouhodobý majetek.pdf',
            explanation: 'Pořizovací cena zahrnuje cenu pořízení a vedlejší náklady spojené s pořízením.',
          },
          {
            letter: 'e',
            prompt: `Zúčtování ročního účetního odpisu tohoto majetku ve výši ${fmtNum(annualDep)} Kč dle odpisového plánu (vnitřní účetní doklad).`,
            type: 'entry',
            answer: 'Odpisy / Oprávky k DHM',
            trapWhy: 'Odpis snižuje hodnotu přes oprávky.',
            source: '10. dlouhodobý majetek.pdf',
            explanation: 'Roční odpis je náklad (MD Odpisy) a kumuluje se na kontraaktivním účtu Oprávky k DHM.',
          },
        ],
      };
    }

    const isGoods = mode === 'zbozi';
    const item = isGoods
      ? pick(['zahradní nářadí', 'porcelánové sady', 'kancelářské židle', 'cyklistické helmy', 'elektrické konvice'])
      : pick(['smrkové řezivo', 'krmná směs', 'balicí fólie', 'ocelové profily', 'textilní metráž']);
    const price = randInt(120, 900, 20);
    const transport = randInt(10, 90, 10);
    const ownTransport = Math.random() < 0.5;
    const isCashTransport = !ownTransport && Math.random() < 0.5;

    return {
      kind: 'block',
      blockType: 'blok2',
      title: `Blok 2 – Vícekrokový postup: pořízení a vyskladnění ${isGoods ? 'zboží' : 'materiálu'} (způsob A)`,
      instruction: 'Zaúčtujte navazující kroky způsobem A ve tvaru MD / D (u výpočtu napište číslo bez Kč).',
      subquestions: [
        {
          letter: 'a',
          prompt: `Nákup ${isGoods ? 'zboží' : 'materiálu'} (${item}) na fakturu v ceně ${price} Kč (přijatá faktura, neplátce DPH).`,
          type: 'entry',
          answer: isGoods ? 'Pořízení zboží / Dodavatelé' : 'Pořízení materiálu / Dodavatelé',
          trapWhy: 'Způsob A jde přes Pořízení.',
          source: '11. nakoupené zásoby.pdf',
          explanation: 'Při způsobu A se nákup účtuje na kalkulační účet Pořízení.',
        },
        {
          letter: 'b',
          prompt: ownTransport
            ? `Doprava nakupovaného ${isGoods ? 'zboží' : 'materiálu'} vlastní autodopravou ${transport} Kč (vnitřní účetní doklad).`
            : isCashTransport
              ? `Doprava nakupovaného ${isGoods ? 'zboží' : 'materiálu'} placená v hotovosti ${transport} Kč (výdajový pokladní doklad, neplátce DPH).`
              : `Přijatá faktura za dopravu nakupovaného ${isGoods ? 'zboží' : 'materiálu'} externím dopravcem ${transport} Kč (přijatá faktura, neplátce DPH).`,
          type: 'entry',
          answer: `${isGoods ? 'Pořízení zboží' : 'Pořízení materiálu'} / ${ownTransport ? 'Aktivace VP služeb' : isCashTransport ? 'Pokladna' : 'Dodavatelé'}`,
          trapWhy: ownTransport ? 'Vlastní doprava = Aktivace.' : 'Doprava do pořizovací ceny.',
          source: '11. nakoupené zásoby.pdf',
          explanation: 'Doprava vstupuje do pořizovací ceny na MD účtu Pořízení.',
        },
        {
          letter: 'c',
          prompt: `Příjem nakoupeného ${isGoods ? 'zboží' : 'materiálu'} (${item}) na sklad (skladová příjemka).`,
          type: 'entry',
          answer: isGoods ? 'Zboží / Pořízení zboží' : 'Materiál / Pořízení materiálu',
          trapWhy: 'Příjem na sklad vyprázdní Pořízení.',
          source: '11. nakoupené zásoby.pdf',
          explanation: 'Převzetím na sklad se pořizovací cena převede na majetkový účet zásob.',
        },
        {
          letter: 'd',
          prompt: `Napište částku (pořizovací cenu), ve které se zásoby převzaly na sklad (${price} Kč + ${transport} Kč, bez Kč).`,
          type: 'number',
          answer: String(price + transport),
          trapWhy: 'Součet ceny a dopravy.',
          source: '11. nakoupené zásoby.pdf',
          explanation: 'Pořizovací cena = cena pořízení + vedlejší pořizovací náklady.',
        },
        {
          letter: 'e',
          prompt: isGoods
            ? `Vyskladnění ${item} ze skladu k prodeji – 1. krok prodeje (skladová výdejka).`
            : `Vyskladnění ${item} ze skladu do spotřeby ve výrobě (skladová výdejka).`,
          type: 'entry',
          answer: isGoods ? 'Prodané zboží / Zboží' : 'Spotřeba materiálu / Materiál',
          trapWhy: isGoods ? '1. krok prodeje = náklad.' : 'Spotřeba materiálu = náklad.',
          source: '11. nakoupené zásoby.pdf',
          explanation: isGoods ? 'Vyskladnění zboží k prodeji snižuje zásobu a tvoří náklad Prodané zboží.' : 'Vyskladnění materiálu do spotřeby tvoří náklad Spotřeba materiálu.',
        },
      ],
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
        trapWhy: 'Teoretické pravidlo z databanky.',
        source: q.source,
        explanation: `Ověřte v okruhu "${q.source}".`,
      })),
    };
  }

  function generateDynamicEntries() {
    const items = [];
    const vatFlag = () => Math.random() < 0.5;
    const goodsItem = pick(['sportovní obuv', 'kuchyňské nože', 'kancelářské potřeby', 'zahradní hadice']);
    const matItem = pick(['motorová nafta', 'krmná směs', 'balicí papír', 'technický líh']);
    const dhmItem = pick(['služební automobil', 'vysokozdvižný vozík', 'tiskařský lis', 'traktor']);
    const serviceItem = pick(['právní poradenství', 'oprava strojního parku', 'vedení účetnictví', 'telekomunikační služby']);

    // 1. Purchase of goods/material (Plátce DPH vs Neplátce DPH, přímo na majetkový účet)
    const isVat1 = vatFlag();
    items.push({
      id: `dyn-e1-${Math.random()}`,
      type: 'open',
      category: 'entry',
      source: isVat1 ? '9. účtování DPH.pdf' : '5. nepůsobivé operace.pdf',
      prompt: `Nákup materiálu (${matItem}) od dodavatele na fakturu – přímo na majetkový účet bez souvisejících výdajů (přijatá faktura, ${isVat1 ? 'plátce DPH' : 'neplátce DPH'}).`,
      answer: isVat1 ? 'Materiál, DPH / Dodavatelé' : 'Materiál / Dodavatelé',
      trapWhy: isVat1 ? 'U plátce DPH na MD jako druhé.' : 'Neplátce o DPH neúčtuje.',
    });

    // 2. Purchase of DHM directly to asset account (plátce vs neplátce)
    const isVat2 = vatFlag();
    const price2 = randInt(250, 950, 50) * 1000;
    items.push({
      id: `dyn-e2-${Math.random()}`,
      type: 'open',
      category: 'entry',
      source: isVat2 ? '9. účtování DPH.pdf' : '10. dlouhodobý majetek.pdf',
      prompt: `Nákup majetku (${dhmItem}) za ${fmtNum(price2)} Kč od dodavatele na fakturu – účtováno přímo na majetkový účet bez souvisejících výdajů (přijatá faktura, ${isVat2 ? 'plátce DPH' : 'neplátce DPH'}).`,
      answer: isVat2 ? 'HMV, DPH / Dodavatelé' : 'HMV / Dodavatelé',
      trapWhy: isVat2 ? 'DPH vždy druhé za čárkou.' : 'Přímo na HMV bez Pořízení.',
    });

    // 3. Sale 2. krok prodeje (faktura vs hotově, plátce vs neplátce)
    const isVat3 = vatFlag();
    const isCash3 = Math.random() < 0.5;
    items.push({
      id: `dyn-e3-${Math.random()}`,
      type: 'open',
      category: 'entry',
      source: isVat3 ? '9. účtování DPH.pdf' : '6. působivé operace.pdf',
      prompt: `Prodej zboží (${goodsItem}) zákazníkovi – 2. krok prodeje (${isCash3 ? 'příjmový pokladní doklad' : 'vystavená faktura'}, ${isVat3 ? 'plátce DPH' : 'neplátce DPH'}).`,
      answer: `${isCash3 ? 'Pokladna' : 'Odběratelé'} / Tržby za zboží${isVat3 ? ', DPH' : ''}`,
      trapWhy: isVat3 ? 'DPH na výstupu na D druhé.' : '2. krok zachycuje tržbu.',
    });

    // 4. Service invoice received (plátce vs neplátce)
    const isVat4 = vatFlag();
    const isRepair = serviceItem === 'oprava strojního parku';
    items.push({
      id: `dyn-e4-${Math.random()}`,
      type: 'open',
      category: 'entry',
      source: isVat4 ? '9. účtování DPH.pdf' : '6. působivé operace.pdf',
      prompt: `Přijatá faktura od dodavatele za poskytnutou službu (${serviceItem}) (${isVat4 ? 'plátce DPH' : 'neplátce DPH'}).`,
      answer: `${isRepair ? 'Opravy a udržování' : 'Ostatní služby'}${isVat4 ? ', DPH' : ''} / Dodavatelé`,
      trapWhy: isRepair ? 'Oprava jde na Opravy a udržování.' : 'Služby na Ostatní služby.',
    });

    // 5. Způsob B purchase
    const isMat5 = Math.random() < 0.5;
    items.push({
      id: `dyn-e5-${Math.random()}`,
      type: 'open',
      category: 'entry',
      source: '11. nakoupené zásoby.pdf',
      prompt: `Nákup ${isMat5 ? `materiálu (${matItem})` : `zboží (${goodsItem})`} na fakturu způsobem B (přijatá faktura, neplátce DPH).`,
      answer: isMat5 ? 'Spotřeba materiálu / Dodavatelé' : 'Prodané zboží / Dodavatelé',
      trapWhy: 'Způsob B účtuje rovnou do nákladů.',
    });

    return items;
  }

  function generateDynamicCalcs() {
    const calcs = [];

    // 1. Rozvaha – dopočet základního kapitálu
    const dhm = randInt(400, 1200, 100) * 1000;
    const mat = randInt(100, 350, 50) * 1000;
    const bu = randInt(50, 200, 10) * 1000;
    const poh = randInt(20, 120, 10) * 1000;
    const sumA = dhm + mat + bu + poh;
    const isProfit = Math.random() < 0.5;
    const vh = (isProfit ? 1 : -1) * randInt(40, 120, 20) * 1000;
    const dod = randInt(30, 150, 10) * 1000;
    const uver = randInt(100, 400, 50) * 1000;
    const zk = sumA - (vh + dod + uver);
    calcs.push({
      id: `dyn-c1-${Math.random()}`,
      type: 'open',
      category: 'calc',
      source: '3. rozvaha, rozvahové položky.pdf',
      prompt: 'Dopočítejte hodnotu položky Základní kapitál v následující rozvaze (uveďte prosté číslo bez mezer a bez zkratky Kč; např.: 200000).',
      table: {
        headers: ['Položky aktiv', 'Kč', 'Položky pasiv', 'Kč'],
        rows: [
          ['DHM', fmtNum(dhm), 'Základní kapitál', '???'],
          ['Materiál', fmtNum(mat), `Výsledek hospodaření - ${isProfit ? 'zisk' : 'ztráta'}`, `${vh > 0 ? '+ ' : '- '}${fmtNum(Math.abs(vh))}`],
          ['Běžný účet', fmtNum(bu), 'Závazky vůči dodavatelům', fmtNum(dod)],
          ['Pohledávky za odběrateli', fmtNum(poh), 'Bankovní úvěr', fmtNum(uver)],
          ['Součet', '', 'Součet', ''],
        ],
      },
      answer: String(zk),
      trapWhy: isProfit ? 'Zisk snižuje nutný ZK.' : 'Ztráta zvyšuje nutný ZK.',
    });

    // 2. Výpočet DPH (základní 21 % nebo snížená 12 %)
    const isReduced = Math.random() < 0.5;
    const rate = isReduced ? 0.12 : 0.21;
    const base = randInt(12, 48, 1) * 1000 + 500;
    const dph = Math.round(base * rate);
    const total = base + dph;
    calcs.push({
      id: `dyn-c2-${Math.random()}`,
      type: 'open',
      category: 'calc',
      source: '9. účtování DPH.pdf',
      prompt: `Firma je plátce DPH. Vystavuje fakturu odběrateli za prodej zboží se základem daně ${fmtNum(base)} Kč. Vypočítejte DPH ${isReduced ? 've snížené sazbě (12 %)' : 'v základní sazbě (21 %)'} a částku celkem (s mezerou mezi tisíci, formát: DPH: X Kč, celkem: Y Kč).`,
      answer: `DPH: ${fmtNum(dph)} Kč, celkem: ${fmtNum(total)} Kč`,
      trapWhy: isReduced ? 'Snížená sazba je 12 %.' : 'Základní sazba je 21 %.',
    });

    // 3. Konečný stav účtu a strana zůstatku
    const isAsset = Math.random() < 0.5;
    if (isAsset) {
      const ps = randInt(300, 900, 100);
      const plus = randInt(100, 400, 50);
      const minus = randInt(100, 350, 50);
      const ks = ps + plus - minus;
      calcs.push({
        id: `dyn-c3-${Math.random()}`,
        type: 'open',
        category: 'calc',
        source: '7. účetní závěrka, uzávěrka.pdf',
        prompt: `Určete konečný stav na účtu Materiál na skladě a stranu zůstatku (tvar: částka Kč, MD nebo D), jestliže: počáteční stav činil ${ps} Kč, na sklad byl nakoupen materiál za ${plus} Kč, spotřeba materiálu během roku činila ${minus} Kč.`,
        answer: `${ks} Kč, MD`,
        trapWhy: 'Materiál je aktivum (zůstatek MD).',
      });
    } else {
      const ps = randInt(40, 90, 10) * 1000;
      const minus = randInt(10, 30, 5) * 1000;
      const plus = randInt(15, 45, 5) * 1000;
      const ks = ps - minus + plus;
      calcs.push({
        id: `dyn-c3-${Math.random()}`,
        type: 'open',
        category: 'calc',
        source: '7. účetní závěrka, uzávěrka.pdf',
        prompt: `Určete konečný stav na účtu Úvěr a stranu zůstatku (tvar: částka s mezerou mezi tisíci Kč, MD nebo D), jestliže: počáteční stav činil ${fmtNum(ps)} Kč, splaceno ${fmtNum(minus)} Kč, přijat nový úvěr ve výši ${fmtNum(plus)} Kč.`,
        answer: `${fmtNum(ks)} Kč, D`,
        trapWhy: 'Úvěr je pasivum (zůstatek D).',
      });
    }

    return calcs;
  }

  function pickRemainingItems(allQuestions, count = 22) {
    const nonBlock = allQuestions.filter((q) => !q.blockGroup || q.blockGroup === 'blok3');
    const staticEntries = shuffle(nonBlock.filter((q) => q.category === 'entry'));
    const classifications = shuffle(nonBlock.filter((q) => q.category === 'classification'));
    const theories = shuffle(nonBlock.filter((q) => q.category === 'theory' && q.blockGroup !== 'blok3'));
    const block3Unused = shuffle(nonBlock.filter((q) => q.blockGroup === 'blok3'));

    const dynEntries = generateDynamicEntries();
    const dynCalcs = generateDynamicCalcs();

    // ~60% procedural/entry (13) and ~40% theory/calc (9) for default 22
    const targetProc = Math.round(count * 0.6);
    const targetTheoryCalc = count - targetProc;

    const procPool = shuffle([
      ...dynEntries,
      ...staticEntries.slice(0, Math.max(0, targetProc - dynEntries.length - 2)),
      ...classifications.slice(0, 2),
    ]).slice(0, targetProc);

    const tcPool = shuffle([
      ...dynCalcs,
      ...theories,
      ...block3Unused,
    ]).slice(0, targetTheoryCalc);

    return shuffle([...procPool, ...tcPool]).map((q) => ({
      kind: 'single',
      question: q,
    }));
  }

  function generateSharpTest(subjects, options = {}) {
    const totalItems = Math.max(10, Math.min(35, Number(options.totalItems) || 25));
    const summary = subjects.find((s) => s.id === '15-souhrn-ekopod')
      || subjects.find((s) => s.isSummary)
      || { questions: subjects.flatMap((s) => s.questions || []) };
    const allQuestions = summary.questions || [];
    const blockPositions = pickBlockPositions(totalItems);
    const blocks = [buildBlock1(), buildBlock2(), buildBlock3(allQuestions)];
    const singles = pickRemainingItems(allQuestions, totalItems - 3);

    const items = [];
    let blockIdx = 0;
    let singleIdx = 0;
    for (let pos = 1; pos <= totalItems; pos += 1) {
      if (blockPositions.includes(pos)) {
        items.push({ number: pos, ...blocks[blockIdx++] });
      } else {
        items.push({ number: pos, ...singles[singleIdx++] });
      }
    }
    return {
      createdAt: new Date().toISOString(),
      totalItems,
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
    const user = String(userRaw ?? '').trim();
    const expected = String(expectedRaw ?? '').trim();
    if (!user) return { ok: false, formalWarning: 'Nevyplněno.' };
    if (user === expected) return { ok: true, formalWarning: '' };

    const canonicalUser = stripDiacritics(user.toLowerCase())
      .replace(/\s*\/\s*/g, ' / ')
      .replace(/\s*,\s*/g, ', ');
    const canonicalExpected = stripDiacritics(expected.toLowerCase())
      .replace(/\s*\/\s*/g, ' / ')
      .replace(/\s*,\s*/g, ', ');

    if (canonicalUser === canonicalExpected) {
      const warnings = [];
      if (/[^\s]\/|\/[^\s]/.test(user)) warnings.push('mezera před/za lomítkem (`MD / D`)');
      if (/\s{2,}/.test(user)) warnings.push('přebytečné mezery');
      if (user.toLowerCase() === expected.toLowerCase() && user !== expected) warnings.push('velikost písmen');
      if (stripDiacritics(user.toLowerCase()) === stripDiacritics(expected.toLowerCase()) && user.toLowerCase() !== expected.toLowerCase()) {
        warnings.push('diakritika');
      }
      return {
        ok: false,
        formalWarning: `Neuznáno (Moodle porovnává text na znak přesně): ${warnings.join(', ') || 'odlišný zápis'}.`,
      };
    }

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
        explanation: ok ? '' : (q.trapWhy || `Správná volba vychází z pravidel okruhu "${q.source}".`),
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
        explanation: ok ? '' : 'U více správných možností je nutné označit všechny správné a žádnou chybnou.',
      };
    }
    const userRaw = String(formValues[key] ?? '').trim();
    const expectedRaw = String(q.answer ?? '').trim();
    if (q.category === 'entry') {
      const res = evaluateEntryAnswer(userRaw, expectedRaw);
      return {
        ok: res.ok,
        userText: userRaw || 'Nevyplněno',
        expectedText: expectedRaw,
        formalWarning: res.formalWarning,
        explanation: res.ok ? '' : (q.trapWhy || `Předpis "${expectedRaw}" vyjadřuje stranu Má dáti (MD) a stranu Dal (D).`),
      };
    }
    if (q.category === 'calc') {
      const ok = userRaw === expectedRaw;
      return {
        ok,
        userText: userRaw || 'Nevyplněno',
        expectedText: expectedRaw,
        formalWarning: !ok && userRaw.replace(/\s+/g, '') === expectedRaw.replace(/\s+/g, '')
          ? 'Neuznáno (Moodle porovnává text na znak přesně): zkontrolujte mezery nebo jednotky.'
          : '',
        explanation: ok ? '' : (q.trapWhy || `Zkontrolujte postup výpočtu (${q.source}).`),
      };
    }
    const ok = userRaw === expectedRaw;
    return {
      ok,
      userText: userRaw || 'Nevyplněno',
      expectedText: expectedRaw,
      formalWarning: !ok && stripDiacritics(userRaw.toLowerCase()) === stripDiacritics(expectedRaw.toLowerCase())
        ? 'Neuznáno (Moodle porovnává text na znak přesně): zkontrolujte velikost písmen a diakritiku.'
        : '',
      explanation: ok ? '' : `Rozvahová položka patří mezi ${expectedRaw === 'aktivum' ? 'aktiva (majetek)' : 'pasiva (zdroje financování)'}.`,
    };
  }

  function testToMarkdown(test) {
    const lines = [
      '# Ostrý zápočtový test – Ekopod',
      '',
      `Položek: ${test.totalItems} | Pozice bloků: ${test.blockPositions.join(', ')}`,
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
          lines.push(`- **${sub.letter})** ${sub.answer}${sub.trapWhy ? ` _(${sub.trapWhy})_` : ''}`);
        });
        lines.push('');
      }
    });
    lines.push('| # | Odpověď | Proč |', '|---|---|---|');
    test.items.forEach((item) => {
      if (item.kind === 'single') {
        const q = item.question;
        const ans = q.options?.length
          ? q.options.filter((o) => o.correct).map((o) => o.text).join(', ')
          : q.answer;
        lines.push(`| ${item.number} | ${ans} | ${q.trapWhy || ''} |`);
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
            const userRaw = String(formValues[name] ?? '').trim();
            const expectedRaw = String(sub.answer ?? '').trim();
            let ok = false;
            let formalWarning = '';
            if (sub.type === 'boolean') {
              ok = userRaw === expectedRaw;
            } else if (sub.type === 'entry') {
              const res = evaluateEntryAnswer(userRaw, expectedRaw);
              ok = res.ok;
              formalWarning = res.formalWarning;
            } else {
              ok = userRaw === expectedRaw;
              if (!ok && userRaw.replace(/\s+/g, '') === expectedRaw.replace(/\s+/g, '')) {
                formalWarning = 'Neuznáno (Moodle porovnává text na znak přesně): zkontrolujte mezery.';
              }
            }
            if (ok) earned += 1;
            return {
              letter: sub.letter,
              ok,
              userText: userRaw || 'Nevyplněno',
              expectedText: sub.answer,
              formalWarning,
              explanation: ok ? (sub.trapWhy || '') : `${sub.trapWhy ? `${sub.trapWhy} ` : ''}${sub.explanation}`,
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
                <span class="badge">Položka ${item.number} / ${currentTest.totalItems} · BLOK</span>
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

        const tableHtml = q.table?.rows?.length
          ? `<div class="balance-table-wrap"><table class="balance-table"><thead><tr>${q.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${q.table.rows.map((row) => `<tr class="${String(row[0] || '').toLowerCase() === 'součet' ? 'is-total' : ''}">${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
          : '';

        return `
          <article class="sharp-item">
            <div class="sharp-item-head">
              <span class="badge">Položka ${item.number} / ${currentTest.totalItems}</span>
              <span class="muted">${escapeHtml(q.source)}</span>
            </div>
            <p class="sharp-prompt">${highlightDecisiveTerms(q.prompt)}</p>
            ${tableHtml}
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
              <p class="eyebrow">Moodle simulace · ${currentTest.totalItems} položek · 3 bloky po 5 podotázkách</p>
              <h2>Ostrý zápočtový test</h2>
              <p class="muted">Pozice bloků (náhodné, nesousedící): ${currentTest.blockPositions.join(', ')}. Každé vygenerování obmění čísla, předměty, varianty DPH/způsobů i chytáky.</p>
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
