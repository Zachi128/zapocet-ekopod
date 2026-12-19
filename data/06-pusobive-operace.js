window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
window.EXAM_SUBJECTS.push({
  id: '06-pusobive-operace',
  name: '6. Působivé operace',
  description: 'Účtování výsledkových (působivých) operací ve tvaru MD / D (14 úloh ze 6. PDF).',
  sets: [
    { id: 'all', label: 'Vše', types: ['open'] },
    { id: 'open', label: 'Předpisy MD / D', types: ['open'] },
  ],
  sources: [{ file: '6. působivé operace.pdf', type: 'open', count: 14 }],
  questions: [
    { id: 'pop-01', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Podnik nakoupil porcelánové jídelní soupravy za účelem dalšího prodeje v nezměněné podobě od výrobce na fakturu.', answer: 'Zboží / Dodavatelé' },
    { id: 'pop-02', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Podnik vyskladňuje nakoupené porcelánové jídelní soupravy k prodeji odběrateli - [1. krok prodeje]; (skladová výdejka).', answer: 'Prodané zboží / Zboží' },
    { id: 'pop-03', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Podnik fakturuje odběrateli za odebrané porcelánové jídelní soupravy (zboží) - [2. krok prodeje]; (vystavená faktura).', answer: 'Odběratelé / Tržby za zboží' },
    { id: 'pop-04', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Účetní jednotka nakupuje motorovou naftu k okamžité spotřebě za hotové (výdajový pokladní doklad).', answer: 'Spotřeba materiálu / Pokladna' },
    { id: 'pop-05', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Podnik nakoupil zahradní nářadí za účelem dalšího prodeje v nezměněné podobě od výrobce za hotové (výdajový pokladní doklad).', answer: 'Zboží / Pokladna' },
    { id: 'pop-06', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Podnik vyskladňuje nakoupené zahradní nářadí k prodeji [1. krok prodeje]; (skladová výdejka).', answer: 'Prodané zboží / Zboží' },
    { id: 'pop-07', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Podnik prodává zahradní nářadí (zboží) odběrateli za hotové [2. krok prodeje]; (příjmový pokladní doklad).', answer: 'Pokladna / Tržby za zboží' },
    { id: 'pop-08', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Přijatá úhrada od odběratele za jídelní soupravy (výpis z běžného účtu).', answer: 'Běžný účet / Odběratelé' },
    { id: 'pop-09', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Přijatá faktura od advokátní kanceláře za poskytnuté právní služby.', answer: 'Ostatní služby / Dodavatelé' },
    { id: 'pop-10', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Úhrada přijaté faktury od advokátní kanceláře z běžného účtu (výpis z běžného účtu).', answer: 'Dodavatelé / Běžný účet' },
    { id: 'pop-11', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Přijatá faktura za spotřebu energie v daném fakturačním období od energetických závodů.', answer: 'Spotřeba energie / Dodavatelé' },
    { id: 'pop-12', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Přijatá faktura za vyúčtování telekomunikačních poplatků v daném fakturačním období od smluvního poskytovatele.', answer: 'Ostatní služby / Dodavatelé' },
    { id: 'pop-13', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Podnikatel - fyzická osoba, která vede účetnictví podvojnou metodou, si vybral pro svou osobní potřebu peněžní prostředky z běžného účtu podniku (výpis z běžného účtu).', answer: 'ÚIP / Běžný účet' },
    { id: 'pop-14', type: 'open', category: 'entry', source: '6. působivé operace.pdf', prompt: 'Podnikatel - fyzická osoba, která vede účetnictví podvojnou metodou, vložil do své firmy nový služební automobil (VÚD).', answer: 'HMV / ÚIP' },
  ],
});
