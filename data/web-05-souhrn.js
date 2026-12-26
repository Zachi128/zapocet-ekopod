window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
(function () {
  const webSubjects = window.EXAM_SUBJECTS.filter(
    (subject) => subject.subjectGroup === 'web-design' && !subject.isSummary,
  );
  const allWebQuestions = webSubjects.flatMap((subject) => subject.questions || []);

  window.EXAM_SUBJECTS.push({
    id: 'web-05-souhrn',
    subjectGroup: 'web-design',
    name: 'Souhrnný okruh – Web design (všechna 4 PDF)',
    description: 'Kompletní databanka všech 4 okruhů z Web designu dohromady.',
    isSummary: true,
    sets: [
      { id: 'all', label: 'Vše', types: ['choice', 'multi', 'open'] },
      { id: 'choice', label: 'Jedna správná', types: ['choice'] },
      { id: 'multi', label: 'Více správných', types: ['multi'] },
      { id: 'open', label: 'Otevřené', types: ['open'] },
    ],
    sources: webSubjects.flatMap((subject) => subject.sources || []),
    questions: allWebQuestions,
  });
})();
