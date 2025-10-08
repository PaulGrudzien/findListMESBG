const listesArmees = [
  {
    nom: "The Fellowship (Armies of the Lord of the Rings)",
    guerriers: [],
    heros: [
        "Gandalf the Grey",
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gimli, Son of Glóin",
        "Boromir of Gondor",
        "Frodo Baggins",
        "Samwise Gamgee",
        "Meriadoc Brandybuck",
        "Peregrin Took",
        "Bill the Pony"
      ]
  },
  {
    nom: "The Shire (Armies of the Lord of the Rings)",
    guerriers: [
        "Hobbit Militia",
        "Hobbit Archer",
        "Hobbit Shirriff"
      ],
    heros: [
        "Gandalf the Grey",
        "Bilbo Baggins, Ageing Hobbit",
        "Frodo Baggins",
        "Samwise Gamgee",
        "Hamfast 'Gaffer' Gamgee",
        "Farmer Maggot",
        "Meriadoc Brandybuck",
        "Peregrin Took",
        "Rosie Cotton",
        "Lobelia Sackville-Baggins",
        "Fredegar 'Fatty' Bolger",
        "Paladin Took, Thain of the Shire",
        "Will Whitfoot, Mayor of Michel Delving",
        "Folco Boffin",
        "Farmer Tolman Cotton",
        "Lotho Sackville-Baggins"
      ]
  },
  {
    nom: "Road to Rivendell (Armies of the Lord of the Rings)",
    guerriers: [],
    heros: [
        "Aragorn (Strider)",
        "Frodo Baggins",
        "Samwise Gamgee",
        "Arwen Undomiel",
        "Barliman Butterbur",
        "Meriadoc Brandybuck",
        "Peregrin Took",
        "Bill the Pony",
        "The Gatekeeper of Bree",
        "Tom Bombadil",
        "Goldberry",
        "Gildor Inglorion"
      ]
  },
  {
    nom: "Breaking of the Fellowship (Armies of the Lord of the Rings)",
    guerriers: [
        "Lothlórien Warrior"
      ],
    heros: [
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gimli, Son of Glóin",
        "Boromir of Gondor",
        "Haldir, Galadhrim Captain",
        "Frodo Baggins",
        "Samwise Gamgee",
        "Meriadoc Brandybuck",
        "Peregrin Took"
      ]
  },
  {
    nom: "Kingdom of Rohan (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of Rohan",
        "Rider of Rohan",
        "Rohan Royal Guard",
        "Rohan Outrider"
      ],
    heros: [
        "Théoden, King of Rohan",
        "Théodred, Prince of Rohan",
        "Éomer, Marshal of the Riddermark",
        "Hama, Captain of Rohan",
        "Gamling, Captain of Rohan",
        "Captain of Rohan",
        "Éowyn, Shieldmaiden of Rohan",
        "Déorwine, Chief of the King's Knights",
        "Elfhelm, Captain of Rohan",
        "Grimbold of Grimslade",
        "Erkenbrand, Captain of Rohan",
        "King's Huntsman"
      ]
  },
  {
    nom: "Road to Helm's Deep (Armies of the Lord of the Rings)",
    guerriers: [
        "Rider of Rohan",
        "Rohan Royal Guard",
        "Rohan Outrider"
      ],
    heros: [
        "Théoden, King of Rohan",
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gimli, Son of Glóin",
        "Hama, Captain of Rohan",
        "Gamling, Captain of Rohan",
        "Captain of Rohan"
      ]
  },
  {
    nom: "Defenders of Helm's Deep (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of Rohan",
        "Rohan Royal Guard",
        "Galadhrim Warrior"
      ],
    heros: [
        "Théoden, King of Rohan",
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gimli, Son of Glóin",
        "Haldir, Galadhrim Captain",
        "Gamling, Captain of Rohan",
        "Captain of Rohan",
        "Galadhrim Captain",
        "Aldor, Rohan Archer",
        "Haleth, son of Hama",
        "King's Huntsman"
      ]
  },
  {
    nom: "Ride Out (Armies of the Lord of the Rings)",
    guerriers: [
        "Rider of Rohan",
        "Rohan Royal Guard"
      ],
    heros: [
        "Théoden, King of Rohan",
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gamling, Captain of Rohan",
        "Captain of Rohan"
      ]
  },
  {
    nom: "Riders of Eomer (Armies of the Lord of the Rings)",
    guerriers: [
        "Rider of Rohan"
      ],
    heros: [
        "Éomer, Marshal of the Riddermark",
        "Gandalf the White",
        "Captain of Rohan",
        "Erkenbrand, Captain of Rohan"
      ]
  },
  {
    nom: "Riders of Theoden (Armies of the Lord of the Rings)",
    guerriers: [
        "Rider of Rohan",
        "Rohan Royal Guard"
      ],
    heros: [
        "Théoden, King of Rohan",
        "Éomer, Marshal of the Riddermark",
        "Éowyn, Shieldmaiden of Rohan",
        "Gamling, Captain of Rohan",
        "Captain of Rohan",
        "Déorwine, Chief of the King's Knights",
        "Elfhelm, Captain of Rohan"
      ]
  },
  {
    nom: "Army of Edoras (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of Rohan",
        "Rider of Rohan",
        "Rohan Royal Guard"
      ],
    heros: [
        "Helm Hammerhand, King of Rohan",
        "Haleth, Prince of Rohan",
        "Hama, Prince of Rohan",
        "Frealaf, Firts Marshal of the Riddermark",
        "Hera, Daughter of Helm",
        "Olwyn, Shieldmaiden of Rohan",
        "Captain of Rohan",
        "Lief, Page of Helm",
        "King's Huntsman"
      ]
  },
  {
    nom: "Defenders of the Hornburg (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of Rohan",
        "Rider of Rohan"
      ],
    heros: [
        "Hera, the Bride of Death",
        "Helm Hammerhand, Wraith of the Hornburg",
        "Olwyn, Shieldmaiden of Rohan",
        "Captain of Rohan",
        "Lief, Page of Helm"
      ]
  },
  {
    nom: "Minas Tirith (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of Minas Tirith",
        "Knight of Minas Tirith",
        "Citadel Guard",
        "Guard of the Fountain Court",
        "Gondor Avenger Bolt Thrower"
      ],
    heros: [
        "Denethor, Steward of Gondor",
        "Boromir, Captain of the White Tower",
        "Faramir, Captain of Gondor",
        "Irolas, Captain of the Guard",
        "Captain of Minas Tirith",
        "Húrin the Tall, Warden of the Keys",
        "Ingold, Warden of the Rammas Echor",
        "Beregond, Guard of the Citadel",
        "Knight of the White Tower",
        "Cirion, Lieutenant of Amon Barad"
      ]
  },
  {
    nom: "Garrison of Ithilien (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of Minas Tirith",
        "Knight of Minas Tirith",
        "Ranger of Gondor",
        "Osgiliath Veteran"
      ],
    heros: [
        "Faramir, Captain of Gondor",
        "Madril, Captain of Ithilien",
        "Damrod, Ranger of Ithilien",
        "Captain of Minas Tirith",
        "Frodo Baggins",
        "Samwise Gamgee",
        "Smeagol",
        "Anborn, Ranger of Ithilien",
        "Mablung, Ranger of Ithilien"
      ]
  },
  {
    nom: "Reclamation of Osgiliath (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of Minas Tirith",
        "Knight of Minas Tirith",
        "Ranger of Gondor",
        "Osgiliath Veteran"
      ],
    heros: [
        "Boromir, Captain of the White Tower",
        "Faramir, Captain of Gondor",
        "Madril, Captain of Ithilien",
        "Captain of Minas Tirith"
      ]
  },
  {
    nom: "Atop the Wall (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of Minas Tirith",
        "Knight of Minas Tirith",
        "Citadel Guard",
        "Gondor Battlecry Trebuchet",
        "Gondor Avenger Bolt Thrower"
      ],
    heros: [
        "Gandalf the White",
        "Irolas, Captain of the Guard",
        "Captain of Minas Tirith",
        "Peregrin Took, Guard of the Citadel",
        "Húrin the Tall, Warden of the Keys",
        "Beregond, Guard of the Citadel",
        "Knight of the White Tower"
      ]
  },
  {
    nom: "Return of the King (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of the Dead",
        "Rider of the Dead"
      ],
    heros: [
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gimli, Son of Glóin",
        "The King of the Dead",
        "Herald of the Dead"
      ]
  },
  {
    nom: "Defenders of the Pelennor (Armies of the Lord of the Rings)",
    guerriers: [
        "Rider of Rohan",
        "Rohan Royal Guard",
        "Warrior of the Dead",
        "Rider of the Dead",
        "Warrior of Minas Tirith",
        "Knight of Minas Tirith",
        "Citadel Guard",
        "Gondor Battlecry Trebuchet",
        "Gondor Avenger Bolt Thrower",
        "Knight of Dol Amroth",
        "Axeman of Lossarnach",
        "Clansman of Lamedon",
        "Blackroot Vale Archer",
        "Man-At-Arms of Dol Amroth"
      ],
    heros: [
        "Théoden, King of Rohan",
        "Aragorn (Strider)",
        "Gandalf the White",
        "Éomer, Marshal of the Riddermark",
        "Legolas Greenleaf",
        "Gimli, Son of Glóin",
        "The King of the Dead",
        "Éowyn, Shieldmaiden of Rohan",
        "Gamling, Captain of Rohan",
        "Captain of Rohan",
        "Herald of the Dead",
        "Irolas, Captain of the Guard",
        "Captain of Minas Tirith",
        "Peregrin Took, Guard of the Citadel",
        "Déorwine, Chief of the King's Knights",
        "Elfhelm, Captain of Rohan",
        "Húrin the Tall, Warden of the Keys",
        "Ingold, Warden of the Rammas Echor",
        "Beregond, Guard of the Citadel",
        "Prince Imrahil of Dol Amroth",
        "Captain of Dol Amroth",
        "Forlong the Fat",
        "Angbor the Fearless",
        "Duinhir, Lord of the Blackroot Vale",
        "Halbarad",
        "Ranger of the North",
        "Elladan and Elrohir",
        "Knight of the White Tower"
      ]
  },
  {
    nom: "Men of the West (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of Minas Tirith",
        "Warrior of Rohan",
        "Great Eagle",
        "Knight of Dol Amroth",
        "Man-At-Arms of Dol Amroth"
      ],
    heros: [
        "Aragorn, King Elessar",
        "Gwaihir",
        "Gandalf the White",
        "Éomer, Marshal of the Riddermark",
        "Legolas Greenleaf",
        "Gimli, Son of Glóin",
        "Captain of Minas Tirith",
        "Captain of Rohan",
        "Meriadoc Brandybuck, Esquire of Rohan",
        "Peregrin Took, Guard of the Citadel",
        "Beregond, Guard of the Citadel",
        "Prince Imrahil of Dol Amroth",
        "Captain of Dol Amroth",
        "Elladan and Elrohir"
      ]
  },
  {
    nom: "Númenor (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of Númenor"
      ],
    heros: [
        "Elendil, High King of Gondor and Arnor",
        "Isildur, Prince of Númenor",
        "Captain of Númenor"
      ]
  },
  {
    nom: "Lindon (Armies of the Lord of the Rings)",
    guerriers: [
        "Rivendell Warrior",
        "Rivendell Knight"
      ],
    heros: [
        "Gil-Galad, High King of the Noldor",
        "Elrond, Master of Rivendell",
        "Cirdan of the Grey Havens",
        "Rivendell Captain",
        "Glorfindel, Lord of the West",
        "Erestor",
        "Rivendell Stormcaller"
      ]
  },
  {
    nom: "Rivendell (Armies of the Lord of the Rings ; Armies of the Hobbit)",
    guerriers: [
        "Rivendell Warrior",
        "Rivendell Knight"
      ],
    heros: [
        "Elrond, Master of Rivendell",
        "Arwen Undomiel",
        "Lindir of Rivendell",
        "Rivendell Captain",
        "Bilbo Baggins, Ageing Hobbit",
        "Glorfindel, Lord of the West",
        "Elladan and Elrohir",
        "Erestor",
        "Rivendell Stormcaller"
      ]
  },
  {
    nom: "The Last Alliance (Armies of the Lord of the Rings)",
    guerriers: [
        "Warrior of Númenor",
        "Rivendell Warrior"
      ],
    heros: [
        "Elendil, High King of Gondor and Arnor",
        "Gil-Galad, High King of the Noldor",
        "Isildur, Prince of Númenor",
        "Elrond, Master of Rivendell",
        "Captain of Númenor",
        "Rivendell Captain",
        "Erestor"
      ]
  },
  {
    nom: "Lothlórien (Armies of the Lord of the Rings)",
    guerriers: [
        "Galadhrim Warrior",
        "Lothlórien Warrior",
        "Wood Elf Sentinel",
        "Guard of the Galadhrim Court",
        "Galadhrim Knight"
      ],
    heros: [
        "Galadriel, Lady of Lothlórien",
        "Celeborn, Lord of Lothlórien",
        "Haldir, Galadhrim Captain",
        "Galadhrim Captain",
        "Lothlórien Captain",
        "Rúmil, Warden of Caras Galadhon",
        "Orophin, Galadhrim Captain",
        "Lothlórien Stormcaller"
      ]
  },
  {
    nom: "Fangorn (Armies of the Lord of the Rings)",
    guerriers: [
        "Ent"
      ],
    heros: [
        "Treebard",
        "Beechbone",
        "Birchseed"
      ]
  },
  {
    nom: "The Eagles (Armies of the Lord of the Rings)",
    guerriers: [
        "Great Eagle",
        "Fledgeling Great Eagle"
      ],
    heros: [
        "Gwaihir"
      ]
  },
  {
    nom: "Realms of Men (Armies of the Lord of the Rings)",
    guerriers: [
        "Knight of Arnor",
        "Ranger of Arnor",
        "Warrior of Arnor",
        "Knight of Dale",
        "Warrior of Dale",
        "Axeman of Lossarnach",
        "Blackroot Vale Archer",
        "Citadel Guard",
        "Clansman of Lamedon",
        "Guard of the Fountain Court",
        "Knight of Dol Amroth",
        "Knight of Minas Tirith",
        "Man-At-Arms of Dol Amroth",
        "Osgiliath Veteran",
        "Warrior of Minas Tirith",
        "Warrior of Númenor",
        "Warrior of Rohan",
        "Rider of Rohan",
        "Rohan Royal Guard",
        "Rohan Outrider"
      ],
    heros: [
        "King of Men",
        "Captain of Arnor",
        "Captain of Dale",
        "Windlance",
        "Captain of Dol Amroth",
        "Captain of Minas Tirith",
        "Gondor Avenger Bolt Thrower",
        "Gondor Battlecry Trebuchet",
        "Knight of the White Tower",
        "Captain of Númenor",
        "Captain of Rohan",
        "King's Huntsman"
      ]
  },
  {
      nom: "Barad-dûr (Armies of the Lord of the Rings)",
      guerriers: [
        "Mordor Orc Warrior",
        "Mordor Warg Rider",
        "Mordor Troll",
        "Mordor War Catapult",
        "Mordor Siege Bow",
        "Black Númenórean Knight",
        "Black Númenórean Warrior",
        "Orc Tracker"
      ],
      heros: [
        "Sauron, the Dark Lord",
        "The Witch-king of Angmar",
        "Ringwraith",
        "Mordor Orc Captain",
        "Mordor Troll Chieftain",
        "Mordor Orc Drummer",
        "Mordor Orc Shaman",
        "Black Númenórean Marshal"
      ]
    },
    {
      nom: "The Black Riders (Armies of the Lord of the Rings)",
      guerriers: [],
      heros: [
        "The Witch-king of Angmar",
        "Ringwraith"
      ]
    },
    {
      nom: "Wraiths on Wings (Armies of the Lord of the Rings)",
      guerriers: [],
      heros: [
        "The Witch-king of Angmar",
        "Ringwraith"
      ]
    },
    {
      nom: "Army of Gothmog (Armies of the Lord of the Rings)",
      guerriers: [
        "Morannon Orc Warrior",
        "Mordor Troll",
        "Mordor War Catapult"
      ],
      heros: [
        "Gothmog, Lieutenant of Sauron",
        "Guritz, Master of Reserves",
        "Gothmog’s Enforcer",
        "Morannon Orc Captain",
        "Mordor Orc Shaman",
        "Goroth, Captain of the Morannon",
        "Zagdûsh, Orc Captain"
      ]
    },
    {
      nom: "Legions of Mordor (Armies of the Lord of the Rings)",
      guerriers: [
        "Morannon Orc Warrior",
        "Mordor Troll",
        "Mordor War Catapult",
        "Haradrim Warrior",
        "Easterling Warrior",
        "Mordor Siege Bow",
        "Black Númenórean Knight",
        "Black Númenórean Warrior",
        "Black Dragon Warrior",
        "Haradrim Raider",
        "Abrakhân Merchant Guard",
        "Watcher of Kârna"
      ],
      heros: [
        "The Witch-king of Angmar",
        "Ringwraith",
        "Gothmog, Lieutenant of Sauron",
        "Mûmak War Leader",
        "Guritz, Master of Reserves",
        "Gothmog’s Enforcer",
        "Morannon Orc Captain",
        "Haradrim Chieftain",
        "Mahûd Beastmaster Chieftain",
        "Easterling Captain",
        "Mordor Orc Shaman",
        "Black Númenórean Marshal",
        "Amdûr, Lord of Blades",
        "Easterling Dragon Knight",
        "Easterling War Priest",
        "Easterling Kataphrakt Captain",
        "Suladân, the Serpent Lord",
        "Râzâ, Fang of the Serpent",
        "Hâsharin",
        "Haradrim Taskmaster",
        "Khamûl The Easterling",
        "The Tainted",
        "The Dwimmerlaik",
        "The Dark Marshal",
        "The Shadow Lord",
        "The Undying",
        "The Betrayer",
        "The Knight of Umbar",
        "Goroth, Captain of the Morannon",
        "Zagdûsh, Orc Captain",
        "Great Beast of Gorgoroth",
        "Haradrim King",
        "The Golden King of Abrakhân"
      ]
    },
    {
      nom: "Minas Morgul (Armies of the Lord of the Rings)",
      guerriers: [
        "Mordor Orc Warrior",
        "Morannon Orc Warrior",
        "Mordor Troll",
        "Spectre",
        "Morgul Stalker",
        "Orc Tracker"
      ],
      heros: [
        "The Witch-king of Angmar",
        "Ringwraith",
        "Mordor Orc Captain",
        "Morannon Orc Captain",
        "Mordor Orc Taskmaster",
        "Mordor Orc Drummer",
        "Mordor Orc Shaman",
        "Kardûsh the Firecaller"
      ]
    },
    {
      nom: "Cirith Ungol (Armies of the Lord of the Rings)",
      guerriers: [
        "Mordor Orc Warrior",
        "Mordor Uruk-hai",
        "Orc Tracker"
      ],
      heros: [
        "Shagrat, Captain of Cirith Ungol",
        "Gorbag, Orc Captain",
        "Mordor Orc Captain",
        "Mordor Uruk-hai Captain",
        "Mordor Orc Taskmaster",
        "Shelob",
        "Mordor Orc Drummer",
        "Mordor Orc Shaman"
      ]
    },
    {
      nom: "The Black Gate (Armies of the Lord of the Rings)",
      guerriers: [
        "Morannon Orc Warrior",
        "Mordor Troll"
      ],
      heros: [
        "The Mouth of Sauron",
        "Mordor Troll Chieftain",
        "Ringwraith (on Fell Beast)",
        "Morannon Orc Captain",
        "Mordor Orc Taskmaster",
        "Mordor Orc Shaman"
      ]
    },
    {
      nom: "Army of the White Hand (Armies of the Lord of the Rings)",
      guerriers: [
        "Uruk-hai Scout",
        "Wild Man of Dunland",
        "Isengard Orc Warrior",
        "Isengard Warg Rider",
        "Crebain",
        "Isengard Troll",
        "Feral Uruk-hai",
        "Dunlending Warrior",
        "Dunlending Horseman",
        "Dunlending Huscarl"
      ],
      heros: [
        "Saruman",
        "The Wild Man Oathmaker",
        "Isengard Orc Captain",
        "Wild Man Chieftain",
        "Uruk-hai Scout Captain",
        "Gríma Wormtongue",
        "Uruk-hai Shaman",
        "Isengard Orc Shaman",
        "Vraskû",
        "Thrydan Wolfsbane",
        "Gorûlf Ironskin",
        "Frída Tallspear",
        "Dunlending Chieftain"
      ]
    },
    {
      nom: "Lurtz’s Scouts (Armies of the Lord of the Rings)",
      guerriers: [
        "Uruk-hai Scout"
      ],
      heros: [
        "Lurtz, Uruk-hai Scout Captain",
        "Uglúk, Uruk-hai Scout Captain",
        "Uruk-hai Scout Captain",
        "Uruk-hai Drummer",
        "Mauhúr"
      ]
    },
    {
      nom: "Uglúk’s Scouts (Armies of the Lord of the Rings)",
      guerriers: [
        "Uruk-hai Scout",
        "Isengard Orc Warrior"
      ],
      heros: [
        "Uglúk, Uruk-hai Scout Captain",
        "Grishnákh, Orc Captain",
        "Snaga, Orc Captain",
        "Uruk-hai Scout Captain",
        "Isengard Orc Captain",
        "Uruk-hai Drummer",
        "Isengard Orc Shaman",
        "Mauhúr"
      ]
    },
    {
      nom: "Wolves of Isengard (Armies of the Lord of the Rings)",
      guerriers: [
        "Isengard Warg Rider",
        "Isengard Warg"
      ],
      heros: [
        "Sharku, Warg Rider Captain",
        "Isengard Orc Captain",
        "Isengard Orc Shaman"
      ]
    },
    {
      nom: "Muster of Isengard (Armies of the Lord of the Rings)",
      guerriers: [
        "Uruk-hai Warrior",
        "Uruk-hai Berserker",
        "Uruk-hai Scout",
        "Isengard Troll",
        "Feral Uruk-hai"
      ],
      heros: [
        "Saruman",
        "Uruk-hai Captain",
        "Uruk-hai Scout Captain",
        "Gríma Wormtongue",
        "Uruk-hai Shaman",
        "Vraskû"
      ]
    },
    {
      nom: "Assault Upon Helm’s Deep (Armies of the Lord of the Rings)",
      guerriers: [
        "Uruk-hai Warrior",
        "Uruk-hai Berserker",
        "Uruk-hai Demolition Team",
        "Isengard Assault Ballista",
        "Isengard Troll"
      ],
      heros: [
        "Uruk-hai Captain",
        "Uruk-hai Shaman"
      ]
    },
    {
      nom: "Usurpers of Edoras (Armies of the Lord of the Rings)",
      guerriers: [
        "Hill Tribesman",
        "Rohirrim Traitor",
        "Crebain"
      ],
      heros: [
        "Freca, Lord of the West-march",
        "Wulf, High Lord of the Hill Tribes",
        "General Targg",
        "Lord Thorne of the Wold",
        "Hill Tribes Chieftain"
      ]
    },
    {
      nom: "Besiegers of the Hornburg (Armies of the Lord of the Rings)",
      guerriers: [
        "Hill Tribesman",
        "Crebain"
      ],
      heros: [
        "Wulf, High Lord of the Hill Tribes",
        "General Targg",
        "Hill Tribes Chieftain",
        "Shank & Wrot, Orc Scavengers"
      ]
    },
    {
      nom: "Depths of Moria (Armies of the Lord of the Rings)",
      guerriers: [
        "Moria Goblin Warrior",
        "Cave Troll",
        "Moria Goblin Prowler",
        "Moria Blackshield Drum",
        "Moria Blackshield Warrior"
      ],
      heros: [
        "The Balrog",
        "Moria Goblin Captain",
        "Moria Goblin Drum Captain",
        "Moria Goblin Shaman",
        "Moria Blackshield Captain",
        "Moria Blackshield Shaman"
      ]
    },
    {
      nom: "Harad (Armies of the Lord of the Rings)",
      guerriers: [
        "Haradrim Warrior",
        "Haradrim Raider",
        "Abrakhân Merchant Guard",
        "Watcher of Kârna"
      ],
      heros: [
        "Mûmak War Leader",
        "Haradrim Chieftain",
        "War Mûmak of Harad",
        "Haradrim Taskmaster",
        "The Betrayer",
        "Haradrim King",
        "The Golden King of Abrakhân"
      ]
    },
    {
      nom: "Corsair Fleets (Armies of the Lord of the Rings)",
      guerriers: [
        "Corsair of Umbar",
        "Corsair Ballista",
        "Corsair Crossbowman",
        "Corsair Reaver"
      ],
      heros: [
        "Corsair Captain",
        "Corsair Bo'sun",
        "Dalamyr, Fleetmaster of Umbar",
        "Delgamar, Gatemaster of Umbar"
      ]
    },
    {
        nom: "Thorin's Company (Armies of the Hobbit)",
        guerriers: [
            "Great Eagle"
        ],
        heros: [
            "Thorin Oakenshield",
            "Gandalf the Grey",
            "Kili the Dwarf",
            "Fili the Dwarf",
            "Balin the Dwarf",
            "Dwalin the Dwarf",
            "Owain",
            "Radagast the Brown",
            "Bifur the Dwarf",
            "Bofur the Dwarf",
            "Bombur the Dwarf",
            "Ori the Dwarf",
            "Nori the Dwarf",
            "Dori the Dwarf",
            "Óin the Dwarf",
            "Glóin the Dwarf",
            "Bilbo Baggins"
        ]
    },
    {
        nom: "Army of Thrór (Armies of the Hobbit)",
        guerriers: [
            "Erebor Dwarf Warrior",
            "Grim Hammer Warrior"
        ],
        heros: [
            "Thrór, King Under the Mountain",
            "Thráin, Son of Thrór",
            "Young Thorin Oakenshield",
            "Young Balin the Dwarf",
            "Young Dwalin the Dwarf",
            "Dwarf King",
            "Erebor Dwarf Captain",
            "Grim Hammer Captain"
        ]
    },
    {
        nom: "The Iron Hills (Armies of the Hobbit)",
        guerriers: [
            "Iron Hills Warrior",
            "Iron Hills Goat Rider",
            "Iron Hills Chariot",
            "Iron Hills Ballista"
        ],
        heros: [
            "Dáin Ironfoot, Lord of the Iron Hills",
            "Dwarf King",
            "Iron Hills Captain",
            "Iron Hills Chariot",
            "Múrin & Drár"
        ]
    },
    {
        nom: "Erebor Reclaimed (Armies of the Hobbit)",
        guerriers: [
            "Iron Hills Warrior"
        ],
        heros: [
            "Thorin Oakenshield, King Under the Mountain",
            "Kili the Dwarf, Champion of Erebor",
            "Fili the Dwarf, Champion of Erebor",
            "Balin the Dwarf, Champion of Erebor",
            "Dwalin the Dwarf, Champion of Erebor",
            "Dáin Ironfoot, Lord of the Iron Hills",
            "Bifur the Dwarf, Champion of Erebor",
            "Bofur the Dwarf, Champion of Erebor",
            "Bombur the Dwarf, Champion of Erebor",
            "Ori the Dwarf, Champion of Erebor",
            "Nori the Dwarf, Champion of Erebor",
            "Dori the Dwarf, Champion of Erebor",
            "Óin the Dwarf, Champion of Erebor",
            "Glóin the Dwarf, Champion of Erebor",
            "Troll Brute",
            "Iron Hills Captain"
        ]
    },
    {
        nom: "Army of Lake-town (Armies of the Hobbit)",
        guerriers: [
            "Lake-town Guard"
        ],
        heros: [
            "The Master of Lake-town",
            "Alfrid the Counsellor",
            "Braga, Captain of the Guard",
            "Bard the Bowman",
            "Tauriel, Ranger of Mirkwood",
            "Kili the Dwarf",
            "Fili the Dwarf",
            "Bofur the Dwarf",
            "Óin the Dwarf",
            "Lake-town Guard Captain",
            "Bard's Family"
        ]
    },
    {
        nom: "Survivors of Lake-town (Armies of the Hobbit)",
        guerriers: [
            "Lake-town Militia"
        ],
        heros: [
            "Bard the Bowman",
            "Gandalf the Grey",
            "Percy, Lake-town Archer",
            "Hilda Bianca",
            "Lake-town Militia Captain",
            "Bard's Family",
            "Alfrid the Counsellor",
            "Bilbo Baggins, Master Burglar"
        ]
    },
    {
        nom: "Garrison of Dale (Armies of the Hobbit)",
        guerriers: [
            "Warrior of Dale",
            "Knight of Dale"
        ],
        heros: [
            "Girion, Lord of Dale",
            "Captain of Dale"
        ]
    },
    {
        nom: "Erebor & Dale (Armies of the Hobbit)",
        guerriers: [
            "Erebor Dwarf Warrior",
            "Grim Hammer Warrior",
            "Warrior of Dale",
            "Knight of Dale"
        ],
        heros: [
            "Thrór, King Under the Mountain",
            "Girion, Lord of Dale",
            "Thráin, Son of Thrór",
            "Young Thorin Oakenshield",
            "Young Balin the Dwarf",
            "Young Dwalin the Dwarf",
            "Erebor Dwarf Captain",
            "Grim Hammer Captain",
            "Captain of Dale"
        ]
    },
    {
        nom: "Halls of Thranduil (Armies of the Hobbit)",
        guerriers: [
            "Mirkwood Elf Warrior",
            "Mirkwood Elf Knight",
            "Palace Guard",
            "Mirkwood Ranger",
            "Wood Elf Sentinel"
        ],
        heros: [
            "Thranduil, King of the Woodland Realm",
            "Legolas Greenleaf, Prince of Mirkwood",
            "Tauriel, Ranger of Mirkwood",
            "Mirkwood Elf Captain",
            "Palace Guard Captain",
            "Mirkwood Rangers Captain"
        ]
    },
    {
        nom: "Rangers of Mirkwood (Armies of the Hobbit)",
        guerriers: [
            "Mirkwood Ranger"
        ],
        heros: [
            "Legolas Greenleaf, Prince of Mirkwood",
            "Tauriel, Ranger of Mirkwood",
            "Thorin Oakenshield",
            "Kili the Dwarf",
            "Fili the Dwarf",
            "Balin the Dwarf",
            "Dwalin the Dwarf",
            "Bifur the Dwarf",
            "Bofur the Dwarf",
            "Bombur the Dwarf",
            "Oin the Dwarf",
            "Nori the Dwarf",
            "Dori the Dwarf",
            "Óin the Dwarf",
            "Glóin the Dwarf",
            "Bilbo Baggins"
        ]
    },
    {
        nom: "The Battle of Five Armies (Armies of the Hobbit)",
        guerriers: [
            "Iron Hills Warrior",
            "Iron Hills Goat Rider",
            "Lake-town Militia",
            "Mirkwood Elf Warrior",
            "Mirkwood Elf Knight",
            "Great Eagle",
            "Fledgling Great Eagle"
        ],
        heros: [
            "Thorin Oakenshield, King Under the Mountain",
            "Dáin Ironfoot, Lord of the Iron Hills",
            "Bard the Bowman",
            "Thranduil, King of the Woodland Realm",
            "Gandalf the Grey",
            "Radagast the Brown",
            "Kili the Dwarf, Champion of Erebor",
            "Fili the Dwarf, Champion of Erebor",
            "Balin the Dwarf, Champion of Erebor",
            "Dwalin the Dwarf, Champion of Erebor",
            "Legolas Greenleaf, Prince of Mirkwood",
            "Gwaihir",
            "Beorn",
            "Bifur the Dwarf, Champion of Erebor",
            "Bofur the Dwarf, Champion of Erebor",
            "Bombur the Dwarf, Champion of Erebor",
            "Ori the Dwarf, Champion of Erebor",
            "Nori the Dwarf, Champion of Erebor",
            "Dori the Dwarf, Champion of Erebor",
            "Óin the Dwarf, Champion of Erebor",
            "Glóin the Dwarf, Champion of Erebor",
            "Iron Hills Captain",
            "Percy, Lake-town Archer",
            "Hilda Bianca",
            "Bilbo Baggins, Master Burglar",
            "Lake-town Militia Captain",
            "Tauriel, Ranger of Mirkwood",
            "Mirkwood Elf Captain",
            "Alfrid the Counsellor"
        ]
    },
    {
        nom: "Assault on Ravenhill (Armies of the Hobbit)",
        guerriers: [],
        heros: [
            "Thorin Oakenshield, King Under the Mountain",
            "Bilbo Baggins, Master Burglar",
            "Tauriel, Ranger of Mirkwood",
            "Kili the Dwarf, Champion of Erebor",
            "Fili the Dwarf, Champion of Erebor",
            "Dwalin the Dwarf, Champion of Erebor",
            "Legolas Greenleaf, Prince of Mirkwood"
        ]
    },
    {
        nom: "Radagast's Alliance (Armies of the Hobbit)",
        guerriers: [
            "Great Eagle",
            "Fledgling Great Eagle"
        ],
        heros: [
            "Radagast the Brown",
            "Gwaihir",
            "Beorn"
        ]
    },
    {
        nom: "The White Council (Armies of the Hobbit)",
        guerriers: [],
        heros: [
            "Saruman the White",
            "Elrond, Master of Rivendell",
            "Gandalf the Grey",
            "Radagast the Brown",
            "Galadriel, Lady of Light",
            "Thráin the Broken"
        ]
    },
    {
        nom: "Army of Gundabad (Armies of the Hobbit)",
        guerriers: [
            "Gundabad Orc Warrior",
            "Gundabad Berserker",
            "Goblin mercenary",
            "Gundabad Troll",
            "Gundabad Ogre",
            "War Bat"
        ],
        heros: [
            "Azog the Defiler",
            "Bolg, Son of Azog",
            "Gundabad Orc Captain",
            "Goblin mercenary Captain",
            "Troll Brute",
            "Gundabad Catapult Troll"
        ]
    },
    {
        nom: "Pits of Dol Guldur (Armies of the Hobbit)",
        guerriers: [
            "Gundabad Orc Warrior",
            "Hunter Orc Warrior",
            "Hunter Orc Warg Rider",
            "Fell Warg",
            "Mirkwood Giant Spider",
            "Mirkwood Hunting Spider"
        ],
        heros: [
            "Azog the Defiler",
            "The Keeper of the Dungeons",
            "Gundabad Orc Captain",
            "Hunter Orc Captain",
            "Thráin the Broken"
        ]
    },
    {
        nom: "Azog's Hunters (Armies of the Hobbit)",
        guerriers: [
            "Hunter Orc Warrior",
            "Hunter Orc Warg Rider",
            "Fell Warg"
        ],
        heros: [
            "Azog the Defiler",
            "Bolg, Son of Azog",
            "Yazneg, Hunter Orc Captain",
            "Fimbul, Hunter Orc Captain",
            "Harzug, Hunter Orc Captain"
        ]
    },
    {
        nom: "Rise of the Necromancer (Armies of the Hobbit)",
        guerriers: [
            "Hunter Orc Warrior",
            "Hunter Orc Warg Rider",
            "Fell Warg",
            "Mirkwood Giant Spider",
            "Mirkwood Hunting Spider"
        ],
        heros: [
            "The Necromancer",
            "Nazgûl of Dol Guldur",
            "The Keeper of the Dungeons",
            "Hunter Orc Captain",
            "Castellan of Dol Guldur"
        ]
    },
    {
        nom: "Goblin-town (Armies of the Hobbit)",
        guerriers: [
            "Goblin Warrior",
            "Goblin Captain"
        ],
        heros: [
            "The Goblin King",
            "Grinnah, Goblin Jailer",
            "The Goblin Scribe",
            "Gollum"
        ]
    },
    {
        nom: "The Three Trolls (Armies of the Hobbit)",
        guerriers: [],
        heros: [
            "Bill the Troll",
            "Bert the Troll",
            "Tom the Troll"
        ]
    },
    {
        nom: "Desolator of the North (Armies of the Hobbit)",
        guerriers: [],
        heros: [
            "Smaug"
        ]
    },
    {
        nom: "Battle of Bywater (Armies of Middle-Earth)",
        guerriers: [
            "Hobbit Militia",
            "Hobbit Archer",
            "Hobbit Shirriff"
        ],
        heros: [
            "Meriadoc Brandybuck, Captain of the Shire",
            "Peregrin Took, Captain of the Shire",
            "Frodo of the Nine Fingers",
            "Samwise the Brave",
            "Paladin Took, Thain of the Shire",
            "Will Whitfoot, Mayor of Michel Delving",
            "Holfoace Bracegirdle, Shirriff-leader",
            "Robin Smallburrow, Hobbit Shirriff",
            "Farmer Maggot",
            "Farmer Tolman Cotton",
            "Hamfast 'Gamgee' Gamgee",
            "Balbo Tulpenny",
            "Fredegar 'Fatty' Bolger",
            "Rosie Cotton",
            "Lobelia Sackville-Baggins",
            "Folco Boffin"
        ]
    },
    {
        nom: "Arathorn's Stand (Armies of Middle-Earth)",
        guerriers: [],
        heros: [
            "Arathorn, Chieftain of the Dúnedain",
            "Halbarad",
            "Ranger of the North"
        ]
    },
    {
        nom: "The Grey Company (Armies of Middle-Earth)",
        guerriers: [],
        heros: [
            "Aragorn (Strider)",
            "Legolas Greenleaf",
            "Gimli, Son of Glóin",
            "Halbarad",
            "Elladan and Elrohir",
            "Ranger of the North"
        ]
    },
    {
        nom: "The Beornings (Armies of Middle-Earth)",
        guerriers: [
            "Beorning"
        ],
        heros: [
            "Beorn",
            "Grimbeorn"
        ]
    },
    {
        nom: "Fords of Isen (Armies of Middle-Earth)",
        guerriers: [
            "Warrior of Rohan",
            "Rider of Rohan",
            "Rohan Royal Guard",
            "Rohan Outrider"
        ],
        heros: [
            "Théodred, Prince of Rohan",
            "Elfhelm, Captain of Rohan",
            "Captain of Rohan",
            "Grimbold of Grimslade",
            "King's Huntsman"
        ]
    },
    {
        nom: "Paths of the Drúadan (Armies of Middle-Earth)",
        guerriers: [
            "Rider of Rohan",
            "Rohan Royal Guard",
            "Woses Warrior",
            "Rohan Outrider"
        ],
        heros: [
            "Théoden, King of Rohan",
            "Éomer, Marshal of the Riddermark",
            "Ghân-buri-Ghân",
            "Gamling, Captain of Rohan",
            "Déorwine, Chief of the King's Knights",
            "Elfhelm, Captain of Rohan",
            "Captain of Rohan",
            "Éowyn, Shieldmaiden of Rohan"
        ]
    },
    {
        nom: "The Fiefdoms (Armies of Middle-Earth)",
        guerriers: [
            "Knight of Dol Amroth",
            "Axeman of Lossarnach",
            "Clansman of Lamedon",
            "Blackroot Vale Archer",
            "Man-At-Arms of Dol Amroth"
        ],
        heros: [
            "Prince Imrahil of Dol Amroth",
            "Forlong the Fat",
            "Angbor the Fearless",
            "Duinhir, Lord of the Blackroot Vale",
            "Captain of Dol Amroth"
        ]
    },
    {
        nom: "The Grief of Éomer (Armies of Middle-Earth)",
        guerriers: [
            "Warrior of Rohan",
            "Rider of Rohan",
            "Knight of Dol Amroth",
            "Warrior of Minas Tirith",
            "Man-At-Arms of Dol Amroth"
        ],
        heros: [
            "Éomer, Marshal of the Riddermark",
            "Prince Imrahil of Dol Amroth",
            "Húrin the Tall, Warden of the Keys",
            "Captain of Rohan",
            "Captain of Dol Amroth",
            "Captain of Minas Tirith"
        ]
    },
    {
        nom: "Arnor (Armies of Middle-Earth)",
        guerriers: [
            "Warrior of Arnor",
            "Knight of Arnor",
            "Ranger of Arnor"
        ],
        heros: [
            "Arvedui, Last King of Arnor",
            "Aranarth, First Chieftain of the Dúnedain",
            "Malbeth the Seer",
            "Arador, Captain of Arnor",
            "Captain of Arnor",
            "Ranger of the North"
        ]
    },
    {
        nom: "Army of Dale (Armies of Middle-Earth)",
        guerriers: [
            "Warrior of Dale",
            "Knight of Dale"
        ],
        heros: [
            "Brand, King of Dale",
            "Bard II, Prince of Dale",
            "Captain of Dale"
        ]
    },
    {
        nom: "Battle of Fornost (Armies of Middle-Earth)",
        guerriers: [
            "Warrior of Minas Tirith",
            "Knight of Minas Tirith",
            "Rivendell Warrior",
            "Hobbit Archer"
        ],
        heros: [
            "Eärnur, Last King of Gondor",
            "Glorfindel, Lord of the West",
            "Aranarth, First Chieftain of the Dúnedain",
            "Círdan of the Grey Havens",
            "Captain of Minas Tirith",
            "Rivendell Captain",
            "Ranger of the North"
        ]
    },
    {
        nom: "Kingdom of Khazad-dûm (Armies of Middle-Earth)",
        guerriers: [
            "Dwarf Warrior",
            "Dwarf Ranger",
            "Khazâd Guard",
            "Iron Guard",
            "Vault Warden Team",
            "Dwarf Shieldbearer"
        ],
        heros: [
            "Durin, King of Khazad-dûm",
            "Náin, the Dwarf King",
            "Dwarf King",
            "Dwarf Captain",
            "King's Champion"            
        ]
    },
    {
        nom: "Army of Erebor (Armies of Middle-Earth)",
        guerriers: [
            "Iron Hills Warrior",
            "Iron Hills Goat Rider"
        ],
        heros: [
            "Dáin Ironfoot, King Under the Mountain",
            "Thorin III Stonehelm",
            "Dwalin the Dwarf, Champion of Erebor",
            "Balin the Dwarf, Champion of Erebor",
            "Bifur the Dwarf, Champion of Erebor",
            "Bofur the Dwarf, Champion of Erebor",
            "Nori the Dwarf, Champion of Erebor",
            "Dori the Dwarf, Champion of Erebor",
            "Óin the Dwarf, Champion of Erebor",
            "Glóin the Dwarf, Champion of Erebor",
            "Gimli, Son of Glóin",
            "Iron Hills Captain"
        ]
    },
    {
        nom: "Defenders of Erebor (Armies of Middle-Earth)",
        guerriers: [
            "Iron Hills Warrior",
            "Iron Hills Goat Rider",
            "Warrior of Dale"
        ],
        heros: [
            "Dáin Ironfoot, King Under the Mountain",
            "Brand, King of Dale",
            "Thorin III Stonehelm",
            "Dwalin the Dwarf, Champion of Erebor",
            "Bifur the Dwarf, Champion of Erebor",
            "Bofur the Dwarf, Champion of Erebor",
            "Nori the Dwarf, Champion of Erebor",
            "Dori the Dwarf, Champion of Erebor",
            "Glóin the Dwarf, Champion of Erebor",
            "Iron Hills Captain",
            "Captain of Dale",
            "Bard II, Prince of Dale"
        ]
    },
    {
        nom: "Army of the Great Eye (Armies of Middle-Earth)",
        guerriers: [
            "Mordor Orc Warrior",
            "Mordor Orc Bowman",
            "Mordor Warg Rider",
            "Mordor Uruk-hai",
            "Mordor Troll",
            "Mordor War Catapult",
            "Mordor Siege Bow",
            "Black Númenórean Warrior",
            "Black Númenórean Knight",
            "Black Guard of Barad-Dûr",
            "Morgul Stalker",
            "Orc Tracker"
        ],
        heros: [
            "The Witch-king of Angmar",
            "Ringwraith",
            "Gothmog, Lieutenant of Sauron",
            "The Mouth of Sauron",
            "Gorbag, Orc Captain",
            "Mordor Orc Captain",
            "Mordor Troll Chieftain",
            "Mordor Orc Taskmaster",
            "Mordor Uruk-hai Captain",
            "Black Númenórean Marshal",
            "Khamûl The Easterling",
            "The Tainted",
            "The Dwimmerlaik",
            "The Dark Marshal",
            "The Shadow Lord",
            "The Undying",
            "The Betrayer",
            "The Knight of Umbar",
            "Goroth, Captain of the Morannon",
            "Zagdûsh, Orc Captain",
            "Captain of the Black Guard",
            "Black Guard Drummer",
            "Kardûsh the Firecaller",
            "Great Beast of Gorgoroth",
            "Razgûsh, War Leader of the North",
            "Muzgûr, Orc Shaman"
        ]
    },
    {
        nom: "Sharkey's Rogues (Armies of Middle-Earth)",
        guerriers: [
            "Ruffian",
            "Hobbit Civilian"
        ],
        heros: [
            "Sharkey and Wormtongue",
            "Bill Ferny",
            "Lotho Sackville-Baggins",
            "Ted Sandyman",
            "Rowan Thistlewood"
        ]
    },
    {
        nom: "Moria (Armies of Middle-Earth)",
        guerriers: [
            "Moria Goblin Warrior",
            "Moria Goblin Prowler",
            "Moria Goblin Drum",
            "Cave Troll",
            "Bat Swarm",
            "Mirkwood Hunting Spider",
            "Fell Warg",
            "Moria Blackshield Drum",
            "Moria Blackshield Warrior",
            "Warg Marauder"
        ],
        heros: [
            "Durbûrz, Goblin-king of Moria",
            "Drûzhag the Beastcaller",
            "Moria Goblin Captain",
            "The Watcher in the Water",
            "Grôblog",
            "Ashrâk",
            "Moria Blackshield Captain",
            "Moria Blackshield Shaman",
            "Dweller in the Dark"
        ]
    },
    {
        nom: "Dragons of the North (Armies of Middle-Earth)",
        guerriers: [],
        heros: [
            "Dragon",
            "Cave Drake"
        ]
    },
    {
        nom: "Host of the Witch-king (Armies of Middle-Earth)",
        guerriers: [
            "Angmar Orc Warrior",
            "Angmar Warg Rider",
            "Spectre",
            "Werewolf",
            "Warrior of Carn Dûm"
        ],
        heros: [
            "The Witch-king of Angmar",
            "The Shadow of Rhûdaur",
            "Alatar, Warrior of Carn Dûm",
            "Hazchâk, Orc Captain",
            "Angmar Orc Captain",
            "Fráechar, Vassal of the Witch-king",
            "Captain of Carn Dûm",
            "Shade",
            "The Tainted",
            "The Dwimmerlaik"
        ]
    },
    {
        nom: "Shadows of Angmar (Armies of Middle-Earth)",
        guerriers: [
            "Angmar Orc Warrior",
            "Angmar Warg Rider",
            "Spectre",
            "Werewolf",
            "Wild Warg"
        ],
        heros: [
            "Gûlavhar, the Terror of Angmar",
            "The Shadow of Rhûdaur",
            "Hazchâk, Orc Captain",
            "Angmar Orc Captain",
            "Shade",
            "Wild Warg Chieftain"
        ]
    },
    {
        nom: "Buhrdür's Horde (Armies of Middle-Earth)",
        guerriers: [
            "Angmar Orc Warrior",
            "Angmar Warg Rider",
            "Wild Warg",
            "Hill Troll"
        ],
        heros: [
            "Buhrdür, Hill Troll Chieftain",
            "Angmar Orc Captain",
            "Wild Warg Chieftain"
        ]
    },
    {
        nom: "Wolf Pack of Angmar (Armies of Middle-Earth)",
        guerriers: [
            "Wild Warg",
            "Fell Warg",
            "Werewolf"
        ],
        heros: [
            "Wild Warg Chieftain"
        ]
    },
    {
        nom: "Army of Carn Dûm (Armies of Middle-Earth)",
        guerriers: [
            "Warrior of Carn Dûm",
            "Angmar Orc Warrior",
            "Angmar Warg Rider",
            "Hill Troll",
            "Orc Tracker"
        ],
        heros: [
            "Alatar, Warrior of Carn Dûm",
            "Fráechar, Vassal of the Witch-king",
            "Captain of Carn Dûm",
            "Angmar Orc Captain"
        ]
    },
    {
        nom: "The Easterlings (Armies of Middle-Earth)",
        guerriers: [
            "Easterling Warrior",
            "Easterling Kataphrakt",
            "Black Dragon Warrior"
        ],
        heros: [
            "Amdûr, Lord of Blades",
            "Easterling Captain",
            "Easterling Kataphrakt Captain",
            "Easterling War Priest",
            "Easterling Dragon Cult Acolyte",
            "Khamûl The Easterling"
        ]
    },
    {
        nom: "Host of the Dragon Emperor (Armies of Middle-Earth)",
        guerriers: [
            "Easterling Warrior",
            "Easterling Kataphrakt",
            "Black Dragon Warrior",
            "Dragon Cult Acolyte",
            "War Drake of Rhûn"
        ],
        heros: [
            "The Dragon Emperor of Rhûn",
            "Rûrani, General of the Dragon Legion",
            "Bûnqîn the Conjurer",
            "Easterling Captain",
            "Easterling Kataphrakt Captain",
            "Easterling War Priest",
            "Dragon Cult Acolyte"
        ]
    },
    {
        nom: "The Serpent Horde (Armies of Middle-Earth)",
        guerriers: [
            "Haradrim Warrior",
            "Haradrim Raider",
            "Serpent Guard",
            "Serpent Rider"
        ],
        heros: [
            "Suladân, the Serpent Lord",
            "Râzâ, Fang of the Serpent",
            "Haradrim Chieftain",
            "Haradrim Taskmaster",
            "Mahûd Beastmaster Chieftain",
            "War Mûmak of Harad",
            "The Betrayer",
            "Haradrim King"
        ]
    },
    {
        nom: "Umbar (Armies of Middle-Earth)",
        guerriers: [
            "Haradrim Warrior",
            "Haradrim Raider",
            "Corsair of Umbar",
            "Black Númenórean Warrior",
            "Corsair Bowman",
            "Corsair Reaver"
        ],
        heros: [
            "Dalamyr, Fleetmaster of Umbar",
            "Delgamar, Gatemaster of Umbar",
            "Haradrim Chieftain",
            "Hâsharin",
            "Corsair Captain",
            "The Knight of Umbar"
        ]
    },
    {
        nom: "Grand Army of the South (Armies of Middle-Earth)",
        guerriers: [
            "Haradrim Warrior",
            "Haradrim Raider",
            "Serpent Guard",
            "Serpent Rider",
            "Easterling Warrior",
            "Easterling Kataphrakt",
            "Black Dragon Warrior",
            "Dragon Cult Acolyte",
            "War Drake of Rhûn",
            "Corsair of Umbar",
            "Black Númenórean Warrior",
            "Abrakhân Merchant Guard",
            "Watcher of Kârna",
            "Mahûd Warrior",
            "Mahûd Raider",
            "Half Troll",
            "Khandish Warrior",
            "Khandish Horseman",
            "Khandish Charioteer",
            "Corsair Reaver"
        ],
        heros: [
            "Mûmak War Leader",
            "Suladân, the Serpent Lord",
            "Dalamyr, Fleetmaster of Umbar",
            "Amdûr, Lord of Blades",
            "Delgamar, Gatemaster of Umbar",
            "Râzâ, Fang of the Serpent",
            "Haradrim Chieftain",
            "Haradrim Taskmaster",
            "Mahûd Beastmaster Chieftain",
            "War Mûmak of Harad",
            "Easterling Captain",
            "Easterling Kataphrakt Captain",
            "Easterling War Priest",
            "Dragon Cult Acolyte",
            "Hâsharin",
            "Corsair Captain",
            "Khamûl The Easterling",
            "The Betrayer",
            "The Knight of Umbar",
            "Haradrim King",
            "The Golden King of Abrakhân",
            "Mahûd King",
            "Mahûd Tribesmaster",
            "Khandish King",
            "Khandish Chieftain"
        ]
    },
    {
        nom: "Fell Beings of Mirkwood (Legacies of Middle-Earth - Evil)",
        guerriers: [
            "Mirkwood Orc Warrior",
            "Mirkwood Warg Rider",
            "Orc Tracker",
            "Mirkwood Giant Spider",
            "Mirkwood Hunting Spider",
            "Bat Swarm",
            "Fell Warg"
        ],
        heros: [
            "Razgûsh, War Leader of the North",
            "The Spider Queen",
            "Mirkwood Orc Captain",
            "Mirkwood Orc Taskmaster"
        ]
    },
    {
        nom: "Assault on Lothlórien (Legacies of Middle-Earth - Evil)",
        guerriers: [
            "Mordor Orc Warrior",
            "Mordor Warg Rider",
            "Orc Tracker",
            "Mirkwood Goblin Warrior",
            "Mirkwood Goblin Prowler",
            "Warg Hunter",
            "Mirkwood Giant Spider",
            "Mirkwood Hunting Spider",
            "Bat Swarm"
        ],
        heros: [
            "Muzgûr, Orc Shaman",
            "Drûzhag the Beastcaller",
            "Ashrâk",
            "Mordor Orc Captain",
            "Mordor Orc Shaman",
            "Mirkwood Goblin Captain",
            "Wild Warg Chieftain"
        ]
    },
    {
        nom: "Army of Dunland (Legacies of Middle-Earth - Evil)",
        guerriers: [
            "Dunlending Warrior",
            "Dunlending Huscarl",
            "Dunlending Horseman",
            "Wild Man of Dunland",
            "Crebain"
        ],
        heros: [
            "Thrydan Wolfsbane",
            "Gorûlf Ironskin",
            "Frída Tallspear",
            "The Wild Man Chieftain",
            "Dunlending Chieftain"
        ]
    },
    {
        nom: "Variags of Khand (Legacies of Middle-Earth - Evil)",
        guerriers: [
            "Khandish Warrior",
            "Khandish Horseman",
            "Khandish Charioteer"
        ],
        heros: [
            "Khandish King",
            "Khandish Chieftain"
        ]
    },
    {
        nom: "Far Harad (Legacies of Middle-Earth - Evil)",
        guerriers: [
            "Mahûd Warrior",
            "Mahûd Rider",
            "Hill Troll"
        ],
        heros: [
            "Mahûd King",
            "Mahûd Tribesman"
        ]
    },
    {
        nom: "Ravagers of the Shire (Legacies of Middle-Earth - Evil)",
        guerriers: [
            "Mirkwood Orc Warrior",
            "Mirkwood Warg Rider",
            "Hill Troll"
        ],
        heros: [
            "Golfimbul, Orc Captain",
            "Mirkwood Orc Captain",
            "Mirkwood Orc Shaman"
        ]
    },
    {
        nom: "The Spider Queen's Brood (Legacies of Middle-Earth - Evil)",
        guerriers: [
            "Mirkwood Giant Spider",
            "Mirkwood Hunting Spider",
            "Bat Swarm",
            "Fell Warg"
        ],
        heros: [
            "The Spider Queen"
        ]
    },
    {
        nom: "Battle of Greenfields (Legacies of Middle-Earth - Good)",
        guerriers: [
            "Hobbit Militia",
            "Hobbit Archer",
            "Hobbit Shirriff"
        ],
        heros: [
            "Bandobras Took",
            "Ranger of the North"
        ]
    },
    {
        nom: "Fields of Celebrant (Legacies of Middle-Earth - Good)",
        guerriers: [
            "Rider of Rohan",
            "Bow of Corl",
            "Warrior of Minas Tirith",
            "Citadel Guard"
        ],
        heros: [
            "Eorl the Young",
            "King of Men",
            "Captain of Rohan",
            "Captain of Minas Tirith"
        ]
    },
    {
        nom: "Reclamation of Moria (Legacies of Middle-Earth - Good)",
        guerriers: [
            "Dwarf Warrior",
            "Dwarf Ranger",
            "Khazâd Guard",
            "Iron Guard"
        ],
        heros: [
            "Balin the Dwarf, King of Moria",
            "Dwarf King",
            "Flói Stonehand",
            "Ori the Dwarf, Champion of Erebor",
            "Óin the Dwarf, Champion of Erebor",
            "Dwarf Captain",
            "King's Champion",
            "Dwarf Shieldbearer"
        ]
    },
    {
        nom: "Expedition to the East (Legacies of Middle-Earth - Good)",
        guerriers: [
            "Dwarf Warrior",
            "Dwarf Ranger",
            "Warrior of Minas Tirith",
            "Knight of Minas Tirith",
            "Ranger of Gondor"
        ],
        heros: [
            "Múrin & Drár",
            "Cirion, Lieutenant of Amon Barad",
            "Captain of Minas Tirith"
        ]
    }
];

