window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
(function () {
  const topicSubjects = window.EXAM_SUBJECTS.filter((subject) => !subject.isSummary);
  const theoryQuestions = topicSubjects
    .flatMap((subject) => subject.questions || [])
    .filter((question) => question.type === 'choice' || question.type === 'multi')
    .map((question) => {
      let subtype = 'single';
      if (question.type === 'multi') {
        subtype = 'multi';
      } else {
        const optionTexts = new Set((question.options || []).map((opt) => String(opt.text || '').trim().toLowerCase()));
        if (optionTexts.has('pravda') && optionTexts.has('nepravda')) {
          subtype = 'boolean';
        }
      }
      return {
        ...question,
        subtype,
      };
    });

  window.EXAM_SUBJECTS.push({
    id: '16-souhrn-teorie',
    name: 'Souhrn teorie – Pravda/Nepravda & výběr',
    description: 'Veškerá teorie ze všech 14 PDF bez účtovacích předpisů (Pravda/Nepravda, single choice a multiple choice).',
    isSummary: true,
    sets: [
      { id: 'all', label: 'Vše', types: ['choice', 'multi'] },
      { id: 'boolean', label: 'Pravda / Nepravda', types: ['choice'], subtype: 'boolean' },
      { id: 'single', label: 'Single choice', types: ['choice'], subtype: 'single' },
      { id: 'multi', label: 'Multiple choice', types: ['multi'], subtype: 'multi' },
    ],
    sources: topicSubjects.flatMap((subject) => subject.sources || []),
    questions: theoryQuestions,
  });
})();
