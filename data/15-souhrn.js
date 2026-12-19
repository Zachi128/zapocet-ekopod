window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
(function () {
  const topicSubjects = window.EXAM_SUBJECTS.slice();
  const allQuestions = topicSubjects.flatMap((subject) => subject.questions || []);

  window.EXAM_SUBJECTS.push({
    id: '15-souhrn-ekopod',
    name: 'Souhrnný okruh – Ekopod (všech 14 PDF)',
    description: 'Kompletní databanka všech 14 okruhů dohromady pro souhrnné procvičování před zápočtem.',
    isSummary: true,
    sets: [
      { id: 'all', label: 'Vše', types: ['choice', 'multi', 'open'] },
      { id: 'choice', label: 'Jedna správná / ANO-NE', types: ['choice'] },
      { id: 'multi', label: 'Více správných', types: ['multi'] },
      { id: 'open', label: 'Předpisy a výpočty', types: ['open'] },
    ],
    sources: topicSubjects.flatMap((subject) => subject.sources || []),
    questions: allQuestions,
  });
})();
