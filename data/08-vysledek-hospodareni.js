window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
window.EXAM_SUBJECTS.push({
  "id": "08-vysledek-hospodareni",
  "name": "8. Výsledek hospodaření",
  "description": "Převod výsledku hospodaření, daň z příjmů právnických osob a rozdělování zisku (20 výroků z 8. PDF).",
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
      "label": "Pravda / Nepravda",
      "types": [
        "choice"
      ]
    }
  ],
  "sources": [
    {
      "file": "8. výsledek hospodaření.pdf",
      "type": "choice",
      "count": 20
    }
  ],
  "questions": [
    {
      "id": "vh-01",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování rozdělení zisku - příděl do rezervního fondu (VÚD). MD: Rezervní fond / D: Výsledek hospodaření ve schvalovacím řízení.",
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
      "id": "vh-02",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost zaúčtování: Zúčtování rozdělení zisku - podíl společníkům na vytvořeném zisku (VÚD). MD: Závazky ke společ. při rozdělování zisku / D: Výsledek hospodaření ve schvalovacím řízení.",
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
      "id": "vh-03",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování části nerozděleného zisku (VÚD). MD: Výsledek hospodaření ve schvalovacím řízení / D: Nerozdělený zisk min. let.",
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
      "id": "vh-04",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování splatné daně z příjmů právnických osob za dané zdaňovací období (VÚD). MD: Daň z příjmů (pasivní účet) / D: Daň z příjmů (nákladový účet).",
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
      "id": "vh-05",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování převodu výsledku hospodaření - ztráty k rozvahovému dni (VÚD). MD: Účet zisku a ztráty / D: Konečný účet rozvažný.",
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
      "id": "vh-06",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Převzetí počátečního zůstatku zisku při otevírání účetních knih k prvnímu dni účetního období (VÚD). MD: Výsledek hospodaření ve schvalovacím řízení / D: Konečný účet rozvažný.",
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
      "id": "vh-07",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování převodu výsledku hospodaření - ztráty k rozvahovému dni (VÚD). MD: (-) Účet zisku a ztráty / D: (-) Konečný účet rozvažný.",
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
      "id": "vh-08",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování převodu čistého zisku po zdanění k rozvahovému dni (VÚD). MD: Účet zisku a ztráty / D: Konečný účet rozvažný.",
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
      "id": "vh-09",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Zúčtování rozdělení zisku - příděl do statutárních fondů (MD: Výsledek hospodaření ve schvalovacím řízení / D: Ostatní fondy tvořené ze zisku). Tvrzení: Hospodářská operace ovlivní zároveň vlastní i cizí kapitál účetní jednotky.",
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
      "id": "vh-10",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování splatné daně z příjmů právnických osob za dané zdaňovací období (VÚD). MD: Daň z příjmů (nákladový účet) / D: Daň z příjmů (pasivní účet).",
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
      "id": "vh-11",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Převzetí počátečního zůstatku zisku při otevírání účetních knih k prvnímu dni účetního období (1.1.) (VÚD). MD: Počáteční účet rozvažný / D: Výsledek hospodaření ve schvalovacím řízení.",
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
      "id": "vh-12",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Převzetí počátečního zůstatku zisku při otevírání účetních knih k prvnímu dni účetního období (VÚD). MD: Výsledek hospodaření ve schvalovacím řízení / D: Počáteční účet rozvažný.",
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
      "id": "vh-13",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování rozdělení zisku - příděl do statutárních fondů (VÚD). MD: Výsledek hospodaření ve schvalovacím řízení / D: Ostatní fondy tvořené ze zisku.",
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
      "id": "vh-14",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování převodu výsledku hospodaření - ztráty k rozvahovému dni (VÚD) v případě nezapočtení mínusového znaménka. MD: Konečný účet rozvažný / D: Účet zisku a ztráty.",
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
      "id": "vh-15",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte pravdivost tvrzení: V případě, kdy zjištěný výsledek hospodaření je tvořen ziskem, účetní jednotka v daňovém přiznání vyčíslí daňovou povinnost z titulu daně z příjmů právnických osob. Výše daně z příjmů je zaúčtována jako součást nákladů.",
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
      "id": "vh-16",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte pravdivost tvrzení: Výsledek hospodaření podniku je zjištěn jako rozdíl mezi výnosy a náklady za dané účetní období.",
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
      "id": "vh-17",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování rozdělení zisku - příděl do rezervního fondu (VÚD). MD: Rezervní fond / D: Účet zisku a ztráty.",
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
      "id": "vh-18",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování rozdělení zisku - příděl do rezervního fondu (VÚD). MD: Výsledek hospodaření ve schvalovacím řízení / D: Rezervní fond.",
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
      "id": "vh-19",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost účtování: Zúčtování splatné daně z příjmů právnických osob za dané zdaňovací období (VÚD). MD: Daň z příjmů (pasivní účet) / D: Daň z příjmů (nákladový účet).",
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
      "id": "vh-20",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "8. výsledek hospodaření.pdf",
      "prompt": "Potvrďte správnost zaúčtování: Zúčtování rozdělení zisku - podíl společníkům na vytvořeném zisku (VÚD). MD: Výsledek hospodaření ve schvalovacím řízení / D: Závazky ke společ. při rozdělování zisku.",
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
    }
  ]
});
