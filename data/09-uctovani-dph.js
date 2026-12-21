window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
window.EXAM_SUBJECTS.push({
  "id": "09-uctovani-dph",
  "name": "9. Účtování DPH",
  "description": "Plátce vs. neplátce DPH, sazby, daňová povinnost, nadměrný odpočet a předpisy s DPH (39 úloh z 9. PDF).",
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
      "label": "Předpisy a výpočty",
      "types": [
        "open"
      ]
    }
  ],
  "sources": [
    {
      "file": "9. účtování DPH.pdf",
      "type": "mixed",
      "count": 39
    }
  ],
  "questions": [
    {
      "id": "dph-01",
      "type": "choice",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Rozhodněte o pravdivosti tvrzení: Vystavená faktura odběrateli za prodané služby u plátce DPH bude zaúčtována: Cena služby 3 000 (D: Tržby z prodeje služeb), 21 % DPH 630 (D: DPH), Celkem 3 630 (MD: Odběratelé).",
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
      "id": "dph-02",
      "type": "open",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Zaúčtujte dle účtového rozvrhu: Přijatá faktura od energetických závodů za spotřebovanou energii - Plátce DPH.",
      "answer": "Spotřeba energie, DPH / Dodavatelé"
    },
    {
      "id": "dph-03",
      "type": "choice",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Firma je plátce DPH. Přijatá faktura od dodavatele (plátce DPH) za vedení účetnictví se zaúčtuje:",
      "options": [
        {
          "key": "a",
          "text": "Dodavatelé / Ostatní služby, DPH",
          "correct": false
        },
        {
          "key": "b",
          "text": "Ostatní služby / DPH, Dodavatelé",
          "correct": false
        },
        {
          "key": "c",
          "text": "Ostatní služby, DPH / Dodavatelé",
          "correct": true
        }
      ]
    },
    {
      "id": "dph-04",
      "type": "multi",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Plátcem DPH se stává fyzická nebo právnická osoba...",
      "options": [
        {
          "key": "a",
          "text": "zaregistrováním na finančním úřadu k placení této daně",
          "correct": true
        },
        {
          "key": "b",
          "text": "zapsáním do obchodního rejstříku",
          "correct": false
        },
        {
          "key": "c",
          "text": "na základě dobrovolného rozhodnutí k registraci",
          "correct": true
        },
        {
          "key": "d",
          "text": "zapsáním do živnostenského rejstříku",
          "correct": false
        }
      ]
    },
    {
      "id": "dph-05",
      "type": "multi",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Na účtu DPH se na straně D zachycuje:",
      "options": [
        {
          "key": "a",
          "text": "nárok na odpočet",
          "correct": false
        },
        {
          "key": "b",
          "text": "daňový závazek",
          "correct": true
        },
        {
          "key": "c",
          "text": "DPH na výstupu",
          "correct": true
        },
        {
          "key": "d",
          "text": "DPH na vstupu",
          "correct": false
        }
      ]
    },
    {
      "id": "dph-06",
      "type": "open",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Zaúčtujte dle účtového rozvrhu: Prodej zboží zákazníkovi za prodejní cenu, platba v hotovosti (PPD) - 2. krok prodeje (Plátce DPH).",
      "answer": "Pokladna / Tržby za zboží, DPH"
    },
    {
      "id": "dph-07",
      "type": "choice",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Firma je plátce DPH. Přijatá faktura od dodavatele (plátce DPH) za vedení účetnictví se zaúčtuje...",
      "options": [
        {
          "key": "a",
          "text": "Dodavatelé / Ostatní služby, DPH",
          "correct": false
        },
        {
          "key": "b",
          "text": "Ostatní služby, DPH / Dodavatelé",
          "correct": true
        },
        {
          "key": "c",
          "text": "Ostatní služby / Dodavatelé, DPH",
          "correct": false
        }
      ]
    },
    {
      "id": "dph-08",
      "type": "choice",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Firma je plátce DPH. Vystavená faktura odběrateli za opravu počítače se zaúčtuje...",
      "options": [
        {
          "key": "a",
          "text": "Ostatní služby, DPH / Dodavatelé",
          "correct": false
        },
        {
          "key": "b",
          "text": "Odběratelé / Tržby z prodeje služeb, DPH",
          "correct": true
        },
        {
          "key": "c",
          "text": "Odběratelé / Ostatní služby, DPH",
          "correct": false
        },
        {
          "key": "d",
          "text": "Opravy a udržování / DPH, Odběratelé",
          "correct": false
        }
      ]
    },
    {
      "id": "dph-09",
      "type": "open",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Zaúčtujte dle účtového rozvrhu: Nákup traktoru od dodavatele na fakturu (nákup bez vedlejších výdajů - přímo na majetkový účet) - Plátce DPH.",
      "answer": "HMV, DPH / Dodavatelé"
    },
    {
      "id": "dph-10",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "9. účtování DPH.pdf",
      "prompt": "U nepřímých daní je plátce a poplatník tatáž osoba.",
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
      "id": "dph-11",
      "type": "open",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Zaúčtujte dle účtového rozvrhu: Přijatá faktura od dodavatele za poskytnuté služby - Plátce DPH.",
      "answer": "Ostatní služby, DPH / Dodavatelé"
    },
    {
      "id": "dph-12",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "9. účtování DPH.pdf",
      "prompt": "DPH je nepřímá, vícestupňová daň.",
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
      "id": "dph-13",
      "type": "multi",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Na účtu DPH se na straně D zachycuje... (vyberte správné možnosti)",
      "options": [
        {
          "key": "a",
          "text": "DPH na vstupu",
          "correct": false
        },
        {
          "key": "b",
          "text": "DPH na výstupu",
          "correct": true
        },
        {
          "key": "c",
          "text": "nárok na odpočet",
          "correct": false
        },
        {
          "key": "d",
          "text": "daňový závazek",
          "correct": true
        }
      ]
    },
    {
      "id": "dph-14",
      "type": "open",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Zaúčtujte dle účtového rozvrhu: Prodej nepotřebného dlouhodobého majetku na základě vyřazení z užívání v účetní jednotce (Vystavená faktura) - Plátce DPH.",
      "answer": "Odběratelé / Tržby z prodeje DM, DPH"
    },
    {
      "id": "dph-15",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "9. účtování DPH.pdf",
      "prompt": "Firma, která není plátcem DPH, nesmí účtovat o DPH na účtu \"Daň z přidané hodnoty\" a nesmí vystavovat daňové doklady, které uvádějí základ daně a částku DPH.",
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
      "id": "dph-16",
      "type": "choice",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Přijatá faktura za nakoupené zboží (nejsou náklady spojené s pořízením) bude u plátce DPH zaúčtována: Cena pořízení 100 (MD: Zboží), DPH 21 (D: DPH), Cena celkem 121 (D: Dodavatelé).",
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
      "id": "dph-17",
      "type": "open",
      "category": "calc",
      "source": "9. účtování DPH.pdf",
      "prompt": "Firma je plátce DPH. Vystavuje fakturu pro odběratele za prodej zboží, základ daně 26 500 Kč. Vypočítejte DPH ve snížené sazbě (12 %) a částku celkem (vepište částky s mezerou mezi tisíci).",
      "answer": "DPH: 3 180 Kč, celkem: 29 680 Kč"
    },
    {
      "id": "dph-18",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "9. účtování DPH.pdf",
      "prompt": "Plátcem daně z přidané hodnoty v ČR je osoba (fyzická nebo právnická), jejíž obrat překročil za minulý kalendářní rok 2 mil. Kč.",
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
      "id": "dph-19",
      "type": "open",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Zaúčtujte dle účtového rozvrhu: Vystavená faktura zákazníkovi za prodaná vykrmená prasata - Plátce DPH.",
      "answer": "Odběratelé / Tržby za zvířata, DPH"
    },
    {
      "id": "dph-20",
      "type": "open",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Zaúčtujte dle účtového rozvrhu: Vystavená faktura odběrateli za poskytované služby - Plátce DPH.",
      "answer": "Odběratelé / Tržby z prodeje služeb, DPH"
    },
    {
      "id": "dph-21",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "9. účtování DPH.pdf",
      "prompt": "U nepřímých daní jsou plátce a poplatník dva odlišné objekty.",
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
      "id": "dph-22",
      "type": "choice",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Základní (vyšší) sazba DPH v současné době je:",
      "options": [
        {
          "key": "a",
          "text": "21 %",
          "correct": true
        },
        {
          "key": "b",
          "text": "10 %",
          "correct": false
        },
        {
          "key": "c",
          "text": "15 %",
          "correct": false
        },
        {
          "key": "d",
          "text": "19 %",
          "correct": false
        },
        {
          "key": "e",
          "text": "23 %",
          "correct": false
        }
      ]
    },
    {
      "id": "dph-23",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "9. účtování DPH.pdf",
      "prompt": "Firma, která je plátcem DPH, musí účtovat o DPH na účtu \"Daň z přidané hodnoty\" a je povinna vystavovat daňové doklady, které umožňují vypočítat částku DPH nebo ji přímo uvádějí.",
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
      "id": "dph-24",
      "type": "open",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Zaúčtujte dle účtového rozvrhu: Nákup materiálu (bez vedlejších výdajů) placený v hotovosti z pokladny (VPD) - Plátce DPH.",
      "answer": "Materiál, DPH / Pokladna"
    },
    {
      "id": "dph-25",
      "type": "open",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Zaúčtujte dle účtového rozvrhu: Přijatá faktura za provedené opravy strojového parku - Plátce DPH.",
      "answer": "Opravy a udržování, DPH / Dodavatelé"
    },
    {
      "id": "dph-26",
      "type": "choice",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Daňová povinnost DPH pro účetní jednotku představuje...",
      "options": [
        {
          "key": "a",
          "text": "zvýšení výsledku hospodaření",
          "correct": false
        },
        {
          "key": "b",
          "text": "snížení výsledku hospodaření",
          "correct": false
        },
        {
          "key": "c",
          "text": "pohledávku za finančním úřadem",
          "correct": false
        },
        {
          "key": "d",
          "text": "závazek vůči finančnímu úřadu",
          "correct": true
        }
      ]
    },
    {
      "id": "dph-27",
      "type": "choice",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Daň z přidané hodnoty:",
      "options": [
        {
          "key": "a",
          "text": "nemá vliv na výši nákladů a výnosů u plátců DPH",
          "correct": true
        },
        {
          "key": "b",
          "text": "nemá vliv na výši nákladů a výnosů u neplátců DPH",
          "correct": false
        },
        {
          "key": "c",
          "text": "má vliv na výši nákladů a výnosů u plátců DPH",
          "correct": false
        },
        {
          "key": "d",
          "text": "nemá vliv na výši nákladů a výnosů u plátců i neplátců DPH",
          "correct": false
        }
      ]
    },
    {
      "id": "dph-28",
      "type": "choice",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Nadměrný odpočet DPH představuje:",
      "options": [
        {
          "key": "a",
          "text": "závazek vůči finančnímu úřadu - tj. daňovou povinnost",
          "correct": false
        },
        {
          "key": "b",
          "text": "pohledávku za finančním úřadem",
          "correct": true
        }
      ]
    },
    {
      "id": "dph-29",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "9. účtování DPH.pdf",
      "prompt": "Předpis silniční daně se zaúčtuje: Daň silniční / Ostatní daně a poplatky.",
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
      "id": "dph-30",
      "type": "open",
      "category": "calc",
      "source": "9. účtování DPH.pdf",
      "prompt": "Firma je plátce DPH. Vystavuje fakturu pro odběratele za prodej zboží, základ daně 26 500 Kč. Vypočítejte DPH v základní sazbě (21 %) a částku celkem (vepište částky s mezerou mezi tisíci).",
      "answer": "DPH: 5 565 Kč, celkem: 32 065 Kč"
    },
    {
      "id": "dph-31",
      "type": "choice",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Daňová povinnost u DPH se na účtu DPH projeví jako:",
      "options": [
        {
          "key": "a",
          "text": "zůstatek (saldo) na straně D",
          "correct": true
        },
        {
          "key": "b",
          "text": "zůstatek (saldo) na straně MD",
          "correct": false
        }
      ]
    },
    {
      "id": "dph-32",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "9. účtování DPH.pdf",
      "prompt": "Předpis silniční daně se zaúčtuje: Daň silniční / Ostatní přímé daně.",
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
      "id": "dph-33",
      "type": "multi",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Na účtu DPH se na straně MD zachycuje...",
      "options": [
        {
          "key": "a",
          "text": "daňový závazek",
          "correct": false
        },
        {
          "key": "b",
          "text": "DPH na vstupu",
          "correct": true
        },
        {
          "key": "c",
          "text": "DPH na výstupu",
          "correct": false
        },
        {
          "key": "d",
          "text": "nárok na odpočet",
          "correct": true
        }
      ]
    },
    {
      "id": "dph-34",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "9. účtování DPH.pdf",
      "prompt": "DPH je přímá, vícestupňová daň.",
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
      "id": "dph-35",
      "type": "choice",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "V současné době je snížená sazba daně z přidané hodnoty v České republice:",
      "options": [
        {
          "key": "a",
          "text": "20 %",
          "correct": false
        },
        {
          "key": "b",
          "text": "21 %",
          "correct": false
        },
        {
          "key": "c",
          "text": "12 %",
          "correct": true
        },
        {
          "key": "d",
          "text": "9 %",
          "correct": false
        },
        {
          "key": "e",
          "text": "14 %",
          "correct": false
        }
      ]
    },
    {
      "id": "dph-36",
      "type": "choice",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "DPH představuje:",
      "options": [
        {
          "key": "a",
          "text": "nepřímou daň",
          "correct": true
        },
        {
          "key": "b",
          "text": "přímou daň",
          "correct": false
        }
      ]
    },
    {
      "id": "dph-37",
      "type": "choice",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Vystavená faktura odběrateli za prodané služby u plátce DPH bude zaúčtována: Cena služby 1 000 (D: Tržby z prodeje služeb), DPH 210 (D: DPH), Celkem 1 210 (MD: Odběratelé).",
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
      "id": "dph-38",
      "type": "choice",
      "category": "theory",
      "source": "9. účtování DPH.pdf",
      "prompt": "Přijatá faktura za nakoupený materiál (nejsou náklady spojené s pořízením) bude u plátce DPH zaúčtována: Cena pořízení 200 (MD: Materiál), DPH 42 (MD: DPH), Celkem 242 (D: Dodavatelé).",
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
      "id": "dph-39",
      "type": "open",
      "category": "entry",
      "source": "9. účtování DPH.pdf",
      "prompt": "Zaúčtujte dle účtového rozvrhu: Přijatá faktura za poradenskou službu od advokátní kanceláře - Plátce DPH.",
      "answer": "Ostatní služby, DPH / Dodavatelé"
    }
  ]
});
