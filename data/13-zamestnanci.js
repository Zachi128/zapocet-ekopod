window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
window.EXAM_SUBJECTS.push({
  "id": "13-zamestnanci",
  "name": "13. Zaměstnanci",
  "description": "Účtování mezd, pojistného, daní ze závislé činnosti a výpočet čisté mzdy (27 úloh z 13. PDF).",
  "sets": [
    {
      "id": "all",
      "label": "Vše",
      "types": [
        "choice",
        "open"
      ]
    },
    {
      "id": "choice",
      "label": "Pravda / Nepravda",
      "types": [
        "choice"
      ]
    },
    {
      "id": "open",
      "label": "Předpisy a výpočty",
      "types": [
        "open"
      ]
    }
  ],
  "sources": [
    {
      "file": "13. zaměstnanci.pdf",
      "type": "mixed",
      "count": 27
    }
  ],
  "questions": [
    {
      "id": "zam-01",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "K účtu Ostatní přímé daně se v praxi vede podrobná syntetická evidence.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": false
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": true
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-02",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Na straně MÁ DÁTI účtu Zaměstnanci jsou evidovány přírůstky ve formě nároků zaměstnanců na hrubé mzdy.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": false
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": true
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-03",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Pracovní smlouva je účetním dokladem, na základě kterého je účtováno o nárocích zaměstnanců na hrubé mzdy.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": false
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": true
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-04",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Účet Pohledávky za zaměstnanci je účet aktivní, na kterém je možné účtovat například v souvislosti s vyúčtováním pracovní cesty.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": true
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": false
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-05",
      "type": "open",
      "category": "calc",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Hrubá mzda zaměstnance činí 24.000 Kč. Zaměstnanec uplatňuje pouze slevu na poplatníka ve výši 2.570 Kč a na jedno vyživované dítě ve výši 1.267 Kč. (Zákonné sociální a zdravotní pojištění zaměstnavatele je 33,8 %, zaměstnance 4,5 % ZP a 7,1 % SZ). Vypočítejte (bez mezer): a) ZP zaměstnance, b) SZ zaměstnance, c) ZP+SZ zaměstnavatele, d) daň z příjmu, e) doplatek mzdy.",
      "answer": "a) 1080 Kč, b) 1704 Kč, c) 8112 Kč, d) -237 Kč (daňový bonus), e) 21453 Kč"
    },
    {
      "id": "zam-06",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Zúčtování s institucemi sociálního a zdravotního pojištění je účet aktivní, na kterém jsou evidovány odvody a platby odvodů z titulu sociálního zabezpečení a zdravotního pojištění zaměstnanců.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": false
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": true
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-07",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Zúčtování s institucemi sociálního a zdravotního pojištění je účet pasivní, na kterém jsou evidovány odvody a platby odvodů z titulu dlužného sociálního zabezpečení, zdravotního pojištění.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": true
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": false
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-08",
      "type": "open",
      "category": "calc",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Hrubá mzda zaměstnance činí 20.000 Kč. Zaměstnanec nemá žádné vyživované dítě a uplatňuje pouze slevu na poplatníka ve výši 2.570 Kč. (Zákonné SZ a ZP zaměstnavatele je 33,8 %, zaměstnance 4,5 % ZP a 7,1 % SZ). Vypočítejte (bez mezer): a) ZP zaměstnance, b) SZ zaměstnance, c) ZP+SZ zaměstnavatele, d) záloha na daň, e) doplatek mzdy.",
      "answer": "a) 900 Kč, b) 1420 Kč, c) 6760 Kč, d) 430 Kč, e) 17250 Kč"
    },
    {
      "id": "zam-09",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Částky zdravotního pojištění a sociálního zabezpečení placené zaměstnavatelem za své zaměstnance jsou pro účetní jednotku nákladem evidovaným na účtu Mzdové náklady.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": false
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": true
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-10",
      "type": "open",
      "category": "entry",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Srážka na dobrovolné spoření zaměstnanců ze mzdy (ZVL).",
      "answer": "Zaměstnanci / Jiné závazky"
    },
    {
      "id": "zam-11",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Na straně DAL účtu Zaměstnanci jsou evidovány přírůstky ve formě nároků zaměstnanců na hrubé mzdy.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": true
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": false
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-12",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Účet Jiné závazky se v souvislosti s výplatou mzdy (platu) využívá v případě, když je zaměstnanci na základě dohody sraženo ze mzdy (platu) spoření, pojištění nebo jiné obdobné platby.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": true
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": false
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-13",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Na účtu Ostatní daně a poplatky je evidována dlužná daň z příjmů ze závislé činnosti.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": false
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": true
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-14",
      "type": "open",
      "category": "entry",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Zaúčtujte účtovací předpis MD / D: Úhrada sociálního a zdravotního pojištění příslušným pojišťovnám (Výpis BÚ).",
      "answer": "Zúčtování s ISZ pojištění / Běžný účet"
    },
    {
      "id": "zam-15",
      "type": "open",
      "category": "entry",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Předpis odvodu sociálního a zdravotního pojištění hrazeného zaměstnavatelem za své zaměstnance - 33,8 % (ZVL).",
      "answer": "Zákonné SZ pojištění / Zúčtování s ISZ pojištění"
    },
    {
      "id": "zam-16",
      "type": "open",
      "category": "entry",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Zaúčtujte účtovací předpis MD / D: Úhrada stržených daní z mezd zaměstnanců místně příslušnému finančnímu úřadu (Výpis BÚ).",
      "answer": "Ostatní přímé daně / Běžný účet"
    },
    {
      "id": "zam-17",
      "type": "open",
      "category": "entry",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Srážka ze mzdy zaměstnanců na sociální a zdravotní pojištění - 11,6 % (ZVL).",
      "answer": "Zaměstnanci / Zúčtování s ISZ pojištění"
    },
    {
      "id": "zam-18",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "K účtu Zúčtování s institucemi SZ pojištění se v praxi vede podrobná analytická evidence.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": true
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": false
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-19",
      "type": "open",
      "category": "entry",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Zúčtování nároku zaměstnanců na hrubé mzdy dle zúčtovací a výplatní listiny (ZVL).",
      "answer": "Mzdové náklady / Zaměstnanci"
    },
    {
      "id": "zam-20",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Závazky vůči zaměstnancům z titulu nevyplacené mzdy se zachycují na pasivním účtu Ostatní závazky vůči zaměstnancům.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": false
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": true
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-21",
      "type": "open",
      "category": "entry",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Srážka vypočtené zálohy na daň z příjmu zaměstnanců ze závislé činnosti (ZVL).",
      "answer": "Zaměstnanci / Ostatní přímé daně"
    },
    {
      "id": "zam-22",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Závazky vůči zaměstnancům z titulu nevyplacené mzdy se zachycují na aktivním účtu Zaměstnanci.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": false
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": true
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-23",
      "type": "open",
      "category": "entry",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Výplata doplatku čisté mzdy zaměstnancům z běžného účtu (Výpis z BÚ).",
      "answer": "Zaměstnanci / Běžný účet"
    },
    {
      "id": "zam-24",
      "type": "open",
      "category": "entry",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Výplata zálohy na mzdu zaměstnance v hotovosti z pokladny (VPD).",
      "answer": "Zaměstnanci / Pokladna"
    },
    {
      "id": "zam-25",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Nárok na hrubé mzdy (platy) je účtován na základě zúčtovacích a výplatních listin.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": true
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": false
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-26",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Doplatek mzdy (platu) je zaměstnanci vypočten z hrubé mzdy snížené o: odvody zdravotního pojištění, odvody sociálního zabezpečení, daň z příjmů ze závislé činnosti a jiné dobrovolné odvody.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": true
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": false
        }
      ],
      "preserveOrder": true
    },
    {
      "id": "zam-27",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "13. zaměstnanci.pdf",
      "prompt": "Na účtu Daň z příjmu je evidována dlužná daň z příjmů ze závislé činnosti.",
      "options": [
        {
          "key": "a",
          "text": "Pravda",
          "correct": false
        },
        {
          "key": "b",
          "text": "Nepravda",
          "correct": true
        }
      ],
      "preserveOrder": true
    }
  ]
});
