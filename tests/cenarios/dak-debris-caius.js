// Cenário gerado automaticamente por tests/replay.js a partir de um duelo real.
const fs = require('fs'), path = require('path');
const el=()=>({style:{},classList:{toggle(){}},addEventListener(){},textContent:'',innerHTML:'',querySelector:()=>el(),querySelectorAll:()=>[],appendChild(){},getBoundingClientRect:()=>({})});
global.window=globalThis;global.addEventListener=()=>{};global.removeEventListener=()=>{};
global.document={createElement:()=>({...el(),attachShadow:()=>el()}),querySelector:()=>null,querySelectorAll:()=>[],body:el(),documentElement:el()};
global.getComputedStyle=()=>({fontFamily:''});
const store={};global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
performance.getEntriesByType=()=>[];
eval(fs.readFileSync(path.join(__dirname,'..','.build','test.js'),'utf8'));
const {S}=window.__DA_TEST();
for(const c of JSON.parse(fs.readFileSync(path.join(__dirname,'..','cards.json'),'utf8'))) S.byCode.set(+c.id,c);
const ENTRIES = [
  {
    "label": "D1.1 T2 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 2,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 34,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": []
          },
          {
            "lp": 8000,
            "deckSize": 35,
            "handSize": 6,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 70342110,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 14943837,
            "controller": 1,
            "location": 2,
            "sequence": 5
          }
        ],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "monster_sets": [
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 14943837,
            "controller": 1,
            "location": 2,
            "sequence": 5
          }
        ],
        "spell_sets": [
          {
            "code": 70342110,
            "controller": 1,
            "location": 2,
            "sequence": 3
          },
          {
            "code": 97077563,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.2 T2 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 2,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 14943837,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 34,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": []
          },
          {
            "lp": 8000,
            "deckSize": 35,
            "handSize": 5,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 70342110,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "monster_sets": [],
        "spell_sets": [
          {
            "code": 70342110,
            "controller": 1,
            "location": 2,
            "sequence": 3
          },
          {
            "code": 97077563,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.3 T2 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 2,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 14943837,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 34,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": []
          },
          {
            "lp": 8000,
            "deckSize": 35,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 70342110
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "monster_sets": [],
        "spell_sets": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.4 T2 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 2,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 14943837,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 34,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": []
          },
          {
            "lp": 8000,
            "deckSize": 35,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 70342110
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [],
        "attacks": [
          {
            "code": 14943837,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.5 T2 Batalha (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 2,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 14943837,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 34,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": []
          },
          {
            "lp": 8000,
            "deckSize": 35,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 70342110
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 0,
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 8
          }
        ]
      }
    }
  },
  {
    "label": "D1.6 T2 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 2,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": {
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 8
          },
          "turn": 2,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 34,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": []
          },
          {
            "lp": 7000,
            "deckSize": 35,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 70342110
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [],
        "attacks": []
      }
    }
  },
  {
    "label": "D1.7 T2 Main 2 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 2,
        "turnPlayer": 1,
        "phase": 256,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 34,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": []
          },
          {
            "lp": 7000,
            "deckSize": 35,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 70342110
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": false,
        "to_ep": true,
        "summons": [],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "monster_sets": [],
        "spell_sets": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.8 T3 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 3,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 0,
          "attacker": {
            "controller": 0,
            "location": 4,
            "sequence": 1,
            "position": 1
          },
          "target": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "turn": 3,
          "phase": 8
        },
        "attackedSeqs": [
          "0:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 33,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": []
          },
          {
            "lp": 7000,
            "deckSize": 35,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 70342110
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 70342110,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.9 T4 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 4,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 33,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 7000,
            "deckSize": 34,
            "handSize": 5,
            "graveSize": 1,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110
            ],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "monster_sets": [
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "spell_sets": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "activates": [],
        "pos_changes": [
          {
            "code": 14943837,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.10 T4 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 4,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 33,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 7000,
            "deckSize": 34,
            "handSize": 5,
            "graveSize": 1,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110
            ],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "monster_sets": [
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "spell_sets": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.11 T6 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 7000,
            "deckSize": 33,
            "handSize": 6,
            "graveSize": 1,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110
            ],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 87910978,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "monster_sets": [
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "spell_sets": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 2,
            "sequence": 3
          },
          {
            "code": 87910978,
            "controller": 1,
            "location": 2,
            "sequence": 5
          }
        ],
        "activates": [
          {
            "code": 87910978,
            "controller": 1,
            "location": 2,
            "sequence": 5
          }
        ],
        "pos_changes": [
          {
            "code": 14943837,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.12 T6 Main 1 (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 1,
        "chainCodes": [
          87910978
        ],
        "myAct": 87910978,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 87910978,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 5,
            "graveSize": 1,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 87910978
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110
            ],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 93346024,
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 4
          },
          {
            "code": 980973,
            "controller": 0,
            "location": 4,
            "sequence": 1,
            "position": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.13 T6 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 87910978,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 5,
            "graveSize": 2,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978
            ],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          },
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "monster_sets": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          },
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "spell_sets": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "activates": [],
        "pos_changes": [
          {
            "code": 14943837,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 93346024,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.14 T6 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 87910978,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 5,
            "graveSize": 2,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978
            ],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          },
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "monster_sets": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          },
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "spell_sets": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "activates": [],
        "pos_changes": [
          {
            "code": 14943837,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.15 T6 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 87910978,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 5,
            "graveSize": 2,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978
            ],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          },
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "monster_sets": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 2
          },
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "spell_sets": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.16 T6 Main 1 (tributo)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 87910978,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 0,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 5,
            "graveSize": 2,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978
            ],
            "removed": [],
            "hand": [
              {
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 20,
        "player": 1,
        "min": 2,
        "max": 2,
        "selects": [
          {
            "code": 14943837,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 93346024,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.17 T6 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 1,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 4,
            "graveSize": 3,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 97077563,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "monster_sets": [],
        "spell_sets": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.18 T6 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 1,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.19 T6 Main 1 (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 1,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 85087012,
                "atk": 400,
                "def": 400,
                "level": 3
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 85087012,
            "controller": 1,
            "location": 2,
            "sequence": 0,
            "position": 10
          },
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 2,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.20 T6 Main 1 (posição)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 1,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 19,
        "player": 1,
        "code": 20932152
      }
    }
  },
  {
    "label": "D1.21 T6 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 20932152,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 1,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.22 T6 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 20932152,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 1,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [],
        "attacks": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.23 T6 Batalha (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 20932152,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 8000,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 1,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2800,
                "def": 2400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 980973,
            "controller": 0,
            "location": 4,
            "sequence": 1,
            "position": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.24 T6 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 6,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 32,
            "handSize": 4,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [],
        "attacks": []
      }
    }
  },
  {
    "label": "D1.25 T7 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 7,
        "turnPlayer": 0,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 5,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.26 T7 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 7,
        "turnPlayer": 0,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 5,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.27 T7 Standby (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 7,
        "turnPlayer": 0,
        "phase": 2,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 5,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.28 T7 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 7,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 4,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.29 T7 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 7,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 980973,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.30 T7 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 7,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 980973,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.31 T7 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 7,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 980973,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.32 T7 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 7,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 980973,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.33 T7 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 7,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 980973,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.34 T7 Main 2 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 7,
        "turnPlayer": 0,
        "phase": 256,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.35 T7 Fim (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 7,
        "turnPlayer": 0,
        "phase": 512,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 33,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.36 T8 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.37 T8 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.38 T8 Standby (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 2,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.39 T8 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "spell_sets": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "activates": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "pos_changes": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.40 T8 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.41 T8 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "spell_sets": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "activates": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "pos_changes": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.42 T8 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.43 T8 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 2,
        "chainCodes": [
          12607053,
          47297616
        ],
        "myAct": 47297616,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 3,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 12607053
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 2300,
                "def": 1900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.44 T8 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 4,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.45 T8 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 4,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.46 T8 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 4,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "attacks": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.47 T8 Batalha (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 4,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 980973,
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.48 T8 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": {
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "turn": 8,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 4,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.49 T8 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": {
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "turn": 8,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 6900,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 4,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.50 T8 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": {
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "turn": 8,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 6300,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "attacks": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.51 T8 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 1,
            "position": 1
          },
          "target": null,
          "turn": 8,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0",
          "1:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 6300,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.52 T8 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 1,
            "position": 1
          },
          "target": null,
          "turn": 8,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0",
          "1:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 6300,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.53 T8 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 1,
            "position": 1
          },
          "target": null,
          "turn": 8,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0",
          "1:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "attacks": []
      }
    }
  },
  {
    "label": "D1.54 T8 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 1,
            "position": 1
          },
          "target": null,
          "turn": 8,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0",
          "1:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.55 T8 Main 2 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 256,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": [
          "1:0",
          "1:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 2,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": false,
        "to_ep": true,
        "summons": [
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "spell_sets": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "activates": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.56 T8 Main 2 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 256,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": [
          "1:0",
          "1:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.57 T8 Main 2 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 256,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": [
          "1:0",
          "1:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": false,
        "to_ep": true,
        "summons": [
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 11819616,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "spell_sets": [],
        "activates": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "description": 101793202700288
          }
        ],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.58 T8 Fim (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 8,
        "turnPlayer": 1,
        "phase": 512,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": [
          "1:0",
          "1:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 31,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.59 T9 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 4,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          },
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.60 T9 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 4,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.61 T9 Standby (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 2,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 4,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.62 T9 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 75830094,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.63 T9 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 75830094,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.64 T9 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 75830094,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.65 T9 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 0,
          "attacker": {
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": {
            "controller": 1,
            "location": 4,
            "sequence": 1,
            "position": 1
          },
          "turn": 9,
          "phase": 8
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.66 T9 Batalha (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 1,
        "chainCodes": [
          14087893
        ],
        "myAct": 14087893,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 14087893,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": true,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 75830094,
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          {
            "code": 47297616,
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 4,
            "sequence": 1,
            "position": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.67 T9 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 2,
        "chainCodes": [
          14087893,
          47297616
        ],
        "myAct": 47297616,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 4,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1800,
                "def": 1400,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": true,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.68 T9 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 5,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1300,
                "def": 900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.69 T9 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 6200,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 5,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1300,
                "def": 900,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.70 T9 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1300,
                "def": 900,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.71 T9 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1300,
                "def": 900,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.72 T9 Main 2 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 256,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 5,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1300,
                "def": 900,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.73 T9 Fim (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 512,
        "chainLen": 2,
        "chainCodes": [
          75830094,
          47297616
        ],
        "myAct": 47297616,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 1300,
                "def": 900,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.74 T9 Fim (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 512,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.75 T9 Fim (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 9,
        "turnPlayer": 0,
        "phase": 512,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 32,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.76 T10 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 2,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 58120309,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.77 T10 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 2,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 58120309,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.78 T10 Standby (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 2,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 2,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 58120309,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.79 T10 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 2,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 58120309,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [
          {
            "code": 58120309,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "activates": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "description": 101793202700288
          }
        ],
        "pos_changes": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.80 T10 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.81 T10 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "description": 101793202700288
          }
        ],
        "pos_changes": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.82 T10 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.83 T10 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "description": 101793202700288
          }
        ],
        "attacks": [
          {
            "code": 47297616,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.84 T10 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": null,
          "turn": 10,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.85 T10 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": null,
          "turn": 10,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 5600,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.86 T10 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": null,
          "turn": 10,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "description": 101793202700288
          }
        ],
        "attacks": []
      }
    }
  },
  {
    "label": "D1.87 T10 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": null,
          "turn": 10,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.88 T10 Fim (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 10,
        "turnPlayer": 1,
        "phase": 512,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 30,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.89 T11 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 11,
        "turnPlayer": 0,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 4,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.90 T11 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 11,
        "turnPlayer": 0,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 4,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.91 T11 Standby (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 11,
        "turnPlayer": 0,
        "phase": 2,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 4,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.92 T11 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 11,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 11091375,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.93 T11 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 11,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 11091375,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.94 T11 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 11,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 11091375,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.95 T11 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 11,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 0,
          "attacker": {
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "turn": 11,
          "phase": 8
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.96 T11 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 11,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 0,
          "attacker": {
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "turn": 11,
          "phase": 8
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 5300,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 6,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 47297616,
                "atk": 800,
                "def": 400,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 97077563,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10,
            "description": 101793202700288
          }
        ]
      }
    }
  },
  {
    "label": "D1.97 T11 Batalha (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 11,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 1,
        "chainCodes": [
          47297616
        ],
        "myAct": 47297616,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": true
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 7,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 97077563
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 58120309
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152,
              47297616
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 16,
            "sequence": 5,
            "position": 5
          },
          {
            "code": 85087012,
            "controller": 1,
            "location": 16,
            "sequence": 3,
            "position": 5
          },
          {
            "code": 14943837,
            "controller": 1,
            "location": 16,
            "sequence": 2,
            "position": 5
          }
        ]
      }
    }
  },
  {
    "label": "D1.98 T11 Batalha (posição)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 11,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 1,
        "chainCodes": [
          47297616
        ],
        "myAct": 47297616,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 47297616,
          "fromGrave": true
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 31,
            "handSize": 1,
            "graveSize": 9,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              14943837,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 19,
        "player": 1,
        "code": 14943837
      }
    }
  },
  {
    "label": "D1.99 T12 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 12,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 30,
            "handSize": 2,
            "graveSize": 8,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 60082869,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [
          {
            "code": 60082869,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "activates": [],
        "pos_changes": [
          {
            "code": 14943837,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.100 T12 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 12,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 29,
            "handSize": 3,
            "graveSize": 6,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 30,
            "handSize": 1,
            "graveSize": 8,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 60082869
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": [
          {
            "code": 14943837,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.101 T14 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 14,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 27,
            "handSize": 3,
            "graveSize": 8,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 29,
            "handSize": 2,
            "graveSize": 9,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 60082869
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 26202165,
                "atk": 1000,
                "def": 600,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 26202165,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 26202165,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.102 T14 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 14,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 27,
            "handSize": 3,
            "graveSize": 8,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 29,
            "handSize": 1,
            "graveSize": 9,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 26202165,
                "atk": 1000,
                "def": 600,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 60082869
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.103 T15 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 15,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 26,
            "handSize": 3,
            "graveSize": 8,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 29,
            "handSize": 1,
            "graveSize": 9,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 26202165,
                "atk": 1000,
                "def": 600,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 60082869
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 60082869,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.104 T15 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 15,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 26,
            "handSize": 2,
            "graveSize": 8,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 29,
            "handSize": 1,
            "graveSize": 9,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 26202165,
                "atk": 1000,
                "def": 600,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 60082869
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 60082869,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.105 T15 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 15,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 26,
            "handSize": 2,
            "graveSize": 8,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 29,
            "handSize": 1,
            "graveSize": 9,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 26202165,
                "atk": 1000,
                "def": 600,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 60082869
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 60082869,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.106 T15 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 15,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 26,
            "handSize": 2,
            "graveSize": 8,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 29,
            "handSize": 1,
            "graveSize": 9,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 26202165,
                "atk": 1000,
                "def": 600,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 60082869
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 60082869,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.107 T15 Batalha (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 15,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 1,
        "chainCodes": [
          60082869
        ],
        "myAct": 60082869,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 60082869,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 26,
            "handSize": 2,
            "graveSize": 8,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 29,
            "handSize": 1,
            "graveSize": 9,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 26202165,
                "atk": 1000,
                "def": 600,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 60082869
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 0,
            "controller": 0,
            "location": 8,
            "sequence": 0,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.108 T15 Batalha (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 15,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 1,
        "chainCodes": [
          26202165
        ],
        "myAct": 26202165,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 26202165,
          "fromGrave": true
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 26,
            "handSize": 2,
            "graveSize": 9,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 29,
            "handSize": 1,
            "graveSize": 11,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 21502796,
            "controller": 1,
            "location": 1,
            "sequence": 26,
            "position": 8
          },
          {
            "code": 33508719,
            "controller": 1,
            "location": 1,
            "sequence": 23,
            "position": 8
          },
          {
            "code": 5220687,
            "controller": 1,
            "location": 1,
            "sequence": 21,
            "position": 8
          },
          {
            "code": 15341821,
            "controller": 1,
            "location": 1,
            "sequence": 18,
            "position": 8
          },
          {
            "code": 21502796,
            "controller": 1,
            "location": 1,
            "sequence": 17,
            "position": 8
          },
          {
            "code": 48686504,
            "controller": 1,
            "location": 1,
            "sequence": 13,
            "position": 8
          },
          {
            "code": 14943837,
            "controller": 1,
            "location": 1,
            "sequence": 10,
            "position": 8
          },
          {
            "code": 16226786,
            "controller": 1,
            "location": 1,
            "sequence": 8,
            "position": 8
          },
          {
            "code": 48686504,
            "controller": 1,
            "location": 1,
            "sequence": 7,
            "position": 8
          },
          {
            "code": 21502796,
            "controller": 1,
            "location": 1,
            "sequence": 6,
            "position": 8
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 1,
            "sequence": 5,
            "position": 8
          },
          {
            "code": 15341821,
            "controller": 1,
            "location": 1,
            "sequence": 4,
            "position": 8
          },
          {
            "code": 5220687,
            "controller": 1,
            "location": 1,
            "sequence": 1,
            "position": 8
          }
        ]
      }
    }
  },
  {
    "label": "D1.109 T16 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 16,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 26,
            "handSize": 2,
            "graveSize": 9,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 27,
            "handSize": 3,
            "graveSize": 11,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 33508719,
                "atk": 700,
                "def": 600,
                "level": 2
              },
              {
                "code": 16226786,
                "atk": 200,
                "def": 500,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 33508719,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 16226786,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 33508719,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 16226786,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.110 T16 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 16,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 26,
            "handSize": 2,
            "graveSize": 9,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 27,
            "handSize": 2,
            "graveSize": 11,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 16226786,
                "atk": 200,
                "def": 500,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 33508719,
                "atk": 700,
                "def": 600,
                "level": 2
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.111 T17 Batalha (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 17,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 1,
        "chainCodes": [
          16226786
        ],
        "myAct": 16226786,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 16226786,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:2"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 25,
            "handSize": 2,
            "graveSize": 9,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 75830094,
                "atk": 1600,
                "def": 1000,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 27,
            "handSize": 2,
            "graveSize": 11,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 16226786,
                "atk": 200,
                "def": 500,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 33508719,
                "atk": 700,
                "def": 600,
                "level": 2
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 48229808,
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          {
            "code": 0,
            "controller": 0,
            "location": 4,
            "sequence": 1,
            "position": 8
          },
          {
            "code": 75830094,
            "controller": 0,
            "location": 4,
            "sequence": 2,
            "position": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.112 T18 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 18,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 24,
            "handSize": 2,
            "graveSize": 11,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11224103,
                "atk": 2300,
                "def": 1600,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 26,
            "handSize": 3,
            "graveSize": 12,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 33508719,
                "atk": 700,
                "def": 600,
                "level": 2
              },
              {
                "code": 70342110,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 33508719,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 33508719,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "spell_sets": [
          {
            "code": 70342110,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.113 T18 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 18,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 24,
            "handSize": 2,
            "graveSize": 11,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11224103,
                "atk": 2300,
                "def": 1600,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 26,
            "handSize": 2,
            "graveSize": 12,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 33508719,
                "atk": 700,
                "def": 600,
                "level": 2
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              },
              {
                "code": 70342110,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [
          {
            "code": 70342110,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.114 T18 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 18,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 24,
            "handSize": 2,
            "graveSize": 11,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11224103,
                "atk": 2300,
                "def": 1600,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 26,
            "handSize": 1,
            "graveSize": 12,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 33508719,
                "atk": 700,
                "def": 600,
                "level": 2
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 70342110
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.115 T19 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 19,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 0,
          "attacker": {
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 8
          },
          "turn": 19,
          "phase": 8
        },
        "attackedSeqs": [
          "0:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 23,
            "handSize": 1,
            "graveSize": 11,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11224103,
                "atk": 2300,
                "def": 1600,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 26,
            "handSize": 1,
            "graveSize": 12,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 33508719,
                "atk": 700,
                "def": 600,
                "level": 2
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 70342110
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786
            ],
            "removed": [],
            "hand": [
              {
                "code": 11819616,
                "atk": 2800,
                "def": 2600,
                "level": 8
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 70342110,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.116 T19 Batalha (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 19,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 0,
          "attacker": {
            "controller": 0,
            "location": 4,
            "sequence": 2,
            "position": 1
          },
          "target": null,
          "turn": 19,
          "phase": 8
        },
        "attackedSeqs": [
          "0:0",
          "0:2"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 18,
            "handSize": 5,
            "graveSize": 12,
            "banishSize": 1,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11224103,
                "atk": 2300,
                "def": 1600,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 980973,
                "atk": 1200,
                "def": 900,
                "level": 3
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377
            ],
            "removed": [
              75830094
            ]
          },
          {
            "lp": 4200,
            "deckSize": 21,
            "handSize": 5,
            "graveSize": 14,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 70342110
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 70342110,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.117 T20 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 17,
            "handSize": 2,
            "graveSize": 13,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 6,
            "graveSize": 15,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              {
                "code": 67169062,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.118 T20 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 17,
            "handSize": 2,
            "graveSize": 13,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 6,
            "graveSize": 15,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              {
                "code": 67169062,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.119 T20 Standby (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 2,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 17,
            "handSize": 2,
            "graveSize": 13,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 6,
            "graveSize": 15,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              {
                "code": 67169062,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.120 T20 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 17,
            "handSize": 2,
            "graveSize": 13,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 6,
            "graveSize": 15,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              {
                "code": 67169062,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 21502796,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 5220687,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 21502796,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 5220687,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "spell_sets": [
          {
            "code": 53582587,
            "controller": 1,
            "location": 2,
            "sequence": 2
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3
          },
          {
            "code": 67169062,
            "controller": 1,
            "location": 2,
            "sequence": 5
          }
        ],
        "activates": [
          {
            "code": 67169062,
            "controller": 1,
            "location": 2,
            "sequence": 5
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.121 T20 Main 1 (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 1,
        "chainCodes": [
          67169062
        ],
        "myAct": 67169062,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 67169062,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 17,
            "handSize": 2,
            "graveSize": 13,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 5,
            "graveSize": 15,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 67169062
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 5,
        "max": 5,
        "selects": [
          {
            "code": 33508719,
            "controller": 1,
            "location": 16,
            "sequence": 13,
            "position": 5
          },
          {
            "code": 11819616,
            "controller": 1,
            "location": 16,
            "sequence": 12,
            "position": 5
          },
          {
            "code": 16226786,
            "controller": 1,
            "location": 16,
            "sequence": 11,
            "position": 5
          },
          {
            "code": 26202165,
            "controller": 1,
            "location": 16,
            "sequence": 10,
            "position": 5
          },
          {
            "code": 14943837,
            "controller": 1,
            "location": 16,
            "sequence": 8,
            "position": 5
          },
          {
            "code": 47297616,
            "controller": 1,
            "location": 16,
            "sequence": 5,
            "position": 5
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 16,
            "sequence": 4,
            "position": 5
          },
          {
            "code": 85087012,
            "controller": 1,
            "location": 16,
            "sequence": 2,
            "position": 5
          }
        ]
      }
    }
  },
  {
    "label": "D1.122 T20 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 2,
        "chainCodes": [
          67169062,
          48229808
        ],
        "myAct": 67169062,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 48229808,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 17,
            "handSize": 2,
            "graveSize": 13,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 5,
            "graveSize": 15,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 67169062
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.123 T20 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 3,
        "chainCodes": [
          67169062,
          48229808,
          83968380
        ],
        "myAct": 67169062,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 83968380,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 17,
            "handSize": 2,
            "graveSize": 13,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 83968380
              },
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 5,
            "graveSize": 15,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 67169062
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.124 T20 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 83968380,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 16,
            "handSize": 3,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 5,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.125 T20 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 83968380,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 16,
            "handSize": 3,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 5,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 21502796,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 5220687,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 21502796,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 5220687,
            "controller": 1,
            "location": 2,
            "sequence": 4
          }
        ],
        "spell_sets": [
          {
            "code": 53582587,
            "controller": 1,
            "location": 2,
            "sequence": 2
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "activates": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.126 T20 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 83968380,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 16,
            "handSize": 3,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 4,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.127 T20 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 83968380,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 16,
            "handSize": 3,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 4,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 53582587,
                "atk": 0,
                "def": 0,
                "level": 0
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [
          {
            "code": 53582587,
            "controller": 1,
            "location": 2,
            "sequence": 2
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "activates": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 3
          }
        ],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.128 T20 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 83968380,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 16,
            "handSize": 3,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 3,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 53582587
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 2,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.129 T20 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 83968380,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 16,
            "handSize": 3,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 3,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 53582587
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 14087893,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "activates": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.130 T20 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 20,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 83968380,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 16,
            "handSize": 3,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 2,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 53582587
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.131 T21 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 4,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 2,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 53582587
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.132 T21 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 4,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 2,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 53582587
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.133 T21 Standby (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 2,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 4,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 2,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 53582587
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.134 T21 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 0,
          "code": 11091375,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 3,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 2,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 53582587
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 53582587,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10
          },
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.135 T21 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 2,
        "chainCodes": [
          53582587,
          51452091
        ],
        "myAct": 53582587,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 51452091,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 3,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": true,
                "known": true,
                "code": 51452091
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 2,
            "graveSize": 16,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 53582587
              },
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.136 T21 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 51452091,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 3,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": true,
                "known": true,
                "code": 51452091
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 2,
            "graveSize": 17,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.137 T21 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 1,
        "chainCodes": [
          19613556
        ],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 0,
          "code": 19613556,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 2,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 19613556
              },
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": true,
                "known": true,
                "code": 51452091
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 2,
            "graveSize": 17,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": false,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 14087893,
            "controller": 1,
            "location": 8,
            "sequence": 1,
            "position": 10
          }
        ]
      }
    }
  },
  {
    "label": "D1.138 T21 Main 1 (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 4,
        "chainLen": 2,
        "chainCodes": [
          19613556,
          14087893
        ],
        "myAct": 14087893,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 14087893,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 2,
            "graveSize": 14,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": false,
                "atkPos": false,
                "known": false,
                "code": 0,
                "atk": null,
                "def": null,
                "level": null
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 1900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 19613556
              },
              {
                "seq": 1,
                "faceup": false,
                "known": false,
                "code": 0
              },
              {
                "seq": 2,
                "faceup": true,
                "known": true,
                "code": 51452091
              },
              {
                "seq": 3,
                "faceup": false,
                "known": false,
                "code": 0
              },
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 2,
            "graveSize": 17,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "known": true,
                "code": 14087893
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 48229808,
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          {
            "code": 11091375,
            "controller": 0,
            "location": 4,
            "sequence": 2,
            "position": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.139 T21 Batalha (efeito sim/não)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 0,
          "attacker": {
            "controller": 0,
            "location": 4,
            "sequence": 2,
            "position": 1
          },
          "target": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 8
          },
          "turn": 21,
          "phase": 8
        },
        "attackedSeqs": [
          "0:2"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 1,
            "graveSize": 18,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 2900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 2,
            "graveSize": 18,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 12,
        "player": 1,
        "code": 5220687
      }
    }
  },
  {
    "label": "D1.140 T21 Batalha (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 1,
        "chainCodes": [
          5220687
        ],
        "myAct": 5220687,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 5220687,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:2"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 1,
            "graveSize": 18,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 2900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 20,
            "handSize": 2,
            "graveSize": 18,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 5220687,
                "atk": 1100,
                "def": 1800,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 21502796,
            "controller": 1,
            "location": 1,
            "sequence": 16,
            "position": 8
          },
          {
            "code": 21502796,
            "controller": 1,
            "location": 1,
            "sequence": 8,
            "position": 8
          }
        ]
      }
    }
  },
  {
    "label": "D1.141 T21 Batalha (sim/não)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 1,
        "chainCodes": [
          21502796
        ],
        "myAct": 21502796,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 21502796,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:2",
          "0:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 1,
            "graveSize": 18,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 2900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 19,
            "handSize": 2,
            "graveSize": 19,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 13,
        "player": 1
      }
    }
  },
  {
    "label": "D1.142 T21 Batalha (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 21,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 1,
        "chainCodes": [
          21502796
        ],
        "myAct": 21502796,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 21502796,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:2",
          "0:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 1,
            "graveSize": 18,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48229808,
                "atk": 3000,
                "def": 1800,
                "level": 8
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 2900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 19,
            "handSize": 2,
            "graveSize": 19,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 48229808,
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          {
            "code": 93346024,
            "controller": 0,
            "location": 4,
            "sequence": 1,
            "position": 1
          },
          {
            "code": 11091375,
            "controller": 0,
            "location": 4,
            "sequence": 2,
            "position": 1
          },
          {
            "code": 40619825,
            "controller": 0,
            "location": 8,
            "sequence": 0,
            "position": 5
          },
          {
            "code": 21502796,
            "controller": 1,
            "location": 4,
            "sequence": 1,
            "position": 4
          }
        ]
      }
    }
  },
  {
    "label": "D1.143 T22 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 22,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 1,
            "graveSize": 19,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 2900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 15,
            "handSize": 3,
            "graveSize": 23,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796
            ],
            "removed": [],
            "hand": [
              {
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 21502796,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 15341821,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 21502796,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 15341821,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.144 T22 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 22,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 1,
            "graveSize": 19,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              null,
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 2900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 15,
            "handSize": 2,
            "graveSize": 23,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.145 T23 Batalha (sim/não)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 23,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 1,
        "chainCodes": [
          21502796
        ],
        "myAct": 21502796,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 21502796,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 14,
            "handSize": 0,
            "graveSize": 19,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 2000,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 2900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              {
                "seq": 1,
                "faceup": true,
                "known": true,
                "code": 99597615
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 15,
            "handSize": 2,
            "graveSize": 23,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 13,
        "player": 1
      }
    }
  },
  {
    "label": "D1.146 T23 Batalha (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 23,
        "turnPlayer": 0,
        "phase": 8,
        "chainLen": 1,
        "chainCodes": [
          21502796
        ],
        "myAct": 21502796,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 21502796,
          "fromGrave": false
        },
        "attackedSeqs": [
          "0:1"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 14,
            "handSize": 0,
            "graveSize": 19,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 2000,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 2,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 11091375,
                "atk": 2900,
                "def": 1600,
                "level": 4
              },
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              {
                "seq": 1,
                "faceup": true,
                "known": true,
                "code": 99597615
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 4200,
            "deckSize": 15,
            "handSize": 2,
            "graveSize": 23,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 21502796,
                "atk": 200,
                "def": 100,
                "level": 2
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 93346024,
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          {
            "code": 93346024,
            "controller": 0,
            "location": 4,
            "sequence": 1,
            "position": 1
          },
          {
            "code": 11091375,
            "controller": 0,
            "location": 4,
            "sequence": 2,
            "position": 1
          },
          {
            "code": 40619825,
            "controller": 0,
            "location": 8,
            "sequence": 0,
            "position": 5
          },
          {
            "code": 99597615,
            "controller": 0,
            "location": 8,
            "sequence": 1,
            "position": 5
          },
          {
            "code": 21502796,
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 4
          }
        ]
      }
    }
  },
  {
    "label": "D1.147 T24 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 24,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 2900,
            "deckSize": 11,
            "handSize": 3,
            "graveSize": 27,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              48686504,
              9748752,
              44095762,
              21502796
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              },
              {
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 15341821,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 14943837,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 15341821,
            "controller": 1,
            "location": 2,
            "sequence": 1
          },
          {
            "code": 14943837,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.148 T24 Main 1 (efeito sim/não)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 24,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 14943837,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 2900,
            "deckSize": 11,
            "handSize": 2,
            "graveSize": 27,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              48686504,
              9748752,
              44095762,
              21502796
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 12,
        "player": 1,
        "code": 14943837
      }
    }
  },
  {
    "label": "D1.149 T24 Main 1 (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 24,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 1,
        "chainCodes": [
          14943837
        ],
        "myAct": 14943837,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 14943837,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 2900,
            "deckSize": 11,
            "handSize": 2,
            "graveSize": 27,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              48686504,
              9748752,
              44095762,
              21502796
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 21502796,
            "controller": 1,
            "location": 16,
            "sequence": 26,
            "position": 5
          },
          {
            "code": 48686504,
            "controller": 1,
            "location": 16,
            "sequence": 23,
            "position": 5
          },
          {
            "code": 21502796,
            "controller": 1,
            "location": 16,
            "sequence": 22,
            "position": 5
          },
          {
            "code": 16226786,
            "controller": 1,
            "location": 16,
            "sequence": 11,
            "position": 5
          },
          {
            "code": 85087012,
            "controller": 1,
            "location": 16,
            "sequence": 2,
            "position": 5
          }
        ]
      }
    }
  },
  {
    "label": "D1.150 T24 Main 1 (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 24,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 48686504,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 2900,
            "deckSize": 11,
            "handSize": 2,
            "graveSize": 26,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48686504,
                "atk": 500,
                "def": 1400,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 48686504,
            "controller": 1,
            "location": 4,
            "sequence": 1,
            "position": 1,
            "description": 51051499618304
          }
        ]
      }
    }
  },
  {
    "label": "D1.151 T24 Main 1 (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 24,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 1,
        "chainCodes": [
          48686504
        ],
        "myAct": 48686504,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 48686504,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 2900,
            "deckSize": 11,
            "handSize": 2,
            "graveSize": 26,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 48686504,
                "atk": 500,
                "def": 1400,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 26,
        "player": 1,
        "min": 1,
        "max": 1,
        "select_cards": [
          {
            "code": 48686504,
            "controller": 1,
            "location": 4,
            "sequence": 1,
            "position": 1
          }
        ],
        "unselect_cards": []
      }
    }
  },
  {
    "label": "D1.152 T24 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 24,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 48686504,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 2900,
            "deckSize": 11,
            "handSize": 2,
            "graveSize": 27,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.153 T24 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 24,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 48686504,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 2900,
            "deckSize": 11,
            "handSize": 2,
            "graveSize": 27,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [],
        "attacks": [
          {
            "code": 14943837,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.154 T24 Main 2 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 24,
        "turnPlayer": 1,
        "phase": 256,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 15,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 2900,
            "deckSize": 11,
            "handSize": 2,
            "graveSize": 27,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 14943837,
                "atk": 1000,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": false,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.155 T26 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 26,
        "turnPlayer": 1,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 14,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 2300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 10,
            "handSize": 3,
            "graveSize": 28,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              },
              {
                "code": 5318639,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 5318639,
            "controller": 1,
            "location": 2,
            "sequence": 2,
            "position": 10,
            "description": 5576997208064
          }
        ]
      }
    }
  },
  {
    "label": "D1.156 T26 Draw (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 26,
        "turnPlayer": 1,
        "phase": 1,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 14,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 2300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 10,
            "handSize": 3,
            "graveSize": 28,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              },
              {
                "code": 5318639,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 5318639,
            "controller": 1,
            "location": 2,
            "sequence": 2,
            "position": 10,
            "description": 5576997208064
          }
        ]
      }
    }
  },
  {
    "label": "D1.157 T26 Standby (responder (corrente))",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 26,
        "turnPlayer": 1,
        "phase": 2,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 14,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 2300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 10,
            "handSize": 3,
            "graveSize": 28,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              },
              {
                "code": 5318639,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 16,
        "player": 1,
        "selects": [
          {
            "code": 5318639,
            "controller": 1,
            "location": 2,
            "sequence": 2,
            "position": 10,
            "description": 5576997208064
          }
        ]
      }
    }
  },
  {
    "label": "D1.158 T26 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 26,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 14,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 2300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 10,
            "handSize": 3,
            "graveSize": 28,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              },
              {
                "code": 5318639,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 15341821,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 15341821,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "spell_sets": [
          {
            "code": 5318639,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "activates": [
          {
            "code": 5318639,
            "controller": 1,
            "location": 2,
            "sequence": 2,
            "description": 5576997208064
          }
        ],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.159 T26 Main 1 (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 26,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 1,
        "chainCodes": [
          5318639
        ],
        "myAct": 5318639,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 5318639,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 14,
            "handSize": 0,
            "graveSize": 22,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 2300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 40619825
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 10,
            "handSize": 2,
            "graveSize": 28,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 5318639
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              14943837
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 40619825,
            "controller": 0,
            "location": 8,
            "sequence": 0,
            "position": 5
          }
        ]
      }
    }
  },
  {
    "label": "D1.160 T26 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 26,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 5318639,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 14,
            "handSize": 0,
            "graveSize": 23,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 10,
            "handSize": 2,
            "graveSize": 29,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              14943837,
              5318639
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 15341821,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 15341821,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.161 T26 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 26,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 5318639,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 14,
            "handSize": 0,
            "graveSize": 23,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 10,
            "handSize": 1,
            "graveSize": 29,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": false,
                "atkPos": false,
                "known": true,
                "code": 15341821,
                "atk": 300,
                "def": 300,
                "level": 3
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              14943837,
              5318639
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": []
      }
    }
  },
  {
    "label": "D1.162 T28 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 28,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 13,
            "handSize": 1,
            "graveSize": 23,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 9,
            "handSize": 2,
            "graveSize": 30,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341822,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              14943837,
              5318639,
              15341821
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 67169062,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "spell_sets": [
          {
            "code": 67169062,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "activates": [
          {
            "code": 67169062,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "pos_changes": [
          {
            "code": 15341822,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 15341823,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.163 T28 Main 1 (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 28,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 1,
        "chainCodes": [
          67169062
        ],
        "myAct": 67169062,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 67169062,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 13,
            "handSize": 1,
            "graveSize": 23,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 9,
            "handSize": 1,
            "graveSize": 30,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341822,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 67169062
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              47297616,
              97077563,
              58120309,
              14943837,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              20932152,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              14943837,
              5318639,
              15341821
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 5,
        "max": 5,
        "selects": [
          {
            "code": 15341821,
            "controller": 1,
            "location": 16,
            "sequence": 29,
            "position": 5
          },
          {
            "code": 14943837,
            "controller": 1,
            "location": 16,
            "sequence": 27,
            "position": 5
          },
          {
            "code": 48686504,
            "controller": 1,
            "location": 16,
            "sequence": 26,
            "position": 5
          },
          {
            "code": 21502796,
            "controller": 1,
            "location": 16,
            "sequence": 25,
            "position": 5
          },
          {
            "code": 9748752,
            "controller": 1,
            "location": 16,
            "sequence": 23,
            "position": 5
          },
          {
            "code": 21502796,
            "controller": 1,
            "location": 16,
            "sequence": 22,
            "position": 5
          },
          {
            "code": 5220687,
            "controller": 1,
            "location": 16,
            "sequence": 21,
            "position": 5
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 16,
            "sequence": 19,
            "position": 5
          },
          {
            "code": 5220687,
            "controller": 1,
            "location": 16,
            "sequence": 18,
            "position": 5
          },
          {
            "code": 33508719,
            "controller": 1,
            "location": 16,
            "sequence": 13,
            "position": 5
          },
          {
            "code": 11819616,
            "controller": 1,
            "location": 16,
            "sequence": 12,
            "position": 5
          },
          {
            "code": 16226786,
            "controller": 1,
            "location": 16,
            "sequence": 11,
            "position": 5
          },
          {
            "code": 26202165,
            "controller": 1,
            "location": 16,
            "sequence": 10,
            "position": 5
          },
          {
            "code": 14943837,
            "controller": 1,
            "location": 16,
            "sequence": 8,
            "position": 5
          },
          {
            "code": 47297616,
            "controller": 1,
            "location": 16,
            "sequence": 5,
            "position": 5
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 16,
            "sequence": 4,
            "position": 5
          },
          {
            "code": 85087012,
            "controller": 1,
            "location": 16,
            "sequence": 2,
            "position": 5
          }
        ]
      }
    }
  },
  {
    "label": "D1.164 T28 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 28,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 67169062,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 13,
            "handSize": 1,
            "graveSize": 23,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 12,
            "handSize": 3,
            "graveSize": 26,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341822,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 29401950,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "monster_sets": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "spell_sets": [
          {
            "code": 29401950,
            "controller": 1,
            "location": 2,
            "sequence": 2
          }
        ],
        "activates": [],
        "pos_changes": [
          {
            "code": 15341822,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 15341823,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.165 T28 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 28,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 67169062,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 13,
            "handSize": 1,
            "graveSize": 23,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 12,
            "handSize": 2,
            "graveSize": 26,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341822,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 29401950
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "special_summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "monster_sets": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 2,
            "sequence": 0
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "spell_sets": [],
        "activates": [],
        "pos_changes": [
          {
            "code": 15341822,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 15341823,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.166 T28 Main 1 (tributo)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 28,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 67169062,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 13,
            "handSize": 1,
            "graveSize": 23,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 12,
            "handSize": 2,
            "graveSize": 26,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341822,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 29401950
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 20,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 15341822,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 15341823,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.167 T28 Main 1 (escolher carta)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 28,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 1,
        "chainCodes": [
          9748752
        ],
        "myAct": 9748752,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 9748752,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 13,
            "handSize": 1,
            "graveSize": 23,
            "banishSize": 2,
            "extraSize": 0,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 93346024,
                "atk": 1300,
                "def": 2000,
                "level": 4
              },
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973
            ]
          },
          {
            "lp": 1600,
            "deckSize": 12,
            "handSize": 1,
            "graveSize": 26,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 29401950
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 15,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          {
            "code": 15341823,
            "controller": 1,
            "location": 4,
            "sequence": 1,
            "position": 4
          },
          {
            "code": 29401950,
            "controller": 1,
            "location": 8,
            "sequence": 0,
            "position": 10
          },
          {
            "code": 93346024,
            "controller": 0,
            "location": 4,
            "sequence": 0,
            "position": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.168 T28 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 28,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 9748752,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 13,
            "handSize": 1,
            "graveSize": 23,
            "banishSize": 3,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973,
              93346024
            ]
          },
          {
            "lp": 1600,
            "deckSize": 12,
            "handSize": 1,
            "graveSize": 26,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 29401950
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": [
          {
            "code": 15341823,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.169 T28 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 28,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 9748752,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 4800,
            "deckSize": 13,
            "handSize": 1,
            "graveSize": 23,
            "banishSize": 3,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973,
              93346024
            ]
          },
          {
            "lp": 1600,
            "deckSize": 12,
            "handSize": 1,
            "graveSize": 26,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 29401950
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [],
        "attacks": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.170 T28 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 28,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "attack",
          "player": 1,
          "attacker": {
            "controller": 1,
            "location": 4,
            "sequence": 0,
            "position": 1
          },
          "target": null,
          "turn": 28,
          "phase": 8
        },
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 2400,
            "deckSize": 13,
            "handSize": 1,
            "graveSize": 23,
            "banishSize": 3,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973,
              93346024
            ]
          },
          {
            "lp": 1600,
            "deckSize": 12,
            "handSize": 1,
            "graveSize": 26,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 29401950
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [],
        "attacks": []
      }
    }
  },
  {
    "label": "D1.171 T28 Main 2 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 28,
        "turnPlayer": 1,
        "phase": 256,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": [
          "1:0"
        ]
      },
      "state": {
        "players": [
          {
            "lp": 2400,
            "deckSize": 13,
            "handSize": 1,
            "graveSize": 23,
            "banishSize": 3,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973,
              93346024
            ]
          },
          {
            "lp": 1600,
            "deckSize": 12,
            "handSize": 1,
            "graveSize": 26,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 29401950
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": false,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": [
          {
            "code": 15341823,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.172 T30 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 30,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": null,
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 2400,
            "deckSize": 12,
            "handSize": 1,
            "graveSize": 23,
            "banishSize": 3,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": true,
                "known": true,
                "code": 72302403
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825
            ],
            "removed": [
              75830094,
              980973,
              93346024
            ]
          },
          {
            "lp": 1600,
            "deckSize": 11,
            "handSize": 2,
            "graveSize": 26,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              {
                "seq": 0,
                "faceup": false,
                "known": true,
                "code": 29401950
              },
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062
            ],
            "removed": [],
            "hand": [
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              {
                "code": 19613556,
                "atk": 0,
                "def": 0,
                "level": 0
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "spell_sets": [
          {
            "code": 19613556,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "activates": [
          {
            "code": 19613556,
            "controller": 1,
            "location": 2,
            "sequence": 1
          }
        ],
        "pos_changes": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 15341823,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.173 T30 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 30,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 19613556,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 2400,
            "deckSize": 12,
            "handSize": 1,
            "graveSize": 24,
            "banishSize": 3,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825,
              72302403
            ],
            "removed": [
              75830094,
              980973,
              93346024
            ]
          },
          {
            "lp": 1600,
            "deckSize": 11,
            "handSize": 1,
            "graveSize": 28,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062,
              29401950,
              19613556
            ],
            "removed": [],
            "hand": [
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "special_summons": [],
        "monster_sets": [
          {
            "code": 20932152,
            "controller": 1,
            "location": 2,
            "sequence": 0
          }
        ],
        "spell_sets": [],
        "activates": [],
        "pos_changes": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 15341823,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.174 T30 Main 1 (tributo)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 30,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "activate",
          "player": 1,
          "code": 19613556,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 2400,
            "deckSize": 12,
            "handSize": 1,
            "graveSize": 24,
            "banishSize": 3,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825,
              72302403
            ],
            "removed": [
              75830094,
              980973,
              93346024
            ]
          },
          {
            "lp": 1600,
            "deckSize": 11,
            "handSize": 1,
            "graveSize": 28,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": false,
                "known": true,
                "code": 15341823,
                "atk": 0,
                "def": 0,
                "level": 1
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062,
              29401950,
              19613556
            ],
            "removed": [],
            "hand": [
              {
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              }
            ],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 20,
        "player": 1,
        "min": 1,
        "max": 1,
        "selects": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 15341823,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  },
  {
    "label": "D1.175 T30 Main 1 (main)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 30,
        "turnPlayer": 1,
        "phase": 4,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 20932152,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 2400,
            "deckSize": 12,
            "handSize": 1,
            "graveSize": 24,
            "banishSize": 3,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825,
              72302403
            ],
            "removed": [
              75830094,
              980973,
              93346024
            ]
          },
          {
            "lp": 1600,
            "deckSize": 11,
            "handSize": 0,
            "graveSize": 28,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062,
              29401950,
              19613556
            ],
            "removed": [],
            "hand": [],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 11,
        "player": 1,
        "to_bp": true,
        "to_ep": true,
        "summons": [],
        "special_summons": [],
        "monster_sets": [],
        "spell_sets": [],
        "activates": [],
        "pos_changes": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 4,
            "sequence": 0
          }
        ]
      }
    }
  },
  {
    "label": "D1.176 T30 Batalha (batalha)",
    "deck": [
      5220687,
      5220687,
      5318639,
      9748752,
      9748752,
      11819616,
      14087893,
      14087893,
      14943837,
      14943837,
      15341821,
      15341821,
      16226786,
      19613556,
      20932152,
      20932152,
      21502796,
      21502796,
      21502796,
      26202165,
      29401950,
      29401950,
      33508719,
      41420027,
      44095762,
      47297616,
      48686504,
      48686504,
      53582587,
      58120309,
      60082869,
      60082869,
      67169062,
      67169062,
      67169062,
      70342110,
      70342110,
      81439173,
      85087012,
      87910978,
      97077563
    ],
    "snap": {
      "ctx": {
        "me": 1,
        "turn": 30,
        "turnPlayer": 1,
        "phase": 8,
        "chainLen": 0,
        "chainCodes": [],
        "myAct": null,
        "lastEvent": {
          "kind": "summon",
          "player": 1,
          "code": 20932152,
          "fromGrave": false
        },
        "attackedSeqs": []
      },
      "state": {
        "players": [
          {
            "lp": 2400,
            "deckSize": 12,
            "handSize": 1,
            "graveSize": 24,
            "banishSize": 3,
            "extraSize": 0,
            "monsters": [
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              93346024,
              44095762,
              980973,
              12607053,
              980973,
              75830094,
              11091375,
              11224103,
              51452091,
              48229808,
              75830094,
              73879377,
              11224103,
              83968380,
              4206964,
              51452091,
              4206964,
              19613556,
              48229808,
              11091375,
              93346024,
              99597615,
              40619825,
              72302403
            ],
            "removed": [
              75830094,
              980973,
              93346024
            ]
          },
          {
            "lp": 1600,
            "deckSize": 11,
            "handSize": 0,
            "graveSize": 28,
            "banishSize": 0,
            "extraSize": 14,
            "monsters": [
              {
                "seq": 0,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 9748752,
                "atk": 2400,
                "def": 1000,
                "level": 6
              },
              {
                "seq": 1,
                "faceup": true,
                "atkPos": true,
                "known": true,
                "code": 20932152,
                "atk": 700,
                "def": 1400,
                "level": 5
              },
              null,
              null,
              null,
              null,
              null
            ],
            "spells": [
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              null
            ],
            "grave": [
              70342110,
              87910978,
              85087012,
              14087893,
              20932152,
              97077563,
              58120309,
              60082869,
              26202165,
              16226786,
              11819616,
              33508719,
              70342110,
              67169062,
              53582587,
              14087893,
              5220687,
              41420027,
              5220687,
              21502796,
              9748752,
              44095762,
              21502796,
              48686504,
              5318639,
              67169062,
              29401950,
              19613556
            ],
            "removed": [],
            "hand": [],
            "extra": [
              3429238,
              3429238,
              18013090,
              19974580,
              19974580,
              25862681,
              26593852,
              42810973,
              44508094,
              44508094,
              46195773,
              50321796,
              70902743,
              79229522
            ]
          }
        ]
      },
      "prompt": {
        "type": 10,
        "player": 1,
        "to_ep": true,
        "chains": [],
        "attacks": [
          {
            "code": 9748752,
            "controller": 1,
            "location": 4,
            "sequence": 0
          },
          {
            "code": 20932152,
            "controller": 1,
            "location": 4,
            "sequence": 1
          }
        ]
      }
    }
  }
];
for (const e of ENTRIES.filter(e=>/^D1\.(1|147|152|165) /.test(e.label))) {
  const { ctx, state, prompt } = e.snap;
  const st = JSON.parse(JSON.stringify(state));
  if (e.deck.length && st.players[ctx.me]) st.players[ctx.me].deck = e.deck.slice();
  S.me = ctx.me; S.meConfirmed = true; S.duel = {}; S.over = null;
  S.turn = ctx.turn; S.turnPlayer = ctx.turnPlayer; S.phase = ctx.phase;
  S.chainLen = ctx.chainLen || 0; S.chainCodes = (ctx.chainCodes || []).slice();
  S.myAct = ctx.myAct ?? null;
  S.lastEvent = ctx.lastEvent && ctx.lastEvent.code ? { ...ctx.lastEvent, card: { code: ctx.lastEvent.code, name: (S.byCode.get(ctx.lastEvent.code)||{}).name||'', nameEn: (S.byCode.get(ctx.lastEvent.code)||{}).name||'', textEn: (S.byCode.get(ctx.lastEvent.code)||{}).desc||'', type: Number((S.byCode.get(ctx.lastEvent.code)||{}).type)||0 } } : (ctx.lastEvent || null);
  S.attackedSeqs = new Set(ctx.attackedSeqs || []);
  S.prompt = JSON.parse(JSON.stringify(prompt)); S.state = st;
  console.log('\n### ' + e.label);
  console.log(window.__DA_SUG(S.state).join('\n'));
}
process.exit(0);
