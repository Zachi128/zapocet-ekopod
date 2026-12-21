window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
window.EXAM_SUBJECTS.push({
  "id": "12-vlastni-zasoby",
  "name": "12. Vlastní zásoby",
  "description": "Zásoby vlastní výroby, změna stavu výrobků a zvířat, sklizeň, přírůstky a prodej (36 položek z 12. PDF).",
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
      "id": "open",
      "label": "Předpisy MD / D",
      "types": [
        "open"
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
      "file": "12. vlastní zásoby.pdf",
      "type": "mixed",
      "count": 36
    }
  ],
  "questions": [
    {
      "id": "vz-01a",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "1a: Zůstatek účtu \"Změna stavu výrobků\" na straně MD znamená, že úbytky výrobků v běžném období jsou větší než vytvořená produkce, to znamená, že se spotřebují výrobky vyrobené v minulém období.",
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
      "id": "vz-01b",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "1b: Účet \"Změna stavu výrobků\" je pasivní účet, zaúčtované přírůstky výrobků se zapisují na stranu Dal, a úbytky na stranu MD tohoto účtu.",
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
      "id": "vz-01c",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "1c: Výrobky vytvořené uvnitř účetní jednotky se převádějí na sklad v pořizovacích cenách.",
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
      "id": "vz-01d",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "1d: Pokud se u zásob vytvořených vlastní činností účtuje způsobem B, tak přírůstky hmotnosti u zvířat ve výkrmu se neúčtují, ale zapisují se na kartu zvířat.",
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
      "id": "vz-01e",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "1e: Ztráty výrobků v rámci norem přirozených úbytků se účtují jako Manka a škody / Výrobky.",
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
      "id": "vz-02",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Vyskladnění vlastních výrobků k prodeji - 1. krok prodeje (skladová výdejka).",
      "answer": "Změna stavu výrobků / Výrobky"
    },
    {
      "id": "vz-03",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Zaúčtování 2 narozených selat a jejich zařazení na sklad na základě skladové příjemky v ceně.",
      "answer": "Zvířata / Změna stavu zvířat"
    },
    {
      "id": "vz-04a",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-sklizen",
      "stepOrder": 1,
      "source": "12. vlastní zásoby.pdf",
      "prompt": "4a (Způsob A): Sklizeň 100 t pšenice s její převedení na sklad (doklad: skladová příjemka).",
      "answer": "Výrobky / Změna stavu výrobků"
    },
    {
      "id": "vz-04b",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-sklizen",
      "stepOrder": 2,
      "source": "12. vlastní zásoby.pdf",
      "prompt": "4b (Způsob A): Spotřeba pšenice ze sklizně z minulého roku (doklad: skladová výdejka).",
      "answer": "Změna stavu výrobků / Výrobky"
    },
    {
      "id": "vz-04c",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-sklizen",
      "stepOrder": 3,
      "source": "12. vlastní zásoby.pdf",
      "prompt": "4c (Způsob A): Vyskladnění pšenice ze sklizně do spotřeby (doklad: výdejka).",
      "answer": "Změna stavu výrobků / Výrobky"
    },
    {
      "id": "vz-04d",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-sklizen",
      "stepOrder": 4,
      "source": "12. vlastní zásoby.pdf",
      "prompt": "4d (Způsob A): Vyskladnění pšenice ze sklizně k prodeji (doklad: výdejka).",
      "answer": "Změna stavu výrobků / Výrobky"
    },
    {
      "id": "vz-04e",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-sklizen",
      "stepOrder": 5,
      "source": "12. vlastní zásoby.pdf",
      "prompt": "4e (Způsob A): Prodej pšenice ze sklizně na fakturu (doklad: vydaná faktura, neplátce DPH).",
      "answer": "Odběratelé / Tržby za výrobky"
    },
    {
      "id": "vz-05",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Produkce výrobků vlastní výroby při jejich převzetí na sklad (skladová příjemka).",
      "answer": "Výrobky / Změna stavu výrobků"
    },
    {
      "id": "vz-06a",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-zvirata",
      "stepOrder": 1,
      "source": "12. vlastní zásoby.pdf",
      "prompt": "6a (Způsob A): Zaúčtování narozených mladých zvířat - selat (doklad: karta zvířat).",
      "answer": "Zvířata / Změna stavu zvířat"
    },
    {
      "id": "vz-06b",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-zvirata",
      "stepOrder": 2,
      "source": "12. vlastní zásoby.pdf",
      "prompt": "6b (Způsob A): Hmotnostní přírůstek u zvířat ve výkrmu (doklad: karta zvířat).",
      "answer": "Zvířata / Změna stavu zvířat"
    },
    {
      "id": "vz-06c",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-zvirata",
      "stepOrder": 3,
      "source": "12. vlastní zásoby.pdf",
      "prompt": "6c (Způsob A): Spotřeba 10 t krmné pšenice z vlastní sklizně ke krmení zvířat.",
      "answer": "Změna stavu výrobků / Výrobky"
    },
    {
      "id": "vz-06d",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-zvirata",
      "stepOrder": 4,
      "source": "12. vlastní zásoby.pdf",
      "prompt": "6d (Způsob A): Vyskladnění 10 ks prasat ve výkrmu k prodeji zákazníkům (doklad: karta zvířat).",
      "answer": "Změna stavu zvířat / Zvířata"
    },
    {
      "id": "vz-06e",
      "type": "open",
      "category": "entry",
      "blockGroup": "blok2-zvirata",
      "stepOrder": 5,
      "source": "12. vlastní zásoby.pdf",
      "prompt": "6e (Způsob A): Přijatý nákupní list za prodaná prasata ve výkrmu - 2. krok prodeje (doklad: nákupní list, neplátce DPH).",
      "answer": "Odběratelé / Tržby za zvířata"
    },
    {
      "id": "vz-07",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Zúčtování tržby z prodeje vlastních výrobků v ceně prodejní - 2. krok prodeje (vystavená faktura).",
      "answer": "Odběratelé / Tržby za výrobky"
    },
    {
      "id": "vz-08a",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "8a: Převzetí 25 t kukuřice krmné z vlastní sklizně na sklad (doklad: příjemka).",
      "answer": "Výrobky / Změna stavu výrobků"
    },
    {
      "id": "vz-08b",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "8b: Spotřeba kukuřice krmné ze sklizně z minulého roku (doklad: výdejka).",
      "answer": "Změna stavu výrobků / Výrobky"
    },
    {
      "id": "vz-08c",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "8c: Vyskladnění kukuřice krmné ze sklizně ke krmení zvířat (doklad: výdejka).",
      "answer": "Změna stavu výrobků / Výrobky"
    },
    {
      "id": "vz-08d",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "8d: Vyskladnění kukuřice krmné ze sklizně k prodeji - 1. krok prodeje (doklad: výdejka).",
      "answer": "Změna stavu výrobků / Výrobky"
    },
    {
      "id": "vz-08e",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "8e: Prodej kukuřice krmné ze sklizně na fakturu - 2. krok prodeje (doklad: vystavená faktura, neplátce DPH).",
      "answer": "Odběratelé / Tržby za výrobky"
    },
    {
      "id": "vz-09a",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "9a: Za zásoby pořízené vlastní činností jsou považovány: materiál, zboží, výrobky, nedokončená výroba a mladá zvířata.",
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
      "id": "vz-09b",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "9b: Zúčtování produkce vlastní výroby a její užití se rozumí vnitřním obratem hospodářských prostředků.",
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
      "id": "vz-09c",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "9c: Produkce výrobků vlastní výroby převzatá na sklad se účtuje ve vnitropodnikových cenách na bázi kalkulace vlastních nákladů.",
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
      "id": "vz-09d",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "9d: Účty \"Změna stavu zásob vlastní výroby\" jsou výnosové účty, které mohou mít kladný nebo záporný zůstatek.",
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
      "id": "vz-09e",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "9e: Saldo účtu změna stavu zásob na straně D představuje tu část produkce, která může být kdykoliv v budoucnu prodána a může být nositelem zisku.",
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
      "id": "vz-10a",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "10a (Způsob A): Spotřeba 10 t krmné pšenice ze sklizně ke krmení zvířat.",
      "answer": "Změna stavu výrobků / Výrobky"
    },
    {
      "id": "vz-10b",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "10b (Způsob A): Narození telat ve vlastním stádu (doklad: karta zvířat).",
      "answer": "Zvířata / Změna stavu zvířat"
    },
    {
      "id": "vz-10c",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "10c (Způsob A): Hmotnostní přírůstek u telat (doklad: karta zvířat).",
      "answer": "Zvířata / Změna stavu zvířat"
    },
    {
      "id": "vz-10d",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "10d (Způsob A): Přijatý nákupní list za prodaná telata - 2. krok prodeje (doklad: nákupní list, neplátce DPH).",
      "answer": "Odběratelé / Tržby za zvířata"
    },
    {
      "id": "vz-10e",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "10e (Způsob A): Vyskladnění dalších 10 ks telat k prodeji - 1. krok prodeje (doklad: karta zvířat).",
      "answer": "Změna stavu zvířat / Zvířata"
    },
    {
      "id": "vz-11",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Zúčtování tržby z prodeje selete v ceně prodejní (2. krok prodeje) - zaplaceno v hotovosti (PPD).",
      "answer": "Pokladna / Tržby za zvířata"
    },
    {
      "id": "vz-12",
      "type": "open",
      "category": "entry",
      "source": "12. vlastní zásoby.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Vyskladnění vykrmeného selete k prodeji - 1. krok prodeje (skladová výdejka).",
      "answer": "Změna stavu zvířat / Zvířata"
    }
  ]
});
