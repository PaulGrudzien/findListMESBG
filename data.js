const listesArmees = [
  {
    nom: "The Fellowship",
    guerriers: [],
    heros: [
        "Gandalf the Grey",
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gimli, son of Gloin",
        "Boromir of Gondor",
        "Frodo Baggins",
        "Samwise Gamgee",
        "Meriadoc Brandybuck",
        "Peregrin Took",
        "Bill the Pony"
      ]
  },
  {
    nom: "The Shire",
    guerriers: [],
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
        "Lobelia Sackville-Baggins"
      ]
  },
  {
    nom: "Road to Rivendell",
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
        "The Gatekeeper of Bree"
      ]
  },
  {
    nom: "Breaking of the Fellowship",
    guerriers: [
        "Lothlorien Warrior"
      ],
    heros: [
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gimli, son of Gloin",
        "Boromir of Gondor",
        "Haldir, Galadhrim Captain",
        "Frodo Baggins",
        "Samwise Gamgee",
        "Meriadoc Brandybuck",
        "Peregrin Took"
      ]
  },
  {
    nom: "Kingdom of Rohan",
    guerriers: [
        "Warrior of Rohan",
        "Rider of Rohan",
        "Rohan Royal Guard"
      ],
    heros: [
        "Theoden, King of Rohan",
        "Theodred, Prince of Rohan",
        "Eomer, Marshal of the Riddermark",
        "Hama, Captain of Rohan",
        "Gamling, Captain of Rohan",
        "Captain of Rohan",
        "Eowyn, Shieldmaiden of Rohan"
      ]
  },
  {
    nom: "Road to Helm's Deep",
    guerriers: [
        "Rider of Rohan",
        "Rohan Royal Guard"
      ],
    heros: [
        "Theoden, King of Rohan",
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gimli, son of Gloin",
        "Hama, Captain of Rohan",
        "Gamling, Captain of Rohan",
        "Captain of Rohan"
      ]
  },
  {
    nom: "Defenders of Helm's Deep",
    guerriers: [
        "Warrior of Rohan",
        "Rohan Royal Guard",
        "Galadhrim Warrior"
      ],
    heros: [
        "Theoden, King of Rohan",
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gimli, son of Gloin",
        "Haldir, Galadhrim Captain",
        "Gamling, Captain of Rohan",
        "Captain of Rohan",
        "Galadhrim Captain",
        "Aldor, Rohan Archer",
        "Haleth, son of Hama"
      ]
  },
  {
    nom: "Ride Out",
    guerriers: [
        "Rider of Rohan",
        "Rohan Royal Guard"
      ],
    heros: [
        "Theoden, King of Rohan",
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gamling, Captain of Rohan",
        "Captain of Rohan"
      ]
  },
  {
    nom: "Riders of Eomer",
    guerriers: [
        "Rider of Rohan"
      ],
    heros: [
        "Eomer, Marshal of the Riddermark",
        "Gandalf the White",
        "Captain of Rohan"
      ]
  },
  {
    nom: "Riders of Theoden",
    guerriers: [
        "Rider of Rohan",
        "Rohan Royal Guard"
      ],
    heros: [
        "Theoden, King of Rohan",
        "Eomer, Marshal of the Riddermark",
        "Eowyn, Shieldmaiden of Rohan",
        "Gamling, Captain of Rohan",
        "Captain of Rohan"
      ]
  },
  {
    nom: "Army of Edoras",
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
        "Lief, Page of Helm"
      ]
  },
  {
    nom: "Defenders of the Hornburg",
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
    nom: "Minas Tirith",
    guerriers: [
        "Warrior of Minas Tirith",
        "Knight of Minas Tirith",
        "Citadel Guard",
        "Guard of the Fountain Court"
      ],
    heros: [
        "Denethor, Steward of Gondor",
        "Boromir, Captain of the White Tower",
        "Faramir, Captain of Gondor",
        "Irolas, Captain of the Guard",
        "Captain of Minas Tirith"
      ]
  },
  {
    nom: "Garrison of Ithilien",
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
        "Smeagol"
      ]
  },
  {
    nom: "Reclamation of Osgiliath",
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
    nom: "Atop the Wall",
    guerriers: [
        "Warrior of Minas Tirith",
        "Knight of Minas Tirith",
        "Citadel Guard",
        "Gondor Battlecry Trebuchet"
      ],
    heros: [
        "Gandalf the White",
        "Irolas, Captain of the Guard",
        "Captain of Minas Tirith",
        "Peregrin Took, Guard of the Citadel"
      ]
  },
  {
    nom: "Return of the King",
    guerriers: [
        "Warrior of the Dead",
        "Rider of the Dead"
      ],
    heros: [
        "Aragorn (Strider)",
        "Legolas Greenleaf",
        "Gimli, son of Gloin",
        "The King of the Dead",
        "Herald of the Dead"
      ]
  },
  {
    nom: "Defenders of the Pelennor",
    guerriers: [
        "Rider of Rohan",
        "Rohan Royal Guard",
        "Warrior of the Dead",
        "Rider of the Dead",
        "Warrior of Minas Tirith",
        "Knight of Minas Tirith",
        "Citadel Guard",
        "Gondor Battlecry Trebuchet"
      ],
    heros: [
        "Theoden, King of Rohan",
        "Aragorn (Strider)",
        "Gandalf the White",
        "Eomer, Marshal of the Riddermark",
        "Legolas Greenleaf",
        "Gimli, son of Gloin",
        "The King of the Dead",
        "Eowyn, Shieldmaiden of Rohan",
        "Gamling, Captain of Rohan",
        "Captain of Rohan",
        "Herald of the Dead",
        "Irolas, Captain of the Guard",
        "Captain of Minas Tirith",
        "Peregrin Took, Guard of the Citadel"
      ]
  },
  {
    nom: "Men of the West",
    guerriers: [
        "Warrior of Minas Tirith",
        "Warrior of Rohan",
        "Great Eagle"
      ],
    heros: [
        "Aragorn, King Elessar",
        "Gwaihir",
        "Gandalf the White",
        "Eomer, Marshal of the Riddermark",
        "Legolas Greenleaf",
        "Gimli, son of Gloin",
        "Captain of Minas Tirith",
        "Captain of Rohan",
        "Meriadoc Brandybuck, Esquire of Rohan",
        "Peregrin Took, Guard of the Citadel"
      ]
  },
  {
    nom: "Numenor",
    guerriers: [
        "Warrior of Numenor"
      ],
    heros: [
        "Elendil, High King of Gondor and Arnor",
        "Isildur, Prince of Numenor",
        "Captain of Numenor"
      ]
  },
  {
    nom: "Lindon",
    guerriers: [
        "Rivendell Warrior",
        "Rivendell Knight"
      ],
    heros: [
        "Gil-Galad, High King of the Noldor",
        "Elrond, Master of Rivendell",
        "Cirdan of the Grey Havens",
        "Rivendell Captain"
      ]
  },
  {
    nom: "Rivendell",
    guerriers: [
        "Rivendell Warrior",
        "Rivendell Knight"
      ],
    heros: [
        "Elrond, Master of Rivendell",
        "Arwen Undomiel",
        "Lindir of Rivendell",
        "Rivendell Captain",
        "Bilbo Baggins, Ageing Hobbit"
      ]
  },
  {
    nom: "The Last Alliance",
    guerriers: [
        "Warrior of Numenor",
        "Rivendell Warrior"
      ],
    heros: [
        "Elendil, High King of Gondor and Arnor",
        "Gil-Galad, High King of the Noldor",
        "Isildur, Prince of Numenor",
        "Elrond, Master of Rivendell",
        "Captain of Numenor",
        "Rivendell Captain"
      ]
  },
  {
    nom: "Lothlorien",
    guerriers: [
        "Galadhrim Warrior",
        "Lothlorien Warrior"
      ],
    heros: [
        "Galadriel, Lady of Lothlorien",
        "Celeborn, Lord of Lothlorien",
        "Haldir, Galadhrim Captain",
        "Galadhrim Captain",
        "Lothlorien Captain"
      ]
  },
  {
    nom: "Fangorn",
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
    nom: "The Eagles",
    guerriers: [
        "Great Eagle",
        "Fledgeling Great Eagle"
      ],
    heros: [
        "Gwaihir"
      ]
  },
  {
    nom: "Realms of Men",
    guerriers: [
        "Warrior of Rohan",
        "Rider of Rohan",
        "Rohan Royal Guard",
        "Warrior of Minas Tirith",
        "Knight of Minas Tirith",
        "Citadel Guard",
        "Guard of the Fountain Court",
        "Osgiliath Veteran",
        "Gondor Battlecry Trebuchet",
        "Warrior of Numenor"
      ],
    heros: [
        "King of Men",
        "Captain of Rohan",
        "Captain of Minas Tirith",
        "Captain of Numenor"
      ]
  },
  {
      nom: "Barad-dûr",
      guerriers: [
        "Mordor Orc Warrior",
        "Mordor Warg Rider",
        "Mordor Troll",
        "Mordor War Catapult"
      ],
      heros: [
        "Sauron, the Dark Lord",
        "The Witch-king of Angmar",
        "Ringwraith",
        "Mordor Orc Captain",
        "Mordor Troll Chieftain",
        "Mordor Orc Drummer"
      ]
    },
    {
      nom: "The Black Riders",
      guerriers: [],
      heros: [
        "The Witch-king of Angmar",
        "Ringwraith"
      ]
    },
    {
      nom: "Wraiths on Wings",
      guerriers: [],
      heros: [
        "The Witch-king of Angmar",
        "Ringwraith"
      ]
    },
    {
      nom: "Army of Gothmog",
      guerriers: [
        "Morannon Orc Warrior",
        "Mordor Troll",
        "Mordor War Catapult"
      ],
      heros: [
        "Gothmog, Lieutenant of Sauron",
        "Guritz, Master of Reserves",
        "Gothmog’s Enforcer",
        "Morannon Orc Captain"
      ]
    },
    {
      nom: "Legions of Mordor",
      guerriers: [
        "Morannon Orc Warrior",
        "Mordor Troll",
        "Mordor War Catapult",
        "Haradrim Warrior",
        "Easterling Warrior"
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
        "Easterling Captain"
      ]
    },
    {
      nom: "Minas Morgul",
      guerriers: [
        "Mordor Orc Warrior",
        "Morannon Orc Warrior",
        "Mordor Troll",
        "Spectre"
      ],
      heros: [
        "The Witch-king of Angmar",
        "Ringwraith",
        "Mordor Orc Captain",
        "Morannon Orc Captain",
        "Mordor Orc Taskmaster",
        "Mordor Orc Drummer"
      ]
    },
    {
      nom: "Cirith Ungol",
      guerriers: [
        "Mordor Orc Warrior",
        "Mordor Uruk-hai"
      ],
      heros: [
        "Shagrat, Captain of Cirith Ungol",
        "Gorbag, Orc Captain",
        "Mordor Orc Captain",
        "Mordor Uruk-hai Captain",
        "Mordor Orc Taskmaster",
        "Shelob",
        "Mordor Orc Drummer"
      ]
    },
    {
      nom: "The Black Gate",
      guerriers: [
        "Morannon Orc Warrior",
        "Mordor Troll"
      ],
      heros: [
        "The Mouth of Sauron",
        "Mordor Troll Chieftain",
        "Ringwraith (on Fell Beast)",
        "Morannon Orc Captain",
        "Mordor Orc Taskmaster"
      ]
    },
    {
      nom: "Army of the White Hand",
      guerriers: [
        "Uruk-hai Scout",
        "Wild Man of Dunland",
        "Isengard Orc Warrior",
        "Isengard Warg Rider",
        "Crebain"
      ],
      heros: [
        "Saruman",
        "The Wild Man Oathmaker",
        "Isengard Orc Captain",
        "Wild Man Chieftain",
        "Uruk-hai Scout Captain",
        "Gríma Wormtongue"
      ]
    },
    {
      nom: "Lurtz’s Scouts",
      guerriers: [
        "Uruk-hai Scout"
      ],
      heros: [
        "Lurtz, Uruk-hai Scout Captain",
        "Uglúk, Uruk-hai Scout Captain",
        "Uruk-hai Scout Captain",
        "Uruk-hai Drummer"
      ]
    },
    {
      nom: "Uglúk’s Scouts",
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
        "Uruk-hai Drummer"
      ]
    },
    {
      nom: "Wolves of Isengard",
      guerriers: [
        "Isengard Warg Rider",
        "Isengard Warg"
      ],
      heros: [
        "Sharku, Warg Rider Captain",
        "Isengard Orc Captain (with Warg)"
      ]
    },
    {
      nom: "Muster of Isengard",
      guerriers: [
        "Uruk-hai Warrior",
        "Uruk-hai Berserker",
        "Uruk-hai Scout"
      ],
      heros: [
        "Saruman",
        "Uruk-hai Captain",
        "Uruk-hai Scout Captain",
        "Gríma Wormtongue"
      ]
    },
    {
      nom: "Assault Upon Helm’s Deep",
      guerriers: [
        "Uruk-hai Warrior",
        "Uruk-hai Berserker",
        "Uruk-hai Demolition Team",
        "Isengard Assault Ballista"
      ],
      heros: [
        "Uruk-hai Captain"
      ]
    },
    {
      nom: "Usurpers of Edoras",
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
      nom: "Besiegers of the Hornburg",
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
      nom: "Depths of Moria",
      guerriers: [
        "Moria Goblin Warrior",
        "Cave Troll"
      ],
      heros: [
        "The Balrog",
        "Moria Goblin Captain",
        "Moria Goblin Drum Captain"
      ]
    }
];

