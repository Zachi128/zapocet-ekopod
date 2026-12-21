window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
window.EXAM_SUBJECTS.push({
  "id": "14-doklady",
  "name": "14. Doklady",
  "description": "Účetní doklady, jejich náležitosti, druhy, opravy a archivace (21 úloh ze 14. PDF).",
  "sets": [
    {
      "id": "all",
      "label": "Vše",
      "types": [
        "choice"
      ]
    },
    {
      "id": "choice",
      "label": "Výběr a Pravda/Nepravda",
      "types": [
        "choice"
      ]
    }
  ],
  "sources": [
    {
      "file": "14. doklady.pdf",
      "type": "choice",
      "count": 21
    }
  ],
  "questions": [
    {
      "id": "dok-01",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Faktura vystavená (vydaná) je doklad...",
      "options": [
        {
          "key": "a",
          "text": "obsahující nutné údaje o příjmech v hotovosti",
          "correct": false
        },
        {
          "key": "b",
          "text": "obsahující nutné údaje o vyúčtování s dodavateli",
          "correct": false
        },
        {
          "key": "c",
          "text": "obsahující nutné údaje o vyúčtování s odběrateli",
          "correct": true
        }
      ]
    },
    {
      "id": "dok-02",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Účetní doklad musí být...",
      "options": [
        {
          "key": "a",
          "text": "tištěn na počítači nebo vyplňován na psacím stroji",
          "correct": false
        },
        {
          "key": "b",
          "text": "na předepsaném formuláři",
          "correct": false
        },
        {
          "key": "c",
          "text": "pravdivý, přesný a průkazný",
          "correct": true
        }
      ]
    },
    {
      "id": "dok-03",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Dokladový způsob opravy účetního dokladu znamená...",
      "options": [
        {
          "key": "a",
          "text": "doložení chyby notářsky ověřeným dokumentem",
          "correct": false
        },
        {
          "key": "b",
          "text": "opravení chyby na daném účetním dokladu",
          "correct": false
        },
        {
          "key": "c",
          "text": "vystavení opravného účetního dokladu",
          "correct": true
        }
      ]
    },
    {
      "id": "dok-04",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Po uzavření účetní závěrky se účetní doklady...",
      "options": [
        {
          "key": "a",
          "text": "povinně archivují 5 let",
          "correct": true
        },
        {
          "key": "b",
          "text": "archivují 2-3 roky",
          "correct": false
        },
        {
          "key": "c",
          "text": "dobrovolně archivují 5 let",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-05",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "14. doklady.pdf",
      "prompt": "Okamžik uskutečnění účetního případu je vždy shodný s okamžikem vyhotovení účetního dokladu.",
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
      "id": "dok-06",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Pro účtování pohybů na běžném účtu slouží doklad...",
      "options": [
        {
          "key": "a",
          "text": "bankovní stvrzenka",
          "correct": false
        },
        {
          "key": "b",
          "text": "výpis z běžného účtu",
          "correct": true
        },
        {
          "key": "c",
          "text": "příjemka",
          "correct": false
        },
        {
          "key": "d",
          "text": "bankovní poukázka",
          "correct": false
        },
        {
          "key": "e",
          "text": "výdejka",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-07",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Podle místa vzniku dělíme účetní doklady na...",
      "options": [
        {
          "key": "a",
          "text": "extenzivní a intenzivní",
          "correct": false
        },
        {
          "key": "b",
          "text": "jednotlivé a sběrné",
          "correct": false
        },
        {
          "key": "c",
          "text": "vnější a vnitřní",
          "correct": true
        }
      ]
    },
    {
      "id": "dok-08",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "14. doklady.pdf",
      "prompt": "Firma, která není plátcem DPH nesmí účtovat o DPH na účtu \"Daň z přidané hodnoty\" a nesmí vystavovat daňové doklady, které uvádějí základ daně a částku DPH.",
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
      "id": "dok-09",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Účetní doklad musí obsahovat mimo jiné ___ účetního případu.",
      "options": [
        {
          "key": "a",
          "text": "označení účastníků",
          "correct": true
        },
        {
          "key": "b",
          "text": "označení druhého účastníka (sebe uvádět nemusíme)",
          "correct": false
        },
        {
          "key": "c",
          "text": "daňové identifikační číslo obou účastníků",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-10",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Vnitřní účetní doklad je doklad sloužící k zaúčtování...",
      "options": [
        {
          "key": "a",
          "text": "příjmů hotovosti do pokladny",
          "correct": false
        },
        {
          "key": "b",
          "text": "účetních operací uvnitř podniku",
          "correct": true
        },
        {
          "key": "c",
          "text": "vnitřních operací nesouvisejících s účetnictvím",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-11",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Účetní doklad „příjemka“ se používá pro...",
      "options": [
        {
          "key": "a",
          "text": "příjem hotovosti do pokladny",
          "correct": false
        },
        {
          "key": "b",
          "text": "příjem materiálu na sklad",
          "correct": true
        },
        {
          "key": "c",
          "text": "prodej výrobků nebo služeb",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-12",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Mezi vnitřní účetní doklady patří...",
      "options": [
        {
          "key": "a",
          "text": "skladová příjemka, skladová výdejka a výplatní listina",
          "correct": true
        },
        {
          "key": "b",
          "text": "pokladní příjemka, pokladní výdejka a výplatní listina",
          "correct": false
        },
        {
          "key": "c",
          "text": "faktura přijatá, faktura vydaná a výplatní listina",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-13",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Účetní doklad „výdejka“ se používá pro...",
      "options": [
        {
          "key": "a",
          "text": "výplatu mezd zaměstnancům",
          "correct": false
        },
        {
          "key": "b",
          "text": "výdej materiálu ze skladu",
          "correct": true
        },
        {
          "key": "c",
          "text": "výdej hotovosti z pokladny",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-14",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Bezdokladový způsob opravy účetního dokladu znamená, že...",
      "options": [
        {
          "key": "a",
          "text": "se chyba opraví na daném účetním dokladu",
          "correct": true
        },
        {
          "key": "b",
          "text": "k opravě chyby není nutný žádný doklad",
          "correct": false
        },
        {
          "key": "c",
          "text": "se vystaví opravný účetní doklad",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-15",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Podle počtu obsažených účetních případů dělíme účetní doklady na...",
      "options": [
        {
          "key": "a",
          "text": "faktury a pokladní doklady",
          "correct": false
        },
        {
          "key": "b",
          "text": "vnější a vnitřní",
          "correct": false
        },
        {
          "key": "c",
          "text": "jednotlivé a sběrné",
          "correct": true
        }
      ]
    },
    {
      "id": "dok-16",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Sběrný účetní doklad musí být vystaven nejdéle za období...",
      "options": [
        {
          "key": "a",
          "text": "jednoho čtvrtletí",
          "correct": false
        },
        {
          "key": "b",
          "text": "jednoho měsíce",
          "correct": true
        },
        {
          "key": "c",
          "text": "jednoho pololetí",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-17",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Účetní doklad je pro případnou kontrolu identifikován mimo jiné i...",
      "options": [
        {
          "key": "a",
          "text": "barevným kódem",
          "correct": false
        },
        {
          "key": "b",
          "text": "číselnou řadou",
          "correct": true
        },
        {
          "key": "c",
          "text": "čárovým kódem",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-18",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Povinné náležitosti účetního dokladu vymezuje:",
      "options": [
        {
          "key": "a",
          "text": "zákon o účetnictví",
          "correct": true
        },
        {
          "key": "b",
          "text": "zákon o DPH",
          "correct": false
        },
        {
          "key": "c",
          "text": "zákon o daních z příjmů",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-19",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Výdajový pokladní doklad je doklad...",
      "options": [
        {
          "key": "a",
          "text": "obsahující nutné údaje o výdajích v hotovosti",
          "correct": true
        },
        {
          "key": "b",
          "text": "obsahující nutné údaje o vyúčtování s odběrateli",
          "correct": false
        },
        {
          "key": "c",
          "text": "obsahující nutné údaje o vyúčtování s dodavateli",
          "correct": false
        }
      ]
    },
    {
      "id": "dok-20",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "14. doklady.pdf",
      "prompt": "Povinnou náležitostí účetního dokladu je vždy otisk razítka účetní jednotky.",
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
      "id": "dok-21",
      "type": "choice",
      "category": "theory",
      "source": "14. doklady.pdf",
      "prompt": "Při opravě účetního dokladu chybný údaj...",
      "options": [
        {
          "key": "a",
          "text": "zabílíme korektorem, aby zůstala zachována úprava dokladu",
          "correct": false
        },
        {
          "key": "b",
          "text": "škrtneme, aby zůstal čitelný",
          "correct": true
        },
        {
          "key": "c",
          "text": "zaškrtáme, aby nebyl čitelný",
          "correct": false
        }
      ]
    }
  ]
});
