window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
window.EXAM_SUBJECTS.push({
  id: '05-nepusobive-operace',
  name: '5. Nepůsobivé operace',
  description: 'Účtování rozvahových (nepůsobivých) operací ve tvaru MD / D (16 úloh z 5. PDF).',
  sets: [
    { id: 'all', label: 'Vše', types: ['open'] },
    { id: 'open', label: 'Předpisy MD / D', types: ['open'] },
  ],
  sources: [{ file: '5. nepůsobivé operace.pdf', type: 'open', count: 16 }],
  questions: [
    { id: 'nop-01', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Nákup dálničních známek za hotové (výdajový pokladní doklad). Pozn.: Dálniční známky nebyly vydány do spotřeby.', answer: 'Ceniny / Pokladna' },
    { id: 'nop-02', type: 'open', category: 'entry', source: '5. nepůsobive-operace.pdf', prompt: 'Účetní jednotce byl bankou poskytnut bankovní úvěr na 3 roky. Poskytnuté finanční prostředky byly poukázány na běžný účet (výpis z běžného účtu, výpis z úvěrového účtu).', answer: 'Běžný účet / Dlouhodobé úvěry' },
    { id: 'nop-03', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Zaměstnanci byla z pokladny vyplacena záloha na drobné výdaje (výdajový pokladní doklad).', answer: 'Pohledávky za zaměstnanci / Pokladna' },
    { id: 'nop-04', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Z běžného účtu byla uhrazena splátka dlouhodobého úvěru dle úvěrové smlouvy (výpis z běžného účtu).', answer: 'Dlouhodobé úvěry / Běžný účet' },
    { id: 'nop-05', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Zaměstnanec vrací nepoužitou zálohu na služební cestu do pokladny (příjmový pokladní doklad).', answer: 'Pokladna / Pohledávky za zaměstnanci' },
    { id: 'nop-06', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Účetní jednotka nakupuje podnikový software od dodavatele v hodnotě 300 000,- Kč - nejsou související výdaje - účtováno přímo na majetkový účet (přijatá faktura).', answer: 'Software / Dodavatelé' },
    { id: 'nop-07', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Dle výpisu z běžného účtu podnik hradí dlužné mzdy zaměstnancům (výpis z běžného účtu).', answer: 'Zaměstnanci / Běžný účet' },
    { id: 'nop-08', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Výběr peněžních prostředků z běžného účtu do pokladny (výpis z běžného účtu, příjmový pokladní doklad). Pozn.: K dispozici jsou oba potřebné doklady.', answer: 'Pokladna / Běžný účet' },
    { id: 'nop-09', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Podnik nakoupil materiál na výrobu sportovní obuvi od dodavatele - účtováno přímo na majetkový účet (přijatá faktura).', answer: 'Materiál / Dodavatelé' },
    { id: 'nop-10', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Zaměstnanci byla z pokladny vyplacena záloha na výdaje spojené se služební cestou (výdajový pokladní doklad).', answer: 'Pohledávky za zaměstnanci / Pokladna' },
    { id: 'nop-11', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Účetní jednotka nakoupila od dodavatele dodávkový vůz v ocenění 800 000,- Kč - účtováno bez souvisejících výdajů přímo na majetkový účet (přijatá faktura).', answer: 'HMV / Dodavatelé' },
    { id: 'nop-12', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Úhrada závazku vůči dodavateli za nakoupený dodávkový automobil z běžného účtu (výpis z běžného účtu).', answer: 'Dodavatelé / Běžný účet' },
    { id: 'nop-13', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Přijatá úhrada od odběratelů na běžný účet podniku (výpis z běžného účtu).', answer: 'Běžný účet / Odběratelé' },
    { id: 'nop-14', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Dle výpisu z běžného účtu podnik hradí dodavatelům fakturu za poskytnuté služby (výpis z běžného účtu).', answer: 'Dodavatelé / Běžný účet' },
    { id: 'nop-15', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Účetní jednotka nakupuje mladá zvířata na výkrm od dodavatele za hotové (výdajový pokladní doklad).', answer: 'Zvířata / Pokladna' },
    { id: 'nop-16', type: 'open', category: 'entry', source: '5. nepůsobivé operace.pdf', prompt: 'Účetní jednotka nakupuje zboží od dodavatele za hotové - účtováno přímo na majetkový účet (výdajový pokladní doklad).', answer: 'Zboží / Pokladna' },
  ],
});
