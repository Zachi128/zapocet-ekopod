window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
window.EXAM_SUBJECTS.push({
  "id": "03-rozvaha",
  "name": "3. Rozvaha, rozvahové položky",
  "description": "Členění rozvahy, definice rozvahových položek a výpočet základního kapitálu (15 otázek z 3. PDF).",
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
      "label": "Výběr",
      "types": [
        "choice"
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
      "file": "3. rozvaha, rozvahové položky.pdf",
      "type": "mixed",
      "count": 15
    }
  ],
  "questions": [
    {
      "id": "roz-01",
      "type": "choice",
      "category": "theory",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "Do zásob patří:",
      "options": [
        {
          "key": "a",
          "text": "Pěstitelské celky trvalých porostů zemědělského družstva",
          "correct": false
        },
        {
          "key": "b",
          "text": "Produkce mléka zemědělského družstva",
          "correct": true
        },
        {
          "key": "c",
          "text": "Technologická linka na dojení mléka",
          "correct": false
        }
      ]
    },
    {
      "id": "roz-02",
      "type": "choice",
      "category": "theory",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "Určete, která z odpovědí definuje rozvahovou položku Výrobky.",
      "options": [
        {
          "key": "a",
          "text": "Jedná se nakoupený vstup nutný k výrobě v podniku.",
          "correct": false
        },
        {
          "key": "b",
          "text": "Jedná se o nakoupené zboží, které je určeno k prodeji v nezměněné podobě.",
          "correct": false
        },
        {
          "key": "c",
          "text": "Jedná se o vlastní produkt podniku určený k prodeji",
          "correct": true
        }
      ]
    },
    {
      "id": "roz-03",
      "type": "choice",
      "category": "theory",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "Účtování o vlastní produkci (vlastní zásoby) zahrnuje účtování o zásobách vlastní výroby, které zahrnují výrobky, zvířata a nedokončenou výrobu.",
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
      "id": "roz-04",
      "type": "open",
      "category": "calc",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "2 (B): Dopočítejte hodnotu položky Základní kapitál v následující rozvaze (uveďte prosté číslo bez mezer a bez zkratky Kč; např.: 200000).",
      "table": {
        "headers": [
          "Položky aktiv",
          "Kč",
          "Položky pasiv",
          "Kč"
        ],
        "rows": [
          [
            "DNM",
            "500 000",
            "Základní kapitál",
            "???"
          ],
          [
            "Zboží",
            "350 000",
            "Výsledek hospodaření - ztráta",
            "- 80 000"
          ],
          [
            "Běžný účet",
            "100 000",
            "Závazky vůči dodavatelů",
            "120 000"
          ],
          [
            "Pohledávky za zaměstnanci",
            "40 000",
            "Závazky vůči finančnímu úřadu",
            "80 000"
          ],
          [
            "Ceniny",
            "10 000",
            "Závazky vůči zaměstnancům",
            "200 000"
          ],
          [
            "Součet",
            "",
            "Součet",
            ""
          ]
        ]
      },
      "answer": "680000"
    },
    {
      "id": "roz-05",
      "type": "choice",
      "category": "theory",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "Do oběžného majetku patří:",
      "options": [
        {
          "key": "a",
          "text": "Pohledávky za odběrateli",
          "correct": true
        },
        {
          "key": "b",
          "text": "Závazky vůči zaměstnancům",
          "correct": false
        },
        {
          "key": "c",
          "text": "Půjčka dlouhodobá",
          "correct": false
        }
      ]
    },
    {
      "id": "roz-06",
      "type": "choice",
      "category": "theory",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "Do krátkodobých dluhů patří:",
      "options": [
        {
          "key": "a",
          "text": "Závazky vůči finančnímu úřadu",
          "correct": true
        },
        {
          "key": "b",
          "text": "Pohledávky za zaměstnanci",
          "correct": false
        },
        {
          "key": "c",
          "text": "Pohledávky za odběrateli",
          "correct": false
        }
      ]
    },
    {
      "id": "roz-07",
      "type": "choice",
      "category": "theory",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "Určete, která uvedená rozvahová položka je vlastní zdroj financování podniku.",
      "options": [
        {
          "key": "a",
          "text": "Rezervy",
          "correct": false
        },
        {
          "key": "b",
          "text": "Bankovní úvěr",
          "correct": false
        },
        {
          "key": "c",
          "text": "Rezervní fond",
          "correct": true
        }
      ]
    },
    {
      "id": "roz-08",
      "type": "open",
      "category": "calc",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "1 (A): Dopočítejte hodnotu položky Základní kapitál v následující rozvaze (uveďte prosté číslo bez mezer a bez zkratky Kč; např.: 200000).",
      "table": {
        "headers": [
          "Položky aktiv",
          "Kč",
          "Položky pasiv",
          "Kč"
        ],
        "rows": [
          [
            "DHM",
            "1 000 000",
            "Základní kapitál",
            "???"
          ],
          [
            "Materiál",
            "200 000",
            "Výsledek hospodaření - zisk",
            "+ 100 000"
          ],
          [
            "Pokladna",
            "30 000",
            "Závazky vůči dodavatelů",
            "30 000"
          ],
          [
            "Pohledávky za odběrateli",
            "120 000",
            "Závazky vůči finančnímu úřadu",
            "80 000"
          ],
          [
            "Cenné papíry krátkodobé",
            "300 000",
            "Bankovní úvěr",
            "400 000"
          ],
          [
            "Součet",
            "",
            "Součet",
            ""
          ]
        ]
      },
      "answer": "1040000"
    },
    {
      "id": "roz-09",
      "type": "open",
      "category": "calc",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "1 (B): Dopočítejte hodnotu položky Základní kapitál v následující rozvaze (uveďte prosté číslo bez mezer a bez zkratky Kč; např.: 200000).",
      "table": {
        "headers": [
          "Položky aktiv",
          "Kč",
          "Položky pasiv",
          "Kč"
        ],
        "rows": [
          [
            "DNM",
            "500 000",
            "Základní kapitál",
            "???"
          ],
          [
            "Zboží",
            "350 000",
            "Výsledek hospodaření - zisk",
            "+ 80 000"
          ],
          [
            "Běžný účet",
            "100 000",
            "Závazky vůči dodavatelů",
            "120 000"
          ],
          [
            "Pohledávky za zaměstnanci",
            "40 000",
            "Závazky vůči finančnímu úřadu",
            "80 000"
          ],
          [
            "Ceniny",
            "10 000",
            "Závazky vůči zaměstnancům",
            "200 000"
          ],
          [
            "Součet",
            "",
            "Součet",
            ""
          ]
        ]
      },
      "answer": "520000"
    },
    {
      "id": "roz-10",
      "type": "open",
      "category": "calc",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "1 (A): Dopočítejte hodnotu položky Základní kapitál v následující rozvaze (uveďte prosté číslo bez mezer a bez zkratky Kč; např.: 200000).",
      "table": {
        "headers": [
          "Položky aktiv",
          "Kč",
          "Položky pasiv",
          "Kč"
        ],
        "rows": [
          [
            "DHM",
            "1 000 000",
            "Základní kapitál",
            "???"
          ],
          [
            "Materiál",
            "200 000",
            "Výsledek hospodaření - ztráta",
            "- 100 000"
          ],
          [
            "Pokladna",
            "30 000",
            "Závazky vůči dodavatelů",
            "30 000"
          ],
          [
            "Pohledávky za odběrateli",
            "120 000",
            "Závazky vůči finančnímu úřadu",
            "80 000"
          ],
          [
            "Cenné papíry krátkodobé",
            "300 000",
            "Bankovní úvěr",
            "400 000"
          ],
          [
            "Součet",
            "",
            "Součet",
            ""
          ]
        ]
      },
      "answer": "1240000"
    },
    {
      "id": "roz-11",
      "type": "choice",
      "category": "theory",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "Do cenin jsou zařazeny následující položky:",
      "options": [
        {
          "key": "a",
          "text": "Dálniční známky",
          "correct": true
        },
        {
          "key": "b",
          "text": "Bankovní kreditní karty",
          "correct": false
        },
        {
          "key": "c",
          "text": "Majetkové cenné papíry",
          "correct": false
        }
      ]
    },
    {
      "id": "roz-12",
      "type": "choice",
      "category": "theory",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "Určete, která z uvedených rozvahových položek je součástí stálých aktiv.",
      "options": [
        {
          "key": "a",
          "text": "Dlouhodobé termínované vklady",
          "correct": true
        },
        {
          "key": "b",
          "text": "Majetkové cenné papíry držené za účelem obchodování s nimi",
          "correct": false
        },
        {
          "key": "c",
          "text": "Dlužné cenné papíry se splatností do jednoho roku",
          "correct": false
        }
      ]
    },
    {
      "id": "roz-13",
      "type": "choice",
      "category": "theory",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "Určete, která z uvedených rozvahových položek je součástí cizích zdrojů financování podniku.",
      "options": [
        {
          "key": "a",
          "text": "Dlouhodobé bankovní úvěry",
          "correct": true
        },
        {
          "key": "b",
          "text": "Fond dividendové stabilizace",
          "correct": false
        },
        {
          "key": "c",
          "text": "Dlouhodobé dlužné cenné papíry",
          "correct": false
        }
      ]
    },
    {
      "id": "roz-14",
      "type": "choice",
      "category": "theory",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "Určete, která z uvedených rozvahových položek je dlouhodobým nehmotným aktivem.",
      "options": [
        {
          "key": "a",
          "text": "Ocenitelná práva",
          "correct": true
        },
        {
          "key": "b",
          "text": "Náklady příštích období",
          "correct": false
        },
        {
          "key": "c",
          "text": "Pohledávky za odběrateli",
          "correct": false
        }
      ]
    },
    {
      "id": "roz-15",
      "type": "choice",
      "category": "theory",
      "source": "3. rozvaha, rozvahové položky.pdf",
      "prompt": "Do vlastních zdrojů financování podniku patří:",
      "options": [
        {
          "key": "a",
          "text": "Vklady na bankovních účtech",
          "correct": false
        },
        {
          "key": "b",
          "text": "Pohledávky za odběrateli",
          "correct": false
        },
        {
          "key": "c",
          "text": "Nerozdělený zisk minulých let",
          "correct": true
        }
      ]
    }
  ]
});
