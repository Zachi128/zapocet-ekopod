window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
window.EXAM_SUBJECTS.push({
  "id": "07-ucetni-zaverka",
  "name": "7. Účetní závěrka, uzávěrka",
  "description": "Uzavírání účtů na KÚR a ÚZZ, zjišťování konečných stavů a výsledku hospodaření (20 úloh ze 7. PDF).",
  "sets": [
    {
      "id": "all",
      "label": "Vše",
      "types": [
        "choice",
        "multi",
        "open"
      ]
    },
    {
      "id": "choice",
      "label": "Jedna správná",
      "types": [
        "choice"
      ]
    },
    {
      "id": "multi",
      "label": "Více správných",
      "types": [
        "multi"
      ]
    },
    {
      "id": "open",
      "label": "Výpočty",
      "types": [
        "open"
      ]
    }
  ],
  "sources": [
    {
      "file": "7. účetní závěrka, uzávěrka.pdf",
      "type": "mixed",
      "count": 20
    }
  ],
  "questions": [
    {
      "id": "uz-01",
      "type": "choice",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Závěrkové účty jsou podkladem pro sestavení účetní závěrky. Konečný účet rozvažný je podkladem pro sestavení...",
      "options": [
        {
          "key": "a",
          "text": "podnikatelského záměru",
          "correct": false
        },
        {
          "key": "b",
          "text": "výkazu zisků a ztrát",
          "correct": false
        },
        {
          "key": "c",
          "text": "daňového přiznání k dani z přidané hodnoty",
          "correct": false
        },
        {
          "key": "d",
          "text": "hospodářského výsledku",
          "correct": false
        },
        {
          "key": "e",
          "text": "rozvahy",
          "correct": true
        }
      ]
    },
    {
      "id": "uz-02",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Konečný účet rozvažný a Účet zisků a ztrát jsou vzájemně provázány hodnotou výsledku hospodaření.",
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
      "id": "uz-03",
      "type": "multi",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Jestliže je hospodářským výsledkem v soustavě podvojného účetnictví zisk, pak muselo dojít k situaci, že...",
      "options": [
        {
          "key": "a",
          "text": "výnosy byly vyšší než náklady",
          "correct": true
        },
        {
          "key": "b",
          "text": "příjmy byly vyšší než výdaje",
          "correct": false
        },
        {
          "key": "c",
          "text": "výdaje byly nižší než příjmy",
          "correct": false
        },
        {
          "key": "d",
          "text": "výnosy byly vyšší než výdaje",
          "correct": false
        },
        {
          "key": "e",
          "text": "náklady byly nižší než výnosy",
          "correct": true
        }
      ]
    },
    {
      "id": "uz-04",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Určete pravdivost výroku: Nákladové účty se uzavírají účetním předpisem MD: Náklady / D: ÚZZ.",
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
      "id": "uz-05",
      "type": "choice",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Účetní souvztažnost pro uzavření účtu Tržby za zboží k 31. 12. je...",
      "options": [
        {
          "key": "a",
          "text": "Tržby za zboží / Konečný účet rozvažný",
          "correct": false
        },
        {
          "key": "b",
          "text": "Tržby za zboží / Účet zisků a ztrát",
          "correct": true
        },
        {
          "key": "c",
          "text": "Konečný účet rozvažný / Tržby za zboží",
          "correct": false
        },
        {
          "key": "d",
          "text": "Účet zisků a ztrát / Tržby za zboží",
          "correct": false
        }
      ]
    },
    {
      "id": "uz-06",
      "type": "choice",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Účetní souvztažnost pro uzavření účtu Spotřeba materiálu k 31. 12. je...",
      "options": [
        {
          "key": "a",
          "text": "Spotřeba materiálu / Účet zisků a ztrát",
          "correct": false
        },
        {
          "key": "b",
          "text": "Konečný účet rozvažný / Spotřeba materiálu",
          "correct": false
        },
        {
          "key": "c",
          "text": "Spotřeba materiálu / Konečný účet rozvažný",
          "correct": false
        },
        {
          "key": "d",
          "text": "Účet zisků a ztrát / Spotřeba materiálu",
          "correct": true
        }
      ]
    },
    {
      "id": "uz-07",
      "type": "choice",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Účet – Konečný účet rozvažný má na straně Má dáti...",
      "options": [
        {
          "key": "a",
          "text": "aktiva",
          "correct": true
        },
        {
          "key": "b",
          "text": "výnosy",
          "correct": false
        },
        {
          "key": "c",
          "text": "zisk",
          "correct": false
        },
        {
          "key": "d",
          "text": "náklady",
          "correct": false
        },
        {
          "key": "e",
          "text": "pasiva",
          "correct": false
        }
      ]
    },
    {
      "id": "uz-08",
      "type": "choice",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Závěrkové účty jsou podkladem pro sestavení účetní závěrky. Účet zisků a ztrát je podkladem pro sestavení...",
      "options": [
        {
          "key": "a",
          "text": "rozvahy",
          "correct": false
        },
        {
          "key": "b",
          "text": "podnikatelského záměru",
          "correct": false
        },
        {
          "key": "c",
          "text": "daňového přiznání k dani z přidané hodnoty",
          "correct": false
        },
        {
          "key": "d",
          "text": "výkazu zisků a ztrát",
          "correct": true
        },
        {
          "key": "e",
          "text": "hospodářského výsledku",
          "correct": false
        }
      ]
    },
    {
      "id": "uz-09",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Převedením hodnoty zjištěného výsledku hospodaření z Účtu zisků a ztrát na Konečný účet rozvažný se na tomto účtu (KÚR) docílí platnosti bilanční rovnice.",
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
      "id": "uz-10",
      "type": "choice",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Účetní souvztažnost pro uzavření účtu Pokladna k 31. 12. je...",
      "options": [
        {
          "key": "a",
          "text": "Účet zisků a ztrát / Pokladna",
          "correct": false
        },
        {
          "key": "b",
          "text": "Konečný účet rozvažný / Pokladna",
          "correct": true
        },
        {
          "key": "c",
          "text": "Pokladna / Konečný účet rozvažný",
          "correct": false
        },
        {
          "key": "d",
          "text": "Pokladna / Účet zisků a ztrát",
          "correct": false
        }
      ]
    },
    {
      "id": "uz-11",
      "type": "choice",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Účetní souvztažnost pro uzavření účtu Dodavatelé k 31. 12. je...",
      "options": [
        {
          "key": "a",
          "text": "Dodavatelé / Účet zisků a ztrát",
          "correct": false
        },
        {
          "key": "b",
          "text": "Dodavatelé / Konečný účet rozvažný",
          "correct": true
        },
        {
          "key": "c",
          "text": "Konečný účet rozvažný / Dodavatelé",
          "correct": false
        },
        {
          "key": "d",
          "text": "Účet zisků a ztrát / Dodavatelé",
          "correct": false
        }
      ]
    },
    {
      "id": "uz-12",
      "type": "open",
      "category": "calc",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Určete konečný stav na účtu Materiál na skladě a stranu zůstatku (ve tvaru: částka, strana MD/D), jestliže: počáteční stav činil 500 Kč, spotřeba materiálu během roku činila 200 Kč, na sklad byl nakoupen materiál za 100 Kč.",
      "answer": "400 Kč, MD"
    },
    {
      "id": "uz-13",
      "type": "open",
      "category": "calc",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Určete výsledek hospodaření (v Kč), jestliže: spotřeba materiálu 300 Kč, tržby za služby 900 Kč, opravy a udržování 100 Kč, manka a škody 500 Kč.",
      "answer": "0"
    },
    {
      "id": "uz-14",
      "type": "choice",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Uzavření účetních knih se musí provést...",
      "options": [
        {
          "key": "a",
          "text": "vždy po skončení pěti účetních období",
          "correct": false
        },
        {
          "key": "b",
          "text": "vždy po skončení dvou účetních období",
          "correct": false
        },
        {
          "key": "c",
          "text": "vždy po skončení jednoho účetních období",
          "correct": true
        }
      ]
    },
    {
      "id": "uz-15",
      "type": "choice",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Důležitým ukazatelem hospodaření podniku je výsledek hospodaření. V soustavě podvojného účetnictví jej získáme porovnáním...",
      "options": [
        {
          "key": "a",
          "text": "příjmů a nákladů",
          "correct": false
        },
        {
          "key": "b",
          "text": "příjmů a výdajů",
          "correct": false
        },
        {
          "key": "c",
          "text": "výnosů a nákladů",
          "correct": true
        },
        {
          "key": "d",
          "text": "příjmů a výnosů",
          "correct": false
        }
      ]
    },
    {
      "id": "uz-16",
      "type": "open",
      "category": "calc",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Určete výsledek hospodaření (v Kč), jestliže: tržby za zboží činí 800 Kč, spotřeba energie činí 200 Kč, prodané zboží činí 500 Kč, přijaté úroky činí 50 Kč.",
      "answer": "150"
    },
    {
      "id": "uz-17",
      "type": "choice",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Účet nazvaný Účet zisků a ztrát má na straně Dal...",
      "options": [
        {
          "key": "a",
          "text": "náklady",
          "correct": false
        },
        {
          "key": "b",
          "text": "aktiva",
          "correct": false
        },
        {
          "key": "c",
          "text": "zisk",
          "correct": false
        },
        {
          "key": "d",
          "text": "pasiva",
          "correct": false
        },
        {
          "key": "e",
          "text": "výnosy",
          "correct": true
        }
      ]
    },
    {
      "id": "uz-18",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Určete pravdivost výroku: Pasivní účty se uzavírají účetním předpisem MD: Pasiva / D: ÚZZ.",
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
      "id": "uz-19",
      "type": "open",
      "category": "calc",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Určete konečný stav na účtu Úvěr a stranu zůstatku (ve tvaru: částka s mezerou mezi tisíci, MD nebo D), jestliže: počáteční stav činil 50 000 Kč, splaceno 20 000 Kč, přijat nový úvěr ve výši 30 000 Kč.",
      "answer": "60 000 Kč, D"
    },
    {
      "id": "uz-20",
      "type": "choice",
      "category": "theory",
      "source": "7. účetní závěrka, uzávěrka.pdf",
      "prompt": "Účetní uzávěrka účtů v soustavě podvojného účetnictví končí převodem zůstatku na...",
      "options": [
        {
          "key": "a",
          "text": "ztrátové účty",
          "correct": false
        },
        {
          "key": "b",
          "text": "rozvahové účty",
          "correct": false
        },
        {
          "key": "c",
          "text": "ziskové účty",
          "correct": false
        },
        {
          "key": "d",
          "text": "závěrkové účty",
          "correct": true
        }
      ]
    }
  ]
});
