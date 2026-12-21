window.EXAM_SUBJECTS = window.EXAM_SUBJECTS || [];
window.EXAM_SUBJECTS.push({
  "id": "10-dlouhodoby-majetek",
  "name": "10. Dlouhodobý majetek",
  "description": "Pořízení, zařazení, odpisy, prodej, manka a vyřazení dlouhodobého majetku (40 úloh z 10. PDF).",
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
      "file": "10. dlouhodobý majetek.pdf",
      "type": "mixed",
      "count": 40
    }
  ],
  "questions": [
    {
      "id": "dm-01",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Zařazení zakoupeného služebního automobilu za 350 000 Kč do užívání v podniku (vnitřní účetní doklad).",
      "answer": "HMV / Pořízení DHM"
    },
    {
      "id": "dm-02",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Nakoupený dlouhodobý majetek se oceňuje reprodukční cenou.",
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
      "id": "dm-03",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Zaúčtování zůstatkové ceny částečně odepsaného dlouhodobého hmotného majetku z užívání z důvodu jeho trvalého poškození (interní účetní doklad).",
      "answer": "Manka a škody / Oprávky k DHM"
    },
    {
      "id": "dm-04",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Rozdíl mezi pořizovací cenou dlouhodobého hmotného majetku a oprávkami za uplynulé období tvoří zůstatkovou cenu.",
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
      "id": "dm-05",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Účet \"Oprávky k dlouhodobému majetku\" jsou kontraaktivní účet a vykazují se v rozvaze.",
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
      "id": "dm-06",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Vyřazení a likvidace plně odepsaného stroje z užívání (protokol o vyřazení).",
      "answer": "Oprávky k DHM / HMV"
    },
    {
      "id": "dm-07",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Vklad osobního automobilu podnikatelem do firmy v ocenění 80 000 Kč (vnitřní účetní doklad). Účtujte přímo na majetkový účet, bez souvisejících výdajů.",
      "answer": "HMV / ÚIP"
    },
    {
      "id": "dm-08",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Zaúčtování vlastní dopravy při nákupu nového stroje (VÚD).",
      "answer": "Pořízení DHM / Aktivace VP služeb"
    },
    {
      "id": "dm-09",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: VÚD - Zúčtování ročního odpisu dlouhodobého hmotného majetku dle odpisového plánu.",
      "answer": "Odpisy / Oprávky k DHM"
    },
    {
      "id": "dm-10",
      "type": "choice",
      "category": "theory",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Vystavení faktury odběratelům za prodaný dlouhodobý majetek se bude účtovat: MD: Tržby z prodeje DM / D: Odběratelé.",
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
      "id": "dm-11",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Nákup nového traktoru za 1,5 mil. Kč od dodavatele na fakturu (přijatá faktura, neplátce DPH).",
      "answer": "Pořízení DHM / Dodavatelé"
    },
    {
      "id": "dm-12",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Zaúčtování zůstatkové ceny služebního automobilu z důvodu jeho prodeje (vnitřní účetní doklad).",
      "answer": "ZC prodaného DHM / Oprávky k DHM"
    },
    {
      "id": "dm-13",
      "type": "choice",
      "category": "theory",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Snížení hodnoty hmotných movitých věcí (manko) zjištěné inventurou: MD: Manka a škody / D: HMV.",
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
      "id": "dm-14",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Daňové odpisy se evidují v podniku neúčetně pro potřeby stanovení daňového základu.",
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
      "id": "dm-15",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Výběr 100.000,- Kč podnikatelem z běžného účtu pro osobní potřebu (výpis BÚ).",
      "answer": "ÚIP / Běžný účet"
    },
    {
      "id": "dm-16",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Zaúčtování zůstatkové ceny částečně odepsaného služebního automobilu z důvodu krádeže (VÚD).",
      "answer": "Manka a škody / Oprávky k DHM"
    },
    {
      "id": "dm-17",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Vyřazení plně odepsaného stroje z užívání v účetní jednotce (protokol o vyřazení).",
      "answer": "Oprávky k DHM / HMV"
    },
    {
      "id": "dm-18",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Dlouhodobý majetek se při dodavatelském pořízení oceňuje v ceně pořízení.",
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
      "id": "dm-19",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Účet \"Oprávky k dlouhodobému majetku\" jsou aktivní rozvahovou položkou v kladné hodnotě.",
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
      "id": "dm-20",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: VÚD - Zúčtování ročního odpisu technologické linky dle odpisového plánu.",
      "answer": "Odpisy / Oprávky k DHM"
    },
    {
      "id": "dm-21",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Nákup software za 85 000 Kč od dodavatele na fakturu (přijatá faktura, neplátce DPH). Software nebyl zařazen ihned do užívání.",
      "answer": "Pořízení DNM / Dodavatelé"
    },
    {
      "id": "dm-22",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Do pořizovací ceny dlouhodobého majetku se mimo jiné řadí: doprava, montáž, instalace.",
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
      "id": "dm-23",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Nákup dostihového koně (cena nad 80.000,- Kč) od dodavatele na fakturu (přijatá faktura, neplátce DPH). Účtujte přímo na příslušný majetkový účet (bez souvisejících nákladů).",
      "answer": "Dospělá zvířata / Dodavatelé"
    },
    {
      "id": "dm-24",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Přijatá faktura za přepravu dlouhodobého hmotného majetku zajištěná externím dodavatelem (přijatá faktura).",
      "answer": "Pořízení DHM / Dodavatelé"
    },
    {
      "id": "dm-25",
      "type": "choice",
      "category": "theory",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Zvýšení hodnoty HMV (přebytek) zjištěný inventurou bude zaúčtován: MD: HMV / D: Oprávky k DHM.",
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
      "id": "dm-26",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Zaúčtování zůstatkové ceny částečně odepsaného dlouhodobého hmotného majetku z důvodu prodeje (vnitřní účetní doklad).",
      "answer": "ZC prodaného DHM / Oprávky k DHM"
    },
    {
      "id": "dm-27",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Nákup chovného býka za 95 000 Kč od dodavatele na fakturu (přijatá faktura, neplátce DPH). Účtujte přímo na příslušný majetkový účet bez dalších souvisejících nákladů.",
      "answer": "Dospělá zvířata / Dodavatelé"
    },
    {
      "id": "dm-28",
      "type": "choice",
      "category": "theory",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Vyřazení služebního auta z užívání po ukončení doby odepisování dle odpisového plánu (protokol o vyřazení): MD: Oprávky k DHM / D: HMV.",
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
      "id": "dm-29",
      "type": "choice",
      "category": "theory",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Zaúčtování zůstatkové ceny částečně odepsaného dlouhodobého majetku z důvodu krádeže se bude účtovat: MD: Manka a škody / D: Oprávky k DHM.",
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
      "id": "dm-30",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Daňové odpisy se účtují na příslušné účty dle odpisového plánu.",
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
      "id": "dm-31",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Vystavená faktura odběratelům za prodaný služební automobil (vystavená faktura, neplátce DPH).",
      "answer": "Odběratelé / Tržby z prodeje DM"
    },
    {
      "id": "dm-32",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Doklad, podle kterého účetní jednotka eviduje roční odpisy dlouhodobého majetku, se nazývá Odpisový plán.",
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
      "id": "dm-33",
      "type": "choice",
      "category": "theory",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Zaúčtování zůstatkové ceny dlouhodobého hmotného majetku z důvodu prodeje před uplynutím celkové doby odepisování: MD: Oprávky k DHM / D: ZC prodaného DHM.",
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
      "id": "dm-34",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Goodwill patří do dlouhodobého nehmotného majetku.",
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
      "id": "dm-35",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Zařazení zakoupené kompletní smontované technologické linky do užívání v ocenění 155 000 Kč (vnitřní účetní doklad).",
      "answer": "HMV / Pořízení DHM"
    },
    {
      "id": "dm-36",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Mladý dobytek určený k výkrmu není součástí dlouhodobého hmotného majetku.",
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
      "id": "dm-37",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Pořizovací cena dlouhodobého majetku zahrnuje cenu majetku plus veškeré nezbytné náklady spojené s pořízením.",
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
      "id": "dm-38",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Zbytková hodnota dlouhodobého majetku je odůvodnitelná částka, která by mohla být získána při vyřazení dlouhodobého majetku.",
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
      "id": "dm-39",
      "type": "open",
      "category": "entry",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Napište účtovací předpis ve tvaru MD / D: Prodej nepotřebného stroje odběratelům za hotové - 2. krok prodeje (příjmový pokladní doklad, neplátce DPH).",
      "answer": "Pokladna / Tržby z prodeje DM"
    },
    {
      "id": "dm-40",
      "type": "choice",
      "category": "theory",
      "blockGroup": "blok3",
      "source": "10. dlouhodobý majetek.pdf",
      "prompt": "Dlouhodobý majetek se odepisuje maximálně do 100 % ceny pořízení.",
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
