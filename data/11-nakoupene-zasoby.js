window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
window.EXAM_SUBJECTS.push({
  "id": "11-nakoupene-zasoby",
  "name": "11. Nakoupené zásoby",
  "description": "Způsob A a B účtování zásob, pořizovací cena, doprava, manka a výdej (40 podotázek z 11. PDF).",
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
      "label": "Předpisy MD / D",
      "types": [
        "open"
      ]
    }
  ],
  "sources": [
    {
      "file": "11. nakoupené zásoby.pdf",
      "type": "mixed",
      "count": 40
    }
  ],
  "questions": [
    {
      "id": "nz-01a",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "1a: Účet \"Aktivace vnitropodnikových služeb\" je nákladový účet, který se používá například při pořízení zásob, pokud doprava zásob se provádí vlastní autodopravou.",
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
      "id": "nz-01b",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "1b: Vyskladnění nakoupených krmiv do spotřeby se účtuje při způsobu B účtování o zásobách jako Spotřeba materiálu / Materiál.",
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
      "id": "nz-01c",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "1c: Zásoby patří do aktiv a řadí se do oběžného majetku. Do zásob patří například materiál, zboží, pohledávky, mladá zvířata a výrobky.",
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
      "id": "nz-01d",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "1d: Nakupované zásoby se oceňují pořizovací cenou, která zahrnuje cenu nakupovaných zásob a vedlejší náklady spojené s pořízením, jako například dopravné, clo či pojištění.",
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
      "id": "nz-01e",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "1e: Účet \"Pořízení materiálu\" je kalkulační účet, nepatří ani do aktiv ani do pasiv a slouží pro sumarizaci pořizovací ceny.",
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
      "id": "nz-02a",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "2a: Při způsobu B účtování o zásobách se v průběhu účetního období neúčtuje na účtech zásob a nákupy zásob se účtují přímo na nákladové účty. V průběhu účetního období se účtuje také o příjmu zásob na sklad a vyskladnění zásob k prodeji či ke spotřebě.",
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
      "id": "nz-02b",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "2b: Předpis manka zaměstnanci k úhradě se účtuje jako Pohledávky za zaměstnance / Manka a škody.",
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
      "id": "nz-02c",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "2c: Spotřeba materiálu ve výrobě se u způsobu B neúčtuje, ale zapisuje se to na skladovou kartu.",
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
      "id": "nz-02d",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "2d: Pokud jde o plátce DPH, do pořizovací ceny se musí započítat i částka DPH.",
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
      "id": "nz-02e",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "2e: Vyskladnění zboží k prodeji se účtuje jako Odběratelé / Tržby za zboží. (doklad: výdejka)",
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
      "id": "nz-03a",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-zbozi",
      "stepOrder": 1,
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "3a (Způsob A): Nákup zboží na fakturu (doklad: přijatá faktura, neplátce DPH) částka 250 Kč.",
      "answer": "Pořízení zboží / Dodavatelé"
    },
    {
      "id": "nz-03b",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-zbozi",
      "stepOrder": 2,
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "3b (Způsob A): Doprava nakoupeného zboží vlastní autodopravou (doklad: vnitřní účetní doklad) 10 Kč.",
      "answer": "Pořízení zboží / Aktivace VP služeb"
    },
    {
      "id": "nz-03c",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-zbozi",
      "stepOrder": 3,
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "3c (Způsob A): Příjem nakoupeného zboží na sklad (doklad: příjemka).",
      "answer": "Zboží / Pořízení zboží"
    },
    {
      "id": "nz-03d",
      "type": "open",
      "category": "calc",
      "blockGroup": "blok2-zbozi",
      "stepOrder": 4,
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "3d (Způsob A): Napište částku (pořizovací cenu), ve které se nakupované zboží převzalo na sklad (250 Kč + 10 Kč doprava, jen částku bez Kč).",
      "answer": "260"
    },
    {
      "id": "nz-03e",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-zbozi",
      "stepOrder": 5,
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "3e (Způsob A): Vyskladnění zboží k prodeji (doklad: výdejka).",
      "answer": "Prodané zboží / Zboží"
    },
    {
      "id": "nz-04a",
      "type": "open",
      "category": "entry",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "4a: Úbytek materiálu v rámci norem přirozených úbytků (MD / D).",
      "answer": "Spotřeba materiálu / Materiál"
    },
    {
      "id": "nz-04b",
      "type": "open",
      "category": "entry",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "4b: Nákup zboží na fakturu způsobem B (doklad: přijatá faktura, neplátce DPH).",
      "answer": "Prodané zboží / Dodavatelé"
    },
    {
      "id": "nz-04c",
      "type": "open",
      "category": "entry",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "4c: Prodej zboží na fakturu (doklad: vystavená faktura, neplátce DPH).",
      "answer": "Odběratelé / Tržby za zboží"
    },
    {
      "id": "nz-04d",
      "type": "open",
      "category": "entry",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "4d: Doprava nakupovaného zboží, placená v hotovosti, způsobem B (doklad: VPD, neplátce DPH).",
      "answer": "Prodané zboží / Pokladna"
    },
    {
      "id": "nz-04e",
      "type": "open",
      "category": "entry",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "4e: Úbytek zboží v rámci norem přirozených úbytků (MD / D).",
      "answer": "Prodané zboží / Zboží"
    },
    {
      "id": "nz-05a",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "5a: Účet \"Aktivace vnitropodnikových služeb\" je výnosový účet, který se používá například při pořízení zásob, pokud doprava zásob se provádí vlastní autodopravou.",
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
      "id": "nz-05b",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "5b: Vyskladnění nakoupených krmiv do spotřeby se při způsobu B účtování o zásobách neúčtuje, zapisuje se jen na skladovou kartu.",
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
      "id": "nz-05c",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "5c: Zásoby patří do aktiv a řadí se do oběžného majetku. Do zásob patří například materiál, zboží, pohledávky, ceniny a výrobky.",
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
      "id": "nz-05d",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "5d: Nakupované zásoby se oceňují pořizovací cenou, která zahrnuje cenu nakupovaných zásob a vedlejší náklady spojené s pořízením, jako například dopravné, clo či pojištění.",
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
      "id": "nz-05e",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "5e: Účet \"Pořízení materiálu\" je nákladový účet, nevykazuje se v rozvaze, slouží pro sumarizaci vedlejších nákladů souvisejících s pořízením.",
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
      "id": "nz-06a",
      "type": "open",
      "category": "entry",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "6a: Úbytek zboží v rámci norem přirozených úbytků (MD / D).",
      "answer": "Prodané zboží / Zboží"
    },
    {
      "id": "nz-06b",
      "type": "open",
      "category": "entry",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "6b: Zaviněný úbytek materiálu nad rámec norem přirozených úbytků (MD / D).",
      "answer": "Manka a škody / Materiál"
    },
    {
      "id": "nz-06c",
      "type": "open",
      "category": "entry",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "6c: Nákup materiálu na fakturu způsobem B (doklad: přijatá faktura, neplátce DPH).",
      "answer": "Spotřeba materiálu / Dodavatelé"
    },
    {
      "id": "nz-06d",
      "type": "open",
      "category": "entry",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "6d: Doprava nakoupeného zboží na fakturu, způsobem B (doklad: přijatá faktura, neplátce DPH).",
      "answer": "Prodané zboží / Dodavatelé"
    },
    {
      "id": "nz-06e",
      "type": "open",
      "category": "entry",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "6e: Prodej materiálu na fakturu (doklad: vystavená faktura, neplátce DPH).",
      "answer": "Odběratelé / Tržby z prodeje materiálu"
    },
    {
      "id": "nz-07a",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "7a: Spotřeba materiálu ve výrobě se u způsobu B účtuje jako Spotřeba materiálu / Materiál.",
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
      "id": "nz-07b",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "7b: Při způsobu B účtování o zásobách se v průběhu účetního období neúčtuje na účtech zásob a nákupy zásob se účtují přímo na nákladové účty.",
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
      "id": "nz-07c",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "7c: Pokud jde o plátce DPH, do pořizovací ceny se musí započítat i částka DPH.",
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
      "id": "nz-07d",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "7d: Prodej zboží na fakturu se účtuje jako: Odběratelé / Tržby za zboží. (doklad: vystavená faktura, neplátce DPH).",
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
      "id": "nz-07e",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "7e: Předpis manka na zásobách zaměstnanci k úhradě se účtuje jako: Pohledávky za zaměstnanci / Jiné provozní výnosy.",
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
      "id": "nz-08a",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-material",
      "stepOrder": 1,
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "8a (Způsob A): Nákup materiálu na fakturu (doklad: přijatá faktura, neplátce DPH) částka 100 Kč.",
      "answer": "Pořízení materiálu / Dodavatelé"
    },
    {
      "id": "nz-08b",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-material",
      "stepOrder": 2,
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "8b (Způsob A): Doprava nakoupeného materiálu placená v hotovosti (doklad: VPD, neplátce DPH) 20 Kč.",
      "answer": "Pořízení materiálu / Pokladna"
    },
    {
      "id": "nz-08c",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-material",
      "stepOrder": 3,
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "8c (Způsob A): Příjem nakoupeného materiálu na sklad (doklad: příjemka).",
      "answer": "Materiál / Pořízení materiálu"
    },
    {
      "id": "nz-08d",
      "type": "open",
      "category": "calc",
      "blockGroup": "blok2-material",
      "stepOrder": 4,
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "8d (Způsob A): Napište částku (pořizovací cenu), ve které se nakupovaný materiál převzal na sklad (100 Kč + 20 Kč doprava, jen částku bez Kč).",
      "answer": "120"
    },
    {
      "id": "nz-08e",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-material",
      "stepOrder": 5,
      "source": "11. nakoupené zásoby.pdf",
      "prompt": "8e (Způsob A): Vyskladnění materiálu k prodeji (doklad: výdejka).",
      "answer": "Prodaný materiál / Materiál"
    }
  ]
});
