// Tee decks from the public FSX Play scorecard archive (the cards Premier was converted from).
// Names follow the Foresight Premier library. A few newer courses have no published card yet.

export type CatalogCourse = {
  name: string;
  aliases: string[];
  place: string | null;
  tees: { name: string; slope: number; rating: number }[];
  holes: { par: number; si: number }[] | null;
};

export const CATALOG: CatalogCourse[] = [
  {
    "name": "Abu Dhabi Golf Club - National",
    "aliases": [
      "Abu Dhabi Golf Club (National)"
    ],
    "place": "Khalifa City, United Arab Emirates",
    "tees": [
      {
        "name": "Black",
        "slope": 141,
        "rating": 76.2
      },
      {
        "name": "Green",
        "slope": 136,
        "rating": 73.7
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 71.1
      },
      {
        "name": "Red",
        "slope": 123,
        "rating": 68.2
      },
      {
        "name": "Juniors",
        "slope": 122,
        "rating": 67.8
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 10
      }
    ]
  },
  {
    "name": "Airport National Golf Course",
    "aliases": [],
    "place": "Cedar Rapids, Iowa",
    "tees": [
      {
        "name": "White",
        "slope": 100,
        "rating": 62.6
      },
      {
        "name": "Red",
        "slope": 92,
        "rating": 58.9
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 3
      },
      {
        "par": 3,
        "si": 5
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 3,
        "si": 7
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 3,
        "si": 6
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 2
      },
      {
        "par": 3,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 16
      }
    ]
  },
  {
    "name": "Apple Valley Golf Course",
    "aliases": [],
    "place": "Howard, Ohio",
    "tees": [
      {
        "name": "Black",
        "slope": 128,
        "rating": 73.4
      },
      {
        "name": "Blue",
        "slope": 124,
        "rating": 71.4
      },
      {
        "name": "White",
        "slope": 122,
        "rating": 69.3
      },
      {
        "name": "Gold",
        "slope": 110,
        "rating": 64.7
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Applebrook Golf Club",
    "aliases": [],
    "place": "Malvern, Pennsylvania",
    "tees": [
      {
        "name": "Black",
        "slope": 136,
        "rating": 73.7
      },
      {
        "name": "Orange",
        "slope": 128,
        "rating": 71.4
      },
      {
        "name": "Yellow",
        "slope": 125,
        "rating": 69.6
      },
      {
        "name": "White",
        "slope": 123,
        "rating": 69.6
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 15
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 5
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 16
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 8
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 4,
        "si": 2
      }
    ]
  },
  {
    "name": "Audubon Country Club",
    "aliases": [],
    "place": "Louisville, Kentucky",
    "tees": [
      {
        "name": "Blue",
        "slope": 138,
        "rating": 74.0
      },
      {
        "name": "Green",
        "slope": 136,
        "rating": 71.7
      },
      {
        "name": "White",
        "slope": 129,
        "rating": 69.1
      },
      {
        "name": "Red",
        "slope": 126,
        "rating": 66.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 15
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "Awbrey Glen Golf Course",
    "aliases": [],
    "place": "Bend, Oregon",
    "tees": [
      {
        "name": "Red",
        "slope": 140,
        "rating": 73.3
      },
      {
        "name": "Gold",
        "slope": 135,
        "rating": 70.8
      },
      {
        "name": "White",
        "slope": 124,
        "rating": 68.1
      },
      {
        "name": "Yellow",
        "slope": 114,
        "rating": 64.5
      },
      {
        "name": "Green",
        "slope": 112,
        "rating": 62.2
      },
      {
        "name": "Level II",
        "slope": 101,
        "rating": 59.2
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 5
      }
    ]
  },
  {
    "name": "Azalea National Executive",
    "aliases": [],
    "place": "Georgia",
    "tees": [
      {
        "name": "Gold",
        "slope": 120,
        "rating": 62.4
      },
      {
        "name": "Black",
        "slope": 116,
        "rating": 61.5
      },
      {
        "name": "Blue",
        "slope": 113,
        "rating": 61.1
      },
      {
        "name": "White",
        "slope": 100,
        "rating": 58.0
      },
      {
        "name": "Red",
        "slope": 95,
        "rating": 55.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 8
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 3,
        "si": 5
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 3,
        "si": 7
      },
      {
        "par": 4,
        "si": 1
      }
    ]
  },
  {
    "name": "Bartlett Country Club",
    "aliases": [],
    "place": "Olean, New York",
    "tees": [
      {
        "name": "Black",
        "slope": 135,
        "rating": 72.1
      },
      {
        "name": "Gray",
        "slope": 135,
        "rating": 71.1
      },
      {
        "name": "Bronze",
        "slope": 125,
        "rating": 67.8
      },
      {
        "name": "Green",
        "slope": 120,
        "rating": 70.8
      },
      {
        "name": "White",
        "slope": 115,
        "rating": 66.8
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Bethpage - Black",
    "aliases": [],
    "place": "Farmingdale, New York",
    "tees": [
      {
        "name": "Blue",
        "slope": 155,
        "rating": 77.5
      },
      {
        "name": "White",
        "slope": 148,
        "rating": 74.2
      },
      {
        "name": "Red",
        "slope": 144,
        "rating": 71.4
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 16
      }
    ]
  },
  {
    "name": "Birdsfoot Golf Club",
    "aliases": [],
    "place": "Freeport, Pennsylvania",
    "tees": [
      {
        "name": "Gold",
        "slope": 137,
        "rating": 74.4
      },
      {
        "name": "Black",
        "slope": 134,
        "rating": 72.0
      },
      {
        "name": "Blue",
        "slope": 132,
        "rating": 69.2
      },
      {
        "name": "White",
        "slope": 125,
        "rating": 73.1
      },
      {
        "name": "Red",
        "slope": 123,
        "rating": 68.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 14
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Blue Bayou",
    "aliases": [],
    "place": "Fantasy",
    "tees": [],
    "holes": [
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 3,
        "si": 2
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Brae Burn Country Club",
    "aliases": [],
    "place": "Purchase, New York",
    "tees": [
      {
        "name": "Black",
        "slope": 142,
        "rating": 73.9
      },
      {
        "name": "Blue",
        "slope": 136,
        "rating": 71.7
      },
      {
        "name": "White",
        "slope": 135,
        "rating": 70.1
      },
      {
        "name": "Green",
        "slope": 128,
        "rating": 69.2
      },
      {
        "name": "Red",
        "slope": 131,
        "rating": 73.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 5,
        "si": 4
      }
    ]
  },
  {
    "name": "Brookside Country Club",
    "aliases": [],
    "place": "Pottstown, Pennsylvania",
    "tees": [
      {
        "name": "Blue",
        "slope": 141,
        "rating": 73.6
      },
      {
        "name": "White",
        "slope": 137,
        "rating": 71.1
      },
      {
        "name": "Green",
        "slope": 131,
        "rating": 68.1
      },
      {
        "name": "Red",
        "slope": 124,
        "rating": 69.4
      },
      {
        "name": "Yellow",
        "slope": 124,
        "rating": 69.4
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 15
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 3,
        "si": 6
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      }
    ]
  },
  {
    "name": "Bull Valley Golf Club",
    "aliases": [],
    "place": "Woodstock, Illinois",
    "tees": [
      {
        "name": "Black",
        "slope": 151,
        "rating": 77.2
      },
      {
        "name": "Grey",
        "slope": 146,
        "rating": 75.7
      },
      {
        "name": "White",
        "slope": 141,
        "rating": 73.8
      },
      {
        "name": "Gold",
        "slope": 136,
        "rating": 71.8
      },
      {
        "name": "Greenhorn",
        "slope": 125,
        "rating": 67.2
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 11
      }
    ]
  },
  {
    "name": "Bulle Rock Golf Course",
    "aliases": [],
    "place": null,
    "tees": [],
    "holes": null
  },
  {
    "name": "Bunker Hills Golf Club",
    "aliases": [],
    "place": "Bunkerville, Wyoming",
    "tees": [
      {
        "name": "Black",
        "slope": 135,
        "rating": 74.0
      },
      {
        "name": "Blue",
        "slope": 130,
        "rating": 72.0
      },
      {
        "name": "White (Executive)",
        "slope": 113,
        "rating": 61.1
      },
      {
        "name": "Red (Par 3)",
        "slope": 100,
        "rating": 58.0
      },
      {
        "name": "Green (Pitch)",
        "slope": 95,
        "rating": 55.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 17
      },
      {
        "par": 3,
        "si": 7
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 8
      },
      {
        "par": 4,
        "si": 14
      }
    ]
  },
  {
    "name": "Butterfield Blue-Red",
    "aliases": [
      "Butterfield Country Club Blue Red"
    ],
    "place": "Oak Brook, Illinois",
    "tees": [
      {
        "name": "Black",
        "slope": 146,
        "rating": 75.3
      },
      {
        "name": "Blue",
        "slope": 144,
        "rating": 74.3
      },
      {
        "name": "White",
        "slope": 142,
        "rating": 73.7
      },
      {
        "name": "Gold",
        "slope": 139,
        "rating": 72.8
      },
      {
        "name": "Red",
        "slope": 137,
        "rating": 71.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      }
    ]
  },
  {
    "name": "Butterfield Blue-White",
    "aliases": [],
    "place": null,
    "tees": [],
    "holes": null
  },
  {
    "name": "Butterfield Red-White",
    "aliases": [],
    "place": null,
    "tees": [],
    "holes": null
  },
  {
    "name": "Cape Breton Highlands Links",
    "aliases": [],
    "place": "Canada",
    "tees": [
      {
        "name": "Blue",
        "slope": 121,
        "rating": 73.1
      },
      {
        "name": "White",
        "slope": 121,
        "rating": 70.7
      },
      {
        "name": "Yellow",
        "slope": 113,
        "rating": 67.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      }
    ]
  },
  {
    "name": "Cavalier Golf & Yacht Club",
    "aliases": [],
    "place": "Virginia Beach, Virginia",
    "tees": [
      {
        "name": "Black",
        "slope": 136,
        "rating": 71.7
      },
      {
        "name": "Yellow",
        "slope": 131,
        "rating": 69.8
      },
      {
        "name": "Gray",
        "slope": 127,
        "rating": 68.0
      },
      {
        "name": "Copper",
        "slope": 116,
        "rating": 64.4
      },
      {
        "name": "Green",
        "slope": 112,
        "rating": 62.6
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 15
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 12
      }
    ]
  },
  {
    "name": "Cedarbrook Country Club",
    "aliases": [],
    "place": "Blue Bell, Pennsylvania",
    "tees": [
      {
        "name": "Black",
        "slope": 135,
        "rating": 74.0
      },
      {
        "name": "Blue",
        "slope": 130,
        "rating": 71.9
      },
      {
        "name": "White",
        "slope": 128,
        "rating": 69.3
      },
      {
        "name": "Orange",
        "slope": 117,
        "rating": 66.0
      },
      {
        "name": "Yellow",
        "slope": 104,
        "rating": 61.4
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 9
      }
    ]
  },
  {
    "name": "Celtic Manor Resort - Twenty Ten",
    "aliases": [],
    "place": "Newport, United Kingdom",
    "tees": [
      {
        "name": "Blue",
        "slope": 135,
        "rating": 74.8
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 72.7
      },
      {
        "name": "Yellow",
        "slope": 127,
        "rating": 70.6
      },
      {
        "name": "Red",
        "slope": 121,
        "rating": 67.9
      },
      {
        "name": "Green",
        "slope": 120,
        "rating": 67.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 10
      }
    ]
  },
  {
    "name": "Champaign Country Club",
    "aliases": [],
    "place": "Champaign, Illinois",
    "tees": [
      {
        "name": "Blue",
        "slope": 131,
        "rating": 71.2
      },
      {
        "name": "White",
        "slope": 127,
        "rating": 69.6
      },
      {
        "name": "Yellow",
        "slope": 122,
        "rating": 67.4
      },
      {
        "name": "Red",
        "slope": 115,
        "rating": 64.6
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 14
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "Champions Run",
    "aliases": [],
    "place": "Omaha, Nebraska",
    "tees": [
      {
        "name": "Black",
        "slope": 138,
        "rating": 75.9
      },
      {
        "name": "Blue",
        "slope": 132,
        "rating": 73.1
      },
      {
        "name": "White",
        "slope": 128,
        "rating": 70.8
      },
      {
        "name": "Yellow",
        "slope": 122,
        "rating": 68.0
      },
      {
        "name": "Red",
        "slope": 119,
        "rating": 69.2
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 16
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      }
    ]
  },
  {
    "name": "Chicago Highlands Club",
    "aliases": [],
    "place": "Chicago, Illinois",
    "tees": [
      {
        "name": "Black",
        "slope": 145,
        "rating": 77.0
      },
      {
        "name": "Gold",
        "slope": 140,
        "rating": 75.0
      },
      {
        "name": "Blue",
        "slope": 135,
        "rating": 72.8
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 70.8
      },
      {
        "name": "Green",
        "slope": 125,
        "rating": 68.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "Coatesville Country Club",
    "aliases": [],
    "place": "Coatesville, Pennsylvania",
    "tees": [
      {
        "name": "Blue",
        "slope": 121,
        "rating": 70.0
      },
      {
        "name": "White",
        "slope": 126,
        "rating": 69.6
      },
      {
        "name": "Gold",
        "slope": 121,
        "rating": 67.6
      },
      {
        "name": "Red",
        "slope": 115,
        "rating": 65.3
      },
      {
        "name": "Green",
        "slope": 113,
        "rating": 63.8
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 12
      }
    ]
  },
  {
    "name": "Cog Hill Golf Club - Dubsdread",
    "aliases": [],
    "place": "Lemont, Illinois",
    "tees": [
      {
        "name": "Black",
        "slope": 153,
        "rating": 78.0
      },
      {
        "name": "Gold",
        "slope": 146,
        "rating": 76.0
      },
      {
        "name": "Blue",
        "slope": 140,
        "rating": 74.2
      },
      {
        "name": "White",
        "slope": 136,
        "rating": 72.2
      },
      {
        "name": "Forward",
        "slope": 124,
        "rating": 67.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "Commonwealth National Golf Club",
    "aliases": [],
    "place": "Horsham, Pennsylvania",
    "tees": [
      {
        "name": "Championship",
        "slope": 151,
        "rating": 74.7
      },
      {
        "name": "Blue",
        "slope": 149,
        "rating": 73.0
      },
      {
        "name": "Member",
        "slope": 148,
        "rating": 71.9
      },
      {
        "name": "Men",
        "slope": 144,
        "rating": 71.1
      },
      {
        "name": "Biege",
        "slope": 132,
        "rating": 70.0
      },
      {
        "name": "Senior",
        "slope": 127,
        "rating": 69.0
      },
      {
        "name": "Orange",
        "slope": 126,
        "rating": 67.8
      },
      {
        "name": "Women",
        "slope": 125,
        "rating": 66.5
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 16
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      }
    ]
  },
  {
    "name": "Conway Farms",
    "aliases": [
      "Conway Farms Golf Club"
    ],
    "place": "Lake Forest, Illinois",
    "tees": [
      {
        "name": "Black",
        "slope": 147,
        "rating": 75.7
      },
      {
        "name": "Green",
        "slope": 142,
        "rating": 73.4
      },
      {
        "name": "Blue",
        "slope": 135,
        "rating": 70.8
      },
      {
        "name": "Gold",
        "slope": 124,
        "rating": 68.7
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 3
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "Cottonwood Golf Course",
    "aliases": [],
    "place": "Steele, Illinois",
    "tees": [
      {
        "name": "White",
        "slope": 115,
        "rating": 67.0
      },
      {
        "name": "Red",
        "slope": 113,
        "rating": 65.0
      },
      {
        "name": "Yellow",
        "slope": 111,
        "rating": 63.0
      },
      {
        "name": "Green",
        "slope": 109,
        "rating": 61.0
      },
      {
        "name": "Purple",
        "slope": 107,
        "rating": 59.0
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 3,
        "si": 5
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 3,
        "si": 6
      }
    ]
  },
  {
    "name": "Cranberry Highlands Golf Course",
    "aliases": [],
    "place": "Cranberry Township, PA, Pennsylvania",
    "tees": [
      {
        "name": "Cranberry",
        "slope": 129,
        "rating": 71.3
      },
      {
        "name": "Back",
        "slope": 124,
        "rating": 69.0
      },
      {
        "name": "Middle",
        "slope": 112,
        "rating": 67.0
      },
      {
        "name": "Forward",
        "slope": 110,
        "rating": 62.4
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 8
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 2
      }
    ]
  },
  {
    "name": "Credit Valley Country Club",
    "aliases": [],
    "place": "Mississaugua, Canada",
    "tees": [
      {
        "name": "Black",
        "slope": 135,
        "rating": 72.5
      },
      {
        "name": "Blue",
        "slope": 133,
        "rating": 71.1
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 69.7
      },
      {
        "name": "Red",
        "slope": 118,
        "rating": 67.6
      },
      {
        "name": "Yellow",
        "slope": 127,
        "rating": 70.7
      }
    ],
    "holes": [
      { "par": 4, "si": 13 },
      { "par": 4, "si": 5 },
      { "par": 4, "si": 11 },
      { "par": 3, "si": 17 },
      { "par": 4, "si": 9 },
      { "par": 4, "si": 1 },
      { "par": 3, "si": 15 },
      { "par": 5, "si": 7 },
      { "par": 4, "si": 3 },
      { "par": 4, "si": 4 },
      { "par": 3, "si": 16 },
      { "par": 4, "si": 8 },
      { "par": 5, "si": 18 },
      { "par": 4, "si": 6 },
      { "par": 3, "si": 10 },
      { "par": 4, "si": 2 },
      { "par": 4, "si": 12 },
      { "par": 4, "si": 14 }
    ]
  },
  {
    "name": "Dacotah Ridge Golf Club",
    "aliases": [],
    "place": "Morton, Minnesota",
    "tees": [
      {
        "name": "Tournament",
        "slope": 144,
        "rating": 74.7
      },
      {
        "name": "Championship",
        "slope": 140,
        "rating": 72.6
      },
      {
        "name": "Regular",
        "slope": 136,
        "rating": 70.7
      },
      {
        "name": "Intermediate",
        "slope": 131,
        "rating": 68.2
      },
      {
        "name": "Ladies",
        "slope": 141,
        "rating": 76.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 5,
        "si": 6
      }
    ]
  },
  {
    "name": "Dad Miller Golf Course",
    "aliases": [],
    "place": "Anaheim, California",
    "tees": [
      {
        "name": "Blue",
        "slope": 114,
        "rating": 67.6
      },
      {
        "name": "White",
        "slope": 111,
        "rating": 66.3
      },
      {
        "name": "Red",
        "slope": 104,
        "rating": 64.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 14
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 4
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "Diamondback Golf Club",
    "aliases": [],
    "place": "Ontario, Canada",
    "tees": [
      {
        "name": "Gold",
        "slope": 142,
        "rating": 74.8
      },
      {
        "name": "Blue",
        "slope": 136,
        "rating": 73.1
      },
      {
        "name": "White",
        "slope": 133,
        "rating": 71.0
      },
      {
        "name": "Green",
        "slope": 125,
        "rating": 69.7
      },
      {
        "name": "Red",
        "slope": 121,
        "rating": 67.9
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 6
      }
    ]
  },
  {
    "name": "Doral - Blue Monster",
    "aliases": [],
    "place": "Florida",
    "tees": [
      {
        "name": "Black",
        "slope": 146,
        "rating": 77.4
      },
      {
        "name": "Gold",
        "slope": 140,
        "rating": 75.0
      },
      {
        "name": "Blue",
        "slope": 139,
        "rating": 73.5
      },
      {
        "name": "White",
        "slope": 139,
        "rating": 71.7
      },
      {
        "name": "Red",
        "slope": 132,
        "rating": 67.6
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 3,
        "si": 2
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 6
      }
    ]
  },
  {
    "name": "Down River Golf Course",
    "aliases": [],
    "place": "Everett, Pennsylvania",
    "tees": [
      {
        "name": "Blue",
        "slope": 127,
        "rating": 72.3
      },
      {
        "name": "White",
        "slope": 124,
        "rating": 70.6
      },
      {
        "name": "Gold",
        "slope": 112,
        "rating": 67.0
      },
      {
        "name": "Red",
        "slope": 136,
        "rating": 78.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 14
      }
    ]
  },
  {
    "name": "Egypt Valley",
    "aliases": [],
    "place": "Ada, Michigan",
    "tees": [
      {
        "name": "Championship",
        "slope": 144,
        "rating": 74.7
      },
      {
        "name": "Blue",
        "slope": 138,
        "rating": 72.7
      },
      {
        "name": "White",
        "slope": 141,
        "rating": 76.5
      },
      {
        "name": "Gold",
        "slope": 133,
        "rating": 73.1
      },
      {
        "name": "Red",
        "slope": 125,
        "rating": 70.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 6
      }
    ]
  },
  {
    "name": "Elgin Country Club",
    "aliases": [],
    "place": "Elgin, Illinois",
    "tees": [
      {
        "name": "Blue",
        "slope": 133,
        "rating": 72.2
      },
      {
        "name": "White",
        "slope": 128,
        "rating": 70.0
      },
      {
        "name": "Hybrid",
        "slope": 122,
        "rating": 67.3
      },
      {
        "name": "Red",
        "slope": 118,
        "rating": 65.6
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 7
      }
    ]
  },
  {
    "name": "En-Joie Golf Course",
    "aliases": [],
    "place": "Endicott, New York",
    "tees": [
      {
        "name": "Blue",
        "slope": 135,
        "rating": 72.1
      },
      {
        "name": "White",
        "slope": 129,
        "rating": 69.4
      },
      {
        "name": "Gold",
        "slope": 121,
        "rating": 65.9
      },
      {
        "name": "Red",
        "slope": 127,
        "rating": 70.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      }
    ]
  },
  {
    "name": "Essex Golf & Country Club",
    "aliases": [],
    "place": "Windsor, Canada",
    "tees": [
      {
        "name": "Black",
        "slope": 129,
        "rating": 72.5
      },
      {
        "name": "Blue",
        "slope": 126,
        "rating": 71.9
      },
      {
        "name": "White",
        "slope": 122,
        "rating": 69.6
      },
      {
        "name": "Red",
        "slope": 118,
        "rating": 67.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      }
    ]
  },
  {
    "name": "Evanston Golf Club",
    "aliases": [],
    "place": "Skokie, Illinois",
    "tees": [
      {
        "name": "Black",
        "slope": 136,
        "rating": 73.4
      },
      {
        "name": "Blue",
        "slope": 134,
        "rating": 72.3
      },
      {
        "name": "Green",
        "slope": 129,
        "rating": 70.8
      },
      {
        "name": "Silver",
        "slope": 123,
        "rating": 68.3
      },
      {
        "name": "White",
        "slope": 128,
        "rating": 72.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Fairmont Jasper Park Golf Club",
    "aliases": [],
    "place": "Alberta, Canada",
    "tees": [
      {
        "name": "Black",
        "slope": 130,
        "rating": 71.6
      },
      {
        "name": "Blue",
        "slope": 127,
        "rating": 70.0
      },
      {
        "name": "White",
        "slope": 122,
        "rating": 68.6
      },
      {
        "name": "Red",
        "slope": 115,
        "rating": 65.8
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 14
      }
    ]
  },
  {
    "name": "Findlay Country Club",
    "aliases": [],
    "place": "Findlay, Ohio",
    "tees": [
      {
        "name": "Black",
        "slope": 134,
        "rating": 72.6
      },
      {
        "name": "Blue",
        "slope": 131,
        "rating": 70.6
      },
      {
        "name": "White",
        "slope": 117,
        "rating": 67.6
      },
      {
        "name": "Gold",
        "slope": 113,
        "rating": 65.3
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 2
      }
    ]
  },
  {
    "name": "Flint Hills National",
    "aliases": [],
    "place": "Andover, Kansas",
    "tees": [
      {
        "name": "Black",
        "slope": 144,
        "rating": 75.2
      },
      {
        "name": "Green",
        "slope": 139,
        "rating": 72.3
      },
      {
        "name": "Tan",
        "slope": 132,
        "rating": 70.3
      },
      {
        "name": "Silver",
        "slope": 128,
        "rating": 69.2
      },
      {
        "name": "Red",
        "slope": 125,
        "rating": 65.6
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 6
      }
    ]
  },
  {
    "name": "Gearhart Golf Links",
    "aliases": [],
    "place": "Gearhart, OR, Oregon",
    "tees": [
      {
        "name": "Stones",
        "slope": 139,
        "rating": 72.1
      },
      {
        "name": "Black",
        "slope": 137,
        "rating": 70.8
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 69.3
      },
      {
        "name": "Green",
        "slope": 121,
        "rating": 66.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "Glen Abbey Golf Club",
    "aliases": [],
    "place": "Ontario, Canada",
    "tees": [
      {
        "name": "Black",
        "slope": 132,
        "rating": 74.7
      },
      {
        "name": "Gold",
        "slope": 127,
        "rating": 72.2
      },
      {
        "name": "Blue",
        "slope": 123,
        "rating": 70.6
      },
      {
        "name": "Green",
        "slope": 118,
        "rating": 67.5
      },
      {
        "name": "Red",
        "slope": 115,
        "rating": 64.7
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 15
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 2
      }
    ]
  },
  {
    "name": "Glen Oak Country Club",
    "aliases": [],
    "place": "Glen Ellyn, New York",
    "tees": [
      {
        "name": "Green",
        "slope": 136,
        "rating": 73.4
      },
      {
        "name": "Players",
        "slope": 134,
        "rating": 72.5
      },
      {
        "name": "Brown",
        "slope": 133,
        "rating": 71.8
      },
      {
        "name": "Silver",
        "slope": 128,
        "rating": 68.8
      },
      {
        "name": "Red",
        "slope": 131,
        "rating": 72.9
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 16
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 4,
        "si": 9
      }
    ]
  },
  {
    "name": "Glorietta Golf Club",
    "aliases": [],
    "place": "Fantasy",
    "tees": [
      {
        "name": "Black",
        "slope": 130,
        "rating": 74.4
      },
      {
        "name": "Blue",
        "slope": 125,
        "rating": 72.4
      },
      {
        "name": "Yellow",
        "slope": 122,
        "rating": 71.0
      },
      {
        "name": "White",
        "slope": 118,
        "rating": 69.5
      },
      {
        "name": "Red",
        "slope": 112,
        "rating": 66.8
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 6
      },
      {
        "par": 5,
        "si": 16
      },
      {
        "par": 3,
        "si": 4
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 9
      }
    ]
  },
  {
    "name": "Great Cove Golf Club",
    "aliases": [],
    "place": null,
    "tees": [],
    "holes": null
  },
  {
    "name": "Great Gorge Country Club",
    "aliases": [],
    "place": "Vernon, New Jersey",
    "tees": [
      {
        "name": "Blue",
        "slope": 134,
        "rating": 72.6
      },
      {
        "name": "Green",
        "slope": 142,
        "rating": 78.6
      },
      {
        "name": "White",
        "slope": 143,
        "rating": 75.8
      },
      {
        "name": "Red",
        "slope": 120,
        "rating": 66.2
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 8
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 8
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 6
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 5
      }
    ]
  },
  {
    "name": "Great White Course",
    "aliases": [],
    "place": "Miami, Florida",
    "tees": [
      {
        "name": "Gold",
        "slope": 143,
        "rating": 75.1
      },
      {
        "name": "Blue",
        "slope": 138,
        "rating": 72.2
      },
      {
        "name": "White",
        "slope": 125,
        "rating": 69.2
      },
      {
        "name": "Green",
        "slope": 122,
        "rating": 67.5
      },
      {
        "name": "Red",
        "slope": 122,
        "rating": 68.8
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 7
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 4
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 5,
        "si": 18
      }
    ]
  },
  {
    "name": "Green Castle Golf Club",
    "aliases": [
      "Greencastle Golf Club"
    ],
    "place": "Greencastle, Pennsylvania",
    "tees": [
      {
        "name": "Blue",
        "slope": 136,
        "rating": 74.0
      },
      {
        "name": "White",
        "slope": 131,
        "rating": 71.7
      },
      {
        "name": "Gold",
        "slope": 127,
        "rating": 69.8
      },
      {
        "name": "Red",
        "slope": 126,
        "rating": 70.9
      },
      {
        "name": "Family",
        "slope": 124,
        "rating": 69.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 16
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "Greystone Golf Club",
    "aliases": [],
    "place": "Milton, Canada",
    "tees": [
      {
        "name": "Gold",
        "slope": 143,
        "rating": 74.0
      },
      {
        "name": "Blue",
        "slope": 140,
        "rating": 72.1
      },
      {
        "name": "White",
        "slope": 132,
        "rating": 70.4
      },
      {
        "name": "Green",
        "slope": 130,
        "rating": 69.2
      },
      {
        "name": "Red",
        "slope": 125,
        "rating": 67.5
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 12
      }
    ]
  },
  {
    "name": "Greystone Golf Club - Legacy",
    "aliases": [
      "Greystone Golf Club (Legacy)"
    ],
    "place": "Birmingham, Alabama",
    "tees": [
      {
        "name": "Black",
        "slope": 146,
        "rating": 74.3
      },
      {
        "name": "Blue",
        "slope": 142,
        "rating": 73.5
      },
      {
        "name": "White",
        "slope": 139,
        "rating": 71.9
      },
      {
        "name": "Gold",
        "slope": 138,
        "rating": 69.7
      },
      {
        "name": "Red",
        "slope": 116,
        "rating": 65.9
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "Hawthorn Woods Country Club",
    "aliases": [],
    "place": "Hawthorn Woods, Illinois",
    "tees": [
      {
        "name": "Palmer",
        "slope": 140,
        "rating": 74.5
      },
      {
        "name": "Garnet",
        "slope": 134,
        "rating": 72.0
      },
      {
        "name": "White",
        "slope": 128,
        "rating": 69.5
      },
      {
        "name": "Gold",
        "slope": 127,
        "rating": 70.5
      },
      {
        "name": "Forward",
        "slope": 123,
        "rating": 68.9
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      }
    ]
  },
  {
    "name": "Heatherwoode Golf Club",
    "aliases": [],
    "place": "Springboro, Ohio",
    "tees": [
      {
        "name": "Black",
        "slope": 132,
        "rating": 73.0
      },
      {
        "name": "Blue",
        "slope": 124,
        "rating": 71.0
      },
      {
        "name": "White",
        "slope": 120,
        "rating": 68.7
      },
      {
        "name": "Gold",
        "slope": 116,
        "rating": 66.3
      },
      {
        "name": "Silver",
        "slope": 112,
        "rating": 64.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 7
      }
    ]
  },
  {
    "name": "Heron Bay Golf And Country Club",
    "aliases": [
      "Heron Bay Golf & Country Club"
    ],
    "place": "Locust Grove, Georgia",
    "tees": [
      {
        "name": "Championship",
        "slope": 141,
        "rating": 75.2
      },
      {
        "name": "Back",
        "slope": 137,
        "rating": 73.2
      },
      {
        "name": "Member",
        "slope": 133,
        "rating": 71.6
      },
      {
        "name": "Senior",
        "slope": 124,
        "rating": 68.3
      },
      {
        "name": "Forward",
        "slope": 122,
        "rating": 69.6
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 12
      }
    ]
  },
  {
    "name": "Hidden Valley Country Club - UT",
    "aliases": [
      "Hidden Valley Country Club (UT)"
    ],
    "place": "Sandy, Utah",
    "tees": [
      {
        "name": "Black",
        "slope": 128,
        "rating": 72.2
      },
      {
        "name": "Blue",
        "slope": 126,
        "rating": 70.2
      },
      {
        "name": "Gold",
        "slope": 117,
        "rating": 67.1
      },
      {
        "name": "Silver",
        "slope": 119,
        "rating": 70.3
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 6
      }
    ]
  },
  {
    "name": "Hinsdale Golf Club",
    "aliases": [],
    "place": "Hinsdale, Illinois",
    "tees": [
      {
        "name": "Black",
        "slope": 136,
        "rating": 72.6
      },
      {
        "name": "Gold",
        "slope": 132,
        "rating": 70.8
      },
      {
        "name": "White",
        "slope": 126,
        "rating": 68.1
      },
      {
        "name": "Red",
        "slope": 128,
        "rating": 70.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 7
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 11
      }
    ]
  },
  {
    "name": "Holdrege Country Club",
    "aliases": [],
    "place": "Holdrege, Nebraska",
    "tees": [
      {
        "name": "Blue",
        "slope": 127,
        "rating": 70.6
      },
      {
        "name": "White",
        "slope": 122,
        "rating": 69.5
      },
      {
        "name": "Red",
        "slope": 117,
        "rating": 71.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 5,
        "si": 15
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "Homestead - Cascades",
    "aliases": [],
    "place": "Hot Springs, Virginia",
    "tees": [
      {
        "name": "Blue",
        "slope": 135,
        "rating": 72.8
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 70.9
      },
      {
        "name": "Gold",
        "slope": 123,
        "rating": 68.2
      },
      {
        "name": "Red",
        "slope": 122,
        "rating": 70.2
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      }
    ]
  },
  {
    "name": "Homestead - Old Course",
    "aliases": [],
    "place": "Hot Springs, Virginia",
    "tees": [
      {
        "name": "Blue",
        "slope": 130,
        "rating": 69.9
      },
      {
        "name": "White",
        "slope": 126,
        "rating": 68.0
      },
      {
        "name": "Gold",
        "slope": 121,
        "rating": 66.8
      },
      {
        "name": "Red",
        "slope": 122,
        "rating": 68.1
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 16
      }
    ]
  },
  {
    "name": "Horseshoe Bend Country Club",
    "aliases": [],
    "place": "Roswell, Georgia",
    "tees": [
      {
        "name": "Gold",
        "slope": 141,
        "rating": 74.2
      },
      {
        "name": "Blue",
        "slope": 133,
        "rating": 71.4
      },
      {
        "name": "White",
        "slope": 127,
        "rating": 69.6
      },
      {
        "name": "Green",
        "slope": 119,
        "rating": 66.2
      },
      {
        "name": "Red",
        "slope": 120,
        "rating": 69.2
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 2
      }
    ]
  },
  {
    "name": "Houston Oaks Golf Course",
    "aliases": [],
    "place": "Paris, Kentucky",
    "tees": [
      {
        "name": "Blue",
        "slope": 137,
        "rating": 73.8
      },
      {
        "name": "White",
        "slope": 133,
        "rating": 72.1
      },
      {
        "name": "Silver",
        "slope": 130,
        "rating": 70.8
      },
      {
        "name": "Yellow",
        "slope": 128,
        "rating": 69.4
      },
      {
        "name": "Red",
        "slope": 119,
        "rating": 65.1
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 15
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 6
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Hude Golf Club",
    "aliases": [],
    "place": "Hude, Germany",
    "tees": [
      {
        "name": "Yellow",
        "slope": 133,
        "rating": 72.4
      },
      {
        "name": "Red",
        "slope": 123,
        "rating": 72.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      }
    ]
  },
  {
    "name": "Idle Hour Golf & Country Club",
    "aliases": [],
    "place": "Macon, Georgia",
    "tees": [
      {
        "name": "Black",
        "slope": 139,
        "rating": 73.4
      },
      {
        "name": "Gold",
        "slope": 135,
        "rating": 71.8
      },
      {
        "name": "Blue",
        "slope": 131,
        "rating": 70.9
      },
      {
        "name": "White",
        "slope": 129,
        "rating": 70.3
      },
      {
        "name": "Red",
        "slope": 126,
        "rating": 69.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 15
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 10
      }
    ]
  },
  {
    "name": "Indian Hills Golf Club",
    "aliases": [],
    "place": "Stillwater, Minnesota",
    "tees": [
      {
        "name": "Blue",
        "slope": 126,
        "rating": 72.6
      },
      {
        "name": "White",
        "slope": 123,
        "rating": 70.9
      },
      {
        "name": "Yellow",
        "slope": 117,
        "rating": 67.1
      },
      {
        "name": "Red",
        "slope": 113,
        "rating": 65.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 14
      }
    ]
  },
  {
    "name": "Innisbrook Resort - Island Course",
    "aliases": [],
    "place": "Palm Harbor, Florida",
    "tees": [
      {
        "name": "Black",
        "slope": 144,
        "rating": 75.1
      },
      {
        "name": "Green",
        "slope": 140,
        "rating": 72.7
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 69.7
      },
      {
        "name": "Gold",
        "slope": 124,
        "rating": 67.5
      },
      {
        "name": "Red",
        "slope": 123,
        "rating": 66.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 12
      }
    ]
  },
  {
    "name": "Irondequoit Country Club",
    "aliases": [],
    "place": "Rochester, New York",
    "tees": [
      {
        "name": "Black",
        "slope": 137,
        "rating": 73.6
      },
      {
        "name": "Blue",
        "slope": 133,
        "rating": 71.9
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 69.9
      },
      {
        "name": "Gold",
        "slope": 131,
        "rating": 72.8
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 7
      }
    ]
  },
  {
    "name": "Ivanhoe Club",
    "aliases": [],
    "place": "Mundelein, Illinois",
    "tees": [
      {
        "name": "Gold",
        "slope": 145,
        "rating": 75.3
      },
      {
        "name": "Black",
        "slope": 142,
        "rating": 73.9
      },
      {
        "name": "Green",
        "slope": 139,
        "rating": 72.5
      },
      {
        "name": "White",
        "slope": 135,
        "rating": 70.8
      },
      {
        "name": "Silver",
        "slope": 132,
        "rating": 69.4
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      }
    ]
  },
  {
    "name": "Jumping Brook Country Club",
    "aliases": [],
    "place": "Neptune Township, New Jersey",
    "tees": [
      {
        "name": "Blue",
        "slope": 138,
        "rating": 72.8
      },
      {
        "name": "White",
        "slope": 134,
        "rating": 70.5
      },
      {
        "name": "Silver",
        "slope": 130,
        "rating": 69.3
      },
      {
        "name": "Gold",
        "slope": 128,
        "rating": 68.6
      },
      {
        "name": "Red",
        "slope": 131,
        "rating": 71.8
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 8
      },
      {
        "par": 5,
        "si": 16
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 2
      }
    ]
  },
  {
    "name": "Kennemer",
    "aliases": [],
    "place": "Zandvoort, Netherlands",
    "tees": [
      {
        "name": "White",
        "slope": 138,
        "rating": 73.6
      },
      {
        "name": "Yellow",
        "slope": 135,
        "rating": 71.7
      },
      {
        "name": "Blue",
        "slope": 129,
        "rating": 69.6
      },
      {
        "name": "Red",
        "slope": 124,
        "rating": 67.7
      },
      {
        "name": "Juniors",
        "slope": 122,
        "rating": 67.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Kings Riding",
    "aliases": [],
    "place": "King City, Ontario, Canada",
    "tees": [
      {
        "name": "Gold",
        "slope": 137,
        "rating": 72.2
      },
      {
        "name": "Blue",
        "slope": 133,
        "rating": 70.1
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 68.5
      },
      {
        "name": "Green",
        "slope": 125,
        "rating": 66.6
      },
      {
        "name": "Red",
        "slope": 126,
        "rating": 69.7
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Kinsale Golf & Fitness Club",
    "aliases": [],
    "place": "Columbus, Ohio",
    "tees": [
      {
        "name": "Black",
        "slope": 135,
        "rating": 75.0
      },
      {
        "name": "Blue",
        "slope": 132,
        "rating": 72.6
      },
      {
        "name": "Copper",
        "slope": 130,
        "rating": 71.1
      },
      {
        "name": "Gray",
        "slope": 126,
        "rating": 69.7
      },
      {
        "name": "Gold",
        "slope": 123,
        "rating": 70.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "Knollwood Country Club",
    "aliases": [],
    "place": "West Bloomfield Township, Michigan",
    "tees": [
      {
        "name": "Black",
        "slope": 142,
        "rating": 73.9
      },
      {
        "name": "Gold",
        "slope": 140,
        "rating": 72.8
      },
      {
        "name": "Green",
        "slope": 138,
        "rating": 71.9
      },
      {
        "name": "White",
        "slope": 129,
        "rating": 68.8
      },
      {
        "name": "Blue",
        "slope": 109,
        "rating": 63.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 7
      }
    ]
  },
  {
    "name": "La Cumbre Country Club",
    "aliases": [],
    "place": "Santa Barbara, California",
    "tees": [
      {
        "name": "Blue",
        "slope": 129,
        "rating": 71.9
      },
      {
        "name": "White",
        "slope": 124,
        "rating": 70.1
      },
      {
        "name": "Gold",
        "slope": 118,
        "rating": 67.7
      },
      {
        "name": "Green",
        "slope": 107,
        "rating": 62.6
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Lakeside Country Club",
    "aliases": [],
    "place": "Penn Yan, New York",
    "tees": [
      {
        "name": "Blue",
        "slope": 131,
        "rating": 72.3
      },
      {
        "name": "White",
        "slope": 129,
        "rating": 70.5
      },
      {
        "name": "Green",
        "slope": 123,
        "rating": 68.4
      },
      {
        "name": "Gold",
        "slope": 113,
        "rating": 65.8
      },
      {
        "name": "Red",
        "slope": 111,
        "rating": 64.3
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 18
      }
    ]
  },
  {
    "name": "Laurel Valley",
    "aliases": [],
    "place": "Ligonier, Pennsylvania",
    "tees": [
      {
        "name": "Pink",
        "slope": 141,
        "rating": 76.2
      },
      {
        "name": "Black",
        "slope": 139,
        "rating": 74.3
      },
      {
        "name": "Blue",
        "slope": 136,
        "rating": 73.5
      },
      {
        "name": "White",
        "slope": 131,
        "rating": 71.5
      },
      {
        "name": "Red",
        "slope": 120,
        "rating": 66.4
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 17
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 10
      }
    ]
  },
  {
    "name": "Lehigh Country Club",
    "aliases": [],
    "place": "Allentown, Pennsylvania",
    "tees": [
      {
        "name": "Black",
        "slope": 132,
        "rating": 73.0
      },
      {
        "name": "Blue",
        "slope": 128,
        "rating": 70.5
      },
      {
        "name": "White",
        "slope": 125,
        "rating": 67.2
      },
      {
        "name": "Pink",
        "slope": 120,
        "rating": 67.0
      },
      {
        "name": "Red",
        "slope": 119,
        "rating": 66.2
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "Linfield National Golf Club",
    "aliases": [],
    "place": "Linfield, Pennsylvania",
    "tees": [
      {
        "name": "Blue",
        "slope": 121,
        "rating": 68.1
      },
      {
        "name": "White",
        "slope": 116,
        "rating": 66.2
      },
      {
        "name": "Gold",
        "slope": 107,
        "rating": 63.8
      },
      {
        "name": "Red",
        "slope": 113,
        "rating": 67.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 5
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "Longleaf Golf & Family Club",
    "aliases": [],
    "place": "Southern Pines, North Carolina",
    "tees": [
      {
        "name": "Tee 7",
        "slope": 132,
        "rating": 72.4
      },
      {
        "name": "Tee 6",
        "slope": 127,
        "rating": 69.8
      },
      {
        "name": "Tee 4.5",
        "slope": 107,
        "rating": 63.6
      },
      {
        "name": "Tee 3",
        "slope": 98,
        "rating": 61.4
      },
      {
        "name": "Tee 2",
        "slope": 93,
        "rating": 59.6
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 16
      }
    ]
  },
  {
    "name": "Lonnie Poole Golf Course",
    "aliases": [],
    "place": "Raleigh, North Carolina",
    "tees": [
      {
        "name": "Competition",
        "slope": 142,
        "rating": 74.7
      },
      {
        "name": "Black",
        "slope": 137,
        "rating": 72.4
      },
      {
        "name": "White",
        "slope": 132,
        "rating": 70.8
      },
      {
        "name": "Grey",
        "slope": 123,
        "rating": 68.8
      },
      {
        "name": "Red",
        "slope": 111,
        "rating": 66.4
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Magna Golf Club",
    "aliases": [],
    "place": "Ontario, Canada",
    "tees": [
      {
        "name": "Black",
        "slope": 146,
        "rating": 75.0
      },
      {
        "name": "Copper",
        "slope": 143,
        "rating": 73.6
      },
      {
        "name": "Gold",
        "slope": 136,
        "rating": 71.3
      },
      {
        "name": "Silver",
        "slope": 136,
        "rating": 74.8
      },
      {
        "name": "Blue",
        "slope": 125,
        "rating": 67.5
      },
      {
        "name": "White",
        "slope": 117,
        "rating": 64.9
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 5,
        "si": 17
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Majestic Meadows Golf Club",
    "aliases": [],
    "place": "Fantasy",
    "tees": [
      {
        "name": "Standard Gold",
        "slope": 135,
        "rating": 74.0
      },
      {
        "name": "Standard Silver",
        "slope": 130,
        "rating": 72.0
      },
      {
        "name": "Executive",
        "slope": 113,
        "rating": 61.1
      },
      {
        "name": "Par3",
        "slope": 100,
        "rating": 58.0
      },
      {
        "name": "Pitch",
        "slope": 95,
        "rating": 55.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 4
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Marco Simone Golf & Country Club",
    "aliases": [],
    "place": "Rome, Italy",
    "tees": [
      {
        "name": "Black",
        "slope": 140,
        "rating": 76.2
      },
      {
        "name": "White",
        "slope": 133,
        "rating": 74.1
      },
      {
        "name": "Yellow",
        "slope": 129,
        "rating": 72.1
      },
      {
        "name": "Blue",
        "slope": 144,
        "rating": 78.0
      },
      {
        "name": "Green",
        "slope": 125,
        "rating": 69.6
      },
      {
        "name": "Red",
        "slope": 137,
        "rating": 75.0
      },
      {
        "name": "Orange",
        "slope": 130,
        "rating": 71.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 5
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "Milburn Country Club",
    "aliases": [],
    "place": "Kansas City, Kansas",
    "tees": [
      {
        "name": "Black",
        "slope": 137,
        "rating": 73.7
      },
      {
        "name": "Blue",
        "slope": 137,
        "rating": 72.6
      },
      {
        "name": "White",
        "slope": 133,
        "rating": 71.0
      },
      {
        "name": "Green",
        "slope": 130,
        "rating": 70.2
      },
      {
        "name": "Red",
        "slope": 114,
        "rating": 65.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 12
      }
    ]
  },
  {
    "name": "Minot Country Club",
    "aliases": [],
    "place": "Minot, North Dakota",
    "tees": [
      {
        "name": "Black",
        "slope": 130,
        "rating": 72.8
      },
      {
        "name": "Orange",
        "slope": 127,
        "rating": 70.3
      },
      {
        "name": "Blue",
        "slope": 124,
        "rating": 69.0
      },
      {
        "name": "White",
        "slope": 120,
        "rating": 67.0
      },
      {
        "name": "Red",
        "slope": 117,
        "rating": 65.8
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "Mission Hills (Olazabal Course)",
    "aliases": [],
    "place": "Shenzhen, China",
    "tees": [
      {
        "name": "Black",
        "slope": 131,
        "rating": 74.9
      },
      {
        "name": "Gold",
        "slope": 123,
        "rating": 73.1
      },
      {
        "name": "Blue",
        "slope": 121,
        "rating": 70.7
      },
      {
        "name": "White",
        "slope": 120,
        "rating": 70.0
      },
      {
        "name": "Red",
        "slope": 113,
        "rating": 67.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Missoula Country Club",
    "aliases": [],
    "place": "Missoula, Montana",
    "tees": [
      {
        "name": "Black",
        "slope": 128,
        "rating": 71.3
      },
      {
        "name": "Blue",
        "slope": 126,
        "rating": 70.5
      },
      {
        "name": "White",
        "slope": 124,
        "rating": 68.0
      },
      {
        "name": "Red",
        "slope": 121,
        "rating": 66.0
      },
      {
        "name": "Gold",
        "slope": 118,
        "rating": 64.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 10
      }
    ]
  },
  {
    "name": "Mountain Ridge Country Club",
    "aliases": [],
    "place": "West Caldwell, New Jersey",
    "tees": [
      {
        "name": "Black",
        "slope": 140,
        "rating": 74.8
      },
      {
        "name": "Blue",
        "slope": 133,
        "rating": 72.5
      },
      {
        "name": "White",
        "slope": 129,
        "rating": 71.7
      },
      {
        "name": "Gold",
        "slope": 120,
        "rating": 68.6
      },
      {
        "name": "Red",
        "slope": 116,
        "rating": 65.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Muirfield Village Golf Club",
    "aliases": [],
    "place": "Dublin, Ohio",
    "tees": [
      {
        "name": "Black",
        "slope": 155,
        "rating": 77.3
      },
      {
        "name": "Blue",
        "slope": 151,
        "rating": 74.1
      },
      {
        "name": "White",
        "slope": 145,
        "rating": 72.1
      },
      {
        "name": "Green",
        "slope": 138,
        "rating": 70.2
      },
      {
        "name": "Red",
        "slope": 132,
        "rating": 66.8
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 6
      }
    ]
  },
  {
    "name": "Naperville Country Club",
    "aliases": [],
    "place": "Naperville, Illinois",
    "tees": [
      {
        "name": "Black",
        "slope": 142,
        "rating": 72.8
      },
      {
        "name": "Blue",
        "slope": 139,
        "rating": 71.7
      },
      {
        "name": "Silver",
        "slope": 138,
        "rating": 71.0
      },
      {
        "name": "Red",
        "slope": 134,
        "rating": 69.4
      },
      {
        "name": "Gold",
        "slope": 133,
        "rating": 69.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      }
    ]
  },
  {
    "name": "Niagara Falls Country Club",
    "aliases": [],
    "place": "Lewiston, New York",
    "tees": [
      {
        "name": "Green",
        "slope": 141,
        "rating": 73.9
      },
      {
        "name": "Blue",
        "slope": 135,
        "rating": 71.5
      },
      {
        "name": "Member",
        "slope": 131,
        "rating": 70.1
      },
      {
        "name": "White",
        "slope": 127,
        "rating": 68.0
      },
      {
        "name": "Red",
        "slope": 124,
        "rating": 66.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      }
    ]
  },
  {
    "name": "Oakmont Country Club",
    "aliases": [],
    "place": "Oakmont, Pennsylvania",
    "tees": [
      {
        "name": "Black",
        "slope": 140,
        "rating": 76.4
      },
      {
        "name": "Blue",
        "slope": 136,
        "rating": 73.3
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 72.3
      },
      {
        "name": "Red",
        "slope": 123,
        "rating": 69.8
      },
      {
        "name": "Juniors",
        "slope": 119,
        "rating": 63.8
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "Oaks Country Club",
    "aliases": [],
    "place": "Tulsa, Oklahoma",
    "tees": [
      {
        "name": "Black",
        "slope": 138,
        "rating": 75.2
      },
      {
        "name": "Blue",
        "slope": 136,
        "rating": 73.3
      },
      {
        "name": "White",
        "slope": 132,
        "rating": 71.4
      },
      {
        "name": "Gold",
        "slope": 130,
        "rating": 69.4
      },
      {
        "name": "Red",
        "slope": 125,
        "rating": 72.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      }
    ]
  },
  {
    "name": "Omaha Country Club",
    "aliases": [],
    "place": "Omaha, Nebraska",
    "tees": [
      {
        "name": "Gold",
        "slope": 129,
        "rating": 72.7
      },
      {
        "name": "Blue",
        "slope": 127,
        "rating": 70.4
      },
      {
        "name": "White",
        "slope": 124,
        "rating": 67.6
      },
      {
        "name": "Green",
        "slope": 120,
        "rating": 65.9
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 17
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 5
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 14
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 4
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Orchard Park",
    "aliases": [],
    "place": "New York",
    "tees": [
      {
        "name": "Blue",
        "slope": 124,
        "rating": 71.6
      },
      {
        "name": "White",
        "slope": 123,
        "rating": 68.2
      },
      {
        "name": "Green",
        "slope": 116,
        "rating": 65.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 6
      }
    ]
  },
  {
    "name": "Palo Verde Par 3",
    "aliases": [
      "Palo Verde Par 3 & Practice"
    ],
    "place": "Fantasy",
    "tees": [],
    "holes": [
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 3,
        "si": 3
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 3,
        "si": 5
      },
      {
        "par": 3,
        "si": 7
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 3,
        "si": 1
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 3,
        "si": 2
      },
      {
        "par": 3,
        "si": 4
      },
      {
        "par": 3,
        "si": 8
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 3,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 3,
        "si": 14
      }
    ]
  },
  {
    "name": "Panther Creek Country Club",
    "aliases": [],
    "place": "Springfield, Illinois",
    "tees": [
      {
        "name": "Gold",
        "slope": 134,
        "rating": 74.4
      },
      {
        "name": "Black",
        "slope": 129,
        "rating": 72.3
      },
      {
        "name": "Blue",
        "slope": 128,
        "rating": 71.9
      },
      {
        "name": "White",
        "slope": 126,
        "rating": 70.8
      },
      {
        "name": "Red",
        "slope": 122,
        "rating": 69.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 6
      }
    ]
  },
  {
    "name": "PB Dye Golf Club",
    "aliases": [],
    "place": "Ijamsville, Maryland",
    "tees": [
      {
        "name": "Black",
        "slope": 139,
        "rating": 73.1
      },
      {
        "name": "Gold",
        "slope": 134,
        "rating": 71.0
      },
      {
        "name": "White",
        "slope": 129,
        "rating": 68.3
      },
      {
        "name": "Red",
        "slope": 121,
        "rating": 64.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "Pebble Beach Golf Links",
    "aliases": [],
    "place": "Pebble Beach, California",
    "tees": [
      {
        "name": "Black",
        "slope": 147,
        "rating": 76.1
      },
      {
        "name": "Blue",
        "slope": 144,
        "rating": 74.9
      },
      {
        "name": "Gold",
        "slope": 137,
        "rating": 73.2
      },
      {
        "name": "White",
        "slope": 134,
        "rating": 71.8
      },
      {
        "name": "Red",
        "slope": 124,
        "rating": 67.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 5
      }
    ]
  },
  {
    "name": "Pelican Golf Club",
    "aliases": [],
    "place": "Belleair, Florida",
    "tees": [
      {
        "name": "1",
        "slope": 129,
        "rating": 72.7
      },
      {
        "name": "Pelican",
        "slope": 126,
        "rating": 71.4
      },
      {
        "name": "2",
        "slope": 122,
        "rating": 69.7
      },
      {
        "name": "Bell",
        "slope": 120,
        "rating": 67.8
      },
      {
        "name": "3",
        "slope": 115,
        "rating": 66.2
      },
      {
        "name": "Peli",
        "slope": 115,
        "rating": 68.6
      },
      {
        "name": "4",
        "slope": 106,
        "rating": 62.7
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 2
      }
    ]
  },
  {
    "name": "Penn State Blue Course",
    "aliases": [],
    "place": "State College, Pennsylvania",
    "tees": [
      {
        "name": "Black",
        "slope": 138,
        "rating": 75.2
      },
      {
        "name": "Blue",
        "slope": 132,
        "rating": 72.7
      },
      {
        "name": "White",
        "slope": 131,
        "rating": 70.9
      },
      {
        "name": "Gold",
        "slope": 129,
        "rating": 69.0
      },
      {
        "name": "Red",
        "slope": 120,
        "rating": 65.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 4
      }
    ]
  },
  {
    "name": "Pinehurst No. 2",
    "aliases": [],
    "place": "Pinehurst, North Carolina",
    "tees": [
      {
        "name": "U.S. Open",
        "slope": 138,
        "rating": 76.5
      },
      {
        "name": "Blue",
        "slope": 133,
        "rating": 73.7
      },
      {
        "name": "White",
        "slope": 126,
        "rating": 70.7
      },
      {
        "name": "Green",
        "slope": 123,
        "rating": 68.0
      },
      {
        "name": "Red",
        "slope": 117,
        "rating": 65.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 15
      },
      {
        "par": 3,
        "si": 5
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 17
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 18
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 5,
        "si": 16
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Pinehurst No. 5",
    "aliases": [
      "Pinehurst No 5",
      "Pinehurst #5",
      "Pinehurst Number 5"
    ],
    "place": "Pinehurst, North Carolina",
    "tees": [
      {
        "name": "Gold",
        "slope": 136,
        "rating": 72.7
      },
      {
        "name": "Blue",
        "slope": 134,
        "rating": 71.7
      },
      {
        "name": "White",
        "slope": 127,
        "rating": 69.8
      },
      {
        "name": "Green",
        "slope": 120,
        "rating": 67.6
      },
      {
        "name": "Red",
        "slope": 111,
        "rating": 65.5
      }
    ],
    "holes": [
      { "par": 4, "si": 7 },
      { "par": 5, "si": 3 },
      { "par": 4, "si": 15 },
      { "par": 4, "si": 1 },
      { "par": 3, "si": 17 },
      { "par": 4, "si": 11 },
      { "par": 4, "si": 13 },
      { "par": 4, "si": 5 },
      { "par": 4, "si": 9 },
      { "par": 4, "si": 6 },
      { "par": 4, "si": 16 },
      { "par": 3, "si": 18 },
      { "par": 5, "si": 2 },
      { "par": 3, "si": 10 },
      { "par": 4, "si": 8 },
      { "par": 5, "si": 4 },
      { "par": 4, "si": 12 },
      { "par": 4, "si": 14 }
    ]
  },
  {
    "name": "Pinehurst No. 6",
    "aliases": [
      "Pinehurst No 6"
    ],
    "place": "Pinehurst, NC, North Carolina",
    "tees": [
      {
        "name": "Gold",
        "slope": 140,
        "rating": 74.5
      },
      {
        "name": "Blue",
        "slope": 137,
        "rating": 72.8
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 70.8
      },
      {
        "name": "Green",
        "slope": 123,
        "rating": 68.9
      },
      {
        "name": "Red",
        "slope": 125,
        "rating": 70.2
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 14
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Pinehurst No. 8",
    "aliases": [
      "Pinehurst No 8"
    ],
    "place": "Pinehurst, North Carolina",
    "tees": [
      {
        "name": "Gold",
        "slope": 139,
        "rating": 73.9
      },
      {
        "name": "Blue",
        "slope": 135,
        "rating": 72.0
      },
      {
        "name": "White",
        "slope": 131,
        "rating": 70.0
      },
      {
        "name": "Green",
        "slope": 121,
        "rating": 67.7
      },
      {
        "name": "Red",
        "slope": 117,
        "rating": 66.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 7
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 18
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      }
    ]
  },
  {
    "name": "Pottawattomie Country Club",
    "aliases": [],
    "place": "Michigan, Indiana",
    "tees": [
      {
        "name": "Blue",
        "slope": 131,
        "rating": 73.1
      },
      {
        "name": "White",
        "slope": 127,
        "rating": 71.6
      },
      {
        "name": "Gold",
        "slope": 124,
        "rating": 70.2
      },
      {
        "name": "Black",
        "slope": 121,
        "rating": 68.8
      },
      {
        "name": "Red",
        "slope": 130,
        "rating": 73.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 7
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 14
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "Prairie Bluff Golf Club",
    "aliases": [],
    "place": "Crest Hill, Illinois",
    "tees": [
      {
        "name": "Gold",
        "slope": 129,
        "rating": 73.5
      },
      {
        "name": "Blue",
        "slope": 123,
        "rating": 71.0
      },
      {
        "name": "White",
        "slope": 119,
        "rating": 69.1
      },
      {
        "name": "Red",
        "slope": 118,
        "rating": 70.8
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Predator Ridge Golf Resort - Predator",
    "aliases": [],
    "place": null,
    "tees": [],
    "holes": null
  },
  {
    "name": "Quail Hollow Country Club",
    "aliases": [],
    "place": "Charlotte, North Carolina",
    "tees": [
      {
        "name": "I",
        "slope": 148,
        "rating": 77.2
      },
      {
        "name": "II",
        "slope": 140,
        "rating": 74.5
      },
      {
        "name": "II/III",
        "slope": 136,
        "rating": 72.7
      },
      {
        "name": "III",
        "slope": 133,
        "rating": 71.5
      },
      {
        "name": "III/IV",
        "slope": 131,
        "rating": 70.1
      },
      {
        "name": "IV",
        "slope": 129,
        "rating": 69.0
      },
      {
        "name": "IV/V",
        "slope": 123,
        "rating": 67.2
      },
      {
        "name": "V",
        "slope": 117,
        "rating": 65.2
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 15
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 4,
        "si": 2
      }
    ]
  },
  {
    "name": "Rattle Snake Point Golf Club (Copperhead)",
    "aliases": [
      "Rattlesnake Point Golf Club"
    ],
    "place": "Milton, Canada",
    "tees": [
      {
        "name": "Gold",
        "slope": 134,
        "rating": 75.9
      },
      {
        "name": "Blue",
        "slope": 133,
        "rating": 73.2
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 70.7
      },
      {
        "name": "Green",
        "slope": 116,
        "rating": 69.4
      },
      {
        "name": "Red",
        "slope": 118,
        "rating": 70.2
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Red Deer Golf & Country Club",
    "aliases": [],
    "place": null,
    "tees": [],
    "holes": null
  },
  {
    "name": "Rolling Road Golf Club",
    "aliases": [],
    "place": "Catonsville, Maryland",
    "tees": [
      {
        "name": "Gold",
        "slope": 134,
        "rating": 71.5
      },
      {
        "name": "Black",
        "slope": 130,
        "rating": 69.6
      },
      {
        "name": "Silver",
        "slope": 127,
        "rating": 67.6
      },
      {
        "name": "Green",
        "slope": 113,
        "rating": 64.9
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 3,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      }
    ]
  },
  {
    "name": "Royal Greens Golf & Country Club",
    "aliases": [],
    "place": "King Abdullah Economic City, Saudi Arabia",
    "tees": [
      {
        "name": "Tournament",
        "slope": 125,
        "rating": 73.8
      },
      {
        "name": "Purple",
        "slope": 123,
        "rating": 73.1
      },
      {
        "name": "Gold",
        "slope": 121,
        "rating": 70.7
      },
      {
        "name": "Silver",
        "slope": 117,
        "rating": 69.2
      },
      {
        "name": "Jade",
        "slope": 113,
        "rating": 67.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "Royal Troon - Old Course",
    "aliases": [],
    "place": "Troon, United Kingdom",
    "tees": [
      {
        "name": "Blue",
        "slope": 145,
        "rating": 76.0
      },
      {
        "name": "White",
        "slope": 140,
        "rating": 73.4
      },
      {
        "name": "Yellow",
        "slope": 136,
        "rating": 71.5
      },
      {
        "name": "Red",
        "slope": 135,
        "rating": 71.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 17
      }
    ]
  },
  {
    "name": "Rush Creek Golf Club",
    "aliases": [],
    "place": "Maple Grove, Minnesota",
    "tees": [
      {
        "name": "Duncan",
        "slope": 149,
        "rating": 75.7
      },
      {
        "name": "Gold",
        "slope": 145,
        "rating": 74.4
      },
      {
        "name": "Blue",
        "slope": 143,
        "rating": 72.2
      },
      {
        "name": "Silver",
        "slope": 136,
        "rating": 69.3
      },
      {
        "name": "Green",
        "slope": 129,
        "rating": 66.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 5,
        "si": 3
      }
    ]
  },
  {
    "name": "Schuylkill Country Club",
    "aliases": [],
    "place": "Orwigsburg, PA, Pennsylvania",
    "tees": [
      {
        "name": "Black",
        "slope": 135,
        "rating": 73.6
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 71.9
      },
      {
        "name": "Red",
        "slope": 122,
        "rating": 66.6
      },
      {
        "name": "Green",
        "slope": 125,
        "rating": 68.7
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 5,
        "si": 14
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "Scioto Reserve Country Club",
    "aliases": [],
    "place": "Ohio",
    "tees": [
      {
        "name": "Black",
        "slope": 142,
        "rating": 73.6
      },
      {
        "name": "Blue",
        "slope": 135,
        "rating": 71.2
      },
      {
        "name": "Green",
        "slope": 127,
        "rating": 69.2
      },
      {
        "name": "Red",
        "slope": 119,
        "rating": 69.0
      },
      {
        "name": "Gray",
        "slope": 116,
        "rating": 67.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "Sewickley Heights",
    "aliases": [],
    "place": "Sewickley, Pennsylvania",
    "tees": [
      {
        "name": "Championship",
        "slope": 139,
        "rating": 74.9
      },
      {
        "name": "Member",
        "slope": 136,
        "rating": 73.2
      },
      {
        "name": "Middle",
        "slope": 132,
        "rating": 70.9
      },
      {
        "name": "Forward",
        "slope": 123,
        "rating": 68.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      }
    ]
  },
  {
    "name": "South Hills Golf Course",
    "aliases": [],
    "place": "Waterloo, Iowa",
    "tees": [
      {
        "name": "Blue",
        "slope": 118,
        "rating": 71.5
      },
      {
        "name": "Yellow",
        "slope": 115,
        "rating": 69.6
      },
      {
        "name": "White",
        "slope": 110,
        "rating": 68.2
      },
      {
        "name": "Red",
        "slope": 110,
        "rating": 65.4
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 3,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 5
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Spirit Hollow Golf Course",
    "aliases": [],
    "place": "Burlington, Iowa",
    "tees": [
      {
        "name": "Gold",
        "slope": 135,
        "rating": 75.7
      },
      {
        "name": "Black",
        "slope": 131,
        "rating": 72.4
      },
      {
        "name": "White",
        "slope": 121,
        "rating": 70.2
      },
      {
        "name": "Rust",
        "slope": 110,
        "rating": 64.9
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 6
      }
    ]
  },
  {
    "name": "Spyglass Hill Golf Course",
    "aliases": [
      "Spyglass Hill"
    ],
    "place": "Monterey, California",
    "tees": [
      {
        "name": "Blue",
        "slope": 145,
        "rating": 75.4
      },
      {
        "name": "Gold",
        "slope": 140,
        "rating": 73.3
      },
      {
        "name": "White",
        "slope": 133,
        "rating": 71.6
      },
      {
        "name": "Green",
        "slope": 128,
        "rating": 70.0
      },
      {
        "name": "Red",
        "slope": 130,
        "rating": 72.6
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 12
      }
    ]
  },
  {
    "name": "Stonewall Links Old Course",
    "aliases": [],
    "place": "Elverson, Pennsylvania",
    "tees": [
      {
        "name": "Black",
        "slope": 140,
        "rating": 74.3
      },
      {
        "name": "Blue",
        "slope": 138,
        "rating": 71.8
      },
      {
        "name": "White",
        "slope": 133,
        "rating": 70.1
      },
      {
        "name": "Green",
        "slope": 125,
        "rating": 66.8
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 5
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 4,
        "si": 2
      }
    ]
  },
  {
    "name": "Sunningdale Country Club - USA",
    "aliases": [
      "Sunningdale Country Club (USA)"
    ],
    "place": "Scarsdale, New York",
    "tees": [
      {
        "name": "Blue",
        "slope": 132,
        "rating": 72.2
      },
      {
        "name": "White",
        "slope": 127,
        "rating": 70.3
      },
      {
        "name": "Gold",
        "slope": 123,
        "rating": 68.1
      },
      {
        "name": "Green",
        "slope": 122,
        "rating": 67.6
      },
      {
        "name": "Red",
        "slope": 127,
        "rating": 70.5
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "Sunnybrook Golf Club",
    "aliases": [],
    "place": "Plymouth Meeting, Pennsylvania",
    "tees": [
      {
        "name": "Black",
        "slope": 143,
        "rating": 73.8
      },
      {
        "name": "Blue",
        "slope": 136,
        "rating": 71.3
      },
      {
        "name": "White",
        "slope": 134,
        "rating": 69.6
      },
      {
        "name": "Gold",
        "slope": 128,
        "rating": 66.6
      },
      {
        "name": "Green",
        "slope": 125,
        "rating": 64.7
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      }
    ]
  },
  {
    "name": "Sunriver Resort - Meadows",
    "aliases": [
      "Sunriver Resort (Meadows Course)"
    ],
    "place": "Sunriver, Oregon",
    "tees": [
      {
        "name": "Black",
        "slope": 143,
        "rating": 73.7
      },
      {
        "name": "Blue",
        "slope": 141,
        "rating": 71.9
      },
      {
        "name": "White",
        "slope": 134,
        "rating": 68.8
      },
      {
        "name": "Gold",
        "slope": 128,
        "rating": 66.9
      },
      {
        "name": "Red",
        "slope": 126,
        "rating": 64.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Sunriver Resort - Woodlands",
    "aliases": [
      "Sunriver Resort (Woodlands)"
    ],
    "place": "Sunriver, Oregon",
    "tees": [
      {
        "name": "Black",
        "slope": 144,
        "rating": 73.9
      },
      {
        "name": "Blue",
        "slope": 139,
        "rating": 71.8
      },
      {
        "name": "White",
        "slope": 132,
        "rating": 69.6
      },
      {
        "name": "Gold",
        "slope": 127,
        "rating": 67.5
      },
      {
        "name": "Red",
        "slope": 122,
        "rating": 66.1
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 6
      }
    ]
  },
  {
    "name": "The Bedens Brook Club",
    "aliases": [],
    "place": "New Jersey",
    "tees": [
      {
        "name": "Professional",
        "slope": 145,
        "rating": 73.9
      },
      {
        "name": "Dick Wilson",
        "slope": 137,
        "rating": 72.6
      },
      {
        "name": "Bedens Brook",
        "slope": 133,
        "rating": 70.4
      },
      {
        "name": "White",
        "slope": 128,
        "rating": 68.4
      },
      {
        "name": "Forward",
        "slope": 120,
        "rating": 66.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 10
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "The Bridges Golf Club",
    "aliases": [],
    "place": "Winona, Minnesota",
    "tees": [
      {
        "name": "Black",
        "slope": 133,
        "rating": 73.5
      },
      {
        "name": "Blue",
        "slope": 129,
        "rating": 71.7
      },
      {
        "name": "White",
        "slope": 125,
        "rating": 69.1
      },
      {
        "name": "Red",
        "slope": 117,
        "rating": 65.8
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      }
    ]
  },
  {
    "name": "The Country Club Of Farmington",
    "aliases": [],
    "place": "Connecticut",
    "tees": [
      {
        "name": "Blue",
        "slope": 139,
        "rating": 72.2
      },
      {
        "name": "White",
        "slope": 132,
        "rating": 70.1
      },
      {
        "name": "Red",
        "slope": 123,
        "rating": 67.6
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      }
    ]
  },
  {
    "name": "The Golf Club at Lora Bay",
    "aliases": [],
    "place": "Thornbury, Canada",
    "tees": [
      {
        "name": "Black",
        "slope": 140,
        "rating": 74.6
      },
      {
        "name": "Silver",
        "slope": 138,
        "rating": 72.7
      },
      {
        "name": "Cobalt",
        "slope": 132,
        "rating": 70.5
      },
      {
        "name": "White",
        "slope": 124,
        "rating": 68.0
      },
      {
        "name": "Gold",
        "slope": 119,
        "rating": 65.2
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 16
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 6
      }
    ]
  },
  {
    "name": "The Grove Golf Club (UK)",
    "aliases": [],
    "place": "Rickmansworth, United Kingdom",
    "tees": [
      {
        "name": "Black",
        "slope": 131,
        "rating": 74.9
      },
      {
        "name": "White",
        "slope": 123,
        "rating": 73.1
      },
      {
        "name": "Yellow",
        "slope": 123,
        "rating": 71.7
      },
      {
        "name": "Purple",
        "slope": 119,
        "rating": 70.2
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 6
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "The Links at Spanish Bay",
    "aliases": [],
    "place": "Monterey, California",
    "tees": [
      {
        "name": "Blue",
        "slope": 143,
        "rating": 73.7
      },
      {
        "name": "Gold",
        "slope": 135,
        "rating": 72.4
      },
      {
        "name": "White",
        "slope": 131,
        "rating": 70.4
      },
      {
        "name": "Green",
        "slope": 123,
        "rating": 69.3
      },
      {
        "name": "Red",
        "slope": 128,
        "rating": 71.9
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 10
      }
    ]
  },
  {
    "name": "The Olympic Club - Lake Course",
    "aliases": [],
    "place": "San Francisco, California",
    "tees": [
      {
        "name": "Black",
        "slope": 141,
        "rating": 75.2
      },
      {
        "name": "Blue",
        "slope": 134,
        "rating": 73.6
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 71.8
      },
      {
        "name": "Red",
        "slope": 127,
        "rating": 69.1
      },
      {
        "name": "Green",
        "slope": 121,
        "rating": 67.4
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 5,
        "si": 14
      },
      {
        "par": 4,
        "si": 12
      }
    ]
  },
  {
    "name": "The Pete Dye Course at French Lick",
    "aliases": [],
    "place": "French Lick, Indiana",
    "tees": [
      {
        "name": "Gold",
        "slope": 151,
        "rating": 80.5
      },
      {
        "name": "Black",
        "slope": 142,
        "rating": 76.6
      },
      {
        "name": "Blue",
        "slope": 138,
        "rating": 74.1
      },
      {
        "name": "White",
        "slope": 134,
        "rating": 70.8
      },
      {
        "name": "Red",
        "slope": 118,
        "rating": 65.4
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 11
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 3,
        "si": 6
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 2
      }
    ]
  },
  {
    "name": "The Pulpit Club (Pulpit)",
    "aliases": [],
    "place": "Caledon Village, Canada",
    "tees": [
      {
        "name": "Black",
        "slope": 149,
        "rating": 75.3
      },
      {
        "name": "Blue",
        "slope": 144,
        "rating": 72.8
      },
      {
        "name": "White",
        "slope": 136,
        "rating": 70.2
      },
      {
        "name": "Yellow",
        "slope": 130,
        "rating": 67.9
      },
      {
        "name": "Red",
        "slope": 123,
        "rating": 65.2
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 17
      }
    ]
  },
  {
    "name": "The Royal Fox Country Club",
    "aliases": [],
    "place": "St. Charles, Illinois",
    "tees": [
      {
        "name": "Purple",
        "slope": 137,
        "rating": 73.5
      },
      {
        "name": "White",
        "slope": 132,
        "rating": 71.6
      },
      {
        "name": "Silver",
        "slope": 129,
        "rating": 70.4
      },
      {
        "name": "Gold",
        "slope": 130,
        "rating": 71.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 8
      }
    ]
  },
  {
    "name": "The Thornhill Club",
    "aliases": [],
    "place": "Thornhill, Canada",
    "tees": [
      {
        "name": "Black",
        "slope": 137,
        "rating": 72.9
      },
      {
        "name": "Gold",
        "slope": 134,
        "rating": 71.3
      },
      {
        "name": "Silver",
        "slope": 129,
        "rating": 69.1
      },
      {
        "name": "Bronze",
        "slope": 121,
        "rating": 65.9
      },
      {
        "name": "Green",
        "slope": 113,
        "rating": 64.4
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 5,
        "si": 10
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      }
    ]
  },
  {
    "name": "The Tuxedo Club",
    "aliases": [],
    "place": "Tuxedo Park, New York",
    "tees": [
      {
        "name": "Black",
        "slope": 136,
        "rating": 74.0
      },
      {
        "name": "Green",
        "slope": 132,
        "rating": 71.6
      },
      {
        "name": "White",
        "slope": 128,
        "rating": 70.0
      },
      {
        "name": "Yellow",
        "slope": 122,
        "rating": 67.2
      },
      {
        "name": "Red",
        "slope": 119,
        "rating": 65.5
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 3,
        "si": 13
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 5,
        "si": 4
      }
    ]
  },
  {
    "name": "Tiburon Golf Club",
    "aliases": [],
    "place": null,
    "tees": [],
    "holes": null
  },
  {
    "name": "Totteridge Golf Club",
    "aliases": [],
    "place": "Greensburg, Pennsylvania",
    "tees": [
      {
        "name": "Black",
        "slope": 139,
        "rating": 75.8
      },
      {
        "name": "Blue",
        "slope": 132,
        "rating": 72.6
      },
      {
        "name": "White",
        "slope": 128,
        "rating": 70.2
      },
      {
        "name": "Gold",
        "slope": 126,
        "rating": 67.4
      },
      {
        "name": "Green",
        "slope": 122,
        "rating": 66.4
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 6
      }
    ]
  },
  {
    "name": "Transit Valley Country Club",
    "aliases": [],
    "place": "New York, New York",
    "tees": [
      {
        "name": "Black",
        "slope": 124,
        "rating": 72.5
      },
      {
        "name": "Blue",
        "slope": 123,
        "rating": 71.1
      },
      {
        "name": "Silver",
        "slope": 127,
        "rating": 69.8
      },
      {
        "name": "White",
        "slope": 121,
        "rating": 68.2
      },
      {
        "name": "Green",
        "slope": 116,
        "rating": 65.9
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Tuckaway Country Club",
    "aliases": [],
    "place": "Franklin, Wisconsin",
    "tees": [
      {
        "name": "Black",
        "slope": 137,
        "rating": 74.7
      },
      {
        "name": "White",
        "slope": 131,
        "rating": 72.2
      },
      {
        "name": "Silver",
        "slope": 127,
        "rating": 70.7
      },
      {
        "name": "Yellow",
        "slope": 122,
        "rating": 67.6
      },
      {
        "name": "Red",
        "slope": 114,
        "rating": 63.1
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 8
      },
      {
        "par": 4,
        "si": 4
      }
    ]
  },
  {
    "name": "Village Links Of Glen Ellyn",
    "aliases": [],
    "place": "Glen Ellyn, Illinois",
    "tees": [
      {
        "name": "Black",
        "slope": 138,
        "rating": 74.9
      },
      {
        "name": "Blue",
        "slope": 134,
        "rating": 72.9
      },
      {
        "name": "White",
        "slope": 130,
        "rating": 71.2
      },
      {
        "name": "Gold",
        "slope": 126,
        "rating": 69.4
      },
      {
        "name": "Red",
        "slope": 120,
        "rating": 66.8
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Wakonda Club",
    "aliases": [],
    "place": "Des Moines, Iowa",
    "tees": [
      {
        "name": "Black",
        "slope": 139,
        "rating": 74.2
      },
      {
        "name": "Blue",
        "slope": 135,
        "rating": 72.0
      },
      {
        "name": "White",
        "slope": 132,
        "rating": 71.1
      },
      {
        "name": "Red",
        "slope": 118,
        "rating": 66.9
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Wentworth Club - West",
    "aliases": [
      "Wentworth Club (West)"
    ],
    "place": "Virginia Water, United Kingdom",
    "tees": [
      {
        "name": "White",
        "slope": 151,
        "rating": 76.0
      },
      {
        "name": "Yellow",
        "slope": 148,
        "rating": 74.2
      },
      {
        "name": "Green",
        "slope": 140,
        "rating": 72.1
      },
      {
        "name": "Red",
        "slope": 152,
        "rating": 76.9
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 5,
        "si": 18
      },
      {
        "par": 5,
        "si": 12
      },
      {
        "par": 3,
        "si": 14
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 1
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 9
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 5,
        "si": 11
      },
      {
        "par": 4,
        "si": 15
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 2
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 13
      },
      {
        "par": 5,
        "si": 7
      }
    ]
  },
  {
    "name": "Westmount Golf & Country Club",
    "aliases": [],
    "place": "Kitchener, Canada",
    "tees": [
      {
        "name": "Blue",
        "slope": 130,
        "rating": 72.9
      },
      {
        "name": "White",
        "slope": 127,
        "rating": 71.1
      },
      {
        "name": "Red",
        "slope": 121,
        "rating": 69.3
      },
      {
        "name": "Gold",
        "slope": 110,
        "rating": 66.0
      }
    ],
    "holes": [
      {
        "par": 5,
        "si": 3
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 5,
        "si": 5
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 5,
        "si": 4
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 6
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Whitford Country Club",
    "aliases": [],
    "place": "Exton, Pennsylvania",
    "tees": [
      {
        "name": "Black",
        "slope": 139,
        "rating": 73.3
      },
      {
        "name": "Blue",
        "slope": 137,
        "rating": 72.1
      },
      {
        "name": "White",
        "slope": 132,
        "rating": 69.8
      },
      {
        "name": "Red",
        "slope": 125,
        "rating": 66.0
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 9
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 7
      },
      {
        "par": 4,
        "si": 16
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 12
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 4,
        "si": 8
      },
      {
        "par": 5,
        "si": 6
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 10
      }
    ]
  },
  {
    "name": "Woking Golf Club",
    "aliases": [],
    "place": null,
    "tees": [],
    "holes": null
  },
  {
    "name": "Woodloch Springs Country Club",
    "aliases": [],
    "place": "Hawley, Pennsylvania",
    "tees": [
      {
        "name": "Gold",
        "slope": 136,
        "rating": 72.0
      },
      {
        "name": "Black",
        "slope": 129,
        "rating": 70.1
      },
      {
        "name": "Green",
        "slope": 126,
        "rating": 68.6
      },
      {
        "name": "Ladies' Green",
        "slope": 131,
        "rating": 73.4
      },
      {
        "name": "White",
        "slope": 117,
        "rating": 64.3
      }
    ],
    "holes": [
      {
        "par": 4,
        "si": 3
      },
      {
        "par": 4,
        "si": 11
      },
      {
        "par": 5,
        "si": 1
      },
      {
        "par": 3,
        "si": 17
      },
      {
        "par": 4,
        "si": 13
      },
      {
        "par": 4,
        "si": 7
      },
      {
        "par": 5,
        "si": 9
      },
      {
        "par": 3,
        "si": 15
      },
      {
        "par": 4,
        "si": 5
      },
      {
        "par": 5,
        "si": 8
      },
      {
        "par": 4,
        "si": 10
      },
      {
        "par": 4,
        "si": 14
      },
      {
        "par": 4,
        "si": 12
      },
      {
        "par": 5,
        "si": 2
      },
      {
        "par": 3,
        "si": 16
      },
      {
        "par": 4,
        "si": 4
      },
      {
        "par": 3,
        "si": 18
      },
      {
        "par": 4,
        "si": 6
      }
    ]
  }
];
