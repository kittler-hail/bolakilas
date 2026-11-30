/* =========================================================
   BOLAKILAS — DATA HARIAN
   File ini di-generate OTOMATIS oleh fetch-schedule.js (sumber data:
   API-Football v3) pada 2026-11-30T01:43:09.089Z.

   Field hasil fetch (matches, standings, history, upcoming) akan
   TERTIMPA tiap kali script dijalankan ulang — jangan diedit manual.

   Field bigMatch.prediction / bigMatch.analysis / bigMatch.h2h /
   bigMatch.form / bigMatch.background / bigMatch.homeLogo /
   bigMatch.awayLogo BOLEH diedit manual: script ini mendeteksi &
   mempertahankan perubahan itu selama fixture (home vs away,
   tanggal) masih sama di run berikutnya.
   ========================================================= */

const siteData = {
    "date": "2026-11-30",
    "bigMatch": {
        "league": "LaLiga",
        "date": "2026-11-30",
        "time": "00:30",
        "home": "Celta Vigo",
        "away": "Villarreal",
        "stadium": "Municipal de Balaídos",
        "prediction": "1 - 2",
        "analysis": "Celta Vigo bertemu Villarreal dalam laga LaLiga. Analisis API-Football: Double chance : draw or Villarreal.",
        "statusCode": "FT",
        "minuteDisplay": "FT",
        "homeScore": 1,
        "awayScore": 2,
        "odds": {
            "home": 10,
            "draw": 45,
            "away": 45
        },
        "probability": {
            "home": 10,
            "draw": 45,
            "away": 45
        },
        "apiFixtureId": 1570464,
        "homeTeamId": 538,
        "awayTeamId": 533,
        "homeLogo": "https://media.api-sports.io/football/teams/538.png",
        "awayLogo": "https://media.api-sports.io/football/teams/533.png",
        "h2h": [
            {
                "home": "Celta Vigo",
                "away": "Villarreal",
                "score": "1-2"
            },
            {
                "home": "Villarreal",
                "away": "Celta Vigo",
                "score": "2-1"
            },
            {
                "home": "Celta Vigo",
                "away": "Villarreal",
                "score": "1-1"
            },
            {
                "home": "Celta Vigo",
                "away": "Villarreal",
                "score": "3-0"
            },
            {
                "home": "Villarreal",
                "away": "Celta Vigo",
                "score": "4-3"
            }
        ],
        "form": {
            "home": {
                "results": [
                    "D",
                    "L",
                    "D",
                    "L",
                    "L"
                ],
                "cleanSheets": 6,
                "failedToScore": 7,
                "goalsFor": 12,
                "goalsAgainst": 14,
                "winStreak": 1,
                "attack": 33,
                "defense": 45
            },
            "away": {
                "results": [
                    "W",
                    "L",
                    "W",
                    "L",
                    "W"
                ],
                "cleanSheets": 2,
                "failedToScore": 4,
                "goalsFor": 21,
                "goalsAgainst": 19,
                "winStreak": 2,
                "attack": 67,
                "defense": 55
            }
        }
    },
    "matches": [
        {
            "league": "Serie A",
            "date": "2026-11-30",
            "time": "00:00",
            "home": "AS Roma",
            "away": "Monza",
            "stadium": "Stadio Olimpico",
            "round": "Pekan 13",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 4,
            "awayScore": 0,
            "homeLogo": "https://media.api-sports.io/football/teams/497.png",
            "awayLogo": "https://media.api-sports.io/football/teams/1579.png",
            "prediction": "3 - 2",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Combo Winner : AS Roma and +1.5 goals",
            "comparison": {
                "form": {
                    "home": 81,
                    "away": 19
                },
                "att": {
                    "home": 74,
                    "away": 26
                },
                "def": {
                    "home": 56,
                    "away": 44
                },
                "poisson": {
                    "home": 85,
                    "away": 15
                },
                "h2h": {
                    "home": 85,
                    "away": 15
                },
                "goals": {
                    "home": 79,
                    "away": 21
                }
            },
            "goals": [
                {
                    "minute": "12",
                    "player": "Donyell Malen",
                    "team": "home"
                },
                {
                    "minute": "24",
                    "player": "Matias Soule",
                    "team": "home"
                },
                {
                    "minute": "36",
                    "player": "Matias Soule",
                    "team": "home"
                },
                {
                    "minute": "90+1",
                    "player": "Santiago Thomas Castro",
                    "team": "home"
                }
            ],
            "cards": [
                {
                    "minute": "66",
                    "player": "Andrea Carboni",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "74",
                    "player": "Leonardo Balerdi",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "90+4",
                    "player": "Niccolò Pisilli",
                    "team": "home",
                    "type": "yellow"
                }
            ]
        },
        {
            "league": "LaLiga",
            "date": "2026-11-30",
            "time": "00:30",
            "home": "Celta Vigo",
            "away": "Villarreal",
            "stadium": "Municipal de Balaídos",
            "round": "Pekan 14",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 1,
            "awayScore": 2,
            "homeLogo": "https://media.api-sports.io/football/teams/538.png",
            "awayLogo": "https://media.api-sports.io/football/teams/533.png",
            "prediction": "1 - 2",
            "odds": {
                "home": 10,
                "draw": 45,
                "away": 45
            },
            "advice": "Double chance : draw or Villarreal",
            "comparison": {
                "form": {
                    "home": 42,
                    "away": 58
                },
                "att": {
                    "home": 33,
                    "away": 67
                },
                "def": {
                    "home": 45,
                    "away": 55
                },
                "poisson": {
                    "home": 56,
                    "away": 44
                },
                "h2h": {
                    "home": 50,
                    "away": 50
                },
                "goals": {
                    "home": 55,
                    "away": 45
                }
            },
            "goals": [
                {
                    "minute": "3",
                    "player": "Georges Mikautadze",
                    "team": "away"
                },
                {
                    "minute": "30",
                    "player": "Ferran Jutglà",
                    "team": "home"
                },
                {
                    "minute": "54",
                    "player": "Georges Mikautadze",
                    "team": "away"
                }
            ],
            "cards": [
                {
                    "minute": "10",
                    "player": "Santi Comesaña",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "34",
                    "player": "Georges Mikautadze",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "71",
                    "player": "Pape Gueye",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "76",
                    "player": "Álvaro Santiago Mouriño González",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "84",
                    "player": "Carlos Macià",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "90+1",
                    "player": "Ayoze Pérez",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "90+5",
                    "player": "Marcos Alonso",
                    "team": "home",
                    "type": "yellow"
                }
            ]
        },
        {
            "league": "Jupiler Pro League",
            "date": "2026-11-30",
            "time": "00:30",
            "home": "Standard Liege",
            "away": "Club Brugge KV",
            "stadium": "Stade Maurice Dufrasne",
            "round": "Pekan 13",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 3,
            "awayScore": 1,
            "homeLogo": "https://media.api-sports.io/football/teams/733.png",
            "awayLogo": "https://media.api-sports.io/football/teams/569.png",
            "prediction": "1 - 2",
            "odds": {
                "home": 10,
                "draw": 45,
                "away": 45
            },
            "advice": "Double chance : draw or Club Brugge KV",
            "comparison": {
                "form": {
                    "home": 35,
                    "away": 65
                },
                "att": {
                    "home": 29,
                    "away": 71
                },
                "def": {
                    "home": 58,
                    "away": 42
                },
                "poisson": {
                    "home": 36,
                    "away": 64
                },
                "h2h": {
                    "home": 40,
                    "away": 60
                },
                "goals": {
                    "home": 33,
                    "away": 67
                }
            },
            "goals": [
                {
                    "minute": "41",
                    "player": "Salieu Drammeh",
                    "team": "home"
                },
                {
                    "minute": "46",
                    "player": "Salieu Drammeh",
                    "team": "home"
                },
                {
                    "minute": "50",
                    "player": "Brandon Mechele",
                    "team": "away"
                },
                {
                    "minute": "73",
                    "player": "Freddie Potts",
                    "team": "away"
                }
            ],
            "cards": [
                {
                    "minute": "54",
                    "player": "Kyriani Sabbe",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "90+3",
                    "player": "Salieu Drammeh",
                    "team": "home",
                    "type": "yellow"
                }
            ]
        },
        {
            "league": "Primeira Liga",
            "date": "2026-11-30",
            "time": "01:00",
            "home": "GIL Vicente",
            "away": "Estoril",
            "stadium": "Estadio Cidade de Barcelos",
            "round": "Pekan 12",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 4,
            "awayScore": 1,
            "homeLogo": "https://media.api-sports.io/football/teams/762.png",
            "awayLogo": "https://media.api-sports.io/football/teams/230.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Combo Double chance : GIL Vicente or draw and -3.5 goals",
            "comparison": {
                "form": {
                    "home": 100,
                    "away": 0
                },
                "att": {
                    "home": 63,
                    "away": 38
                },
                "def": {
                    "home": 80,
                    "away": 20
                },
                "poisson": {
                    "home": 89,
                    "away": 11
                },
                "h2h": {
                    "home": 50,
                    "away": 50
                },
                "goals": {
                    "home": 54,
                    "away": 46
                }
            },
            "goals": [
                {
                    "minute": "30",
                    "player": "Walace França",
                    "team": "home"
                },
                {
                    "minute": "51",
                    "player": "Murilo Souza",
                    "team": "home"
                },
                {
                    "minute": "53",
                    "player": "Yanis Begraoui",
                    "team": "away"
                },
                {
                    "minute": "71",
                    "player": "Hector Hernandez",
                    "team": "home"
                },
                {
                    "minute": "75",
                    "player": "Santiago García González",
                    "team": "home"
                }
            ],
            "cards": [
                {
                    "minute": "21",
                    "player": "Jonathan Buatu",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "26",
                    "player": "Walace França",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "40",
                    "player": "Francisco Reis Ferreira",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "56",
                    "player": "Luís Miguel Correia Pinto",
                    "team": "home",
                    "type": "red"
                },
                {
                    "minute": "57",
                    "player": "Diogo Prioste",
                    "team": "home",
                    "type": "yellow"
                }
            ]
        },
        {
            "league": "Jupiler Pro League",
            "date": "2026-11-30",
            "time": "01:15",
            "home": "Union St. Gilloise",
            "away": "Gent",
            "stadium": "Stade Joseph Marien",
            "round": "Pekan 13",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 3,
            "awayScore": 1,
            "homeLogo": "https://media.api-sports.io/football/teams/1393.png",
            "awayLogo": "https://media.api-sports.io/football/teams/631.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Union St. Gilloise or draw",
            "comparison": {
                "form": {
                    "home": 59,
                    "away": 41
                },
                "att": {
                    "home": 59,
                    "away": 41
                },
                "def": {
                    "home": 43,
                    "away": 57
                },
                "poisson": {
                    "home": 70,
                    "away": 30
                },
                "h2h": {
                    "home": 75,
                    "away": 25
                },
                "goals": {
                    "home": 64,
                    "away": 36
                }
            },
            "goals": [
                {
                    "minute": "31",
                    "player": "Relebohile Mofokeng",
                    "team": "home"
                },
                {
                    "minute": "53",
                    "player": "Rob Schoofs",
                    "team": "home"
                },
                {
                    "minute": "66",
                    "player": "Josue Vergara",
                    "team": "away"
                },
                {
                    "minute": "83",
                    "player": "Denzel De Roeve",
                    "team": "home"
                }
            ],
            "cards": [
                {
                    "minute": "27",
                    "player": "Massire Sylla",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "60",
                    "player": "Mathias Delorge",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "62",
                    "player": "Rob Schoofs",
                    "team": "home",
                    "type": "yellow"
                }
            ]
        },
        {
            "league": "Bundesliga",
            "date": "2026-11-30",
            "time": "01:30",
            "home": "Borussia Dortmund",
            "away": "Bayer Leverkusen",
            "stadium": "Signal Iduna Park",
            "round": "Pekan 11",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 1,
            "awayScore": 2,
            "homeLogo": "https://media.api-sports.io/football/teams/165.png",
            "awayLogo": "https://media.api-sports.io/football/teams/168.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 35,
                "draw": 35,
                "away": 30
            },
            "advice": "Double chance : Borussia Dortmund or draw",
            "comparison": {
                "form": {
                    "home": 55,
                    "away": 45
                },
                "att": {
                    "home": 38,
                    "away": 63
                },
                "def": {
                    "home": 75,
                    "away": 25
                },
                "poisson": {
                    "home": 72,
                    "away": 28
                },
                "h2h": {
                    "home": 40,
                    "away": 60
                },
                "goals": {
                    "home": 50,
                    "away": 50
                }
            },
            "goals": [
                {
                    "minute": "8",
                    "player": "Felix Nmecha",
                    "team": "home"
                },
                {
                    "minute": "69",
                    "player": "Patrik Schick",
                    "team": "away"
                },
                {
                    "minute": "80",
                    "player": "Equi Fernández",
                    "team": "away"
                }
            ],
            "cards": [
                {
                    "minute": "9",
                    "player": "Aleix García",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "12",
                    "player": "Waldemar Anton",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "45+4",
                    "player": "Felix Nmecha",
                    "team": "home",
                    "type": "yellow"
                }
            ]
        },
        {
            "league": "Eredivisie",
            "date": "2026-11-30",
            "time": "02:00",
            "home": "NEC Nijmegen",
            "away": "Twente",
            "stadium": "Stadion de Goffert",
            "round": "Pekan 14",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 0,
            "awayScore": 1,
            "homeLogo": "https://media.api-sports.io/football/teams/413.png",
            "awayLogo": "https://media.api-sports.io/football/teams/415.png",
            "prediction": "1 - 3",
            "odds": {
                "home": 34,
                "draw": 50,
                "away": 50
            },
            "advice": "Combo Winner : Twente and +1.5 goals",
            "comparison": {
                "form": {
                    "home": 33,
                    "away": 67
                },
                "att": {
                    "home": 33,
                    "away": 67
                },
                "def": {
                    "home": 31,
                    "away": 69
                },
                "poisson": {
                    "home": 16,
                    "away": 84
                },
                "h2h": {
                    "home": 15,
                    "away": 85
                },
                "goals": {
                    "home": 39,
                    "away": 61
                }
            },
            "goals": [
                {
                    "minute": "43",
                    "player": "Sondre Holmlund Orjasaeter",
                    "team": "away"
                }
            ],
            "cards": [
                {
                    "minute": "23",
                    "player": "Clement Bischoff",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "26",
                    "player": "Younes Taha El Idrissi",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "29",
                    "player": "Bryan Linssen",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "44",
                    "player": "Wout Weghorst",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "45+1",
                    "player": "John Antonius van den Brom",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "72",
                    "player": "Noe Lebreton",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "78",
                    "player": "Ahmetcan Kaplan",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "90+1",
                    "player": "Bryan Linssen",
                    "team": "home",
                    "type": "red"
                }
            ]
        },
        {
            "league": "Serie A",
            "date": "2026-11-30",
            "time": "02:45",
            "home": "Como",
            "away": "Juventus",
            "stadium": "Stadio Giuseppe Sinigaglia",
            "round": "Pekan 13",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 3,
            "awayScore": 0,
            "homeLogo": "https://media.api-sports.io/football/teams/895.png",
            "awayLogo": "https://media.api-sports.io/football/teams/496.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Como or draw",
            "comparison": {
                "form": {
                    "home": 55,
                    "away": 45
                },
                "att": {
                    "home": 44,
                    "away": 56
                },
                "def": {
                    "home": 57,
                    "away": 43
                },
                "poisson": {
                    "home": 86,
                    "away": 14
                },
                "h2h": {
                    "home": 50,
                    "away": 50
                },
                "goals": {
                    "home": 50,
                    "away": 50
                }
            },
            "goals": [
                {
                    "minute": "45+1",
                    "player": "Nico Paz",
                    "team": "home"
                },
                {
                    "minute": "63",
                    "player": "Anastasios Douvikas",
                    "team": "home"
                },
                {
                    "minute": "80",
                    "player": "Anastasios Douvikas",
                    "team": "home"
                }
            ],
            "cards": [
                {
                    "minute": "5",
                    "player": "Randal Kolo Muani",
                    "team": "away",
                    "type": "red"
                },
                {
                    "minute": "5",
                    "player": "Álex Valle",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "14",
                    "player": "Lucas Da Cunha",
                    "team": "home",
                    "type": "yellow"
                }
            ]
        },
        {
            "league": "Ligue 1",
            "date": "2026-11-30",
            "time": "02:45",
            "home": "Lyon",
            "away": "Monaco",
            "stadium": "Groupama Stadium",
            "round": "Pekan 12",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 1,
            "awayScore": 3,
            "homeLogo": "https://media.api-sports.io/football/teams/80.png",
            "awayLogo": "https://media.api-sports.io/football/teams/91.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Lyon or draw",
            "comparison": {
                "form": {
                    "home": 75,
                    "away": 25
                },
                "att": {
                    "home": 56,
                    "away": 44
                },
                "def": {
                    "home": 58,
                    "away": 42
                },
                "poisson": {
                    "home": 79,
                    "away": 21
                },
                "h2h": {
                    "home": 40,
                    "away": 60
                },
                "goals": {
                    "home": 44,
                    "away": 56
                }
            },
            "goals": [
                {
                    "minute": "15",
                    "player": "Keito Nakamura",
                    "team": "home"
                },
                {
                    "minute": "23",
                    "player": "Matthis Abline",
                    "team": "away"
                },
                {
                    "minute": "71",
                    "player": "Vanderson",
                    "team": "away"
                },
                {
                    "minute": "90+10",
                    "player": "Folarin Balogun",
                    "team": "away"
                }
            ],
            "cards": [
                {
                    "minute": "34",
                    "player": "Vanderson",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "58",
                    "player": "Eric Dier",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "64",
                    "player": "Ernest Nuamah",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "87",
                    "player": "Kail Boudache",
                    "team": "home",
                    "type": "yellow"
                }
            ]
        },
        {
            "league": "LaLiga",
            "date": "2026-11-30",
            "time": "03:00",
            "home": "Real Sociedad",
            "away": "Sevilla",
            "stadium": "Anoeta Stadium",
            "round": "Pekan 14",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 2,
            "awayScore": 4,
            "homeLogo": "https://media.api-sports.io/football/teams/548.png",
            "awayLogo": "https://media.api-sports.io/football/teams/536.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Real Sociedad or draw",
            "comparison": {
                "form": {
                    "home": 64,
                    "away": 36
                },
                "att": {
                    "home": 69,
                    "away": 31
                },
                "def": {
                    "home": 50,
                    "away": 50
                },
                "poisson": {
                    "home": 53,
                    "away": 47
                },
                "h2h": {
                    "home": 40,
                    "away": 60
                },
                "goals": {
                    "home": 50,
                    "away": 50
                }
            },
            "goals": [
                {
                    "minute": "2",
                    "player": "Felix Correia",
                    "team": "away"
                },
                {
                    "minute": "37",
                    "player": "Rubén Vargas",
                    "team": "away"
                },
                {
                    "minute": "49",
                    "player": "Luka Sučić",
                    "team": "home"
                },
                {
                    "minute": "84",
                    "player": "Youssouf Fofana",
                    "team": "away"
                },
                {
                    "minute": "90",
                    "player": "Dani Diaz",
                    "team": "home"
                },
                {
                    "minute": "90+6",
                    "player": "Isaac Romero",
                    "team": "away"
                }
            ],
            "cards": [
                {
                    "minute": "44",
                    "player": "Kike Salas",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "46",
                    "player": "Jon Aramburu",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "71",
                    "player": "Odysseas Vlachodimos",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "85",
                    "player": "Youssouf Fofana",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "86",
                    "player": "Andrés Castrín",
                    "team": "away",
                    "type": "yellow"
                }
            ]
        },
        {
            "league": "Primeira Liga",
            "date": "2026-11-30",
            "time": "03:30",
            "home": "FC Porto",
            "away": "Sporting CP",
            "stadium": "Estádio do Dragão",
            "round": "Pekan 12",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 2,
            "awayScore": 0,
            "homeLogo": "https://media.api-sports.io/football/teams/212.png",
            "awayLogo": "https://media.api-sports.io/football/teams/228.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : FC Porto or draw",
            "comparison": {
                "form": {
                    "home": 60,
                    "away": 40
                },
                "att": {
                    "home": 57,
                    "away": 43
                },
                "def": {
                    "home": 63,
                    "away": 38
                },
                "poisson": {
                    "home": 71,
                    "away": 29
                },
                "h2h": {
                    "home": 50,
                    "away": 50
                },
                "goals": {
                    "home": 50,
                    "away": 50
                }
            },
            "goals": [
                {
                    "minute": "13",
                    "player": "Gabri Veiga",
                    "team": "home"
                },
                {
                    "minute": "17",
                    "player": "Samuel Aghehowa",
                    "team": "home"
                }
            ],
            "cards": [
                {
                    "minute": "60",
                    "player": "Zaidu Sanusi",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "73",
                    "player": "Jan Bednarek",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "86",
                    "player": "Ibrahima Ba",
                    "team": "away",
                    "type": "yellow"
                }
            ]
        },
        {
            "league": "Liga MX",
            "date": "2026-11-30",
            "time": "08:07",
            "home": "Guadalajara Chivas",
            "away": "CF Pachuca",
            "stadium": "Estadio Akron",
            "round": "Quarter-finals",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/2278.png",
            "awayLogo": "https://media.api-sports.io/football/teams/2292.png",
            "prediction": "1 - 2",
            "odds": {
                "home": 10,
                "draw": 45,
                "away": 45
            },
            "advice": "Double chance : draw or CF Pachuca",
            "comparison": {
                "form": {
                    "home": 40,
                    "away": 60
                },
                "att": {
                    "home": 38,
                    "away": 62
                },
                "def": {
                    "home": 38,
                    "away": 63
                },
                "poisson": {
                    "home": 42,
                    "away": 58
                },
                "h2h": {
                    "home": 71,
                    "away": 29
                },
                "goals": {
                    "home": 64,
                    "away": 36
                }
            }
        },
        {
            "league": "Liga MX",
            "date": "2026-11-30",
            "time": "10:00",
            "home": "Cruz Azul",
            "away": "Leon",
            "stadium": "Estadio Banorte",
            "round": "Quarter-finals",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/2295.png",
            "awayLogo": "https://media.api-sports.io/football/teams/2289.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Cruz Azul or draw",
            "comparison": {
                "form": {
                    "home": 71,
                    "away": 29
                },
                "att": {
                    "home": 71,
                    "away": 29
                },
                "def": {
                    "home": 64,
                    "away": 36
                },
                "poisson": {
                    "home": 58,
                    "away": 42
                },
                "h2h": {
                    "home": 80,
                    "away": 20
                },
                "goals": {
                    "home": 72,
                    "away": 28
                }
            }
        },
        {
            "league": "Super Lig",
            "date": "2026-11-30",
            "time": "23:00",
            "home": "Göztepe",
            "away": "Trabzonspor",
            "stadium": "Gürsel Aksel Stadium",
            "round": "Pekan 13",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/994.png",
            "awayLogo": "https://media.api-sports.io/football/teams/998.png",
            "prediction": "1 - 2",
            "odds": {
                "home": 10,
                "draw": 45,
                "away": 45
            },
            "advice": "Double chance : draw or Trabzonspor",
            "comparison": {
                "form": {
                    "home": 44,
                    "away": 56
                },
                "att": {
                    "home": 42,
                    "away": 58
                },
                "def": {
                    "home": 43,
                    "away": 57
                },
                "poisson": {
                    "home": 28,
                    "away": 72
                },
                "h2h": {
                    "home": 38,
                    "away": 62
                },
                "goals": {
                    "home": 42,
                    "away": 58
                }
            }
        }
    ],
    "news": [
        {
            "tag": "Bola",
            "title": "Atletico Madrid Tutup Pintu Bagi Barcelona dan Arsenal untuk Transfer Julian Alvarez",
            "desc": "Atletico Madrid menegaskan bahwa Julian Alvarez tidak dijual di musim panas ini.",
            "time": "3 jam lalu",
            "image": "https://cdns.klimg.com/bola.net/library/upload/24/2026/06/175/julian-alvarez-1_b1a23b6.jpg",
            "url": "https://www.bola.net/spanyol/atletico-madrid-tutup-pintu-bagi-barcelona-dan-arsenal-untuk-transfer-julian-alvarez-a2b5c0.html"
        },
        {
            "tag": "Bola",
            "title": "Marc Guehi Puji Mentalitas Manchester City Usai Comeback Dramatis atas Bournemouth",
            "desc": "Manchester City comeback 2-1 melawan Bournemouth beberapa saat yang lalu.",
            "time": "3 jam lalu",
            "image": "https://cdns.klimg.com/bola.net/library/upload/24/2026/08/175/guehi-2_4ba4676.jpg",
            "url": "https://www.bola.net/inggris/marc-guehi-puji-mentalitas-manchester-city-usai-comeback-dramatis-atas-bournemouth-df4cf5.html"
        },
        {
            "tag": "Bola",
            "title": "Man of the Match Man City vs Bournemouth: Marc Guehi",
            "desc": "Marc Guehi terpilih sebagai man of the match laga Manchester City vs Bournemouth di Premier League 2026/2027.",
            "time": "4 jam lalu",
            "image": "https://cdns.klimg.com/bola.net/library/upload/24/2026/08/175/guehi-1_9b8a7a9.jpg",
            "url": "https://www.bola.net/inggris/man-of-the-match-man-city-vs-bournemouth-marc-guehi-66249c.html"
        },
        {
            "tag": "Bola",
            "title": "Hasil Man City vs Bournemouth: Dua Bek Bawa City Epic Comeback di Laga Perdana EPL!",
            "desc": "Manchester City menang comeback 2-1 atas Bournemouth.",
            "time": "4 jam lalu",
            "image": "https://cdns.klimg.com/bola.net/library/upload/24/2026/08/175/guehi-2_4ba4676.jpg",
            "url": "https://www.bola.net/inggris/hasil-man-city-vs-bournemouth-dua-bek-bawa-city-epic-comeback-di-laga-perdana-epl-e3ad8c.html"
        },
        {
            "tag": "Bola",
            "title": "Al-Hilal Goda Gabriel Martinelli untuk Cabut dari Arsenal",
            "desc": "Al-Hilal lagi mencoba mendatangkan Gabriel Martinelli dari Arsenal.",
            "time": "5 jam lalu",
            "image": "https://cdns.klimg.com/bola.net/library/upload/24/2026/04/175/gabriel-martinelli_dee2be2.jpg",
            "url": "https://www.bola.net/inggris/al-hilal-goda-gabriel-martinelli-untuk-cabut-dari-arsenal-b9fa18.html"
        },
        {
            "tag": "Bola",
            "title": "Here We Go! Man City Keluarkan Rp 2 Triliun untuk Datangkan Ayyoub Bouaddi",
            "desc": "Manchester City telah bersepakat mengangkut Ayyoub Bouaddi dari Lille.",
            "time": "5 jam lalu",
            "image": "https://cdns.klimg.com/bola.net/library/upload/24/2026/06/175/ayyoub-bouaddi-brasi_ae82e79.jpg",
            "url": "https://www.bola.net/inggris/here-we-go-man-city-keluarkan-rp-2-triliun-untuk-datangkan-ayyoub-bouaddi-df377c.html"
        }
    ],
    "standings": {
        "Premier League": [
            {
                "rank": 1,
                "team": "Arsenal",
                "logo": "https://media.api-sports.io/football/teams/42.png",
                "played": 12,
                "win": 9,
                "draw": 2,
                "lose": 1,
                "gd": 10,
                "points": 29
            },
            {
                "rank": 2,
                "team": "Manchester City",
                "logo": "https://media.api-sports.io/football/teams/50.png",
                "played": 12,
                "win": 7,
                "draw": 2,
                "lose": 3,
                "gd": 8,
                "points": 23
            },
            {
                "rank": 3,
                "team": "Brighton",
                "logo": "https://media.api-sports.io/football/teams/51.png",
                "played": 12,
                "win": 7,
                "draw": 1,
                "lose": 4,
                "gd": 16,
                "points": 22
            },
            {
                "rank": 4,
                "team": "Liverpool",
                "logo": "https://media.api-sports.io/football/teams/40.png",
                "played": 12,
                "win": 6,
                "draw": 4,
                "lose": 2,
                "gd": 8,
                "points": 22
            },
            {
                "rank": 5,
                "team": "Bournemouth",
                "logo": "https://media.api-sports.io/football/teams/35.png",
                "played": 12,
                "win": 6,
                "draw": 3,
                "lose": 3,
                "gd": 5,
                "points": 21
            },
            {
                "rank": 6,
                "team": "Brentford",
                "logo": "https://media.api-sports.io/football/teams/55.png",
                "played": 12,
                "win": 5,
                "draw": 5,
                "lose": 2,
                "gd": 13,
                "points": 20
            },
            {
                "rank": 7,
                "team": "Leeds",
                "logo": "https://media.api-sports.io/football/teams/63.png",
                "played": 12,
                "win": 5,
                "draw": 5,
                "lose": 2,
                "gd": 8,
                "points": 20
            },
            {
                "rank": 8,
                "team": "Tottenham",
                "logo": "https://media.api-sports.io/football/teams/47.png",
                "played": 12,
                "win": 5,
                "draw": 3,
                "lose": 4,
                "gd": 3,
                "points": 18
            },
            {
                "rank": 9,
                "team": "Hull City",
                "logo": "https://media.api-sports.io/football/teams/64.png",
                "played": 12,
                "win": 4,
                "draw": 5,
                "lose": 3,
                "gd": 3,
                "points": 17
            },
            {
                "rank": 10,
                "team": "Everton",
                "logo": "https://media.api-sports.io/football/teams/45.png",
                "played": 12,
                "win": 4,
                "draw": 5,
                "lose": 3,
                "gd": -2,
                "points": 17
            },
            {
                "rank": 11,
                "team": "Chelsea",
                "logo": "https://media.api-sports.io/football/teams/49.png",
                "played": 12,
                "win": 5,
                "draw": 1,
                "lose": 6,
                "gd": -1,
                "points": 16
            },
            {
                "rank": 12,
                "team": "Newcastle",
                "logo": "https://media.api-sports.io/football/teams/34.png",
                "played": 12,
                "win": 4,
                "draw": 4,
                "lose": 4,
                "gd": -2,
                "points": 16
            },
            {
                "rank": 13,
                "team": "Aston Villa",
                "logo": "https://media.api-sports.io/football/teams/66.png",
                "played": 12,
                "win": 3,
                "draw": 6,
                "lose": 3,
                "gd": -3,
                "points": 15
            },
            {
                "rank": 14,
                "team": "Nottingham Forest",
                "logo": "https://media.api-sports.io/football/teams/65.png",
                "played": 12,
                "win": 3,
                "draw": 3,
                "lose": 6,
                "gd": -5,
                "points": 12
            },
            {
                "rank": 15,
                "team": "Ipswich",
                "logo": "https://media.api-sports.io/football/teams/57.png",
                "played": 12,
                "win": 3,
                "draw": 3,
                "lose": 6,
                "gd": -7,
                "points": 12
            },
            {
                "rank": 16,
                "team": "Coventry",
                "logo": "https://media.api-sports.io/football/teams/1346.png",
                "played": 12,
                "win": 4,
                "draw": 0,
                "lose": 8,
                "gd": -11,
                "points": 12
            },
            {
                "rank": 17,
                "team": "Fulham",
                "logo": "https://media.api-sports.io/football/teams/36.png",
                "played": 12,
                "win": 2,
                "draw": 5,
                "lose": 5,
                "gd": -3,
                "points": 11
            },
            {
                "rank": 18,
                "team": "Sunderland",
                "logo": "https://media.api-sports.io/football/teams/746.png",
                "played": 12,
                "win": 2,
                "draw": 3,
                "lose": 7,
                "gd": -11,
                "points": 9
            },
            {
                "rank": 19,
                "team": "Manchester United",
                "logo": "https://media.api-sports.io/football/teams/33.png",
                "played": 12,
                "win": 1,
                "draw": 5,
                "lose": 6,
                "gd": -13,
                "points": 8
            },
            {
                "rank": 20,
                "team": "Crystal Palace",
                "logo": "https://media.api-sports.io/football/teams/52.png",
                "played": 12,
                "win": 2,
                "draw": 1,
                "lose": 9,
                "gd": -16,
                "points": 7
            }
        ],
        "LaLiga": [
            {
                "rank": 1,
                "team": "Barcelona",
                "logo": "https://media.api-sports.io/football/teams/529.png",
                "played": 14,
                "win": 13,
                "draw": 0,
                "lose": 1,
                "gd": 40,
                "points": 39
            },
            {
                "rank": 2,
                "team": "Atletico Madrid",
                "logo": "https://media.api-sports.io/football/teams/530.png",
                "played": 14,
                "win": 11,
                "draw": 1,
                "lose": 2,
                "gd": 17,
                "points": 34
            },
            {
                "rank": 3,
                "team": "Real Madrid",
                "logo": "https://media.api-sports.io/football/teams/541.png",
                "played": 14,
                "win": 11,
                "draw": 0,
                "lose": 3,
                "gd": 21,
                "points": 33
            },
            {
                "rank": 4,
                "team": "Real Betis",
                "logo": "https://media.api-sports.io/football/teams/543.png",
                "played": 14,
                "win": 8,
                "draw": 3,
                "lose": 3,
                "gd": 4,
                "points": 27
            },
            {
                "rank": 5,
                "team": "Sevilla",
                "logo": "https://media.api-sports.io/football/teams/536.png",
                "played": 14,
                "win": 6,
                "draw": 4,
                "lose": 4,
                "gd": 0,
                "points": 22
            },
            {
                "rank": 6,
                "team": "Real Sociedad",
                "logo": "https://media.api-sports.io/football/teams/548.png",
                "played": 14,
                "win": 7,
                "draw": 1,
                "lose": 6,
                "gd": -2,
                "points": 22
            },
            {
                "rank": 7,
                "team": "Racing Santander",
                "logo": "https://media.api-sports.io/football/teams/4665.png",
                "played": 14,
                "win": 6,
                "draw": 2,
                "lose": 6,
                "gd": -10,
                "points": 20
            },
            {
                "rank": 8,
                "team": "Athletic Club",
                "logo": "https://media.api-sports.io/football/teams/531.png",
                "played": 13,
                "win": 5,
                "draw": 4,
                "lose": 4,
                "gd": 4,
                "points": 19
            },
            {
                "rank": 9,
                "team": "Alaves",
                "logo": "https://media.api-sports.io/football/teams/542.png",
                "played": 14,
                "win": 5,
                "draw": 4,
                "lose": 5,
                "gd": 1,
                "points": 19
            },
            {
                "rank": 10,
                "team": "Villarreal",
                "logo": "https://media.api-sports.io/football/teams/533.png",
                "played": 14,
                "win": 5,
                "draw": 3,
                "lose": 6,
                "gd": 2,
                "points": 18
            },
            {
                "rank": 11,
                "team": "Osasuna",
                "logo": "https://media.api-sports.io/football/teams/727.png",
                "played": 14,
                "win": 4,
                "draw": 4,
                "lose": 6,
                "gd": -10,
                "points": 16
            },
            {
                "rank": 12,
                "team": "Espanyol",
                "logo": "https://media.api-sports.io/football/teams/540.png",
                "played": 13,
                "win": 4,
                "draw": 3,
                "lose": 6,
                "gd": 0,
                "points": 15
            },
            {
                "rank": 13,
                "team": "Deportivo La Coruna",
                "logo": "https://media.api-sports.io/football/teams/544.png",
                "played": 14,
                "win": 3,
                "draw": 6,
                "lose": 5,
                "gd": -5,
                "points": 15
            },
            {
                "rank": 14,
                "team": "Rayo Vallecano",
                "logo": "https://media.api-sports.io/football/teams/728.png",
                "played": 13,
                "win": 4,
                "draw": 3,
                "lose": 6,
                "gd": -6,
                "points": 15
            },
            {
                "rank": 15,
                "team": "Celta Vigo",
                "logo": "https://media.api-sports.io/football/teams/538.png",
                "played": 14,
                "win": 2,
                "draw": 7,
                "lose": 5,
                "gd": -2,
                "points": 13
            },
            {
                "rank": 16,
                "team": "Valencia",
                "logo": "https://media.api-sports.io/football/teams/532.png",
                "played": 14,
                "win": 3,
                "draw": 4,
                "lose": 7,
                "gd": -11,
                "points": 13
            },
            {
                "rank": 17,
                "team": "Levante",
                "logo": "https://media.api-sports.io/football/teams/539.png",
                "played": 14,
                "win": 2,
                "draw": 6,
                "lose": 6,
                "gd": -7,
                "points": 12
            },
            {
                "rank": 18,
                "team": "Getafe",
                "logo": "https://media.api-sports.io/football/teams/546.png",
                "played": 13,
                "win": 3,
                "draw": 3,
                "lose": 7,
                "gd": -13,
                "points": 12
            },
            {
                "rank": 19,
                "team": "Elche",
                "logo": "https://media.api-sports.io/football/teams/797.png",
                "played": 14,
                "win": 2,
                "draw": 5,
                "lose": 7,
                "gd": -7,
                "points": 11
            },
            {
                "rank": 20,
                "team": "Malaga",
                "logo": "https://media.api-sports.io/football/teams/535.png",
                "played": 14,
                "win": 0,
                "draw": 5,
                "lose": 9,
                "gd": -16,
                "points": 5
            }
        ],
        "Serie A": [
            {
                "rank": 1,
                "team": "Lazio",
                "logo": "https://media.api-sports.io/football/teams/487.png",
                "played": 13,
                "win": 11,
                "draw": 2,
                "lose": 0,
                "gd": 20,
                "points": 35
            },
            {
                "rank": 2,
                "team": "AS Roma",
                "logo": "https://media.api-sports.io/football/teams/497.png",
                "played": 13,
                "win": 10,
                "draw": 3,
                "lose": 0,
                "gd": 29,
                "points": 33
            },
            {
                "rank": 3,
                "team": "Inter",
                "logo": "https://media.api-sports.io/football/teams/505.png",
                "played": 13,
                "win": 10,
                "draw": 2,
                "lose": 1,
                "gd": 19,
                "points": 32
            },
            {
                "rank": 4,
                "team": "Como",
                "logo": "https://media.api-sports.io/football/teams/895.png",
                "played": 13,
                "win": 9,
                "draw": 2,
                "lose": 2,
                "gd": 13,
                "points": 29
            },
            {
                "rank": 5,
                "team": "AC Milan",
                "logo": "https://media.api-sports.io/football/teams/489.png",
                "played": 12,
                "win": 8,
                "draw": 3,
                "lose": 1,
                "gd": 14,
                "points": 27
            },
            {
                "rank": 6,
                "team": "Frosinone",
                "logo": "https://media.api-sports.io/football/teams/512.png",
                "played": 13,
                "win": 7,
                "draw": 2,
                "lose": 4,
                "gd": 8,
                "points": 23
            },
            {
                "rank": 7,
                "team": "Juventus",
                "logo": "https://media.api-sports.io/football/teams/496.png",
                "played": 13,
                "win": 6,
                "draw": 3,
                "lose": 4,
                "gd": 4,
                "points": 21
            },
            {
                "rank": 8,
                "team": "Napoli",
                "logo": "https://media.api-sports.io/football/teams/492.png",
                "played": 13,
                "win": 5,
                "draw": 4,
                "lose": 4,
                "gd": 5,
                "points": 19
            },
            {
                "rank": 9,
                "team": "Bologna",
                "logo": "https://media.api-sports.io/football/teams/500.png",
                "played": 13,
                "win": 5,
                "draw": 4,
                "lose": 4,
                "gd": 2,
                "points": 19
            },
            {
                "rank": 10,
                "team": "Genoa",
                "logo": "https://media.api-sports.io/football/teams/495.png",
                "played": 13,
                "win": 5,
                "draw": 1,
                "lose": 7,
                "gd": -7,
                "points": 16
            },
            {
                "rank": 11,
                "team": "Cagliari",
                "logo": "https://media.api-sports.io/football/teams/490.png",
                "played": 12,
                "win": 5,
                "draw": 1,
                "lose": 6,
                "gd": -7,
                "points": 16
            },
            {
                "rank": 12,
                "team": "Atalanta",
                "logo": "https://media.api-sports.io/football/teams/499.png",
                "played": 12,
                "win": 4,
                "draw": 3,
                "lose": 5,
                "gd": -3,
                "points": 15
            },
            {
                "rank": 13,
                "team": "Torino",
                "logo": "https://media.api-sports.io/football/teams/503.png",
                "played": 13,
                "win": 4,
                "draw": 2,
                "lose": 7,
                "gd": -4,
                "points": 14
            },
            {
                "rank": 14,
                "team": "Monza",
                "logo": "https://media.api-sports.io/football/teams/1579.png",
                "played": 13,
                "win": 3,
                "draw": 1,
                "lose": 9,
                "gd": -9,
                "points": 10
            },
            {
                "rank": 15,
                "team": "Lecce",
                "logo": "https://media.api-sports.io/football/teams/867.png",
                "played": 12,
                "win": 3,
                "draw": 1,
                "lose": 8,
                "gd": -13,
                "points": 10
            },
            {
                "rank": 16,
                "team": "Fiorentina",
                "logo": "https://media.api-sports.io/football/teams/502.png",
                "played": 13,
                "win": 2,
                "draw": 3,
                "lose": 8,
                "gd": -12,
                "points": 9
            },
            {
                "rank": 17,
                "team": "Udinese",
                "logo": "https://media.api-sports.io/football/teams/494.png",
                "played": 13,
                "win": 2,
                "draw": 3,
                "lose": 8,
                "gd": -12,
                "points": 9
            },
            {
                "rank": 18,
                "team": "Sassuolo",
                "logo": "https://media.api-sports.io/football/teams/488.png",
                "played": 13,
                "win": 2,
                "draw": 3,
                "lose": 8,
                "gd": -15,
                "points": 9
            },
            {
                "rank": 19,
                "team": "Parma",
                "logo": "https://media.api-sports.io/football/teams/523.png",
                "played": 13,
                "win": 2,
                "draw": 2,
                "lose": 9,
                "gd": -15,
                "points": 8
            },
            {
                "rank": 20,
                "team": "Venezia",
                "logo": "https://media.api-sports.io/football/teams/517.png",
                "played": 13,
                "win": 2,
                "draw": 1,
                "lose": 10,
                "gd": -17,
                "points": 7
            }
        ],
        "Bundesliga": [
            {
                "rank": 1,
                "team": "Borussia Dortmund",
                "logo": "https://media.api-sports.io/football/teams/165.png",
                "played": 11,
                "win": 7,
                "draw": 3,
                "lose": 1,
                "gd": 9,
                "points": 24
            },
            {
                "rank": 2,
                "team": "Bayern München",
                "logo": "https://media.api-sports.io/football/teams/157.png",
                "played": 11,
                "win": 6,
                "draw": 5,
                "lose": 0,
                "gd": 20,
                "points": 23
            },
            {
                "rank": 3,
                "team": "SC Freiburg",
                "logo": "https://media.api-sports.io/football/teams/160.png",
                "played": 11,
                "win": 7,
                "draw": 2,
                "lose": 2,
                "gd": 11,
                "points": 23
            },
            {
                "rank": 4,
                "team": "RB Leipzig",
                "logo": "https://media.api-sports.io/football/teams/173.png",
                "played": 11,
                "win": 7,
                "draw": 1,
                "lose": 3,
                "gd": 18,
                "points": 22
            },
            {
                "rank": 5,
                "team": "Bayer Leverkusen",
                "logo": "https://media.api-sports.io/football/teams/168.png",
                "played": 11,
                "win": 7,
                "draw": 1,
                "lose": 3,
                "gd": 8,
                "points": 22
            },
            {
                "rank": 6,
                "team": "Werder Bremen",
                "logo": "https://media.api-sports.io/football/teams/162.png",
                "played": 11,
                "win": 5,
                "draw": 4,
                "lose": 2,
                "gd": 6,
                "points": 19
            },
            {
                "rank": 7,
                "team": "Eintracht Frankfurt",
                "logo": "https://media.api-sports.io/football/teams/169.png",
                "played": 11,
                "win": 4,
                "draw": 4,
                "lose": 3,
                "gd": -4,
                "points": 16
            },
            {
                "rank": 8,
                "team": "FC Augsburg",
                "logo": "https://media.api-sports.io/football/teams/170.png",
                "played": 11,
                "win": 4,
                "draw": 3,
                "lose": 4,
                "gd": 6,
                "points": 15
            },
            {
                "rank": 9,
                "team": "VfB Stuttgart",
                "logo": "https://media.api-sports.io/football/teams/172.png",
                "played": 11,
                "win": 4,
                "draw": 2,
                "lose": 5,
                "gd": 0,
                "points": 14
            },
            {
                "rank": 10,
                "team": "1. FC Köln",
                "logo": "https://media.api-sports.io/football/teams/192.png",
                "played": 11,
                "win": 3,
                "draw": 4,
                "lose": 4,
                "gd": 1,
                "points": 13
            },
            {
                "rank": 11,
                "team": "SC Paderborn 07",
                "logo": "https://media.api-sports.io/football/teams/185.png",
                "played": 11,
                "win": 3,
                "draw": 4,
                "lose": 4,
                "gd": 0,
                "points": 13
            },
            {
                "rank": 12,
                "team": "FSV Mainz 05",
                "logo": "https://media.api-sports.io/football/teams/164.png",
                "played": 11,
                "win": 4,
                "draw": 1,
                "lose": 6,
                "gd": -2,
                "points": 13
            },
            {
                "rank": 13,
                "team": "SV Elversberg",
                "logo": "https://media.api-sports.io/football/teams/1660.png",
                "played": 11,
                "win": 4,
                "draw": 1,
                "lose": 6,
                "gd": -7,
                "points": 13
            },
            {
                "rank": 14,
                "team": "Hamburger SV",
                "logo": "https://media.api-sports.io/football/teams/175.png",
                "played": 11,
                "win": 4,
                "draw": 1,
                "lose": 6,
                "gd": -14,
                "points": 13
            },
            {
                "rank": 15,
                "team": "1899 Hoffenheim",
                "logo": "https://media.api-sports.io/football/teams/167.png",
                "played": 11,
                "win": 4,
                "draw": 0,
                "lose": 7,
                "gd": -6,
                "points": 12
            },
            {
                "rank": 16,
                "team": "FC Schalke 04",
                "logo": "https://media.api-sports.io/football/teams/174.png",
                "played": 11,
                "win": 1,
                "draw": 4,
                "lose": 6,
                "gd": -13,
                "points": 7
            },
            {
                "rank": 17,
                "team": "Union Berlin",
                "logo": "https://media.api-sports.io/football/teams/182.png",
                "played": 11,
                "win": 1,
                "draw": 4,
                "lose": 6,
                "gd": -19,
                "points": 7
            },
            {
                "rank": 18,
                "team": "Borussia Mönchengladbach",
                "logo": "https://media.api-sports.io/football/teams/163.png",
                "played": 11,
                "win": 1,
                "draw": 2,
                "lose": 8,
                "gd": -14,
                "points": 5
            }
        ],
        "Ligue 1": [
            {
                "rank": 1,
                "team": "Paris Saint Germain",
                "logo": "https://media.api-sports.io/football/teams/85.png",
                "played": 12,
                "win": 9,
                "draw": 2,
                "lose": 1,
                "gd": 15,
                "points": 29
            },
            {
                "rank": 2,
                "team": "Paris FC",
                "logo": "https://media.api-sports.io/football/teams/114.png",
                "played": 12,
                "win": 7,
                "draw": 2,
                "lose": 3,
                "gd": 10,
                "points": 23
            },
            {
                "rank": 3,
                "team": "Marseille",
                "logo": "https://media.api-sports.io/football/teams/81.png",
                "played": 12,
                "win": 7,
                "draw": 0,
                "lose": 5,
                "gd": 9,
                "points": 21
            },
            {
                "rank": 4,
                "team": "Stade Brestois 29",
                "logo": "https://media.api-sports.io/football/teams/106.png",
                "played": 12,
                "win": 6,
                "draw": 3,
                "lose": 3,
                "gd": 8,
                "points": 21
            },
            {
                "rank": 5,
                "team": "Lille",
                "logo": "https://media.api-sports.io/football/teams/79.png",
                "played": 12,
                "win": 6,
                "draw": 3,
                "lose": 3,
                "gd": 5,
                "points": 21
            },
            {
                "rank": 6,
                "team": "Nice",
                "logo": "https://media.api-sports.io/football/teams/84.png",
                "played": 12,
                "win": 6,
                "draw": 2,
                "lose": 4,
                "gd": 5,
                "points": 20
            },
            {
                "rank": 7,
                "team": "Lyon",
                "logo": "https://media.api-sports.io/football/teams/80.png",
                "played": 12,
                "win": 6,
                "draw": 2,
                "lose": 4,
                "gd": 5,
                "points": 20
            },
            {
                "rank": 8,
                "team": "Monaco",
                "logo": "https://media.api-sports.io/football/teams/91.png",
                "played": 12,
                "win": 5,
                "draw": 5,
                "lose": 2,
                "gd": 4,
                "points": 20
            },
            {
                "rank": 9,
                "team": "Lens",
                "logo": "https://media.api-sports.io/football/teams/116.png",
                "played": 12,
                "win": 5,
                "draw": 2,
                "lose": 5,
                "gd": 5,
                "points": 17
            },
            {
                "rank": 10,
                "team": "Toulouse",
                "logo": "https://media.api-sports.io/football/teams/96.png",
                "played": 12,
                "win": 4,
                "draw": 5,
                "lose": 3,
                "gd": 2,
                "points": 17
            },
            {
                "rank": 11,
                "team": "Rennes",
                "logo": "https://media.api-sports.io/football/teams/94.png",
                "played": 12,
                "win": 5,
                "draw": 2,
                "lose": 5,
                "gd": -1,
                "points": 17
            },
            {
                "rank": 12,
                "team": "Lorient",
                "logo": "https://media.api-sports.io/football/teams/97.png",
                "played": 12,
                "win": 4,
                "draw": 4,
                "lose": 4,
                "gd": -1,
                "points": 16
            },
            {
                "rank": 13,
                "team": "Le Mans",
                "logo": "https://media.api-sports.io/football/teams/1298.png",
                "played": 12,
                "win": 3,
                "draw": 5,
                "lose": 4,
                "gd": -5,
                "points": 14
            },
            {
                "rank": 14,
                "team": "Strasbourg",
                "logo": "https://media.api-sports.io/football/teams/95.png",
                "played": 12,
                "win": 4,
                "draw": 1,
                "lose": 7,
                "gd": -3,
                "points": 13
            },
            {
                "rank": 15,
                "team": "Estac Troyes",
                "logo": "https://media.api-sports.io/football/teams/110.png",
                "played": 12,
                "win": 3,
                "draw": 2,
                "lose": 7,
                "gd": -11,
                "points": 11
            },
            {
                "rank": 16,
                "team": "Auxerre",
                "logo": "https://media.api-sports.io/football/teams/108.png",
                "played": 12,
                "win": 3,
                "draw": 2,
                "lose": 7,
                "gd": -13,
                "points": 11
            },
            {
                "rank": 17,
                "team": "Angers",
                "logo": "https://media.api-sports.io/football/teams/77.png",
                "played": 12,
                "win": 2,
                "draw": 2,
                "lose": 8,
                "gd": -17,
                "points": 8
            },
            {
                "rank": 18,
                "team": "Le Havre",
                "logo": "https://media.api-sports.io/football/teams/111.png",
                "played": 12,
                "win": 0,
                "draw": 2,
                "lose": 10,
                "gd": -17,
                "points": 2
            }
        ],
        "Liga 1 (Indonesia)": [
            {
                "rank": 1,
                "team": "Persija",
                "logo": "https://media.api-sports.io/football/teams/10134.png",
                "played": 11,
                "win": 8,
                "draw": 1,
                "lose": 2,
                "gd": 15,
                "points": 25
            },
            {
                "rank": 2,
                "team": "Persita",
                "logo": "https://media.api-sports.io/football/teams/4244.png",
                "played": 11,
                "win": 7,
                "draw": 3,
                "lose": 1,
                "gd": 9,
                "points": 24
            },
            {
                "rank": 3,
                "team": "Dewa United",
                "logo": "https://media.api-sports.io/football/teams/17902.png",
                "played": 11,
                "win": 7,
                "draw": 2,
                "lose": 2,
                "gd": 6,
                "points": 23
            },
            {
                "rank": 4,
                "team": "Bali United",
                "logo": "https://media.api-sports.io/football/teams/2448.png",
                "played": 11,
                "win": 7,
                "draw": 1,
                "lose": 3,
                "gd": 20,
                "points": 22
            },
            {
                "rank": 5,
                "team": "Persepam Madura Utd",
                "logo": "https://media.api-sports.io/football/teams/2444.png",
                "played": 11,
                "win": 6,
                "draw": 2,
                "lose": 3,
                "gd": 5,
                "points": 20
            },
            {
                "rank": 6,
                "team": "Persib Bandung",
                "logo": "https://media.api-sports.io/football/teams/2445.png",
                "played": 11,
                "win": 6,
                "draw": 1,
                "lose": 4,
                "gd": 6,
                "points": 19
            },
            {
                "rank": 7,
                "team": "Java United",
                "logo": "https://media.api-sports.io/football/teams/22409.png",
                "played": 11,
                "win": 4,
                "draw": 5,
                "lose": 2,
                "gd": 3,
                "points": 15
            },
            {
                "rank": 8,
                "team": "Arema FC",
                "logo": "https://media.api-sports.io/football/teams/2438.png",
                "played": 11,
                "win": 4,
                "draw": 3,
                "lose": 4,
                "gd": 1,
                "points": 15
            },
            {
                "rank": 9,
                "team": "Bhayangkara FC",
                "logo": "https://media.api-sports.io/football/teams/2443.png",
                "played": 11,
                "win": 3,
                "draw": 6,
                "lose": 2,
                "gd": -2,
                "points": 15
            },
            {
                "rank": 10,
                "team": "Persebaya Surabaya",
                "logo": "https://media.api-sports.io/football/teams/2446.png",
                "played": 11,
                "win": 3,
                "draw": 5,
                "lose": 3,
                "gd": 1,
                "points": 14
            },
            {
                "rank": 11,
                "team": "Garudayaksa",
                "logo": "https://media.api-sports.io/football/teams/26645.png",
                "played": 11,
                "win": 4,
                "draw": 2,
                "lose": 5,
                "gd": -7,
                "points": 14
            },
            {
                "rank": 12,
                "team": "Pusamania Borneo",
                "logo": "https://media.api-sports.io/football/teams/2442.png",
                "played": 11,
                "win": 4,
                "draw": 2,
                "lose": 5,
                "gd": -2,
                "points": 14
            },
            {
                "rank": 13,
                "team": "Persik Kediri",
                "logo": "https://media.api-sports.io/football/teams/4241.png",
                "played": 11,
                "win": 3,
                "draw": 2,
                "lose": 6,
                "gd": -6,
                "points": 11
            },
            {
                "rank": 14,
                "team": "PSM Makassar",
                "logo": "https://media.api-sports.io/football/teams/2441.png",
                "played": 11,
                "win": 2,
                "draw": 5,
                "lose": 4,
                "gd": -7,
                "points": 11
            },
            {
                "rank": 15,
                "team": "Isenmulang Kalteng",
                "logo": "https://media.api-sports.io/football/teams/24993.png",
                "played": 11,
                "win": 3,
                "draw": 3,
                "lose": 5,
                "gd": -10,
                "points": 10
            },
            {
                "rank": 16,
                "team": "PSIM Yogyakarta",
                "logo": "https://media.api-sports.io/football/teams/4235.png",
                "played": 11,
                "win": 2,
                "draw": 3,
                "lose": 6,
                "gd": -7,
                "points": 9
            },
            {
                "rank": 17,
                "team": "PSS Sleman",
                "logo": "https://media.api-sports.io/football/teams/3882.png",
                "played": 11,
                "win": 1,
                "draw": 2,
                "lose": 8,
                "gd": -10,
                "points": 5
            },
            {
                "rank": 18,
                "team": "Persijap",
                "logo": "https://media.api-sports.io/football/teams/11132.png",
                "played": 11,
                "win": 0,
                "draw": 2,
                "lose": 9,
                "gd": -15,
                "points": 2
            }
        ]
    },
    "standingsUpdated": "30/11/2026 08:43 WIB",
    "topScorers": {
        "Premier League": [
            {
                "rank": 1,
                "name": "E. Haaland",
                "photo": "https://media.api-sports.io/football/players/1100.png",
                "team": "Manchester City",
                "teamLogo": "https://media.api-sports.io/football/teams/50.png",
                "value": 9
            },
            {
                "rank": 2,
                "name": "A. Isak",
                "photo": "https://media.api-sports.io/football/players/2864.png",
                "team": "Liverpool",
                "teamLogo": "https://media.api-sports.io/football/teams/40.png",
                "value": 7
            },
            {
                "rank": 3,
                "name": "Evanilson",
                "photo": "https://media.api-sports.io/football/players/152856.png",
                "team": "Bournemouth",
                "teamLogo": "https://media.api-sports.io/football/teams/35.png",
                "value": 6
            },
            {
                "rank": 4,
                "name": "N. Jackson",
                "photo": "https://media.api-sports.io/football/players/283058.png",
                "team": "Aston Villa",
                "teamLogo": "https://media.api-sports.io/football/teams/66.png",
                "value": 6
            },
            {
                "rank": 5,
                "name": "T. Barry",
                "photo": "https://media.api-sports.io/football/players/343684.png",
                "team": "Everton",
                "teamLogo": "https://media.api-sports.io/football/teams/45.png",
                "value": 6
            },
            {
                "rank": 6,
                "name": "D. Calvert-Lewin",
                "photo": "https://media.api-sports.io/football/players/18766.png",
                "team": "Leeds",
                "teamLogo": "https://media.api-sports.io/football/teams/63.png",
                "value": 6
            },
            {
                "rank": 7,
                "name": "João Pedro",
                "photo": "https://media.api-sports.io/football/players/10329.png",
                "team": "Chelsea",
                "teamLogo": "https://media.api-sports.io/football/teams/49.png",
                "value": 5
            },
            {
                "rank": 8,
                "name": "M. Rogers",
                "photo": "https://media.api-sports.io/football/players/19170.png",
                "team": "Chelsea",
                "teamLogo": "https://media.api-sports.io/football/teams/49.png",
                "value": 5
            },
            {
                "rank": 9,
                "name": "R. Cherki",
                "photo": "https://media.api-sports.io/football/players/156477.png",
                "team": "Manchester City",
                "teamLogo": "https://media.api-sports.io/football/teams/50.png",
                "value": 5
            },
            {
                "rank": 10,
                "name": "M. Tavernier",
                "photo": "https://media.api-sports.io/football/players/19245.png",
                "team": "Bournemouth",
                "teamLogo": "https://media.api-sports.io/football/teams/35.png",
                "value": 5
            }
        ],
        "LaLiga": [
            {
                "rank": 1,
                "name": "Raphinha",
                "photo": "https://media.api-sports.io/football/players/1496.png",
                "team": "Barcelona",
                "teamLogo": "https://media.api-sports.io/football/teams/529.png",
                "value": 15
            },
            {
                "rank": 2,
                "name": "Kylian Mbappé",
                "photo": "https://media.api-sports.io/football/players/278.png",
                "team": "Real Madrid",
                "teamLogo": "https://media.api-sports.io/football/teams/541.png",
                "value": 14
            },
            {
                "rank": 3,
                "name": "M. Zabiri",
                "photo": "https://media.api-sports.io/football/players/457101.png",
                "team": "Racing Santander",
                "teamLogo": "https://media.api-sports.io/football/teams/4665.png",
                "value": 12
            },
            {
                "rank": 4,
                "name": "Lamine Yamal",
                "photo": "https://media.api-sports.io/football/players/386828.png",
                "team": "Barcelona",
                "teamLogo": "https://media.api-sports.io/football/teams/529.png",
                "value": 10
            },
            {
                "rank": 5,
                "name": "A. Budimir",
                "photo": "https://media.api-sports.io/football/players/46746.png",
                "team": "Osasuna",
                "teamLogo": "https://media.api-sports.io/football/teams/727.png",
                "value": 9
            },
            {
                "rank": 6,
                "name": "Fermín",
                "photo": "https://media.api-sports.io/football/players/340626.png",
                "team": "Barcelona",
                "teamLogo": "https://media.api-sports.io/football/teams/529.png",
                "value": 8
            },
            {
                "rank": 7,
                "name": "Sergio Camello",
                "photo": "https://media.api-sports.io/football/players/52.png",
                "team": "Rayo Vallecano",
                "teamLogo": "https://media.api-sports.io/football/teams/728.png",
                "value": 7
            },
            {
                "rank": 8,
                "name": "Adrián Niño Heredia",
                "photo": "https://media.api-sports.io/football/players/386850.png",
                "team": "Malaga",
                "teamLogo": "https://media.api-sports.io/football/teams/535.png",
                "value": 7
            },
            {
                "rank": 9,
                "name": "Roberto Fernández",
                "photo": "https://media.api-sports.io/football/players/312990.png",
                "team": "Espanyol",
                "teamLogo": "https://media.api-sports.io/football/teams/540.png",
                "value": 7
            },
            {
                "rank": 10,
                "name": "Álex Baena",
                "photo": "https://media.api-sports.io/football/players/182219.png",
                "team": "Atletico Madrid",
                "teamLogo": "https://media.api-sports.io/football/teams/530.png",
                "value": 6
            }
        ],
        "Serie A": [
            {
                "rank": 1,
                "name": "D. Malen",
                "photo": "https://media.api-sports.io/football/players/249.png",
                "team": "AS Roma",
                "teamLogo": "https://media.api-sports.io/football/teams/497.png",
                "value": 12
            },
            {
                "rank": 2,
                "name": "Gustavo Varela",
                "photo": "https://media.api-sports.io/football/players/340547.png",
                "team": "Monza",
                "teamLogo": "https://media.api-sports.io/football/teams/1579.png",
                "value": 11
            },
            {
                "rank": 3,
                "name": "M. Thuram",
                "photo": "https://media.api-sports.io/football/players/21509.png",
                "team": "Inter",
                "teamLogo": "https://media.api-sports.io/football/teams/505.png",
                "value": 8
            },
            {
                "rank": 4,
                "name": "A. Raimondo",
                "photo": "https://media.api-sports.io/football/players/314254.png",
                "team": "Frosinone",
                "teamLogo": "https://media.api-sports.io/football/teams/512.png",
                "value": 8
            },
            {
                "rank": 5,
                "name": "N. Krstović",
                "photo": "https://media.api-sports.io/football/players/66817.png",
                "team": "Atalanta",
                "teamLogo": "https://media.api-sports.io/football/teams/499.png",
                "value": 7
            },
            {
                "rank": 6,
                "name": "T. Noslin",
                "photo": "https://media.api-sports.io/football/players/133729.png",
                "team": "Lazio",
                "teamLogo": "https://media.api-sports.io/football/teams/487.png",
                "value": 6
            },
            {
                "rank": 7,
                "name": "F. Esposito",
                "photo": "https://media.api-sports.io/football/players/345808.png",
                "team": "Inter",
                "teamLogo": "https://media.api-sports.io/football/teams/505.png",
                "value": 6
            },
            {
                "rank": 8,
                "name": "M. Osmajić",
                "photo": "https://media.api-sports.io/football/players/66761.png",
                "team": "Genoa",
                "teamLogo": "https://media.api-sports.io/football/teams/495.png",
                "value": 6
            },
            {
                "rank": 9,
                "name": "A. Cissè",
                "photo": "https://media.api-sports.io/football/players/359100.png",
                "team": "AC Milan",
                "teamLogo": "https://media.api-sports.io/football/teams/489.png",
                "value": 6
            },
            {
                "rank": 10,
                "name": "A. Rabiot",
                "photo": "https://media.api-sports.io/football/players/272.png",
                "team": "AC Milan",
                "teamLogo": "https://media.api-sports.io/football/teams/489.png",
                "value": 5
            }
        ],
        "Ligue 1": [
            {
                "rank": 1,
                "name": "E. Wahi",
                "photo": "https://media.api-sports.io/football/players/162707.png",
                "team": "Nice",
                "teamLogo": "https://media.api-sports.io/football/teams/84.png",
                "value": 9
            },
            {
                "rank": 2,
                "name": "L. Sinayoko",
                "photo": "https://media.api-sports.io/football/players/90617.png",
                "team": "Paris FC",
                "teamLogo": "https://media.api-sports.io/football/teams/114.png",
                "value": 9
            },
            {
                "rank": 3,
                "name": "A. Gouiri",
                "photo": "https://media.api-sports.io/football/players/85041.png",
                "team": "Marseille",
                "teamLogo": "https://media.api-sports.io/football/teams/81.png",
                "value": 8
            },
            {
                "rank": 4,
                "name": "E. Lepaul",
                "photo": "https://media.api-sports.io/football/players/163004.png",
                "team": "Rennes",
                "teamLogo": "https://media.api-sports.io/football/teams/94.png",
                "value": 7
            },
            {
                "rank": 5,
                "name": "A. Sima",
                "photo": "https://media.api-sports.io/football/players/277191.png",
                "team": "Lens",
                "teamLogo": "https://media.api-sports.io/football/teams/116.png",
                "value": 6
            },
            {
                "rank": 6,
                "name": "C. Archer",
                "photo": "https://media.api-sports.io/football/players/137302.png",
                "team": "Auxerre",
                "teamLogo": "https://media.api-sports.io/football/teams/108.png",
                "value": 6
            },
            {
                "rank": 7,
                "name": "L. Mafouta",
                "photo": "https://media.api-sports.io/football/players/85558.png",
                "team": "Le Mans",
                "teamLogo": "https://media.api-sports.io/football/teams/1298.png",
                "value": 6
            },
            {
                "rank": 8,
                "name": "B. Dia",
                "photo": "https://media.api-sports.io/football/players/22015.png",
                "team": "Rennes",
                "teamLogo": "https://media.api-sports.io/football/teams/94.png",
                "value": 6
            },
            {
                "rank": 9,
                "name": "Ferran Torres",
                "photo": "https://media.api-sports.io/football/players/931.png",
                "team": "Paris Saint Germain",
                "teamLogo": "https://media.api-sports.io/football/teams/85.png",
                "value": 5
            },
            {
                "rank": 10,
                "name": "L. Ajorque",
                "photo": "https://media.api-sports.io/football/players/22264.png",
                "team": "Stade Brestois 29",
                "teamLogo": "https://media.api-sports.io/football/teams/106.png",
                "value": 5
            }
        ],
        "Bundesliga": [
            {
                "rank": 1,
                "name": "N. Füllkrug",
                "photo": "https://media.api-sports.io/football/players/25391.png",
                "team": "Werder Bremen",
                "teamLogo": "https://media.api-sports.io/football/teams/162.png",
                "value": 11
            },
            {
                "rank": 2,
                "name": "P. Schick",
                "photo": "https://media.api-sports.io/football/players/794.png",
                "team": "Bayer Leverkusen",
                "teamLogo": "https://media.api-sports.io/football/teams/168.png",
                "value": 9
            },
            {
                "rank": 3,
                "name": "Y. Ebnoutalib",
                "photo": "https://media.api-sports.io/football/players/409190.png",
                "team": "Eintracht Frankfurt",
                "teamLogo": "https://media.api-sports.io/football/teams/169.png",
                "value": 7
            },
            {
                "rank": 4,
                "name": "P. Tietz",
                "photo": "https://media.api-sports.io/football/players/26171.png",
                "team": "FSV Mainz 05",
                "teamLogo": "https://media.api-sports.io/football/teams/164.png",
                "value": 7
            },
            {
                "rank": 5,
                "name": "M. Gregoritsch",
                "photo": "https://media.api-sports.io/football/players/25297.png",
                "team": "FC Augsburg",
                "teamLogo": "https://media.api-sports.io/football/teams/170.png",
                "value": 7
            },
            {
                "rank": 6,
                "name": "M. Olise",
                "photo": "https://media.api-sports.io/football/players/19617.png",
                "team": "Bayern München",
                "teamLogo": "https://media.api-sports.io/football/teams/157.png",
                "value": 6
            },
            {
                "rank": 7,
                "name": "J. Burkardt",
                "photo": "https://media.api-sports.io/football/players/25926.png",
                "team": "Eintracht Frankfurt",
                "teamLogo": "https://media.api-sports.io/football/teams/169.png",
                "value": 6
            },
            {
                "rank": 8,
                "name": "Rômulo",
                "photo": "https://media.api-sports.io/football/players/326102.png",
                "team": "RB Leipzig",
                "teamLogo": "https://media.api-sports.io/football/teams/173.png",
                "value": 6
            },
            {
                "rank": 9,
                "name": "C. Nkunku",
                "photo": "https://media.api-sports.io/football/players/269.png",
                "team": "RB Leipzig",
                "teamLogo": "https://media.api-sports.io/football/teams/173.png",
                "value": 5
            },
            {
                "rank": 10,
                "name": "E. Demirović",
                "photo": "https://media.api-sports.io/football/players/46930.png",
                "team": "VfB Stuttgart",
                "teamLogo": "https://media.api-sports.io/football/teams/172.png",
                "value": 5
            }
        ],
        "Liga 1 (Indonesia)": [
            {
                "rank": 1,
                "name": "B. Sekulić",
                "photo": "https://media.api-sports.io/football/players/66845.png",
                "team": "Persib Bandung",
                "teamLogo": "https://media.api-sports.io/football/teams/2445.png",
                "value": 2
            }
        ]
    },
    "topAssists": {
        "Premier League": [
            {
                "rank": 1,
                "name": "D. Rice",
                "photo": "https://media.api-sports.io/football/players/2937.png",
                "team": "Arsenal",
                "teamLogo": "https://media.api-sports.io/football/teams/42.png",
                "value": 5
            },
            {
                "rank": 2,
                "name": "Evanilson",
                "photo": "https://media.api-sports.io/football/players/152856.png",
                "team": "Bournemouth",
                "teamLogo": "https://media.api-sports.io/football/teams/35.png",
                "value": 4
            },
            {
                "rank": 3,
                "name": "P. Groß",
                "photo": "https://media.api-sports.io/football/players/18970.png",
                "team": "Brighton",
                "teamLogo": "https://media.api-sports.io/football/teams/51.png",
                "value": 4
            },
            {
                "rank": 4,
                "name": "F. Wirtz",
                "photo": "https://media.api-sports.io/football/players/203224.png",
                "team": "Liverpool",
                "teamLogo": "https://media.api-sports.io/football/teams/40.png",
                "value": 4
            },
            {
                "rank": 5,
                "name": "J. Manzambi",
                "photo": "https://media.api-sports.io/football/players/406244.png",
                "team": "Aston Villa",
                "teamLogo": "https://media.api-sports.io/football/teams/66.png",
                "value": 4
            },
            {
                "rank": 6,
                "name": "J.  McGinn",
                "photo": "https://media.api-sports.io/football/players/19191.png",
                "team": "Aston Villa",
                "teamLogo": "https://media.api-sports.io/football/teams/66.png",
                "value": 4
            },
            {
                "rank": 7,
                "name": "J. Anthony",
                "photo": "https://media.api-sports.io/football/players/196855.png",
                "team": "Brentford",
                "teamLogo": "https://media.api-sports.io/football/teams/55.png",
                "value": 4
            },
            {
                "rank": 8,
                "name": "B. Barcola",
                "photo": "https://media.api-sports.io/football/players/161904.png",
                "team": "Liverpool",
                "teamLogo": "https://media.api-sports.io/football/teams/40.png",
                "value": 4
            },
            {
                "rank": 9,
                "name": "João Pedro",
                "photo": "https://media.api-sports.io/football/players/10329.png",
                "team": "Chelsea",
                "teamLogo": "https://media.api-sports.io/football/teams/49.png",
                "value": 3
            },
            {
                "rank": 10,
                "name": "M. Belloumi",
                "photo": "https://media.api-sports.io/football/players/299923.png",
                "team": "Hull City",
                "teamLogo": "https://media.api-sports.io/football/teams/64.png",
                "value": 3
            }
        ],
        "LaLiga": [
            {
                "rank": 1,
                "name": "Lamine Yamal",
                "photo": "https://media.api-sports.io/football/players/386828.png",
                "team": "Barcelona",
                "teamLogo": "https://media.api-sports.io/football/teams/529.png",
                "value": 9
            },
            {
                "rank": 2,
                "name": "Javier Hernandez",
                "photo": "https://media.api-sports.io/football/players/388495.png",
                "team": "Espanyol",
                "teamLogo": "https://media.api-sports.io/football/teams/540.png",
                "value": 6
            },
            {
                "rank": 3,
                "name": "Fermín",
                "photo": "https://media.api-sports.io/football/players/340626.png",
                "team": "Barcelona",
                "teamLogo": "https://media.api-sports.io/football/teams/529.png",
                "value": 5
            },
            {
                "rank": 4,
                "name": "M. Díaz",
                "photo": "https://media.api-sports.io/football/players/760.png",
                "team": "Alaves",
                "teamLogo": "https://media.api-sports.io/football/teams/542.png",
                "value": 5
            },
            {
                "rank": 5,
                "name": "Alberto Moleiro",
                "photo": "https://media.api-sports.io/football/players/182519.png",
                "team": "Villarreal",
                "teamLogo": "https://media.api-sports.io/football/teams/533.png",
                "value": 5
            },
            {
                "rank": 6,
                "name": "Álex Baena",
                "photo": "https://media.api-sports.io/football/players/182219.png",
                "team": "Atletico Madrid",
                "teamLogo": "https://media.api-sports.io/football/teams/530.png",
                "value": 4
            },
            {
                "rank": 7,
                "name": "J. Bellingham",
                "photo": "https://media.api-sports.io/football/players/129718.png",
                "team": "Real Madrid",
                "teamLogo": "https://media.api-sports.io/football/teams/541.png",
                "value": 4
            },
            {
                "rank": 8,
                "name": "Álex Berenguer",
                "photo": "https://media.api-sports.io/football/players/30510.png",
                "team": "Athletic Club",
                "teamLogo": "https://media.api-sports.io/football/teams/531.png",
                "value": 4
            },
            {
                "rank": 9,
                "name": "A. Güler",
                "photo": "https://media.api-sports.io/football/players/291964.png",
                "team": "Real Madrid",
                "teamLogo": "https://media.api-sports.io/football/teams/541.png",
                "value": 4
            },
            {
                "rank": 10,
                "name": "Angel Pérez",
                "photo": "https://media.api-sports.io/football/players/331369.png",
                "team": "Alaves",
                "teamLogo": "https://media.api-sports.io/football/teams/542.png",
                "value": 4
            }
        ],
        "Serie A": [
            {
                "rank": 1,
                "name": "M. Zaccagni",
                "photo": "https://media.api-sports.io/football/players/30937.png",
                "team": "Lazio",
                "teamLogo": "https://media.api-sports.io/football/teams/487.png",
                "value": 7
            },
            {
                "rank": 2,
                "name": "A. Rabiot",
                "photo": "https://media.api-sports.io/football/players/272.png",
                "team": "AC Milan",
                "teamLogo": "https://media.api-sports.io/football/teams/489.png",
                "value": 6
            },
            {
                "rank": 3,
                "name": "N. Zalewski",
                "photo": "https://media.api-sports.io/football/players/203474.png",
                "team": "Atalanta",
                "teamLogo": "https://media.api-sports.io/football/teams/499.png",
                "value": 5
            },
            {
                "rank": 4,
                "name": "Wesley",
                "photo": "https://media.api-sports.io/football/players/349001.png",
                "team": "AS Roma",
                "teamLogo": "https://media.api-sports.io/football/teams/497.png",
                "value": 5
            },
            {
                "rank": 5,
                "name": "Juan Miranda",
                "photo": "https://media.api-sports.io/football/players/134.png",
                "team": "Bologna",
                "teamLogo": "https://media.api-sports.io/football/teams/500.png",
                "value": 5
            },
            {
                "rank": 6,
                "name": "T. Noslin",
                "photo": "https://media.api-sports.io/football/players/133729.png",
                "team": "Lazio",
                "teamLogo": "https://media.api-sports.io/football/teams/487.png",
                "value": 4
            },
            {
                "rank": 7,
                "name": "Diego Moreira",
                "photo": "https://media.api-sports.io/football/players/335056.png",
                "team": "AC Milan",
                "teamLogo": "https://media.api-sports.io/football/teams/489.png",
                "value": 4
            },
            {
                "rank": 8,
                "name": "G. Kvernadze",
                "photo": "https://media.api-sports.io/football/players/311251.png",
                "team": "Frosinone",
                "teamLogo": "https://media.api-sports.io/football/teams/512.png",
                "value": 4
            },
            {
                "rank": 9,
                "name": "R. Schmid",
                "photo": "https://media.api-sports.io/football/players/7562.png",
                "team": "Frosinone",
                "teamLogo": "https://media.api-sports.io/football/teams/512.png",
                "value": 4
            },
            {
                "rank": 10,
                "name": "F. Ghedjemis",
                "photo": "https://media.api-sports.io/football/players/334915.png",
                "team": "Frosinone",
                "teamLogo": "https://media.api-sports.io/football/teams/512.png",
                "value": 4
            }
        ],
        "Ligue 1": [
            {
                "rank": 1,
                "name": "F. Thauvin",
                "photo": "https://media.api-sports.io/football/players/1922.png",
                "team": "Lens",
                "teamLogo": "https://media.api-sports.io/football/teams/116.png",
                "value": 8
            },
            {
                "rank": 2,
                "name": "C. Cásseres",
                "photo": "https://media.api-sports.io/football/players/50956.png",
                "team": "Toulouse",
                "teamLogo": "https://media.api-sports.io/football/teams/96.png",
                "value": 6
            },
            {
                "rank": 3,
                "name": "L. Sinayoko",
                "photo": "https://media.api-sports.io/football/players/90617.png",
                "team": "Paris FC",
                "teamLogo": "https://media.api-sports.io/football/teams/114.png",
                "value": 5
            },
            {
                "rank": 4,
                "name": "A. Gouiri",
                "photo": "https://media.api-sports.io/football/players/85041.png",
                "team": "Marseille",
                "teamLogo": "https://media.api-sports.io/football/teams/81.png",
                "value": 4
            },
            {
                "rank": 5,
                "name": "Gessime Yassine",
                "photo": "https://media.api-sports.io/football/players/369544.png",
                "team": "Strasbourg",
                "teamLogo": "https://media.api-sports.io/football/teams/95.png",
                "value": 4
            },
            {
                "rank": 6,
                "name": "J. Clauss",
                "photo": "https://media.api-sports.io/football/players/25008.png",
                "team": "Nice",
                "teamLogo": "https://media.api-sports.io/football/teams/84.png",
                "value": 4
            },
            {
                "rank": 7,
                "name": "K. Doumbia",
                "photo": "https://media.api-sports.io/football/players/326068.png",
                "team": "Stade Brestois 29",
                "teamLogo": "https://media.api-sports.io/football/teams/106.png",
                "value": 3
            },
            {
                "rank": 8,
                "name": "A. Hakimi",
                "photo": "https://media.api-sports.io/football/players/9.png",
                "team": "Paris Saint Germain",
                "teamLogo": "https://media.api-sports.io/football/teams/85.png",
                "value": 3
            },
            {
                "rank": 9,
                "name": "M. Amoura",
                "photo": "https://media.api-sports.io/football/players/200139.png",
                "team": "Nice",
                "teamLogo": "https://media.api-sports.io/football/teams/84.png",
                "value": 3
            },
            {
                "rank": 10,
                "name": "S. Diop",
                "photo": "https://media.api-sports.io/football/players/107.png",
                "team": "Nice",
                "teamLogo": "https://media.api-sports.io/football/teams/84.png",
                "value": 3
            }
        ],
        "Bundesliga": [
            {
                "rank": 1,
                "name": "H. Kane",
                "photo": "https://media.api-sports.io/football/players/184.png",
                "team": "Bayern München",
                "teamLogo": "https://media.api-sports.io/football/teams/157.png",
                "value": 8
            },
            {
                "rank": 2,
                "name": "A. Nusa",
                "photo": "https://media.api-sports.io/football/players/314511.png",
                "team": "RB Leipzig",
                "teamLogo": "https://media.api-sports.io/football/teams/173.png",
                "value": 7
            },
            {
                "rank": 3,
                "name": "M. Grüll",
                "photo": "https://media.api-sports.io/football/players/7073.png",
                "team": "Werder Bremen",
                "teamLogo": "https://media.api-sports.io/football/teams/162.png",
                "value": 6
            },
            {
                "rank": 4,
                "name": "F. Rieder",
                "photo": "https://media.api-sports.io/football/players/163032.png",
                "team": "FC Augsburg",
                "teamLogo": "https://media.api-sports.io/football/teams/170.png",
                "value": 5
            },
            {
                "rank": 5,
                "name": "B. Gruda",
                "photo": "https://media.api-sports.io/football/players/328225.png",
                "team": "RB Leipzig",
                "teamLogo": "https://media.api-sports.io/football/teams/173.png",
                "value": 5
            },
            {
                "rank": 6,
                "name": "S. Becker",
                "photo": "https://media.api-sports.io/football/players/37938.png",
                "team": "FSV Mainz 05",
                "teamLogo": "https://media.api-sports.io/football/teams/164.png",
                "value": 4
            },
            {
                "rank": 7,
                "name": "A. Grønbæk",
                "photo": "https://media.api-sports.io/football/players/263177.png",
                "team": "Hamburger SV",
                "teamLogo": "https://media.api-sports.io/football/teams/175.png",
                "value": 4
            },
            {
                "rank": 8,
                "name": "Miguel Gutiérrez",
                "photo": "https://media.api-sports.io/football/players/162032.png",
                "team": "Bayer Leverkusen",
                "teamLogo": "https://media.api-sports.io/football/teams/168.png",
                "value": 4
            },
            {
                "rank": 9,
                "name": "M. Olise",
                "photo": "https://media.api-sports.io/football/players/19617.png",
                "team": "Bayern München",
                "teamLogo": "https://media.api-sports.io/football/teams/157.png",
                "value": 3
            },
            {
                "rank": 10,
                "name": "C. Nkunku",
                "photo": "https://media.api-sports.io/football/players/269.png",
                "team": "RB Leipzig",
                "teamLogo": "https://media.api-sports.io/football/teams/173.png",
                "value": 3
            }
        ]
    },
    "injuries": {
        "arsenal": [
            {
                "player": "Bruno Guimaraes",
                "photo": "https://media.api-sports.io/football/players/10135.png",
                "reason": "Thigh Injury",
                "since": "2026-08-21"
            },
            {
                "player": "W. Saliba",
                "photo": "https://media.api-sports.io/football/players/22090.png",
                "reason": "Back Injury",
                "since": "2026-11-01"
            },
            {
                "player": "J. Timber",
                "photo": "https://media.api-sports.io/football/players/38746.png",
                "reason": "Ankle Injury",
                "since": "2026-09-06"
            },
            {
                "player": "Gabriel Jesus",
                "photo": "https://media.api-sports.io/football/players/643.png",
                "reason": "Transfer negotiations",
                "since": "2026-08-31"
            },
            {
                "player": "G. Martinelli",
                "photo": "https://media.api-sports.io/football/players/127769.png",
                "reason": "Transfer negotiations",
                "since": "2026-08-31"
            },
            {
                "player": "C. Mosquera",
                "photo": "https://media.api-sports.io/football/players/333682.png",
                "reason": "Muscle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "B. White",
                "photo": "https://media.api-sports.io/football/players/19959.png",
                "reason": "Groin Injury",
                "since": "2026-09-19"
            },
            {
                "player": "C. Tzolis",
                "photo": "https://media.api-sports.io/football/players/161800.png",
                "reason": "Hamstring Injury",
                "since": "2026-10-24"
            },
            {
                "player": "P. Hincapie",
                "photo": "https://media.api-sports.io/football/players/127817.png",
                "reason": "Ankle Injury",
                "since": "2026-10-18"
            },
            {
                "player": "M. Dowman",
                "photo": "https://media.api-sports.io/football/players/442044.png",
                "reason": "Red Card",
                "since": "2026-11-21"
            },
            {
                "player": "B. Saka",
                "photo": "https://media.api-sports.io/football/players/1460.png",
                "reason": "Thigh Injury",
                "since": "2026-12-02"
            },
            {
                "player": "M. Zubimendi",
                "photo": "https://media.api-sports.io/football/players/47315.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "D. Raya",
                "photo": "https://media.api-sports.io/football/players/19465.png",
                "reason": "Shoulder Injury",
                "since": "2026-11-29"
            }
        ],
        "hull-city": [
            {
                "player": "J. Butland",
                "photo": "https://media.api-sports.io/football/players/2930.png",
                "reason": "Arm Injury",
                "since": "2026-10-31"
            },
            {
                "player": "J. Gelhardt",
                "photo": "https://media.api-sports.io/football/players/19569.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "D. Gyabi",
                "photo": "https://media.api-sports.io/football/players/282124.png",
                "reason": "Groin Injury",
                "since": "2026-10-31"
            },
            {
                "player": "M. Jacob",
                "photo": "https://media.api-sports.io/football/players/129713.png",
                "reason": "Hip Injury",
                "since": "2026-08-29"
            },
            {
                "player": "H. Morita",
                "photo": "https://media.api-sports.io/football/players/32960.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "O. Zambrano",
                "photo": "https://media.api-sports.io/football/players/338046.png",
                "reason": "Hamstring Injury",
                "since": "2026-09-05"
            },
            {
                "player": "T. Iroegbunam",
                "photo": "https://media.api-sports.io/football/players/284500.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-02"
            },
            {
                "player": "P. McNair",
                "photo": "https://media.api-sports.io/football/players/19242.png",
                "reason": "Foot Injury",
                "since": "2026-09-05"
            },
            {
                "player": "N. Mendy",
                "photo": "https://media.api-sports.io/football/players/358431.png",
                "reason": "Groin Injury",
                "since": "2026-10-25"
            },
            {
                "player": "M. Cho",
                "photo": "https://media.api-sports.io/football/players/274312.png",
                "reason": "Muscle Injury",
                "since": "2026-10-17"
            },
            {
                "player": "L. Gourna-Douath",
                "photo": "https://media.api-sports.io/football/players/179843.png",
                "reason": "Calf Injury",
                "since": "2026-10-31"
            },
            {
                "player": "M. Crooks",
                "photo": "https://media.api-sports.io/football/players/19666.png",
                "reason": "Yellow Card",
                "since": "2026-11-07"
            },
            {
                "player": "C. Hughes",
                "photo": "https://media.api-sports.io/football/players/331551.png",
                "reason": "Groin Injury",
                "since": "2026-12-26"
            },
            {
                "player": "I. Ansah",
                "photo": "https://media.api-sports.io/football/players/380873.png",
                "reason": "Back Injury",
                "since": "2026-11-29"
            },
            {
                "player": "M. Targett",
                "photo": "https://media.api-sports.io/football/players/18941.png",
                "reason": "Ankle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "E. Matazo",
                "photo": "https://media.api-sports.io/football/players/162991.png",
                "reason": "Knee Injury",
                "since": "2026-12-02"
            },
            {
                "player": "R. Vaz",
                "photo": "https://media.api-sports.io/football/players/435482.png",
                "reason": "Inactive",
                "since": "2026-12-02"
            }
        ],
        "manchester-united": [
            {
                "player": "T. Heaton",
                "photo": "https://media.api-sports.io/football/players/2931.png",
                "reason": "Abdominal strain",
                "since": "2026-10-18"
            },
            {
                "player": "M. Mount",
                "photo": "https://media.api-sports.io/football/players/19220.png",
                "reason": "Foot Injury",
                "since": "2026-08-30"
            },
            {
                "player": "M. de Ligt",
                "photo": "https://media.api-sports.io/football/players/532.png",
                "reason": "Back Injury",
                "since": "2026-10-10"
            },
            {
                "player": "C. Baleba",
                "photo": "https://media.api-sports.io/football/players/356041.png",
                "reason": "Thigh Injury",
                "since": "2026-12-02"
            },
            {
                "player": "A. Diallo",
                "photo": "https://media.api-sports.io/football/players/157997.png",
                "reason": "Injury",
                "since": "2026-11-28"
            },
            {
                "player": "L. Shaw",
                "photo": "https://media.api-sports.io/football/players/891.png",
                "reason": "Muscle Injury",
                "since": "2026-11-22"
            },
            {
                "player": "P. Dorgu",
                "photo": "https://media.api-sports.io/football/players/382452.png",
                "reason": "Hamstring Injury",
                "since": "2026-10-31"
            },
            {
                "player": "N. Mazraoui",
                "photo": "https://media.api-sports.io/football/players/545.png",
                "reason": "Injury",
                "since": "2026-10-10"
            },
            {
                "player": "A. Heaven",
                "photo": "https://media.api-sports.io/football/players/402329.png",
                "reason": "Injury",
                "since": "2026-11-22"
            },
            {
                "player": "K. Mainoo",
                "photo": "https://media.api-sports.io/football/players/284322.png",
                "reason": "Injury",
                "since": "2026-10-25"
            },
            {
                "player": "Lisandro Martínez",
                "photo": "https://media.api-sports.io/football/players/2467.png",
                "reason": "Red Card",
                "since": "2026-11-08"
            },
            {
                "player": "M. Rashford",
                "photo": "https://media.api-sports.io/football/players/909.png",
                "reason": "Hip Injury",
                "since": "2026-12-02"
            },
            {
                "player": "B. Šeško",
                "photo": "https://media.api-sports.io/football/players/115589.png",
                "reason": "Leg Injury",
                "since": "2026-12-05"
            },
            {
                "player": "M. Ugarte",
                "photo": "https://media.api-sports.io/football/players/51494.png",
                "reason": "Knee Injury",
                "since": "2026-12-02"
            },
            {
                "player": "K. Darlow",
                "photo": "https://media.api-sports.io/football/players/18885.png",
                "reason": "Muscle Injury",
                "since": "2026-11-22"
            },
            {
                "player": "S. Lacey",
                "photo": "https://media.api-sports.io/football/players/557462.png",
                "reason": "Injury",
                "since": "2026-11-22"
            },
            {
                "player": "B. Fernandes",
                "photo": "https://media.api-sports.io/football/players/1485.png",
                "reason": "Illness",
                "since": "2026-11-28"
            },
            {
                "player": "H. Maguire",
                "photo": "https://media.api-sports.io/football/players/2935.png",
                "reason": "Yellow Cards",
                "since": "2026-12-02"
            }
        ],
        "nottingham-forest": [
            {
                "player": "R. Yates",
                "photo": "https://media.api-sports.io/football/players/19305.png",
                "reason": "Injury",
                "since": "2026-08-22"
            },
            {
                "player": "I. Sangare",
                "photo": "https://media.api-sports.io/football/players/22149.png",
                "reason": "Calf Injury",
                "since": "2026-08-29"
            },
            {
                "player": "N. Milenkovic",
                "photo": "https://media.api-sports.io/football/players/2817.png",
                "reason": "Knee Injury",
                "since": "2026-10-11"
            },
            {
                "player": "Igor Jesus",
                "photo": "https://media.api-sports.io/football/players/9366.png",
                "reason": "Calf Injury",
                "since": "2026-10-31"
            },
            {
                "player": "M. Gibbs-White",
                "photo": "https://media.api-sports.io/football/players/18746.png",
                "reason": "Injury",
                "since": "2026-10-18"
            },
            {
                "player": "N. Dominguez",
                "photo": "https://media.api-sports.io/football/players/6056.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "N. Savona",
                "photo": "https://media.api-sports.io/football/players/181806.png",
                "reason": "Jumpers Knee",
                "since": "2027-05-30"
            },
            {
                "player": "C. Hudson-Odoi",
                "photo": "https://media.api-sports.io/football/players/2298.png",
                "reason": "Injury",
                "since": "2026-11-21"
            },
            {
                "player": "X. Schlager",
                "photo": "https://media.api-sports.io/football/players/1095.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "N. Williams",
                "photo": "https://media.api-sports.io/football/players/138780.png",
                "reason": "Ankle Injury",
                "since": "2026-11-21"
            }
        ],
        "leeds": [
            {
                "player": "W. Gnonto",
                "photo": "https://media.api-sports.io/football/players/162128.png",
                "reason": "Hamstring Injury",
                "since": "2026-08-22"
            },
            {
                "player": "G. Gudmundsson",
                "photo": "https://media.api-sports.io/football/players/47969.png",
                "reason": "Hamstring Injury",
                "since": "2026-08-22"
            },
            {
                "player": "M. Joseph",
                "photo": "https://media.api-sports.io/football/players/313059.png",
                "reason": "Knee Injury",
                "since": "2026-12-02"
            },
            {
                "player": "I. Gruev",
                "photo": "https://media.api-sports.io/football/players/129142.png",
                "reason": "Knee Injury",
                "since": "2026-09-05"
            },
            {
                "player": "J. Rodon",
                "photo": "https://media.api-sports.io/football/players/19321.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "H. Wilson",
                "photo": "https://media.api-sports.io/football/players/19221.png",
                "reason": "Muscle Injury",
                "since": "2026-09-20"
            },
            {
                "player": "D. James",
                "photo": "https://media.api-sports.io/football/players/19329.png",
                "reason": "Back Injury",
                "since": "2026-10-25"
            },
            {
                "player": "N. Elvedi",
                "photo": "https://media.api-sports.io/football/players/2803.png",
                "reason": "Illness",
                "since": "2026-10-25"
            },
            {
                "player": "A. Stach",
                "photo": "https://media.api-sports.io/football/players/177665.png",
                "reason": "Foot Injury",
                "since": "2026-11-07"
            },
            {
                "player": "J. Bogle",
                "photo": "https://media.api-sports.io/football/players/19201.png",
                "reason": "Yellow Cards",
                "since": "2026-12-02"
            }
        ],
        "newcastle": [
            {
                "player": "Joelinton",
                "photo": "https://media.api-sports.io/football/players/723.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "V. Livramento",
                "photo": "https://media.api-sports.io/football/players/158694.png",
                "reason": "Knee Injury",
                "since": "2026-11-02"
            },
            {
                "player": "D. Burn",
                "photo": "https://media.api-sports.io/football/players/18961.png",
                "reason": "Ankle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "W. Osula",
                "photo": "https://media.api-sports.io/football/players/315237.png",
                "reason": "Foot Injury",
                "since": "2026-09-19"
            },
            {
                "player": "A. Elanga",
                "photo": "https://media.api-sports.io/football/players/153430.png",
                "reason": "Knee Injury",
                "since": "2026-10-17"
            },
            {
                "player": "E. Jaouen",
                "photo": "https://media.api-sports.io/football/players/329640.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "A. Dedic",
                "photo": "https://media.api-sports.io/football/players/7318.png",
                "reason": "Muscle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "Nico",
                "photo": "https://media.api-sports.io/football/players/161933.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "M. Fernandez-Pardo",
                "photo": "https://media.api-sports.io/football/players/340077.png",
                "reason": "Illness",
                "since": "2026-11-02"
            },
            {
                "player": "L. Miley",
                "photo": "https://media.api-sports.io/football/players/328105.png",
                "reason": "Muscle Injury",
                "since": "2026-11-02"
            },
            {
                "player": "J. Ramsey",
                "photo": "https://media.api-sports.io/football/players/19192.png",
                "reason": "Red Card",
                "since": "2026-11-07"
            },
            {
                "player": "J. Willock",
                "photo": "https://media.api-sports.io/football/players/1463.png",
                "reason": "Injury",
                "since": "2026-12-02"
            }
        ],
        "liverpool": [
            {
                "player": "J. Gomez",
                "photo": "https://media.api-sports.io/football/players/284.png",
                "reason": "Muscle Injury",
                "since": "2026-09-12"
            },
            {
                "player": "S. Bajcetic",
                "photo": "https://media.api-sports.io/football/players/310187.png",
                "reason": "Hamstring Injury",
                "since": "2026-08-29"
            },
            {
                "player": "F. Chiesa",
                "photo": "https://media.api-sports.io/football/players/30410.png",
                "reason": "Back Injury",
                "since": "2026-09-20"
            },
            {
                "player": "C. Gakpo",
                "photo": "https://media.api-sports.io/football/players/247.png",
                "reason": "Calf Injury",
                "since": "2026-12-02"
            },
            {
                "player": "A. Isak",
                "photo": "https://media.api-sports.io/football/players/2864.png",
                "reason": "Thigh Injury",
                "since": "2026-10-11"
            },
            {
                "player": "D. Szoboszlai",
                "photo": "https://media.api-sports.io/football/players/1096.png",
                "reason": "Muscle Injury",
                "since": "2026-10-25"
            },
            {
                "player": "R. Gravenberch",
                "photo": "https://media.api-sports.io/football/players/542.png",
                "reason": "Heel Injury",
                "since": "2026-12-02"
            },
            {
                "player": "V. Munoz",
                "photo": "https://media.api-sports.io/football/players/338751.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "H. Ekitike",
                "photo": "https://media.api-sports.io/football/players/174565.png",
                "reason": "Achilles Tendon Injury",
                "since": "2026-12-02"
            },
            {
                "player": "A. Nallo",
                "photo": "https://media.api-sports.io/football/players/407032.png",
                "reason": "Leg Injury",
                "since": "2026-12-02"
            },
            {
                "player": "J. Frimpong",
                "photo": "https://media.api-sports.io/football/players/152654.png",
                "reason": "Muscle Bruise",
                "since": "2026-11-08"
            },
            {
                "player": "G. Leoni",
                "photo": "https://media.api-sports.io/football/players/409047.png",
                "reason": "Jumpers Knee",
                "since": "2027-05-30"
            },
            {
                "player": "C. Bradley",
                "photo": "https://media.api-sports.io/football/players/180317.png",
                "reason": "Jumpers Knee",
                "since": "2027-05-30"
            }
        ],
        "brighton": [
            {
                "player": "Y. Minteh",
                "photo": "https://media.api-sports.io/football/players/383685.png",
                "reason": "Leg Injury",
                "since": "2026-10-25"
            },
            {
                "player": "M. O'Riley",
                "photo": "https://media.api-sports.io/football/players/19030.png",
                "reason": "Ankle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "J. Hinshelwood",
                "photo": "https://media.api-sports.io/football/players/305730.png",
                "reason": "Ankle Injury",
                "since": "2026-10-10"
            },
            {
                "player": "M. Orozco",
                "photo": "https://media.api-sports.io/football/players/528054.png",
                "reason": "Injury",
                "since": "2026-08-30"
            },
            {
                "player": "G. Rutter",
                "photo": "https://media.api-sports.io/football/players/90590.png",
                "reason": "Injury",
                "since": "2026-09-05"
            },
            {
                "player": "M. Svoboda",
                "photo": "https://media.api-sports.io/football/players/7090.png",
                "reason": "Injury",
                "since": "2026-09-13"
            },
            {
                "player": "M. Wieffer",
                "photo": "https://media.api-sports.io/football/players/92993.png",
                "reason": "Injury",
                "since": "2026-12-02"
            },
            {
                "player": "F. Kadioglu",
                "photo": "https://media.api-sports.io/football/players/1361.png",
                "reason": "Hip Injury",
                "since": "2026-10-31"
            },
            {
                "player": "K. Mitoma",
                "photo": "https://media.api-sports.io/football/players/106835.png",
                "reason": "Hamstring Injury",
                "since": "2027-02-06"
            },
            {
                "player": "Z. Yohanna",
                "photo": "https://media.api-sports.io/football/players/524411.png",
                "reason": "Wound",
                "since": "2026-12-13"
            },
            {
                "player": "P. Struijk",
                "photo": "https://media.api-sports.io/football/players/64003.png",
                "reason": "Rest",
                "since": "2026-11-08"
            },
            {
                "player": "O. Azeez",
                "photo": "https://media.api-sports.io/football/players/282637.png",
                "reason": "Abdominal Strain",
                "since": "2026-12-26"
            },
            {
                "player": "E. Ferguson",
                "photo": "https://media.api-sports.io/football/players/129643.png",
                "reason": "Sprained Ankle",
                "since": "2027-05-23"
            },
            {
                "player": "S. Tzimas",
                "photo": "https://media.api-sports.io/football/players/343311.png",
                "reason": "Jumpers Knee",
                "since": "2027-05-30"
            },
            {
                "player": "Costinha",
                "photo": "https://media.api-sports.io/football/players/204037.png",
                "reason": "Red Card",
                "since": "2026-11-29"
            },
            {
                "player": "M. Yalcouye",
                "photo": "https://media.api-sports.io/football/players/410125.png",
                "reason": "Knee Injury",
                "since": "2026-12-02"
            },
            {
                "player": "O. Boscagli",
                "photo": "https://media.api-sports.io/football/players/22160.png",
                "reason": "Yellow Cards",
                "since": "2026-12-02"
            },
            {
                "player": "L. Vuskovic",
                "photo": "https://media.api-sports.io/football/players/387521.png",
                "reason": "Injury",
                "since": "2026-12-02"
            }
        ],
        "aston-villa": [
            {
                "player": "T. Abraham",
                "photo": "https://media.api-sports.io/football/players/19194.png",
                "reason": "Injury",
                "since": "2026-08-23"
            },
            {
                "player": "L. Bailey",
                "photo": "https://media.api-sports.io/football/players/983.png",
                "reason": "Muscle Injury",
                "since": "2026-08-31"
            },
            {
                "player": "B. Madjo",
                "photo": "https://media.api-sports.io/football/players/514519.png",
                "reason": "Ankle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "J. Manzambi",
                "photo": "https://media.api-sports.io/football/players/406244.png",
                "reason": "Knee Injury",
                "since": "2026-09-05"
            },
            {
                "player": "O. Watkins",
                "photo": "https://media.api-sports.io/football/players/19366.png",
                "reason": "Inactive",
                "since": "2026-08-23"
            },
            {
                "player": "Joao Gomes",
                "photo": "https://media.api-sports.io/football/players/195103.png",
                "reason": "Red Card",
                "since": "2026-09-12"
            },
            {
                "player": "L. Goretzka",
                "photo": "https://media.api-sports.io/football/players/511.png",
                "reason": "Knee Injury",
                "since": "2026-10-10"
            },
            {
                "player": "Alysson",
                "photo": "https://media.api-sports.io/football/players/464004.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "M. Bizot",
                "photo": "https://media.api-sports.io/football/players/36878.png",
                "reason": "Back Injury",
                "since": "2026-09-19"
            },
            {
                "player": "I. Maatsen",
                "photo": "https://media.api-sports.io/football/players/138816.png",
                "reason": "Ankle Injury",
                "since": "2026-10-17"
            },
            {
                "player": "P. Torres",
                "photo": "https://media.api-sports.io/football/players/46815.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "M. Cisse",
                "photo": "https://media.api-sports.io/football/players/478441.png",
                "reason": "Hip Injury",
                "since": "2026-10-24"
            },
            {
                "player": "G. Hemmings",
                "photo": "https://media.api-sports.io/football/players/364566.png",
                "reason": "Knee Injury",
                "since": "2026-10-17"
            },
            {
                "player": "A. Wan-Bissaka",
                "photo": "https://media.api-sports.io/football/players/18846.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "M. Cash",
                "photo": "https://media.api-sports.io/football/players/19298.png",
                "reason": "Concussion",
                "since": "2026-11-21"
            },
            {
                "player": "A. Onana",
                "photo": "https://media.api-sports.io/football/players/162714.png",
                "reason": "Jumpers Knee",
                "since": "2027-02-10"
            },
            {
                "player": "M. Ruggeri",
                "photo": "https://media.api-sports.io/football/players/162012.png",
                "reason": "Muscle Bruise",
                "since": "2026-12-05"
            }
        ],
        "chelsea": [
            {
                "player": "E. Martinez",
                "photo": "https://media.api-sports.io/football/players/19599.png",
                "reason": "Broken jawbone",
                "since": "2026-10-31"
            },
            {
                "player": "A. Anselmino",
                "photo": "https://media.api-sports.io/football/players/422780.png",
                "reason": "Injury",
                "since": "2026-10-31"
            },
            {
                "player": "M. Caicedo",
                "photo": "https://media.api-sports.io/football/players/116117.png",
                "reason": "Calf Injury",
                "since": "2026-09-18"
            },
            {
                "player": "E. Emegha",
                "photo": "https://media.api-sports.io/football/players/203762.png",
                "reason": "Muscle Injury",
                "since": "2026-10-24"
            },
            {
                "player": "W. Fofana",
                "photo": "https://media.api-sports.io/football/players/22094.png",
                "reason": "Red Card",
                "since": "2026-08-24"
            },
            {
                "player": "J. Henderson",
                "photo": "https://media.api-sports.io/football/players/292.png",
                "reason": "Wrist Injury",
                "since": "2026-09-12"
            },
            {
                "player": "M. Sarr",
                "photo": "https://media.api-sports.io/football/players/276184.png",
                "reason": "Transfer negotiations",
                "since": "2026-08-24"
            },
            {
                "player": "E. Fernandez",
                "photo": "https://media.api-sports.io/football/players/5996.png",
                "reason": "Coach's decision",
                "since": "2026-08-30"
            },
            {
                "player": "M. Palestra",
                "photo": "https://media.api-sports.io/football/players/383018.png",
                "reason": "Thigh Injury",
                "since": "2026-09-18"
            },
            {
                "player": "Joao Pedro",
                "photo": "https://media.api-sports.io/football/players/10329.png",
                "reason": "Thigh Injury",
                "since": "2026-12-02"
            },
            {
                "player": "P. Chavarria",
                "photo": "https://media.api-sports.io/football/players/181734.png",
                "reason": "Injury",
                "since": "2026-10-24"
            },
            {
                "player": "J. Hato",
                "photo": "https://media.api-sports.io/football/players/341642.png",
                "reason": "Back Injury",
                "since": "2026-12-02"
            },
            {
                "player": "M. Lacroix",
                "photo": "https://media.api-sports.io/football/players/20995.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "R. James",
                "photo": "https://media.api-sports.io/football/players/19545.png",
                "reason": "Knee Injury",
                "since": "2026-12-02"
            },
            {
                "player": "J. Gittens",
                "photo": "https://media.api-sports.io/football/players/286894.png",
                "reason": "Ankle Injury",
                "since": "2026-12-02"
            }
        ],
        "manchester-city": [
            {
                "player": "J. Doku",
                "photo": "https://media.api-sports.io/football/players/1422.png",
                "reason": "Calf Injury",
                "since": "2026-09-13"
            },
            {
                "player": "M. Nunes",
                "photo": "https://media.api-sports.io/football/players/41621.png",
                "reason": "Injury",
                "since": "2026-11-21"
            },
            {
                "player": "P. Foden",
                "photo": "https://media.api-sports.io/football/players/631.png",
                "reason": "Red Card",
                "since": "2026-10-11"
            },
            {
                "player": "A. Semenyo",
                "photo": "https://media.api-sports.io/football/players/19281.png",
                "reason": "Knee Injury",
                "since": "2026-12-02"
            },
            {
                "player": "A. Khusanov",
                "photo": "https://media.api-sports.io/football/players/360114.png",
                "reason": "Knock",
                "since": "2026-11-21"
            }
        ],
        "tottenham": [
            {
                "player": "Savio",
                "photo": "https://media.api-sports.io/football/players/266657.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "M. Kudus",
                "photo": "https://media.api-sports.io/football/players/15911.png",
                "reason": "Muscle Injury",
                "since": "2026-08-22"
            },
            {
                "player": "D. Kulusevski",
                "photo": "https://media.api-sports.io/football/players/30435.png",
                "reason": "Knee Injury",
                "since": "2026-10-10"
            },
            {
                "player": "P. Porro",
                "photo": "https://media.api-sports.io/football/players/47519.png",
                "reason": "Muscle Injury",
                "since": "2026-10-19"
            },
            {
                "player": "M. van de Ven",
                "photo": "https://media.api-sports.io/football/players/152849.png",
                "reason": "Injury",
                "since": "2026-08-22"
            },
            {
                "player": "J. Maddison",
                "photo": "https://media.api-sports.io/football/players/18784.png",
                "reason": "Knock",
                "since": "2026-09-05"
            },
            {
                "player": "Richarlison",
                "photo": "https://media.api-sports.io/football/players/2413.png",
                "reason": "Inactive",
                "since": "2026-09-19"
            },
            {
                "player": "R. Bentancur",
                "photo": "https://media.api-sports.io/football/players/863.png",
                "reason": "Red Card",
                "since": "2026-10-31"
            },
            {
                "player": "D. Udogie",
                "photo": "https://media.api-sports.io/football/players/204039.png",
                "reason": "Knee Injury",
                "since": "2026-10-24"
            },
            {
                "player": "T. Adarabioyo",
                "photo": "https://media.api-sports.io/football/players/19145.png",
                "reason": "Calf Injury",
                "since": "2026-11-29"
            },
            {
                "player": "X. Simons",
                "photo": "https://media.api-sports.io/football/players/162016.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "L. Bergvall",
                "photo": "https://media.api-sports.io/football/players/347316.png",
                "reason": "Illness",
                "since": "2026-11-29"
            },
            {
                "player": "W. Odobert",
                "photo": "https://media.api-sports.io/football/players/336564.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "M. Mudryk",
                "photo": "https://media.api-sports.io/football/players/63577.png",
                "reason": "Ankle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "M. Tel",
                "photo": "https://media.api-sports.io/football/players/270510.png",
                "reason": "Achilles Tendon Injury",
                "since": "2026-11-29"
            },
            {
                "player": "M. Dubravka",
                "photo": "https://media.api-sports.io/football/players/18886.png",
                "reason": "Knee Injury",
                "since": "2026-11-21"
            }
        ],
        "bournemouth": [
            {
                "player": "A. Adli",
                "photo": "https://media.api-sports.io/football/players/129682.png",
                "reason": "Calf Injury",
                "since": "2026-10-10"
            },
            {
                "player": "R. Christie",
                "photo": "https://media.api-sports.io/football/players/1125.png",
                "reason": "Red Card",
                "since": "2026-08-23"
            },
            {
                "player": "E. J. Kroupi",
                "photo": "https://media.api-sports.io/football/players/368030.png",
                "reason": "Illness",
                "since": "2026-11-29"
            },
            {
                "player": "V. Milosavljevic",
                "photo": "https://media.api-sports.io/football/players/412719.png",
                "reason": "Lacking Match Fitness",
                "since": "2026-10-25"
            },
            {
                "player": "J. Soler",
                "photo": "https://media.api-sports.io/football/players/363333.png",
                "reason": "Lacking Match Fitness",
                "since": "2026-08-23"
            },
            {
                "player": "J. Kluivert",
                "photo": "https://media.api-sports.io/football/players/792.png",
                "reason": "Red Card",
                "since": "2026-12-02"
            },
            {
                "player": "A. Scott",
                "photo": "https://media.api-sports.io/football/players/304853.png",
                "reason": "Thigh Injury",
                "since": "2026-10-31"
            },
            {
                "player": "J. Araujo",
                "photo": "https://media.api-sports.io/football/players/51051.png",
                "reason": "Thigh Problems",
                "since": "2026-12-30"
            },
            {
                "player": "J. Sanchez",
                "photo": "https://media.api-sports.io/football/players/182772.png",
                "reason": "Ankle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "A. Toth",
                "photo": "https://media.api-sports.io/football/players/361485.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "B. Gannon-Doak",
                "photo": "https://media.api-sports.io/football/players/343576.png",
                "reason": "Illness",
                "since": "2026-11-29"
            }
        ],
        "brentford": [
            {
                "player": "A. Milambo",
                "photo": "https://media.api-sports.io/football/players/319517.png",
                "reason": "Contusion",
                "since": "2026-11-08"
            },
            {
                "player": "S. van den Berg",
                "photo": "https://media.api-sports.io/football/players/36922.png",
                "reason": "Injury",
                "since": "2026-09-18"
            },
            {
                "player": "M. Jensen",
                "photo": "https://media.api-sports.io/football/players/47438.png",
                "reason": "Muscle Injury",
                "since": "2026-09-18"
            },
            {
                "player": "N. Collins",
                "photo": "https://media.api-sports.io/football/players/19495.png",
                "reason": "Knee Injury",
                "since": "2026-12-02"
            },
            {
                "player": "M. Damsgaard",
                "photo": "https://media.api-sports.io/football/players/15908.png",
                "reason": "Ankle Injury",
                "since": "2026-10-10"
            },
            {
                "player": "J. Schuster",
                "photo": "https://media.api-sports.io/football/players/441271.png",
                "reason": "Ankle Injury",
                "since": "2026-10-17"
            },
            {
                "player": "Y. Yarmolyuk",
                "photo": "https://media.api-sports.io/football/players/263538.png",
                "reason": "Red Card",
                "since": "2026-10-31"
            },
            {
                "player": "V. Janelt",
                "photo": "https://media.api-sports.io/football/players/25073.png",
                "reason": "Red Card",
                "since": "2026-10-25"
            },
            {
                "player": "F. Carvalho",
                "photo": "https://media.api-sports.io/football/players/153066.png",
                "reason": "Muscle Injury",
                "since": "2026-11-23"
            },
            {
                "player": "R. Henry",
                "photo": "https://media.api-sports.io/football/players/19346.png",
                "reason": "Hip Injury",
                "since": "2026-12-02"
            },
            {
                "player": "K. Furo",
                "photo": "https://media.api-sports.io/football/players/393193.png",
                "reason": "Surgery",
                "since": "2026-12-02"
            },
            {
                "player": "J. Dasilva",
                "photo": "https://media.api-sports.io/football/players/19362.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "A. Hickey",
                "photo": "https://media.api-sports.io/football/players/44871.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-02"
            },
            {
                "player": "I. Thiago",
                "photo": "https://media.api-sports.io/football/players/196156.png",
                "reason": "Red Card",
                "since": "2026-12-02"
            },
            {
                "player": "C. Wilson",
                "photo": "https://media.api-sports.io/football/players/2939.png",
                "reason": "Foot Injury",
                "since": "2026-12-02"
            }
        ],
        "juventus": [
            {
                "player": "P. M. Sarr",
                "photo": "https://media.api-sports.io/football/players/237129.png",
                "reason": "Muscle Injury",
                "since": "2026-09-06"
            },
            {
                "player": "M. Di Gregorio",
                "photo": "https://media.api-sports.io/football/players/30670.png",
                "reason": "Transfer negotiations",
                "since": "2026-08-23"
            },
            {
                "player": "J. Ekhator",
                "photo": "https://media.api-sports.io/football/players/451504.png",
                "reason": "Muscle Injury",
                "since": "2026-10-28"
            },
            {
                "player": "F. Gatti",
                "photo": "https://media.api-sports.io/football/players/268341.png",
                "reason": "Injury",
                "since": "2026-08-23"
            },
            {
                "player": "W. McKennie",
                "photo": "https://media.api-sports.io/football/players/415.png",
                "reason": "Muscle Injury",
                "since": "2026-09-13"
            },
            {
                "player": "E. Zhegrova",
                "photo": "https://media.api-sports.io/football/players/48392.png",
                "reason": "Muscle Injury",
                "since": "2026-08-29"
            },
            {
                "player": "A. Cambiaso",
                "photo": "https://media.api-sports.io/football/players/127011.png",
                "reason": "Ankle Injury",
                "since": "2026-09-20"
            },
            {
                "player": "A. Milik",
                "photo": "https://media.api-sports.io/football/players/333.png",
                "reason": "Inactive",
                "since": "2026-11-29"
            },
            {
                "player": "K. Yildiz",
                "photo": "https://media.api-sports.io/football/players/339883.png",
                "reason": "Foot Injury",
                "since": "2026-11-29"
            },
            {
                "player": "J. Cabal",
                "photo": "https://media.api-sports.io/football/players/125674.png",
                "reason": "Thigh Injury",
                "since": "2026-09-20"
            },
            {
                "player": "K. Thuram",
                "photo": "https://media.api-sports.io/football/players/116.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "M. Locatelli",
                "photo": "https://media.api-sports.io/football/players/30533.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "J. Boga",
                "photo": "https://media.api-sports.io/football/players/30531.png",
                "reason": "Muscle Injury",
                "since": "2026-10-11"
            },
            {
                "player": "K. Grabara",
                "photo": "https://media.api-sports.io/football/players/15573.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "Z. Celik",
                "photo": "https://media.api-sports.io/football/players/22222.png",
                "reason": "Muscle Injury",
                "since": "2026-11-01"
            },
            {
                "player": "F. Conceicao",
                "photo": "https://media.api-sports.io/football/players/161585.png",
                "reason": "Shoulder Injury",
                "since": "2026-11-01"
            },
            {
                "player": "N. Gonzalez",
                "photo": "https://media.api-sports.io/football/players/26315.png",
                "reason": "Calf Injury",
                "since": "2026-11-29"
            },
            {
                "player": "P. Kalulu",
                "photo": "https://media.api-sports.io/football/players/162188.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-22"
            }
        ],
        "everton": [
            {
                "player": "C. Norgaard",
                "photo": "https://media.api-sports.io/football/players/30407.png",
                "reason": "Groin Injury",
                "since": "2026-09-19"
            },
            {
                "player": "M. Rohl",
                "photo": "https://media.api-sports.io/football/players/202854.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "V. Mykolenko",
                "photo": "https://media.api-sports.io/football/players/2165.png",
                "reason": "Knock",
                "since": "2026-10-11"
            },
            {
                "player": "T. George",
                "photo": "https://media.api-sports.io/football/players/334037.png",
                "reason": "Injury",
                "since": "2026-11-06"
            },
            {
                "player": "J. Grealish",
                "photo": "https://media.api-sports.io/football/players/19187.png",
                "reason": "Rest",
                "since": "2026-11-06"
            },
            {
                "player": "J. Tarkowski",
                "photo": "https://media.api-sports.io/football/players/2936.png",
                "reason": "Red Card",
                "since": "2026-11-29"
            }
        ],
        "ipswich": [
            {
                "player": "A. Matusiwa",
                "photo": "https://media.api-sports.io/football/players/37236.png",
                "reason": "Muscle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "J. Taylor",
                "photo": "https://media.api-sports.io/football/players/18397.png",
                "reason": "Knee Injury",
                "since": "2026-10-31"
            },
            {
                "player": "Florentino",
                "photo": "https://media.api-sports.io/football/players/575.png",
                "reason": "Inactive",
                "since": "2026-08-30"
            },
            {
                "player": "J. Philogene",
                "photo": "https://media.api-sports.io/football/players/138931.png",
                "reason": "Ankle Injury",
                "since": "2026-09-04"
            },
            {
                "player": "I. Fatawu",
                "photo": "https://media.api-sports.io/football/players/303467.png",
                "reason": "Red Card",
                "since": "2026-10-10"
            },
            {
                "player": "S. Lukic",
                "photo": "https://media.api-sports.io/football/players/2823.png",
                "reason": "Groin Injury",
                "since": "2026-10-31"
            }
        ],
        "sunderland": [
            {
                "player": "S. Adingra",
                "photo": "https://media.api-sports.io/football/players/301771.png",
                "reason": "Foot Injury",
                "since": "2026-08-30"
            },
            {
                "player": "D. Methalie",
                "photo": "https://media.api-sports.io/football/players/452697.png",
                "reason": "Illness",
                "since": "2026-11-29"
            },
            {
                "player": "H. Diarra",
                "photo": "https://media.api-sports.io/football/players/327631.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "R. Mandava",
                "photo": "https://media.api-sports.io/football/players/22225.png",
                "reason": "Red Card",
                "since": "2026-09-20"
            },
            {
                "player": "B. Brobbey",
                "photo": "https://media.api-sports.io/football/players/38750.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "W. Isidor",
                "photo": "https://media.api-sports.io/football/players/84087.png",
                "reason": "Injury",
                "since": "2026-10-25"
            },
            {
                "player": "T. Meunier",
                "photo": "https://media.api-sports.io/football/players/264.png",
                "reason": "Red Card",
                "since": "2026-12-02"
            },
            {
                "player": "N. Mukiele",
                "photo": "https://media.api-sports.io/football/players/1146.png",
                "reason": "Face Injury",
                "since": "2026-10-31"
            },
            {
                "player": "K. Danso",
                "photo": "https://media.api-sports.io/football/players/25287.png",
                "reason": "Loan Agreement",
                "since": "2026-11-29"
            },
            {
                "player": "O. Alderete",
                "photo": "https://media.api-sports.io/football/players/6168.png",
                "reason": "Red Card",
                "since": "2026-11-08"
            },
            {
                "player": "D. Ballard",
                "photo": "https://media.api-sports.io/football/players/55904.png",
                "reason": "Muscle Bruise",
                "since": "2026-12-06"
            },
            {
                "player": "R. Mundle",
                "photo": "https://media.api-sports.io/football/players/284414.png",
                "reason": "Jumpers Knee",
                "since": "2026-12-20"
            },
            {
                "player": "G. Xhaka",
                "photo": "https://media.api-sports.io/football/players/1464.png",
                "reason": "Calf Injury",
                "since": "2026-12-02"
            },
            {
                "player": "E. Le Fee",
                "photo": "https://media.api-sports.io/football/players/20638.png",
                "reason": "Injury",
                "since": "2026-12-02"
            }
        ],
        "fulham": [
            {
                "player": "J. Andersen",
                "photo": "https://media.api-sports.io/football/players/2729.png",
                "reason": "Inactive",
                "since": "2026-11-29"
            },
            {
                "player": "T. Cairney",
                "photo": "https://media.api-sports.io/football/players/19025.png",
                "reason": "Jumpers Knee",
                "since": "2026-11-07"
            },
            {
                "player": "L. De Fougerolles",
                "photo": "https://media.api-sports.io/football/players/327738.png",
                "reason": "Injury",
                "since": "2026-09-05"
            },
            {
                "player": "K. Tete",
                "photo": "https://media.api-sports.io/football/players/657.png",
                "reason": "Concussion",
                "since": "2026-09-20"
            },
            {
                "player": "A. Robinson",
                "photo": "https://media.api-sports.io/football/players/19549.png",
                "reason": "Ankle Injury",
                "since": "2026-10-10"
            },
            {
                "player": "H. Larsson",
                "photo": "https://media.api-sports.io/football/players/335094.png",
                "reason": "Groin Injury",
                "since": "2026-10-17"
            },
            {
                "player": "R. Sessegnon",
                "photo": "https://media.api-sports.io/football/players/19032.png",
                "reason": "Red Card",
                "since": "2026-10-31"
            },
            {
                "player": "B. Lecomte",
                "photo": "https://media.api-sports.io/football/players/21566.png",
                "reason": "Achilles Tendon Injury",
                "since": "2026-11-29"
            },
            {
                "player": "E. Smith Rowe",
                "photo": "https://media.api-sports.io/football/players/1161.png",
                "reason": "Injury",
                "since": "2026-11-29"
            },
            {
                "player": "O. Bobb",
                "photo": "https://media.api-sports.io/football/players/278133.png",
                "reason": "Injury",
                "since": "2026-11-29"
            }
        ],
        "crystal-palace": [
            {
                "player": "I. Sarr",
                "photo": "https://media.api-sports.io/football/players/2218.png",
                "reason": "Groin Injury",
                "since": "2026-12-02"
            },
            {
                "player": "E. Nketiah",
                "photo": "https://media.api-sports.io/football/players/1468.png",
                "reason": "Injury",
                "since": "2026-09-12"
            },
            {
                "player": "A. Disasi",
                "photo": "https://media.api-sports.io/football/players/21998.png",
                "reason": "Red Card",
                "since": "2026-10-18"
            },
            {
                "player": "D. Henderson",
                "photo": "https://media.api-sports.io/football/players/19088.png",
                "reason": "Foot Injury",
                "since": "2026-10-25"
            },
            {
                "player": "B. Chilwell",
                "photo": "https://media.api-sports.io/football/players/2933.png",
                "reason": "Injury",
                "since": "2026-10-18"
            },
            {
                "player": "J. Larsen",
                "photo": "https://media.api-sports.io/football/players/2032.png",
                "reason": "Ankle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "Q. Timber",
                "photo": "https://media.api-sports.io/football/players/38747.png",
                "reason": "Hamstring Injury",
                "since": "2026-10-31"
            },
            {
                "player": "J. Mateta",
                "photo": "https://media.api-sports.io/football/players/25927.png",
                "reason": "Red Card",
                "since": "2026-11-29"
            },
            {
                "player": "T. Tomiyasu",
                "photo": "https://media.api-sports.io/football/players/2597.png",
                "reason": "Calf Injury",
                "since": "2026-12-13"
            },
            {
                "player": "C. Riad",
                "photo": "https://media.api-sports.io/football/players/278898.png",
                "reason": "Jumpers Knee",
                "since": "2026-12-27"
            },
            {
                "player": "Y. Pino",
                "photo": "https://media.api-sports.io/football/players/184226.png",
                "reason": "Yellow Cards",
                "since": "2026-11-29"
            }
        ],
        "coventry": [
            {
                "player": "K. Kesler-Hayden",
                "photo": "https://media.api-sports.io/football/players/298128.png",
                "reason": "Muscle Injury",
                "since": "2026-10-12"
            },
            {
                "player": "Y. Gboho",
                "photo": "https://media.api-sports.io/football/players/84128.png",
                "reason": "Transfer negotiations",
                "since": "2026-09-05"
            },
            {
                "player": "S. Mfuni",
                "photo": "https://media.api-sports.io/football/players/382358.png",
                "reason": "Loan agreement",
                "since": "2026-09-05"
            },
            {
                "player": "T. Awoniyi",
                "photo": "https://media.api-sports.io/football/players/8598.png",
                "reason": "Ankle Injury",
                "since": "2026-12-01"
            },
            {
                "player": "A. Amenda",
                "photo": "https://media.api-sports.io/football/players/162414.png",
                "reason": "Calf Injury",
                "since": "2026-12-01"
            },
            {
                "player": "F. Onyeka",
                "photo": "https://media.api-sports.io/football/players/15799.png",
                "reason": "Groin Injury",
                "since": "2026-11-06"
            },
            {
                "player": "B. Thomas",
                "photo": "https://media.api-sports.io/football/players/264437.png",
                "reason": "Calf Injury",
                "since": "2026-11-21"
            },
            {
                "player": "J. Eccles",
                "photo": "https://media.api-sports.io/football/players/19984.png",
                "reason": "Ankle Injury",
                "since": "2026-12-01"
            },
            {
                "player": "L. Woolfenden",
                "photo": "https://media.api-sports.io/football/players/17714.png",
                "reason": "Knee Injury",
                "since": "2026-12-01"
            },
            {
                "player": "H. Wright",
                "photo": "https://media.api-sports.io/football/players/427.png",
                "reason": "Muscle Bruise",
                "since": "2026-12-13"
            },
            {
                "player": "E. Mason-Clark",
                "photo": "https://media.api-sports.io/football/players/18404.png",
                "reason": "Knee Injury",
                "since": "2026-11-21"
            },
            {
                "player": "C. Yirenkyi",
                "photo": "https://media.api-sports.io/football/players/475575.png",
                "reason": "Injury",
                "since": "2026-12-01"
            }
        ],
        "valencia": [
            {
                "player": "H. Elliott",
                "photo": "https://media.api-sports.io/football/players/19035.png",
                "reason": "Red Card",
                "since": "2026-11-01"
            },
            {
                "player": "S. Canos",
                "photo": "https://media.api-sports.io/football/players/19352.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "J. Copete",
                "photo": "https://media.api-sports.io/football/players/181582.png",
                "reason": "Coach's decision",
                "since": "2026-11-01"
            },
            {
                "player": "D. Foulquier",
                "photo": "https://media.api-sports.io/football/players/47251.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "D. Lopez",
                "photo": "https://media.api-sports.io/football/players/162127.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "A. Mari",
                "photo": "https://media.api-sports.io/football/players/288074.png",
                "reason": "Leg Injury",
                "since": "2026-08-25"
            },
            {
                "player": "L. Rioja",
                "photo": "https://media.api-sports.io/football/players/46933.png",
                "reason": "Heel Injury",
                "since": "2026-10-11"
            },
            {
                "player": "J. De Haas",
                "photo": "https://media.api-sports.io/football/players/36884.png",
                "reason": "Ankle Injury",
                "since": "2026-09-06"
            },
            {
                "player": "P. Maffeo",
                "photo": "https://media.api-sports.io/football/players/26302.png",
                "reason": "Muscle Injury",
                "since": "2026-08-30"
            },
            {
                "player": "G. Rodriguez",
                "photo": "https://media.api-sports.io/football/players/2476.png",
                "reason": "Muscle Injury",
                "since": "2026-09-11"
            },
            {
                "player": "U. Sadiq",
                "photo": "https://media.api-sports.io/football/players/31406.png",
                "reason": "Muscle Injury",
                "since": "2026-10-24"
            },
            {
                "player": "M. Diakhaby",
                "photo": "https://media.api-sports.io/football/players/916.png",
                "reason": "Muscle Injury",
                "since": "2026-09-20"
            },
            {
                "player": "C. Tarrega",
                "photo": "https://media.api-sports.io/football/players/333672.png",
                "reason": "Hamstring Injury",
                "since": "2026-09-20"
            },
            {
                "player": "D. Otorbi",
                "photo": "https://media.api-sports.io/football/players/439578.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-01"
            },
            {
                "player": "K. van Oevelen",
                "photo": "https://media.api-sports.io/football/players/328669.png",
                "reason": "Knee Injury",
                "since": "2026-11-01"
            },
            {
                "player": "J. Gaya",
                "photo": "https://media.api-sports.io/football/players/918.png",
                "reason": "Red Card",
                "since": "2026-11-21"
            },
            {
                "player": "J. Vazquez",
                "photo": "https://media.api-sports.io/football/players/162175.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "R. Sato",
                "photo": "https://media.api-sports.io/football/players/410840.png",
                "reason": "Inactive",
                "since": "2026-11-29"
            }
        ],
        "alaves": [
            {
                "player": "F. Garces",
                "photo": "https://media.api-sports.io/football/players/6638.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "T. Mendes",
                "photo": "https://media.api-sports.io/football/players/311740.png",
                "reason": "Knee Injury",
                "since": "2026-08-20"
            },
            {
                "player": "N. Valentini",
                "photo": "https://media.api-sports.io/football/players/311071.png",
                "reason": "Red Card",
                "since": "2026-08-15"
            },
            {
                "player": "T. Martinez",
                "photo": "https://media.api-sports.io/football/players/47181.png",
                "reason": "Foot Injury",
                "since": "2026-09-06"
            },
            {
                "player": "M. Rodriguez",
                "photo": "https://media.api-sports.io/football/players/332645.png",
                "reason": "Ankle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "A. Manas",
                "photo": "https://media.api-sports.io/football/players/330440.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "A. Perez",
                "photo": "https://media.api-sports.io/football/players/331369.png",
                "reason": "Red Card",
                "since": "2026-10-18"
            },
            {
                "player": "H. Novoa Ramos",
                "photo": "https://media.api-sports.io/football/players/162170.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-28"
            },
            {
                "player": "C. Protesoni",
                "photo": "https://media.api-sports.io/football/players/6085.png",
                "reason": "Injury",
                "since": "2026-11-28"
            }
        ],
        "getafe": [
            {
                "player": "Juanmi",
                "photo": "https://media.api-sports.io/football/players/47320.png",
                "reason": "Knee Injury",
                "since": "2026-11-30"
            },
            {
                "player": "C. Uche",
                "photo": "https://media.api-sports.io/football/players/403554.png",
                "reason": "Knee Injury",
                "since": "2026-11-30"
            },
            {
                "player": "Kiko Femenia",
                "photo": "https://media.api-sports.io/football/players/18794.png",
                "reason": "Hamstring Injury",
                "since": "2026-09-20"
            },
            {
                "player": "M. Martin",
                "photo": "https://media.api-sports.io/football/players/343205.png",
                "reason": "Red Card",
                "since": "2026-11-01"
            },
            {
                "player": "A. Abqar",
                "photo": "https://media.api-sports.io/football/players/46813.png",
                "reason": "Knee Injury",
                "since": "2026-11-30"
            },
            {
                "player": "Francho",
                "photo": "https://media.api-sports.io/football/players/162249.png",
                "reason": "Injury",
                "since": "2026-09-07"
            },
            {
                "player": "A. Garcia",
                "photo": "https://media.api-sports.io/football/players/388013.png",
                "reason": "Injury",
                "since": "2026-09-13"
            },
            {
                "player": "Z. Romero",
                "photo": "https://media.api-sports.io/football/players/180927.png",
                "reason": "Muscle Injury",
                "since": "2026-11-01"
            },
            {
                "player": "B. Mayoral",
                "photo": "https://media.api-sports.io/football/players/47472.png",
                "reason": "Injury",
                "since": "2026-09-17"
            },
            {
                "player": "R. Terrats",
                "photo": "https://media.api-sports.io/football/players/187987.png",
                "reason": "Inactive",
                "since": "2026-09-17"
            },
            {
                "player": "I. Azon",
                "photo": "https://media.api-sports.io/football/players/161590.png",
                "reason": "Injury",
                "since": "2026-10-19"
            },
            {
                "player": "O. Mangala",
                "photo": "https://media.api-sports.io/football/players/24882.png",
                "reason": "Muscle Injury",
                "since": "2026-10-25"
            },
            {
                "player": "J. Mojica",
                "photo": "https://media.api-sports.io/football/players/64268.png",
                "reason": "Yellow Cards",
                "since": "2026-11-01"
            },
            {
                "player": "Djene",
                "photo": "https://media.api-sports.io/football/players/47250.png",
                "reason": "Red Card",
                "since": "2026-11-30"
            },
            {
                "player": "S. Boselli",
                "photo": "https://media.api-sports.io/football/players/316516.png",
                "reason": "Leg Injury",
                "since": "2026-11-30"
            },
            {
                "player": "N. Gudelj",
                "photo": "https://media.api-sports.io/football/players/1489.png",
                "reason": "Yellow Cards",
                "since": "2026-11-22"
            },
            {
                "player": "D. Carvajal",
                "photo": "https://media.api-sports.io/football/players/733.png",
                "reason": "Muscle Injury",
                "since": "2026-11-30"
            }
        ],
        "sevilla": [
            {
                "player": "A. Gonzalez",
                "photo": "https://media.api-sports.io/football/players/119213.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "Marcao",
                "photo": "https://media.api-sports.io/football/players/433.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "K. Salas",
                "photo": "https://media.api-sports.io/football/players/297311.png",
                "reason": "Red Card",
                "since": "2026-08-22"
            },
            {
                "player": "R. Vargas",
                "photo": "https://media.api-sports.io/football/players/48471.png",
                "reason": "Knee Injury",
                "since": "2026-09-19"
            },
            {
                "player": "A. Sangante",
                "photo": "https://media.api-sports.io/football/players/174927.png",
                "reason": "Ankle Injury",
                "since": "2026-09-16"
            },
            {
                "player": "L. Stassin",
                "photo": "https://media.api-sports.io/football/players/322560.png",
                "reason": "Muscle Injury",
                "since": "2026-10-12"
            },
            {
                "player": "N. Guillen",
                "photo": "https://media.api-sports.io/football/players/546882.png",
                "reason": "Coach's decision",
                "since": "2026-10-12"
            },
            {
                "player": "I. Munoz",
                "photo": "https://media.api-sports.io/football/players/546857.png",
                "reason": "Injury",
                "since": "2026-10-18"
            },
            {
                "player": "J. Guridi",
                "photo": "https://media.api-sports.io/football/players/104821.png",
                "reason": "Muscle Injury",
                "since": "2026-10-18"
            },
            {
                "player": "G. Kochorashvili",
                "photo": "https://media.api-sports.io/football/players/119795.png",
                "reason": "Calf Injury",
                "since": "2026-10-18"
            },
            {
                "player": "I. Romero",
                "photo": "https://media.api-sports.io/football/players/185398.png",
                "reason": "Knee Injury",
                "since": "2026-11-06"
            },
            {
                "player": "M. Sierra",
                "photo": "https://media.api-sports.io/football/players/438263.png",
                "reason": "Shoulder Injury",
                "since": "2026-11-29"
            },
            {
                "player": "M. Bueno",
                "photo": "https://media.api-sports.io/football/players/331607.png",
                "reason": "Red Card",
                "since": "2026-11-06"
            },
            {
                "player": "Peque",
                "photo": "https://media.api-sports.io/football/players/162126.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-06"
            },
            {
                "player": "J. A. Carmona",
                "photo": "https://media.api-sports.io/football/players/195923.png",
                "reason": "Broken Leg",
                "since": "2026-11-29"
            }
        ],
        "rayo-vallecano": [
            {
                "player": "M. Kumbulla",
                "photo": "https://media.api-sports.io/football/players/30924.png",
                "reason": "Injury",
                "since": "2026-11-21"
            },
            {
                "player": "Luiz Felipe",
                "photo": "https://media.api-sports.io/football/players/1847.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "D. Mendez",
                "photo": "https://media.api-sports.io/football/players/333378.png",
                "reason": "Knee Injury",
                "since": "2026-08-15"
            },
            {
                "player": "A. Batalla",
                "photo": "https://media.api-sports.io/football/players/11379.png",
                "reason": "Broken Fibula",
                "since": "2026-11-28"
            },
            {
                "player": "I. Palazon",
                "photo": "https://media.api-sports.io/football/players/131546.png",
                "reason": "Muscle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "J. Vertrouwd",
                "photo": "https://media.api-sports.io/football/players/314006.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "R. Nteka",
                "photo": "https://media.api-sports.io/football/players/122657.png",
                "reason": "Back Injury",
                "since": "2026-10-24"
            },
            {
                "player": "F. Perez",
                "photo": "https://media.api-sports.io/football/players/162931.png",
                "reason": "Red Card",
                "since": "2026-09-12"
            },
            {
                "player": "J. de Frutos",
                "photo": "https://media.api-sports.io/football/players/128582.png",
                "reason": "Red Card",
                "since": "2026-09-15"
            },
            {
                "player": "A. Ratiu",
                "photo": "https://media.api-sports.io/football/players/1703.png",
                "reason": "Muscle Injury",
                "since": "2026-10-24"
            },
            {
                "player": "P. Ciss",
                "photo": "https://media.api-sports.io/football/players/41552.png",
                "reason": "Yellow Cards",
                "since": "2026-10-31"
            },
            {
                "player": "O. Valentin",
                "photo": "https://media.api-sports.io/football/players/47109.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "A. Garcia",
                "photo": "https://media.api-sports.io/football/players/47543.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-21"
            }
        ],
        "racing-santander": [
            {
                "player": "G. Guliashvili",
                "photo": "https://media.api-sports.io/football/players/24567.png",
                "reason": "Leg Injury",
                "since": "2026-08-23"
            },
            {
                "player": "Pedro Felipe",
                "photo": "https://media.api-sports.io/football/players/415064.png",
                "reason": "Hamstring Injury",
                "since": "2026-08-28"
            },
            {
                "player": "I. Luque",
                "photo": "https://media.api-sports.io/football/players/441223.png",
                "reason": "Inactive",
                "since": "2026-09-05"
            },
            {
                "player": "A. Martin",
                "photo": "https://media.api-sports.io/football/players/47209.png",
                "reason": "Muscle Injury",
                "since": "2026-11-27"
            },
            {
                "player": "S. Eriksson",
                "photo": "https://media.api-sports.io/football/players/408875.png",
                "reason": "Shoulder Injury",
                "since": "2026-10-24"
            },
            {
                "player": "A. Almeida",
                "photo": "https://media.api-sports.io/football/players/41157.png",
                "reason": "Red Card",
                "since": "2026-09-16"
            },
            {
                "player": "J. Salinas",
                "photo": "https://media.api-sports.io/football/players/482469.png",
                "reason": "Yellow Cards",
                "since": "2026-11-01"
            },
            {
                "player": "M. Gueye",
                "photo": "https://media.api-sports.io/football/players/334014.png",
                "reason": "Muscle Injury",
                "since": "2026-11-27"
            },
            {
                "player": "A. Mantilla",
                "photo": "https://media.api-sports.io/football/players/181685.png",
                "reason": "Knee Injury",
                "since": "2026-11-27"
            }
        ],
        "deportivo-la-coruna": [
            {
                "player": "N. Carrillo",
                "photo": "https://media.api-sports.io/football/players/628615.png",
                "reason": "Muscle Injury",
                "since": "2026-10-24"
            },
            {
                "player": "Y. Hernandez",
                "photo": "https://media.api-sports.io/football/players/295880.png",
                "reason": "Groin Injury",
                "since": "2026-08-17"
            },
            {
                "player": "M. Casado",
                "photo": "https://media.api-sports.io/football/players/329728.png",
                "reason": "Collarbone injury",
                "since": "2026-11-02"
            },
            {
                "player": "A. Traore",
                "photo": "https://media.api-sports.io/football/players/18753.png",
                "reason": "Muscle Injury",
                "since": "2026-08-30"
            },
            {
                "player": "A. Altimira",
                "photo": "https://media.api-sports.io/football/players/162122.png",
                "reason": "Red Card",
                "since": "2026-09-05"
            },
            {
                "player": "Angelino",
                "photo": "https://media.api-sports.io/football/players/227.png",
                "reason": "Red Card",
                "since": "2026-09-20"
            },
            {
                "player": "P. Aubameyang",
                "photo": "https://media.api-sports.io/football/players/1465.png",
                "reason": "Ankle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "Z. Eddahchouri",
                "photo": "https://media.api-sports.io/football/players/37616.png",
                "reason": "Wrist Injury",
                "since": "2026-11-21"
            },
            {
                "player": "L. Amatucci",
                "photo": "https://media.api-sports.io/football/players/346865.png",
                "reason": "Red Card",
                "since": "2026-10-16"
            },
            {
                "player": "B. Ede",
                "photo": "https://media.api-sports.io/football/players/497393.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-29"
            }
        ],
        "elche": [
            {
                "player": "A. Boayar",
                "photo": "https://media.api-sports.io/football/players/439293.png",
                "reason": "Injury",
                "since": "2026-11-28"
            },
            {
                "player": "G. Diangana",
                "photo": "https://media.api-sports.io/football/players/18821.png",
                "reason": "Knee Injury",
                "since": "2026-08-17"
            },
            {
                "player": "A. Osorio",
                "photo": "https://media.api-sports.io/football/players/358600.png",
                "reason": "Muscle Injury",
                "since": "2026-08-17"
            },
            {
                "player": "Y. Santiago",
                "photo": "https://media.api-sports.io/football/players/284415.png",
                "reason": "Injury",
                "since": "2026-11-28"
            },
            {
                "player": "T. Lemar",
                "photo": "https://media.api-sports.io/football/players/45.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-28"
            },
            {
                "player": "F. Redondo Solari",
                "photo": "https://media.api-sports.io/football/players/311345.png",
                "reason": "Red Card",
                "since": "2026-10-11"
            },
            {
                "player": "M. Aguado",
                "photo": "https://media.api-sports.io/football/players/187318.png",
                "reason": "Ankle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "R. Sanchez",
                "photo": "https://media.api-sports.io/football/players/199824.png",
                "reason": "Groin Injury",
                "since": "2026-11-28"
            }
        ],
        "espanyol": [
            {
                "player": "K. Garcia",
                "photo": "https://media.api-sports.io/football/players/47396.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-30"
            },
            {
                "player": "J. Puado",
                "photo": "https://media.api-sports.io/football/players/47349.png",
                "reason": "Knee Injury",
                "since": "2026-09-18"
            },
            {
                "player": "A. Gorosabel",
                "photo": "https://media.api-sports.io/football/players/47299.png",
                "reason": "Coach's decision",
                "since": "2026-10-30"
            },
            {
                "player": "L. Cabrera",
                "photo": "https://media.api-sports.io/football/players/47249.png",
                "reason": "Red Card",
                "since": "2026-08-29"
            },
            {
                "player": "B. Zaragoza",
                "photo": "https://media.api-sports.io/football/players/286639.png",
                "reason": "Knee Injury",
                "since": "2026-08-29"
            },
            {
                "player": "Jofre",
                "photo": "https://media.api-sports.io/football/players/182674.png",
                "reason": "Groin Injury",
                "since": "2026-10-30"
            },
            {
                "player": "O. El Hilali",
                "photo": "https://media.api-sports.io/football/players/286601.png",
                "reason": "Red Card",
                "since": "2026-09-18"
            },
            {
                "player": "U. Gonzalez",
                "photo": "https://media.api-sports.io/football/players/183699.png",
                "reason": "Injury",
                "since": "2026-11-30"
            },
            {
                "player": "C. Riedel",
                "photo": "https://media.api-sports.io/football/players/282054.png",
                "reason": "Yellow Cards",
                "since": "2026-11-30"
            },
            {
                "player": "A. Calatrava",
                "photo": "https://media.api-sports.io/football/players/286038.png",
                "reason": "Knee Injury",
                "since": "2026-11-30"
            },
            {
                "player": "E. Exposito",
                "photo": "https://media.api-sports.io/football/players/46799.png",
                "reason": "Knock",
                "since": "2026-11-20"
            }
        ],
        "levante": [
            {
                "player": "R. Brugue",
                "photo": "https://media.api-sports.io/football/players/47225.png",
                "reason": "Red Card",
                "since": "2026-08-16"
            },
            {
                "player": "A. Primo",
                "photo": "https://media.api-sports.io/football/players/338295.png",
                "reason": "Shoulder Injury",
                "since": "2026-10-16"
            },
            {
                "player": "K. Etta Eyong",
                "photo": "https://media.api-sports.io/football/players/378284.png",
                "reason": "Muscle Injury",
                "since": "2026-10-16"
            },
            {
                "player": "H. Sotelo",
                "photo": "https://media.api-sports.io/football/players/313651.png",
                "reason": "Knee Injury",
                "since": "2026-10-16"
            },
            {
                "player": "E. Bardeli",
                "photo": "https://media.api-sports.io/football/players/161893.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "Dela",
                "photo": "https://media.api-sports.io/football/players/734.png",
                "reason": "Overload",
                "since": "2026-10-25"
            },
            {
                "player": "P. Ratkov",
                "photo": "https://media.api-sports.io/football/players/301763.png",
                "reason": "Muscle Injury",
                "since": "2026-11-27"
            },
            {
                "player": "M. Sanchez",
                "photo": "https://media.api-sports.io/football/players/64309.png",
                "reason": "Knee Injury",
                "since": "2026-11-27"
            },
            {
                "player": "J. Toljan",
                "photo": "https://media.api-sports.io/football/players/1118.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-27"
            }
        ],
        "atletico-madrid": [
            {
                "player": "J. Alvarez",
                "photo": "https://media.api-sports.io/football/players/6009.png",
                "reason": "Muscle Injury",
                "since": "2026-09-16"
            },
            {
                "player": "C. Romero",
                "photo": "https://media.api-sports.io/football/players/30776.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "A. Sorloth",
                "photo": "https://media.api-sports.io/football/players/8492.png",
                "reason": "Calf Injury",
                "since": "2026-12-02"
            },
            {
                "player": "O. Vargas",
                "photo": "https://media.api-sports.io/football/players/313383.png",
                "reason": "Inactive",
                "since": "2026-10-10"
            },
            {
                "player": "R. Le Normand",
                "photo": "https://media.api-sports.io/football/players/47301.png",
                "reason": "Red Card",
                "since": "2026-08-29"
            },
            {
                "player": "P. Barrios",
                "photo": "https://media.api-sports.io/football/players/336594.png",
                "reason": "Muscle Injury",
                "since": "2026-09-20"
            },
            {
                "player": "R. Mendoza",
                "photo": "https://media.api-sports.io/football/players/341371.png",
                "reason": "Inactive",
                "since": "2026-10-10"
            },
            {
                "player": "J. Cardoso",
                "photo": "https://media.api-sports.io/football/players/133185.png",
                "reason": "Thigh Injury",
                "since": "2026-10-31"
            },
            {
                "player": "Koke",
                "photo": "https://media.api-sports.io/football/players/50.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "A. Lookman",
                "photo": "https://media.api-sports.io/football/players/18767.png",
                "reason": "Knee Injury",
                "since": "2026-12-02"
            },
            {
                "player": "M. Pubill",
                "photo": "https://media.api-sports.io/football/players/295793.png",
                "reason": "Yellow Cards",
                "since": "2026-12-02"
            }
        ],
        "malaga": [
            {
                "player": "F. Calero",
                "photo": "https://media.api-sports.io/football/players/47478.png",
                "reason": "Muscle Injury",
                "since": "2026-11-22"
            },
            {
                "player": "M. Diarra",
                "photo": "https://media.api-sports.io/football/players/328192.png",
                "reason": "Calf Injury",
                "since": "2026-10-09"
            },
            {
                "player": "Juanpe",
                "photo": "https://media.api-sports.io/football/players/182786.png",
                "reason": "Muscle Injury",
                "since": "2026-08-19"
            },
            {
                "player": "D. Murillo",
                "photo": "https://media.api-sports.io/football/players/185234.png",
                "reason": "Knee Injury",
                "since": "2026-10-31"
            },
            {
                "player": "A. Nino",
                "photo": "https://media.api-sports.io/football/players/386850.png",
                "reason": "Injury",
                "since": "2026-09-06"
            },
            {
                "player": "A. Ochoa",
                "photo": "https://media.api-sports.io/football/players/444451.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "J. Lobete",
                "photo": "https://media.api-sports.io/football/players/182602.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "A. Aznou",
                "photo": "https://media.api-sports.io/football/players/431921.png",
                "reason": "Red Card",
                "since": "2026-11-22"
            },
            {
                "player": "C. Dotor",
                "photo": "https://media.api-sports.io/football/players/162034.png",
                "reason": "Illness",
                "since": "2026-09-13"
            },
            {
                "player": "A. Pastor",
                "photo": "https://media.api-sports.io/football/players/56670.png",
                "reason": "Illness",
                "since": "2026-09-13"
            },
            {
                "player": "J. Cajuste",
                "photo": "https://media.api-sports.io/football/players/15797.png",
                "reason": "Injury",
                "since": "2026-10-09"
            },
            {
                "player": "H. Abaida",
                "photo": "https://media.api-sports.io/football/players/296695.png",
                "reason": "Personal Reasons",
                "since": "2026-11-28"
            },
            {
                "player": "J. Cruz",
                "photo": "https://media.api-sports.io/football/players/185202.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "J. Salinas",
                "photo": "https://media.api-sports.io/football/players/184407.png",
                "reason": "Loan agreement",
                "since": "2026-10-09"
            },
            {
                "player": "P. Martinez",
                "photo": "https://media.api-sports.io/football/players/104949.png",
                "reason": "Foot Injury",
                "since": "2026-10-31"
            },
            {
                "player": "J. Munoz",
                "photo": "https://media.api-sports.io/football/players/60.png",
                "reason": "Calf Injury",
                "since": "2026-10-31"
            },
            {
                "player": "A. Recio",
                "photo": "https://media.api-sports.io/football/players/316115.png",
                "reason": "Illness",
                "since": "2026-10-31"
            },
            {
                "player": "R. Garrido Hierro",
                "photo": "https://media.api-sports.io/football/players/551403.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-28"
            },
            {
                "player": "Juani",
                "photo": "https://media.api-sports.io/football/players/670695.png",
                "reason": "Inactive",
                "since": "2026-11-28"
            }
        ],
        "athletic-club": [
            {
                "player": "U. Egiluz",
                "photo": "https://media.api-sports.io/football/players/332305.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "B. Prados Diaz",
                "photo": "https://media.api-sports.io/football/players/182617.png",
                "reason": "Thigh Injury",
                "since": "2026-08-30"
            },
            {
                "player": "N. Serrano",
                "photo": "https://media.api-sports.io/football/players/286593.png",
                "reason": "Coach's decision",
                "since": "2026-09-05"
            },
            {
                "player": "U. Vencedor",
                "photo": "https://media.api-sports.io/football/players/182639.png",
                "reason": "Inactive",
                "since": "2026-08-22"
            },
            {
                "player": "D. Vivian",
                "photo": "https://media.api-sports.io/football/players/47278.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "P. Canales",
                "photo": "https://media.api-sports.io/football/players/437643.png",
                "reason": "Muscle Injury",
                "since": "2026-09-12"
            },
            {
                "player": "A. Djalo",
                "photo": "https://media.api-sports.io/football/players/190489.png",
                "reason": "Illness",
                "since": "2026-10-21"
            },
            {
                "player": "G. Guruzeta",
                "photo": "https://media.api-sports.io/football/players/47291.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "O. Sancet",
                "photo": "https://media.api-sports.io/football/players/128398.png",
                "reason": "Muscle Injury",
                "since": "2026-10-25"
            },
            {
                "player": "N. Williams",
                "photo": "https://media.api-sports.io/football/players/183799.png",
                "reason": "Thigh Injury",
                "since": "2026-10-17"
            },
            {
                "player": "I. Ruiz de Galarreta",
                "photo": "https://media.api-sports.io/football/players/47007.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-01"
            },
            {
                "player": "A. Laporte",
                "photo": "https://media.api-sports.io/football/players/622.png",
                "reason": "Red Card",
                "since": "2026-10-25"
            },
            {
                "player": "M. Sannadi",
                "photo": "https://media.api-sports.io/football/players/287680.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            }
        ],
        "real-betis": [
            {
                "player": "D. Conde",
                "photo": "https://media.api-sports.io/football/players/122956.png",
                "reason": "Shoulder Injury",
                "since": "2026-09-04"
            },
            {
                "player": "A. Ezzalzouli",
                "photo": "https://media.api-sports.io/football/players/181421.png",
                "reason": "Illness",
                "since": "2026-09-04"
            },
            {
                "player": "G. Lo Celso",
                "photo": "https://media.api-sports.io/football/players/1578.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "J. Morante",
                "photo": "https://media.api-sports.io/football/players/544644.png",
                "reason": "Hip Injury",
                "since": "2026-11-21"
            },
            {
                "player": "T. Parrott",
                "photo": "https://media.api-sports.io/football/players/149551.png",
                "reason": "Inactive",
                "since": "2026-08-21"
            },
            {
                "player": "G. Petit",
                "photo": "https://media.api-sports.io/football/players/414442.png",
                "reason": "Muscle Injury",
                "since": "2026-08-29"
            },
            {
                "player": "A. Ruibal",
                "photo": "https://media.api-sports.io/football/players/47119.png",
                "reason": "Knee Injury",
                "since": "2026-10-17"
            },
            {
                "player": "D. Ceballos",
                "photo": "https://media.api-sports.io/football/players/748.png",
                "reason": "Back Injury",
                "since": "2026-11-28"
            },
            {
                "player": "D. Llorente",
                "photo": "https://media.api-sports.io/football/players/47302.png",
                "reason": "Broken nose",
                "since": "2026-09-20"
            },
            {
                "player": "I. Losada",
                "photo": "https://media.api-sports.io/football/players/128985.png",
                "reason": "Injury",
                "since": "2026-11-28"
            },
            {
                "player": "J. Firpo",
                "photo": "https://media.api-sports.io/football/players/1564.png",
                "reason": "Groin Injury",
                "since": "2026-10-31"
            },
            {
                "player": "F. Bernal",
                "photo": "https://media.api-sports.io/football/players/316519.png",
                "reason": "Red Card",
                "since": "2026-10-31"
            },
            {
                "player": "C. Hernandez",
                "photo": "https://media.api-sports.io/football/players/47582.png",
                "reason": "Calf Injury",
                "since": "2026-10-31"
            }
        ],
        "real-sociedad": [
            {
                "player": "J. Gorrotxategi",
                "photo": "https://media.api-sports.io/football/players/287654.png",
                "reason": "Groin Injury",
                "since": "2026-08-26"
            },
            {
                "player": "G. Guedes",
                "photo": "https://media.api-sports.io/football/players/925.png",
                "reason": "Injury",
                "since": "2026-08-21"
            },
            {
                "player": "P. Marin",
                "photo": "https://media.api-sports.io/football/players/290106.png",
                "reason": "Red Card",
                "since": "2026-10-18"
            },
            {
                "player": "A. Odriozola",
                "photo": "https://media.api-sports.io/football/players/737.png",
                "reason": "Knee Injury",
                "since": "2026-12-02"
            },
            {
                "player": "H. Fort",
                "photo": "https://media.api-sports.io/football/players/386859.png",
                "reason": "Coach's decision",
                "since": "2026-08-29"
            },
            {
                "player": "J. Pacheco",
                "photo": "https://media.api-sports.io/football/players/182546.png",
                "reason": "Coach's decision",
                "since": "2026-08-29"
            },
            {
                "player": "J. Martin",
                "photo": "https://media.api-sports.io/football/players/405073.png",
                "reason": "Red Card",
                "since": "2026-09-13"
            },
            {
                "player": "I. Zubeldia",
                "photo": "https://media.api-sports.io/football/players/47314.png",
                "reason": "Injury",
                "since": "2026-09-20"
            },
            {
                "player": "J. Aramburu",
                "photo": "https://media.api-sports.io/football/players/199044.png",
                "reason": "Yellow Cards",
                "since": "2026-12-02"
            },
            {
                "player": "O. Oskarsson",
                "photo": "https://media.api-sports.io/football/players/61774.png",
                "reason": "Red Card",
                "since": "2026-10-11"
            },
            {
                "player": "L. Beitia",
                "photo": "https://media.api-sports.io/football/players/349063.png",
                "reason": "Ankle Injury",
                "since": "2026-11-01"
            },
            {
                "player": "Y. Herrera",
                "photo": "https://media.api-sports.io/football/players/2449.png",
                "reason": "Foot Injury",
                "since": "2026-12-02"
            },
            {
                "player": "A. Zakharyan",
                "photo": "https://media.api-sports.io/football/players/268960.png",
                "reason": "Ankle Injury",
                "since": "2026-11-01"
            },
            {
                "player": "L. Astiazaran",
                "photo": "https://media.api-sports.io/football/players/445881.png",
                "reason": "Knock",
                "since": "2026-11-22"
            },
            {
                "player": "A. Barrenetxea",
                "photo": "https://media.api-sports.io/football/players/47317.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-02"
            },
            {
                "player": "T. Folgado",
                "photo": "https://media.api-sports.io/football/players/431160.png",
                "reason": "Inactive",
                "since": "2026-11-22"
            }
        ],
        "real-madrid": [
            {
                "player": "R. Asencio",
                "photo": "https://media.api-sports.io/football/players/341640.png",
                "reason": "Broken Leg",
                "since": "2026-12-02"
            },
            {
                "player": "Eder Militao",
                "photo": "https://media.api-sports.io/football/players/372.png",
                "reason": "Hamstring Injury",
                "since": "2026-10-10"
            },
            {
                "player": "Endrick",
                "photo": "https://media.api-sports.io/football/players/377122.png",
                "reason": "Groin Injury",
                "since": "2026-12-02"
            },
            {
                "player": "F. Mendy",
                "photo": "https://media.api-sports.io/football/players/653.png",
                "reason": "Hip Injury",
                "since": "2026-11-21"
            },
            {
                "player": "T. Pitarch",
                "photo": "https://media.api-sports.io/football/players/509470.png",
                "reason": "Knee Injury",
                "since": "2026-09-04"
            },
            {
                "player": "Rodrygo",
                "photo": "https://media.api-sports.io/football/players/10009.png",
                "reason": "Knee Injury",
                "since": "2026-12-02"
            },
            {
                "player": "A. Tchouameni",
                "photo": "https://media.api-sports.io/football/players/1271.png",
                "reason": "Muscle Injury",
                "since": "2026-09-04"
            },
            {
                "player": "D. Huijsen",
                "photo": "https://media.api-sports.io/football/players/361497.png",
                "reason": "Red Card",
                "since": "2026-10-10"
            },
            {
                "player": "Vinicius Junior",
                "photo": "https://media.api-sports.io/football/players/762.png",
                "reason": "Red Card",
                "since": "2026-11-01"
            },
            {
                "player": "F. Valverde",
                "photo": "https://media.api-sports.io/football/players/756.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-01"
            },
            {
                "player": "T. Courtois",
                "photo": "https://media.api-sports.io/football/players/730.png",
                "reason": "Illness",
                "since": "2026-10-25"
            },
            {
                "player": "T. Alexander-Arnold",
                "photo": "https://media.api-sports.io/football/players/283.png",
                "reason": "Illness",
                "since": "2026-12-02"
            },
            {
                "player": "J. Bellingham",
                "photo": "https://media.api-sports.io/football/players/129718.png",
                "reason": "Red Card",
                "since": "2026-12-02"
            },
            {
                "player": "I. Konate",
                "photo": "https://media.api-sports.io/football/players/1145.png",
                "reason": "Yellow Cards",
                "since": "2026-12-02"
            }
        ],
        "celta-vigo": [
            {
                "player": "C. Perez",
                "photo": "https://media.api-sports.io/football/players/67955.png",
                "reason": "Inactive",
                "since": "2026-08-22"
            },
            {
                "player": "M. Vecino",
                "photo": "https://media.api-sports.io/football/players/211.png",
                "reason": "Knee Injury",
                "since": "2026-08-22"
            },
            {
                "player": "B. Iglesias",
                "photo": "https://media.api-sports.io/football/players/47348.png",
                "reason": "Calf Injury",
                "since": "2026-11-21"
            },
            {
                "player": "A. Febas",
                "photo": "https://media.api-sports.io/football/players/46711.png",
                "reason": "Ribs Injury",
                "since": "2026-09-13"
            },
            {
                "player": "M. Alonso",
                "photo": "https://media.api-sports.io/football/players/2278.png",
                "reason": "Red Card",
                "since": "2026-08-30"
            },
            {
                "player": "A. Antanon",
                "photo": "https://media.api-sports.io/football/players/481678.png",
                "reason": "Ankle Injury",
                "since": "2026-10-11"
            },
            {
                "player": "J. El Abdellaoui",
                "photo": "https://media.api-sports.io/football/players/351913.png",
                "reason": "Knee Injury",
                "since": "2026-10-31"
            },
            {
                "player": "I. Aspas",
                "photo": "https://media.api-sports.io/football/players/47445.png",
                "reason": "Muscle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "M. Roman",
                "photo": "https://media.api-sports.io/football/players/333502.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "C. Starfelt",
                "photo": "https://media.api-sports.io/football/players/47988.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "P. Duran",
                "photo": "https://media.api-sports.io/football/players/320517.png",
                "reason": "Calf Injury",
                "since": "2026-10-18"
            },
            {
                "player": "H. F. Cuenca Martinez",
                "photo": "https://media.api-sports.io/football/players/382947.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "A. Nunez",
                "photo": "https://media.api-sports.io/football/players/182661.png",
                "reason": "Groin Injury",
                "since": "2026-10-31"
            },
            {
                "player": "A. Faye",
                "photo": "https://media.api-sports.io/football/players/437776.png",
                "reason": "Illness",
                "since": "2026-11-29"
            },
            {
                "player": "H. Gonzalez",
                "photo": "https://media.api-sports.io/football/players/161875.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "Y. Lago",
                "photo": "https://media.api-sports.io/football/players/329722.png",
                "reason": "Yellow Cards",
                "since": "2026-11-29"
            }
        ],
        "villarreal": [
            {
                "player": "A. Diatta",
                "photo": "https://media.api-sports.io/football/players/463280.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "W. Kambwala",
                "photo": "https://media.api-sports.io/football/players/288112.png",
                "reason": "Transfer negotiations",
                "since": "2026-08-23"
            },
            {
                "player": "J. Foyth",
                "photo": "https://media.api-sports.io/football/players/166.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "S. Comesana",
                "photo": "https://media.api-sports.io/football/players/47541.png",
                "reason": "Injury",
                "since": "2026-09-20"
            },
            {
                "player": "T. Buchanan",
                "photo": "https://media.api-sports.io/football/players/51016.png",
                "reason": "Muscle Injury",
                "since": "2026-10-17"
            },
            {
                "player": "N. Pepe",
                "photo": "https://media.api-sports.io/football/players/3246.png",
                "reason": "Eye injury",
                "since": "2026-10-24"
            },
            {
                "player": "I. Akhomach",
                "photo": "https://media.api-sports.io/football/players/290740.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "P. Gueye",
                "photo": "https://media.api-sports.io/football/players/20696.png",
                "reason": "Red Card",
                "since": "2026-10-30"
            },
            {
                "player": "N. Saliba",
                "photo": "https://media.api-sports.io/football/players/294824.png",
                "reason": "Ankle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "C. Romero",
                "photo": "https://media.api-sports.io/football/players/184420.png",
                "reason": "Injury",
                "since": "2026-10-24"
            },
            {
                "player": "G. Moreno",
                "photo": "https://media.api-sports.io/football/players/1707.png",
                "reason": "Muscle Injury",
                "since": "2026-11-22"
            },
            {
                "player": "P. Navarro",
                "photo": "https://media.api-sports.io/football/players/435552.png",
                "reason": "Red Card",
                "since": "2026-11-29"
            }
        ],
        "osasuna": [
            {
                "player": "V. Rosier",
                "photo": "https://media.api-sports.io/football/players/21701.png",
                "reason": "Hamstring Injury",
                "since": "2026-09-19"
            },
            {
                "player": "J. Herrando",
                "photo": "https://media.api-sports.io/football/players/182592.png",
                "reason": "Muscle Injury",
                "since": "2026-11-02"
            },
            {
                "player": "A. Oroz",
                "photo": "https://media.api-sports.io/football/players/67939.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-02"
            },
            {
                "player": "M. Gomez",
                "photo": "https://media.api-sports.io/football/players/47574.png",
                "reason": "Hamstring Injury",
                "since": "2026-09-19"
            },
            {
                "player": "K. Barja",
                "photo": "https://media.api-sports.io/football/players/46667.png",
                "reason": "Muscle Injury",
                "since": "2026-10-11"
            },
            {
                "player": "A. Bonel",
                "photo": "https://media.api-sports.io/football/players/484459.png",
                "reason": "Inactive",
                "since": "2026-10-26"
            },
            {
                "player": "R. Del Castillo",
                "photo": "https://media.api-sports.io/football/players/2214.png",
                "reason": "Muscle Injury",
                "since": "2026-11-02"
            },
            {
                "player": "R. Moro",
                "photo": "https://media.api-sports.io/football/players/264470.png",
                "reason": "Muscle Injury",
                "since": "2026-10-11"
            },
            {
                "player": "A. Bretones",
                "photo": "https://media.api-sports.io/football/players/181259.png",
                "reason": "Calf Injury",
                "since": "2026-11-29"
            },
            {
                "player": "A. Fernandez",
                "photo": "https://media.api-sports.io/football/players/47448.png",
                "reason": "Calf Injury",
                "since": "2026-11-29"
            },
            {
                "player": "R. Yeboah",
                "photo": "https://media.api-sports.io/football/players/428586.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "A. Catena",
                "photo": "https://media.api-sports.io/football/players/47533.png",
                "reason": "Red Card",
                "since": "2026-11-29"
            }
        ],
        "barcelona": [
            {
                "player": "A. Balde",
                "photo": "https://media.api-sports.io/football/players/161928.png",
                "reason": "Ankle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "R. Bardghji",
                "photo": "https://media.api-sports.io/football/players/338958.png",
                "reason": "Knee Injury",
                "since": "2026-12-02"
            },
            {
                "player": "J. Bisiwu",
                "photo": "https://media.api-sports.io/football/players/426446.png",
                "reason": "Ankle Injury",
                "since": "2026-09-06"
            },
            {
                "player": "Rodri",
                "photo": "https://media.api-sports.io/football/players/44.png",
                "reason": "Calf Injury",
                "since": "2026-11-22"
            },
            {
                "player": "F. de Jong",
                "photo": "https://media.api-sports.io/football/players/538.png",
                "reason": "Injury",
                "since": "2026-12-02"
            },
            {
                "player": "Gavi",
                "photo": "https://media.api-sports.io/football/players/296667.png",
                "reason": "Knee Injury",
                "since": "2026-08-31"
            },
            {
                "player": "D. Livakovic",
                "photo": "https://media.api-sports.io/football/players/1305.png",
                "reason": "Inactive",
                "since": "2026-08-31"
            },
            {
                "player": "J. Garcia",
                "photo": "https://media.api-sports.io/football/players/182718.png",
                "reason": "Knee Injury",
                "since": "2026-09-19"
            },
            {
                "player": "A. Christensen",
                "photo": "https://media.api-sports.io/football/players/2282.png",
                "reason": "Muscle Injury",
                "since": "2026-11-22"
            },
            {
                "player": "Raphinha",
                "photo": "https://media.api-sports.io/football/players/1496.png",
                "reason": "Muscle Injury",
                "since": "2026-10-10"
            },
            {
                "player": "X. Espart",
                "photo": "https://media.api-sports.io/football/players/568001.png",
                "reason": "Ankle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "E. Garcia",
                "photo": "https://media.api-sports.io/football/players/619.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "J. Kounde",
                "photo": "https://media.api-sports.io/football/players/1257.png",
                "reason": "Ankle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "D. Olmo",
                "photo": "https://media.api-sports.io/football/players/1323.png",
                "reason": "Groin Injury",
                "since": "2026-10-31"
            },
            {
                "player": "M. Bernal",
                "photo": "https://media.api-sports.io/football/players/433396.png",
                "reason": "Injury",
                "since": "2026-12-02"
            },
            {
                "player": "F. Lopez",
                "photo": "https://media.api-sports.io/football/players/340626.png",
                "reason": "Red Card",
                "since": "2026-12-02"
            }
        ],
        "udinese": [
            {
                "player": "A. Buksa",
                "photo": "https://media.api-sports.io/football/players/40594.png",
                "reason": "Inactive",
                "since": "2026-08-22"
            },
            {
                "player": "G. Chakvetadze",
                "photo": "https://media.api-sports.io/football/players/8481.png",
                "reason": "Foot Injury",
                "since": "2026-08-29"
            },
            {
                "player": "C. Kabasele",
                "photo": "https://media.api-sports.io/football/players/18797.png",
                "reason": "Red Card",
                "since": "2026-08-29"
            },
            {
                "player": "A. Zanoli",
                "photo": "https://media.api-sports.io/football/players/162907.png",
                "reason": "Muscle Injury",
                "since": "2026-11-06"
            },
            {
                "player": "N. Zaniolo",
                "photo": "https://media.api-sports.io/football/players/786.png",
                "reason": "Thigh Injury",
                "since": "2026-10-18"
            },
            {
                "player": "J. Piotrowski",
                "photo": "https://media.api-sports.io/football/players/1939.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "J. Arizala",
                "photo": "https://media.api-sports.io/football/players/411171.png",
                "reason": "Thigh Injury",
                "since": "2026-09-19"
            },
            {
                "player": "M. Palma",
                "photo": "https://media.api-sports.io/football/players/422156.png",
                "reason": "Muscle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "O. Solet",
                "photo": "https://media.api-sports.io/football/players/656.png",
                "reason": "Muscle Injury",
                "since": "2026-11-06"
            },
            {
                "player": "I. Gueye",
                "photo": "https://media.api-sports.io/football/players/434410.png",
                "reason": "Ankle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "V. Bayo",
                "photo": "https://media.api-sports.io/football/players/1134.png",
                "reason": "Thigh Injury",
                "since": "2026-11-06"
            },
            {
                "player": "D. Alaba",
                "photo": "https://media.api-sports.io/football/players/505.png",
                "reason": "Calf Injury",
                "since": "2026-11-22"
            },
            {
                "player": "N. Bertola",
                "photo": "https://media.api-sports.io/football/players/315249.png",
                "reason": "Thigh Injury",
                "since": "2026-11-29"
            },
            {
                "player": "K. Davis",
                "photo": "https://media.api-sports.io/football/players/19185.png",
                "reason": "Thigh Injury",
                "since": "2026-11-29"
            },
            {
                "player": "E. Ebosse",
                "photo": "https://media.api-sports.io/football/players/20656.png",
                "reason": "Ankle Injury",
                "since": "2026-11-29"
            }
        ],
        "como": [
            {
                "player": "J. Addai",
                "photo": "https://media.api-sports.io/football/players/354533.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "M. Kean",
                "photo": "https://media.api-sports.io/football/players/877.png",
                "reason": "Leg Injury",
                "since": "2026-11-29"
            },
            {
                "player": "A. Diao",
                "photo": "https://media.api-sports.io/football/players/400948.png",
                "reason": "Thigh Injury",
                "since": "2026-11-21"
            },
            {
                "player": "T. Chalobah",
                "photo": "https://media.api-sports.io/football/players/19720.png",
                "reason": "Injury",
                "since": "2026-11-01"
            },
            {
                "player": "M. Liberali",
                "photo": "https://media.api-sports.io/football/players/410396.png",
                "reason": "Calf Injury",
                "since": "2026-10-27"
            },
            {
                "player": "J. Rodriguez",
                "photo": "https://media.api-sports.io/football/players/443162.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            }
        ],
        "inter": [
            {
                "player": "H. Mkhitaryan",
                "photo": "https://media.api-sports.io/football/players/1457.png",
                "reason": "Suspended",
                "since": "2026-08-22"
            },
            {
                "player": "M. Spinacce",
                "photo": "https://media.api-sports.io/football/players/436238.png",
                "reason": "Inactive",
                "since": "2026-09-05"
            },
            {
                "player": "D. Spence",
                "photo": "https://media.api-sports.io/football/players/19235.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "H. Calhanoglu",
                "photo": "https://media.api-sports.io/football/players/1640.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "J. Stones",
                "photo": "https://media.api-sports.io/football/players/626.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "C. Jones",
                "photo": "https://media.api-sports.io/football/players/293.png",
                "reason": "Thigh Injury",
                "since": "2026-10-31"
            },
            {
                "player": "L. Martinez",
                "photo": "https://media.api-sports.io/football/players/217.png",
                "reason": "Thigh Injury",
                "since": "2026-10-31"
            },
            {
                "player": "B. Pavard",
                "photo": "https://media.api-sports.io/football/players/2725.png",
                "reason": "Thigh Injury",
                "since": "2026-10-31"
            },
            {
                "player": "Luis Henrique",
                "photo": "https://media.api-sports.io/football/players/10077.png",
                "reason": "Thigh Injury",
                "since": "2026-10-31"
            },
            {
                "player": "A. Bonny",
                "photo": "https://media.api-sports.io/football/players/275651.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "P. Zielinski",
                "photo": "https://media.api-sports.io/football/players/329.png",
                "reason": "Foot Injury",
                "since": "2026-11-22"
            },
            {
                "player": "A. Bastoni",
                "photo": "https://media.api-sports.io/football/players/31009.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            }
        ],
        "monza": [
            {
                "player": "E. Akinsanmiro",
                "photo": "https://media.api-sports.io/football/players/408635.png",
                "reason": "Muscle Injury",
                "since": "2026-08-22"
            },
            {
                "player": "L. Colombo",
                "photo": "https://media.api-sports.io/football/players/394438.png",
                "reason": "Injury",
                "since": "2026-08-22"
            },
            {
                "player": "D. Mota",
                "photo": "https://media.api-sports.io/football/players/30603.png",
                "reason": "Suspended",
                "since": "2026-08-22"
            },
            {
                "player": "D. Thiam",
                "photo": "https://media.api-sports.io/football/players/31191.png",
                "reason": "Yellow Cards",
                "since": "2026-08-22"
            },
            {
                "player": "I. Toure",
                "photo": "https://media.api-sports.io/football/players/56293.png",
                "reason": "Knee Injury",
                "since": "2026-10-19"
            },
            {
                "player": "M. Folorunsho",
                "photo": "https://media.api-sports.io/football/players/56851.png",
                "reason": "Calf Injury",
                "since": "2026-11-29"
            },
            {
                "player": "G. Varela",
                "photo": "https://media.api-sports.io/football/players/340547.png",
                "reason": "Thigh Injury",
                "since": "2026-09-06"
            },
            {
                "player": "P. Ciurria",
                "photo": "https://media.api-sports.io/football/players/31532.png",
                "reason": "Injury",
                "since": "2026-11-29"
            },
            {
                "player": "J. Ziolkowski",
                "photo": "https://media.api-sports.io/football/players/384543.png",
                "reason": "Foot Injury",
                "since": "2026-10-31"
            },
            {
                "player": "M. Pessina",
                "photo": "https://media.api-sports.io/football/players/30436.png",
                "reason": "Knee Injury",
                "since": "2026-10-31"
            },
            {
                "player": "C. Ngonge",
                "photo": "https://media.api-sports.io/football/players/85.png",
                "reason": "Injury",
                "since": "2026-11-29"
            },
            {
                "player": "L. Lucchesi",
                "photo": "https://media.api-sports.io/football/players/342018.png",
                "reason": "Red Card",
                "since": "2026-10-19"
            },
            {
                "player": "Y. Maye",
                "photo": "https://media.api-sports.io/football/players/436239.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "E. Zeballos",
                "photo": "https://media.api-sports.io/football/players/237090.png",
                "reason": "Knee Injury",
                "since": "2026-10-19"
            }
        ],
        "venezia": [
            {
                "player": "A. Duncan",
                "photo": "https://media.api-sports.io/football/players/30532.png",
                "reason": "Injury",
                "since": "2026-08-23"
            },
            {
                "player": "M. Moreno",
                "photo": "https://media.api-sports.io/football/players/421807.png",
                "reason": "Health problems",
                "since": "2026-08-28"
            },
            {
                "player": "P. Mazzocchi",
                "photo": "https://media.api-sports.io/football/players/31390.png",
                "reason": "Muscle Injury",
                "since": "2026-11-22"
            },
            {
                "player": "M. Dagasso",
                "photo": "https://media.api-sports.io/football/players/342025.png",
                "reason": "Inactive",
                "since": "2026-09-19"
            },
            {
                "player": "R. Haps",
                "photo": "https://media.api-sports.io/football/players/37144.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "B. Franjic",
                "photo": "https://media.api-sports.io/football/players/14704.png",
                "reason": "Shoulder Injury",
                "since": "2026-11-27"
            },
            {
                "player": "A. Adorante",
                "photo": "https://media.api-sports.io/football/players/212.png",
                "reason": "Hernia",
                "since": "2026-11-22"
            },
            {
                "player": "T. Basic",
                "photo": "https://media.api-sports.io/football/players/1266.png",
                "reason": "Muscle Injury",
                "since": "2026-11-22"
            },
            {
                "player": "A. Bella-Kotchap",
                "photo": "https://media.api-sports.io/football/players/25061.png",
                "reason": "Thigh Injury",
                "since": "2026-10-17"
            },
            {
                "player": "G. Busio",
                "photo": "https://media.api-sports.io/football/players/51266.png",
                "reason": "Thigh Injury",
                "since": "2026-10-17"
            },
            {
                "player": "M. Šverko",
                "photo": "https://media.api-sports.io/football/players/26095.png",
                "reason": "Hip Injury",
                "since": "2026-12-13"
            },
            {
                "player": "T. Correia",
                "photo": "https://media.api-sports.io/football/players/1482.png",
                "reason": "Thigh Injury",
                "since": "2026-11-27"
            }
        ],
        "lecce": [
            {
                "player": "L. Banda",
                "photo": "https://media.api-sports.io/football/players/118956.png",
                "reason": "Inactive",
                "since": "2026-08-23"
            },
            {
                "player": "M. Berisha",
                "photo": "https://media.api-sports.io/football/players/335071.png",
                "reason": "Thigh Injury",
                "since": "2026-11-01"
            },
            {
                "player": "W. Geubbels",
                "photo": "https://media.api-sports.io/football/players/120.png",
                "reason": "Muscle Injury",
                "since": "2026-11-01"
            },
            {
                "player": "O. Gandelman",
                "photo": "https://media.api-sports.io/football/players/126974.png",
                "reason": "Inactive",
                "since": "2026-09-20"
            },
            {
                "player": "Tiago Gabriel",
                "photo": "https://media.api-sports.io/football/players/455316.png",
                "reason": "Injury",
                "since": "2026-09-20"
            },
            {
                "player": "N. Stulic",
                "photo": "https://media.api-sports.io/football/players/264122.png",
                "reason": "Muscle Injury",
                "since": "2026-10-11"
            },
            {
                "player": "I. Ilic",
                "photo": "https://media.api-sports.io/football/players/46170.png",
                "reason": "Thigh Injury",
                "since": "2026-11-30"
            },
            {
                "player": "L. Coulibaly",
                "photo": "https://media.api-sports.io/football/players/1748.png",
                "reason": "Thigh Injury",
                "since": "2026-11-01"
            },
            {
                "player": "S. Pierotti",
                "photo": "https://media.api-sports.io/football/players/6662.png",
                "reason": "Ankle Injury",
                "since": "2026-11-30"
            },
            {
                "player": "K. Gaspar",
                "photo": "https://media.api-sports.io/football/players/291589.png",
                "reason": "Red Card",
                "since": "2026-11-01"
            },
            {
                "player": "M. Kaba",
                "photo": "https://media.api-sports.io/football/players/197779.png",
                "reason": "Thigh Injury",
                "since": "2026-11-30"
            }
        ],
        "genoa": [
            {
                "player": "E. Havel",
                "photo": "https://media.api-sports.io/football/players/162561.png",
                "reason": "Ankle Injury",
                "since": "2026-11-01"
            },
            {
                "player": "H. J. Traore",
                "photo": "https://media.api-sports.io/football/players/31057.png",
                "reason": "Muscle Injury",
                "since": "2026-08-22"
            },
            {
                "player": "C. Drameh",
                "photo": "https://media.api-sports.io/football/players/153411.png",
                "reason": "Inactive",
                "since": "2026-09-04"
            },
            {
                "player": "L. Venturino",
                "photo": "https://media.api-sports.io/football/players/452033.png",
                "reason": "Jumpers Knee",
                "since": "2026-11-08"
            },
            {
                "player": "J. Vasquez",
                "photo": "https://media.api-sports.io/football/players/35544.png",
                "reason": "Red Card",
                "since": "2026-09-20"
            },
            {
                "player": "Amorim",
                "photo": "https://media.api-sports.io/football/players/405239.png",
                "reason": "Ankle Injury",
                "since": "2026-10-10"
            },
            {
                "player": "L. Colombo",
                "photo": "https://media.api-sports.io/football/players/263481.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "F. Meichtry",
                "photo": "https://media.api-sports.io/football/players/475672.png",
                "reason": "Muscle Injury",
                "since": "2026-10-17"
            },
            {
                "player": "D. Sow",
                "photo": "https://media.api-sports.io/football/players/957.png",
                "reason": "Thigh Injury",
                "since": "2026-10-25"
            },
            {
                "player": "K. Ehizibue",
                "photo": "https://media.api-sports.io/football/players/36916.png",
                "reason": "Muscle Injury",
                "since": "2026-10-25"
            },
            {
                "player": "T. Baldanzi",
                "photo": "https://media.api-sports.io/football/players/288769.png",
                "reason": "Calf Injury",
                "since": "2026-11-28"
            },
            {
                "player": "L. Ostigard",
                "photo": "https://media.api-sports.io/football/players/18967.png",
                "reason": "Illness",
                "since": "2026-11-28"
            }
        ],
        "parma": [
            {
                "player": "S. Britschgi",
                "photo": "https://media.api-sports.io/football/players/499380.png",
                "reason": "Yellow Cards",
                "since": "2026-08-22"
            },
            {
                "player": "A. Joujou",
                "photo": "https://media.api-sports.io/football/players/289304.png",
                "reason": "Inactive",
                "since": "2026-08-22"
            },
            {
                "player": "A. Bernabe",
                "photo": "https://media.api-sports.io/football/players/628.png",
                "reason": "Inactive",
                "since": "2026-11-02"
            },
            {
                "player": "O. Diallo",
                "photo": "https://media.api-sports.io/football/players/432610.png",
                "reason": "Injury",
                "since": "2026-09-06"
            },
            {
                "player": "L. Valenti",
                "photo": "https://media.api-sports.io/football/players/6221.png",
                "reason": "Coach's Decision",
                "since": "2026-11-28"
            },
            {
                "player": "H. Nicolussi Caviglia",
                "photo": "https://media.api-sports.io/football/players/881.png",
                "reason": "Thigh Injury",
                "since": "2026-10-24"
            },
            {
                "player": "P. Almqvist",
                "photo": "https://media.api-sports.io/football/players/48193.png",
                "reason": "Calf Injury",
                "since": "2026-10-24"
            },
            {
                "player": "A. Ndiaye",
                "photo": "https://media.api-sports.io/football/players/203483.png",
                "reason": "Red Card",
                "since": "2026-11-21"
            },
            {
                "player": "N. Elphege",
                "photo": "https://media.api-sports.io/football/players/301924.png",
                "reason": "Illness",
                "since": "2026-10-28"
            },
            {
                "player": "D. Drobnic",
                "photo": "https://media.api-sports.io/football/players/576948.png",
                "reason": "Foot Injury",
                "since": "2026-11-28"
            },
            {
                "player": "D. Romero",
                "photo": "https://media.api-sports.io/football/players/194905.png",
                "reason": "Shoulder Injury",
                "since": "2026-11-28"
            }
        ],
        "cagliari": [
            {
                "player": "A. Albarracin",
                "photo": "https://media.api-sports.io/football/players/404523.png",
                "reason": "Inactive",
                "since": "2026-08-22"
            },
            {
                "player": "S. Esposito",
                "photo": "https://media.api-sports.io/football/players/215.png",
                "reason": "Injury",
                "since": "2026-08-22"
            },
            {
                "player": "Kevin",
                "photo": "https://media.api-sports.io/football/players/188319.png",
                "reason": "Personal Reasons",
                "since": "2026-09-07"
            },
            {
                "player": "Y. Mina",
                "photo": "https://media.api-sports.io/football/players/2484.png",
                "reason": "Thigh Injury",
                "since": "2026-11-30"
            },
            {
                "player": "Y. Sugawara",
                "photo": "https://media.api-sports.io/football/players/32887.png",
                "reason": "Inactive",
                "since": "2026-09-07"
            },
            {
                "player": "M. Nzola",
                "photo": "https://media.api-sports.io/football/players/31318.png",
                "reason": "Lacking Match Fitness",
                "since": "2026-09-19"
            },
            {
                "player": "Y. Trepy",
                "photo": "https://media.api-sports.io/football/players/584116.png",
                "reason": "Injury",
                "since": "2026-10-24"
            },
            {
                "player": "Riyad Idrissi",
                "photo": "https://media.api-sports.io/football/players/383026.png",
                "reason": "Jumpers Knee",
                "since": "2027-01-24"
            },
            {
                "player": "M. Felici",
                "photo": "https://media.api-sports.io/football/players/31734.png",
                "reason": "Knee Injury",
                "since": "2026-11-30"
            },
            {
                "player": "H. Winks",
                "photo": "https://media.api-sports.io/football/players/182.png",
                "reason": "Back Injury",
                "since": "2026-11-30"
            },
            {
                "player": "J. Liteta",
                "photo": "https://media.api-sports.io/football/players/417892.png",
                "reason": "Knee Injury",
                "since": "2026-11-30"
            },
            {
                "player": "M. Adopo",
                "photo": "https://media.api-sports.io/football/players/30505.png",
                "reason": "Muscle Injury",
                "since": "2026-11-30"
            }
        ],
        "torino": [
            {
                "player": "F. Anjorin",
                "photo": "https://media.api-sports.io/football/players/138777.png",
                "reason": "Hip Injury",
                "since": "2026-08-23"
            },
            {
                "player": "E. Comert",
                "photo": "https://media.api-sports.io/football/players/48372.png",
                "reason": "Red Card",
                "since": "2026-08-23"
            },
            {
                "player": "C. Biraghi",
                "photo": "https://media.api-sports.io/football/players/30396.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "F. Israel",
                "photo": "https://media.api-sports.io/football/players/56266.png",
                "reason": "Shoulder Injury",
                "since": "2026-11-28"
            },
            {
                "player": "C. Casadei",
                "photo": "https://media.api-sports.io/football/players/270507.png",
                "reason": "Rest",
                "since": "2026-09-19"
            },
            {
                "player": "P. Pellegri",
                "photo": "https://media.api-sports.io/football/players/123.png",
                "reason": "Jumpers Knee",
                "since": "2027-05-16"
            },
            {
                "player": "C. Adams",
                "photo": "https://media.api-sports.io/football/players/19524.png",
                "reason": "Muscle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "N. Fortini",
                "photo": "https://media.api-sports.io/football/players/437093.png",
                "reason": "Thigh Injury",
                "since": "2026-11-21"
            },
            {
                "player": "E. Ilkhan",
                "photo": "https://media.api-sports.io/football/players/336573.png",
                "reason": "Muscle Injury",
                "since": "2026-10-23"
            },
            {
                "player": "R. Rodriguez",
                "photo": "https://media.api-sports.io/football/players/1631.png",
                "reason": "Thigh Injury",
                "since": "2026-11-01"
            },
            {
                "player": "A. Cacciamani",
                "photo": "https://media.api-sports.io/football/players/471040.png",
                "reason": "Shoulder Injury",
                "since": "2026-11-01"
            },
            {
                "player": "R. Mandragora",
                "photo": "https://media.api-sports.io/football/players/30810.png",
                "reason": "Muscle Injury",
                "since": "2026-11-01"
            },
            {
                "player": "R. Belghali",
                "photo": "https://media.api-sports.io/football/players/303362.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "A. Ismajli",
                "photo": "https://media.api-sports.io/football/players/14329.png",
                "reason": "Thigh Injury",
                "since": "2026-11-28"
            }
        ],
        "ac-milan": [
            {
                "player": "Y. Fofana",
                "photo": "https://media.api-sports.io/football/players/22254.png",
                "reason": "Transfer negotiations",
                "since": "2026-08-28"
            },
            {
                "player": "S. Gimenez",
                "photo": "https://media.api-sports.io/football/players/94562.png",
                "reason": "Transfer negotiations",
                "since": "2026-08-28"
            },
            {
                "player": "R. Leao",
                "photo": "https://media.api-sports.io/football/players/22236.png",
                "reason": "Muscle Injury",
                "since": "2026-08-28"
            },
            {
                "player": "F. Tomori",
                "photo": "https://media.api-sports.io/football/players/19209.png",
                "reason": "Muscle Injury",
                "since": "2026-11-22"
            },
            {
                "player": "M. Gabbia",
                "photo": "https://media.api-sports.io/football/players/56473.png",
                "reason": "Thigh Injury",
                "since": "2026-11-30"
            },
            {
                "player": "A. Saelemaekers",
                "photo": "https://media.api-sports.io/football/players/1417.png",
                "reason": "Ankle Injury",
                "since": "2026-11-30"
            },
            {
                "player": "S. Chukwueze",
                "photo": "https://media.api-sports.io/football/players/1696.png",
                "reason": "Hip Injury",
                "since": "2026-11-30"
            },
            {
                "player": "M. Gila",
                "photo": "https://media.api-sports.io/football/players/162952.png",
                "reason": "Ankle Injury",
                "since": "2026-10-28"
            },
            {
                "player": "D. Moreira",
                "photo": "https://media.api-sports.io/football/players/335056.png",
                "reason": "Thigh Injury",
                "since": "2026-10-28"
            },
            {
                "player": "A. Rabiot",
                "photo": "https://media.api-sports.io/football/players/272.png",
                "reason": "Calf Injury",
                "since": "2026-10-28"
            },
            {
                "player": "R. Loftus-Cheek",
                "photo": "https://media.api-sports.io/football/players/2292.png",
                "reason": "Thigh Injury",
                "since": "2026-11-30"
            },
            {
                "player": "D. Bartesaghi",
                "photo": "https://media.api-sports.io/football/players/374359.png",
                "reason": "Leg Injury",
                "since": "2026-11-30"
            },
            {
                "player": "F. Camarda",
                "photo": "https://media.api-sports.io/football/players/436260.png",
                "reason": "Ankle Injury",
                "since": "2026-11-30"
            },
            {
                "player": "L. Modric",
                "photo": "https://media.api-sports.io/football/players/754.png",
                "reason": "Thigh Injury",
                "since": "2026-11-30"
            },
            {
                "player": "S. Pavlovic",
                "photo": "https://media.api-sports.io/football/players/45826.png",
                "reason": "Illness",
                "since": "2026-11-30"
            },
            {
                "player": "P. Terracciano",
                "photo": "https://media.api-sports.io/football/players/30394.png",
                "reason": "Shoulder Injury",
                "since": "2026-11-30"
            }
        ],
        "rb-leipzig": [
            {
                "player": "C. Nkunku",
                "photo": "https://media.api-sports.io/football/players/269.png",
                "reason": "Groin Injury",
                "since": "2026-10-24"
            },
            {
                "player": "C. Baumgartner",
                "photo": "https://media.api-sports.io/football/players/715.png",
                "reason": "Thigh Injury",
                "since": "2026-10-17"
            },
            {
                "player": "O. Nyland",
                "photo": "https://media.api-sports.io/football/players/19172.png",
                "reason": "Foot Injury",
                "since": "2026-08-29"
            },
            {
                "player": "A. Ouedraogo",
                "photo": "https://media.api-sports.io/football/players/380978.png",
                "reason": "Shoulder Injury",
                "since": "2026-11-29"
            },
            {
                "player": "Romulo Cardoso",
                "photo": "https://media.api-sports.io/football/players/326102.png",
                "reason": "Knee Injury",
                "since": "2026-09-05"
            },
            {
                "player": "V. Gebel",
                "photo": "https://media.api-sports.io/football/players/469695.png",
                "reason": "Knee Injury",
                "since": "2026-09-05"
            },
            {
                "player": "B. Gruda",
                "photo": "https://media.api-sports.io/football/players/328225.png",
                "reason": "Ankle Injury",
                "since": "2026-09-05"
            },
            {
                "player": "R. Reitz",
                "photo": "https://media.api-sports.io/football/players/203007.png",
                "reason": "Muscle Injury",
                "since": "2026-09-20"
            },
            {
                "player": "M. Guiu",
                "photo": "https://media.api-sports.io/football/players/392270.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-29"
            },
            {
                "player": "M. Esteve",
                "photo": "https://media.api-sports.io/football/players/179400.png",
                "reason": "Thigh Injury",
                "since": "2026-11-29"
            },
            {
                "player": "C. Lukeba",
                "photo": "https://media.api-sports.io/football/players/162761.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            }
        ],
        "atalanta": [
            {
                "player": "H. Ahanor",
                "photo": "https://media.api-sports.io/football/players/453906.png",
                "reason": "Muscle Injury",
                "since": "2026-08-31"
            },
            {
                "player": "T. Kristensen",
                "photo": "https://media.api-sports.io/football/players/281495.png",
                "reason": "Muscle Injury",
                "since": "2026-11-02"
            },
            {
                "player": "K. Sulemana",
                "photo": "https://media.api-sports.io/football/players/199837.png",
                "reason": "Knee Injury",
                "since": "2026-10-25"
            },
            {
                "player": "I. Hien",
                "photo": "https://media.api-sports.io/football/players/137976.png",
                "reason": "Muscle Injury",
                "since": "2026-11-30"
            },
            {
                "player": "G. Gaetano",
                "photo": "https://media.api-sports.io/football/players/325.png",
                "reason": "Muscle Injury",
                "since": "2026-11-02"
            },
            {
                "player": "O. Kossounou",
                "photo": "https://media.api-sports.io/football/players/48119.png",
                "reason": "Thigh Injury",
                "since": "2026-11-30"
            },
            {
                "player": "E. Elmas",
                "photo": "https://media.api-sports.io/football/players/1358.png",
                "reason": "Red Card",
                "since": "2026-10-18"
            },
            {
                "player": "F. Kessie",
                "photo": "https://media.api-sports.io/football/players/1642.png",
                "reason": "Calf Injury",
                "since": "2026-11-02"
            },
            {
                "player": "G. Raspadori",
                "photo": "https://media.api-sports.io/football/players/30543.png",
                "reason": "Thigh Injury",
                "since": "2026-11-02"
            },
            {
                "player": "G. Scalvini",
                "photo": "https://media.api-sports.io/football/players/289761.png",
                "reason": "Thigh Injury",
                "since": "2026-10-25"
            },
            {
                "player": "S. Kolasinac",
                "photo": "https://media.api-sports.io/football/players/1442.png",
                "reason": "Thigh Injury",
                "since": "2026-11-02"
            },
            {
                "player": "R. Bellanova",
                "photo": "https://media.api-sports.io/football/players/91422.png",
                "reason": "Thigh Injury",
                "since": "2026-11-02"
            },
            {
                "player": "G. Scamacca",
                "photo": "https://media.api-sports.io/football/players/30544.png",
                "reason": "Thigh Injury",
                "since": "2026-11-02"
            },
            {
                "player": "M. Carnesecchi",
                "photo": "https://media.api-sports.io/football/players/30417.png",
                "reason": "Knee Injury",
                "since": "2026-11-30"
            }
        ],
        "sassuolo": [
            {
                "player": "D. Berardi",
                "photo": "https://media.api-sports.io/football/players/30537.png",
                "reason": "Ankle Injury",
                "since": "2026-08-23"
            },
            {
                "player": "A. Pinamonti",
                "photo": "https://media.api-sports.io/football/players/31094.png",
                "reason": "Injury",
                "since": "2026-08-23"
            },
            {
                "player": "I. Kone",
                "photo": "https://media.api-sports.io/football/players/328046.png",
                "reason": "Broken Leg",
                "since": "2026-11-29"
            },
            {
                "player": "C. Volpato",
                "photo": "https://media.api-sports.io/football/players/342035.png",
                "reason": "Muscle Injury",
                "since": "2026-11-22"
            },
            {
                "player": "E. Pieragnolo",
                "photo": "https://media.api-sports.io/football/players/342055.png",
                "reason": "Jumpers Knee",
                "since": "2027-05-30"
            },
            {
                "player": "S. Walukiewicz",
                "photo": "https://media.api-sports.io/football/players/40582.png",
                "reason": "Muscle Injury",
                "since": "2026-09-18"
            },
            {
                "player": "Fali Candé",
                "photo": "https://media.api-sports.io/football/players/41371.png",
                "reason": "Jumpers Knee",
                "since": "2027-04-18"
            },
            {
                "player": "D. Boloca",
                "photo": "https://media.api-sports.io/football/players/291780.png",
                "reason": "Muscle Bruise",
                "since": "2027-03-14"
            },
            {
                "player": "Y. Paz",
                "photo": "https://media.api-sports.io/football/players/59513.png",
                "reason": "Jumpers Knee",
                "since": "2027-03-14"
            },
            {
                "player": "J. Idzes",
                "photo": "https://media.api-sports.io/football/players/37651.png",
                "reason": "Muscle Injury",
                "since": "2026-10-24"
            },
            {
                "player": "F. Leysen",
                "photo": "https://media.api-sports.io/football/players/290546.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "K. Thorstvedt",
                "photo": "https://media.api-sports.io/football/players/39143.png",
                "reason": "Red Card",
                "since": "2026-11-02"
            },
            {
                "player": "V. Adzic",
                "photo": "https://media.api-sports.io/football/players/339872.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            }
        ],
        "bologna": [
            {
                "player": "N. Casale",
                "photo": "https://media.api-sports.io/football/players/31099.png",
                "reason": "Muscle Injury",
                "since": "2026-08-24"
            },
            {
                "player": "O. El Azzouzi",
                "photo": "https://media.api-sports.io/football/players/319919.png",
                "reason": "Thigh Injury",
                "since": "2026-11-27"
            },
            {
                "player": "J. Rowe",
                "photo": "https://media.api-sports.io/football/players/278095.png",
                "reason": "Inactive",
                "since": "2026-08-31"
            },
            {
                "player": "R. Orsolini",
                "photo": "https://media.api-sports.io/football/players/30488.png",
                "reason": "Thigh Injury",
                "since": "2026-10-28"
            },
            {
                "player": "A. Dovbyk",
                "photo": "https://media.api-sports.io/football/players/15811.png",
                "reason": "Muscle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "N. Zortea",
                "photo": "https://media.api-sports.io/football/players/128461.png",
                "reason": "Hip Injury",
                "since": "2026-09-13"
            },
            {
                "player": "E. Holm",
                "photo": "https://media.api-sports.io/football/players/47985.png",
                "reason": "Thigh Injury",
                "since": "2026-11-27"
            },
            {
                "player": "S. Mbangula",
                "photo": "https://media.api-sports.io/football/players/346866.png",
                "reason": "Injury",
                "since": "2026-10-11"
            },
            {
                "player": "J. Odgaard",
                "photo": "https://media.api-sports.io/football/players/30542.png",
                "reason": "Thigh Injury",
                "since": "2026-10-11"
            },
            {
                "player": "R. Piccoli",
                "photo": "https://media.api-sports.io/football/players/30440.png",
                "reason": "Hamstring Injury",
                "since": "2026-10-31"
            },
            {
                "player": "L. De Silvestri",
                "photo": "https://media.api-sports.io/football/players/30498.png",
                "reason": "Calf Injury",
                "since": "2026-11-27"
            },
            {
                "player": "J. Enem",
                "photo": "https://media.api-sports.io/football/players/349185.png",
                "reason": "Achilles Tendon Injury",
                "since": "2026-11-27"
            },
            {
                "player": "T. Heggem",
                "photo": "https://media.api-sports.io/football/players/39254.png",
                "reason": "Coach's decision",
                "since": "2026-11-22"
            },
            {
                "player": "J. Miranda",
                "photo": "https://media.api-sports.io/football/players/134.png",
                "reason": "Muscle Injury",
                "since": "2026-11-27"
            }
        ],
        "lazio": [
            {
                "player": "D. Cataldi",
                "photo": "https://media.api-sports.io/football/players/1852.png",
                "reason": "Groin Injury",
                "since": "2026-09-07"
            },
            {
                "player": "S. Gigot",
                "photo": "https://media.api-sports.io/football/players/1775.png",
                "reason": "Inactive",
                "since": "2026-08-30"
            },
            {
                "player": "N. Rovella",
                "photo": "https://media.api-sports.io/football/players/30784.png",
                "reason": "Calf Injury",
                "since": "2026-11-01"
            },
            {
                "player": "L. Pellegrini",
                "photo": "https://media.api-sports.io/football/players/30554.png",
                "reason": "Inactive",
                "since": "2026-10-11"
            },
            {
                "player": "A. Marusic",
                "photo": "https://media.api-sports.io/football/players/1844.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "Patric",
                "photo": "https://media.api-sports.io/football/players/1841.png",
                "reason": "Sprained Ankle",
                "since": "2026-11-08"
            },
            {
                "player": "A. Furlanetto",
                "photo": "https://media.api-sports.io/football/players/63934.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "F. Dele-Bashiru",
                "photo": "https://media.api-sports.io/football/players/144740.png",
                "reason": "Muscle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "D. Doekhi",
                "photo": "https://media.api-sports.io/football/players/37117.png",
                "reason": "Hand Injury",
                "since": "2026-09-12"
            },
            {
                "player": "M. Cancellieri",
                "photo": "https://media.api-sports.io/football/players/286474.png",
                "reason": "Leg Injury",
                "since": "2026-10-18"
            },
            {
                "player": "A. Gudmundsson",
                "photo": "https://media.api-sports.io/football/players/2799.png",
                "reason": "Shoulder Injury",
                "since": "2026-11-01"
            },
            {
                "player": "J. Sutalo",
                "photo": "https://media.api-sports.io/football/players/14701.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "N. Tavares",
                "photo": "https://media.api-sports.io/football/players/41577.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "M. Zaccagni",
                "photo": "https://media.api-sports.io/football/players/30937.png",
                "reason": "Thigh Injury",
                "since": "2026-11-21"
            },
            {
                "player": "K. Taylor",
                "photo": "https://media.api-sports.io/football/players/38749.png",
                "reason": "Thigh Injury",
                "since": "2026-11-28"
            }
        ],
        "as-roma": [
            {
                "player": "L. Pellegrini",
                "photo": "https://media.api-sports.io/football/players/782.png",
                "reason": "Thigh Injury",
                "since": "2026-11-29"
            },
            {
                "player": "D. Rensch",
                "photo": "https://media.api-sports.io/football/players/162452.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "M. Bah",
                "photo": "https://media.api-sports.io/football/players/626686.png",
                "reason": "Knee Injury",
                "since": "2026-10-27"
            },
            {
                "player": "E. Ndicka",
                "photo": "https://media.api-sports.io/football/players/1807.png",
                "reason": "Illness",
                "since": "2026-09-14"
            },
            {
                "player": "B. Cristante",
                "photo": "https://media.api-sports.io/football/players/778.png",
                "reason": "Knee Injury",
                "since": "2026-10-17"
            },
            {
                "player": "K. Koulierakis",
                "photo": "https://media.api-sports.io/football/players/162409.png",
                "reason": "Knock",
                "since": "2026-10-11"
            },
            {
                "player": "M. Svilar",
                "photo": "https://media.api-sports.io/football/players/556.png",
                "reason": "Toe Injury",
                "since": "2026-10-31"
            },
            {
                "player": "P. Dybala",
                "photo": "https://media.api-sports.io/football/players/875.png",
                "reason": "Calf Injury",
                "since": "2026-10-31"
            },
            {
                "player": "M. Kone",
                "photo": "https://media.api-sports.io/football/players/22147.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "D. Malen",
                "photo": "https://media.api-sports.io/football/players/249.png",
                "reason": "Red Card",
                "since": "2026-10-17"
            },
            {
                "player": "D. S. Vasquez Llach",
                "photo": "https://media.api-sports.io/football/players/81012.png",
                "reason": "Inactive",
                "since": "2026-11-29"
            }
        ],
        "frosinone": [
            {
                "player": "F. Ghedjemis",
                "photo": "https://media.api-sports.io/football/players/334915.png",
                "reason": "Calf Injury",
                "since": "2026-08-29"
            },
            {
                "player": "F. Grillitsch",
                "photo": "https://media.api-sports.io/football/players/719.png",
                "reason": "Thigh Injury",
                "since": "2026-11-22"
            },
            {
                "player": "D. Birligea",
                "photo": "https://media.api-sports.io/football/players/126892.png",
                "reason": "Thigh Injury",
                "since": "2026-11-28"
            },
            {
                "player": "G. Bracaglia",
                "photo": "https://media.api-sports.io/football/players/379504.png",
                "reason": "Yellow Cards",
                "since": "2026-11-22"
            },
            {
                "player": "A. Raimondo",
                "photo": "https://media.api-sports.io/football/players/314254.png",
                "reason": "Ankle Injury",
                "since": "2026-11-22"
            }
        ],
        "napoli": [
            {
                "player": "S. McTominay",
                "photo": "https://media.api-sports.io/football/players/903.png",
                "reason": "Heart Problems",
                "since": "2026-09-20"
            },
            {
                "player": "Giovane",
                "photo": "https://media.api-sports.io/football/players/312615.png",
                "reason": "Groin Injury",
                "since": "2026-09-20"
            },
            {
                "player": "L. Marianucci",
                "photo": "https://media.api-sports.io/football/players/388547.png",
                "reason": "Knee Injury",
                "since": "2026-09-20"
            },
            {
                "player": "A. Buongiorno",
                "photo": "https://media.api-sports.io/football/players/31226.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "Alisson Santos",
                "photo": "https://media.api-sports.io/football/players/310943.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "F. Anguissa",
                "photo": "https://media.api-sports.io/football/players/3406.png",
                "reason": "Groin Injury",
                "since": "2026-10-10"
            },
            {
                "player": "A. Meret",
                "photo": "https://media.api-sports.io/football/players/312.png",
                "reason": "Back Injury",
                "since": "2026-11-29"
            },
            {
                "player": "L. Spinazzola",
                "photo": "https://media.api-sports.io/football/players/862.png",
                "reason": "Thigh Injury",
                "since": "2026-11-01"
            },
            {
                "player": "C. Favasuli",
                "photo": "https://media.api-sports.io/football/players/348532.png",
                "reason": "Thigh Injury",
                "since": "2026-11-01"
            },
            {
                "player": "M. Olivera",
                "photo": "https://media.api-sports.io/football/players/47254.png",
                "reason": "Groin Injury",
                "since": "2026-10-10"
            },
            {
                "player": "A. Vergara",
                "photo": "https://media.api-sports.io/football/players/347395.png",
                "reason": "Injury",
                "since": "2026-11-29"
            },
            {
                "player": "David Neres",
                "photo": "https://media.api-sports.io/football/players/552.png",
                "reason": "Thigh Injury",
                "since": "2026-11-21"
            },
            {
                "player": "B. Badiashile",
                "photo": "https://media.api-sports.io/football/players/95.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "R. Hojlund",
                "photo": "https://media.api-sports.io/football/players/288006.png",
                "reason": "Illness",
                "since": "2026-11-01"
            },
            {
                "player": "S. Lobotka",
                "photo": "https://media.api-sports.io/football/players/47439.png",
                "reason": "Ankle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "V. Milinkovic-Savic",
                "photo": "https://media.api-sports.io/football/players/31156.png",
                "reason": "Muscle Injury",
                "since": "2026-11-01"
            },
            {
                "player": "G. Di Lorenzo",
                "photo": "https://media.api-sports.io/football/players/31042.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "K. De Bruyne",
                "photo": "https://media.api-sports.io/football/players/629.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            }
        ],
        "fiorentina": [
            {
                "player": "R. Sottil",
                "photo": "https://media.api-sports.io/football/players/31507.png",
                "reason": "Back Injury",
                "since": "2027-03-07"
            },
            {
                "player": "F. Parisi",
                "photo": "https://media.api-sports.io/football/players/136087.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "A. Atta",
                "photo": "https://media.api-sports.io/football/players/347644.png",
                "reason": "Abdominal strain",
                "since": "2026-11-02"
            },
            {
                "player": "L. Ranieri",
                "photo": "https://media.api-sports.io/football/players/31642.png",
                "reason": "Leg Injury",
                "since": "2026-11-02"
            },
            {
                "player": "M. Pongracic",
                "photo": "https://media.api-sports.io/football/players/1084.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "Viery",
                "photo": "https://media.api-sports.io/football/players/424277.png",
                "reason": "Thigh Injury",
                "since": "2026-11-29"
            }
        ],
        "1-fc-koln": [
            {
                "player": "T. Hubers",
                "photo": "https://media.api-sports.io/football/players/90641.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "S. Sebulonsen",
                "photo": "https://media.api-sports.io/football/players/191740.png",
                "reason": "Muscle Injury",
                "since": "2026-09-04"
            },
            {
                "player": "L. Waldschmidt",
                "photo": "https://media.api-sports.io/football/players/26260.png",
                "reason": "Muscle Injury",
                "since": "2026-09-04"
            },
            {
                "player": "T. Dallinga",
                "photo": "https://media.api-sports.io/football/players/93016.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "S. El Mala",
                "photo": "https://media.api-sports.io/football/players/432310.png",
                "reason": "Illness",
                "since": "2026-09-04"
            },
            {
                "player": "P. Okon-Engstler",
                "photo": "https://media.api-sports.io/football/players/441269.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "R. Ache",
                "photo": "https://media.api-sports.io/football/players/37439.png",
                "reason": "Thigh Injury",
                "since": "2026-11-01"
            },
            {
                "player": "A. Castro-Montes",
                "photo": "https://media.api-sports.io/football/players/8641.png",
                "reason": "Calf Injury",
                "since": "2026-11-28"
            },
            {
                "player": "E. Skhiri",
                "photo": "https://media.api-sports.io/football/players/21587.png",
                "reason": "Ankle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "R. van den Berg",
                "photo": "https://media.api-sports.io/football/players/287916.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "I. Rondic",
                "photo": "https://media.api-sports.io/football/players/80497.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "L. Lochoshvili",
                "photo": "https://media.api-sports.io/football/players/61224.png",
                "reason": "Head Injury",
                "since": "2026-11-28"
            }
        ],
        "1899-hoffenheim": [
            {
                "player": "F. Asllani",
                "photo": "https://media.api-sports.io/football/players/202501.png",
                "reason": "Injury",
                "since": "2026-09-05"
            },
            {
                "player": "T. Lemperle",
                "photo": "https://media.api-sports.io/football/players/203040.png",
                "reason": "Thigh Injury",
                "since": "2026-10-25"
            },
            {
                "player": "A. Prass",
                "photo": "https://media.api-sports.io/football/players/7327.png",
                "reason": "Red Card",
                "since": "2026-10-31"
            },
            {
                "player": "Bernardo",
                "photo": "https://media.api-sports.io/football/players/18964.png",
                "reason": "Red Card",
                "since": "2026-10-18"
            },
            {
                "player": "A. Hajdari",
                "photo": "https://media.api-sports.io/football/players/278453.png",
                "reason": "Foot Injury",
                "since": "2026-11-29"
            },
            {
                "player": "B. Conte",
                "photo": "https://media.api-sports.io/football/players/279905.png",
                "reason": "Groin Injury",
                "since": "2026-10-31"
            },
            {
                "player": "V. Coufal",
                "photo": "https://media.api-sports.io/football/players/1231.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "N. De Cat",
                "photo": "https://media.api-sports.io/football/players/453903.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "V. Gendrey",
                "photo": "https://media.api-sports.io/football/players/127631.png",
                "reason": "Ankle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "P. Wimmer",
                "photo": "https://media.api-sports.io/football/players/126642.png",
                "reason": "Thigh Injury",
                "since": "2026-10-31"
            },
            {
                "player": "R. Hranac",
                "photo": "https://media.api-sports.io/football/players/162964.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "W. Burger",
                "photo": "https://media.api-sports.io/football/players/37153.png",
                "reason": "Rib Injury",
                "since": "2026-11-29"
            },
            {
                "player": "O. Kabak",
                "photo": "https://media.api-sports.io/football/players/26300.png",
                "reason": "Red Card",
                "since": "2026-11-29"
            }
        ],
        "fsv-mainz-05": [
            {
                "player": "B. Hollerbach",
                "photo": "https://media.api-sports.io/football/players/162946.png",
                "reason": "Lacking Match Fitness",
                "since": "2026-08-29"
            },
            {
                "player": "E. Martel",
                "photo": "https://media.api-sports.io/football/players/162480.png",
                "reason": "Knee Injury",
                "since": "2026-09-12"
            },
            {
                "player": "P. Nebel",
                "photo": "https://media.api-sports.io/football/players/202736.png",
                "reason": "Muscle Injury",
                "since": "2026-10-10"
            },
            {
                "player": "Silas",
                "photo": "https://media.api-sports.io/football/players/20617.png",
                "reason": "Broken Shinbone",
                "since": "2026-11-28"
            },
            {
                "player": "D. Kohr",
                "photo": "https://media.api-sports.io/football/players/979.png",
                "reason": "Foot Injury",
                "since": "2026-11-28"
            },
            {
                "player": "S. Widmer",
                "photo": "https://media.api-sports.io/football/players/48378.png",
                "reason": "Knee Injury",
                "since": "2026-10-10"
            },
            {
                "player": "R. Zentner",
                "photo": "https://media.api-sports.io/football/players/25906.png",
                "reason": "Hand Injury",
                "since": "2026-10-24"
            },
            {
                "player": "O. Ruoppi",
                "photo": "https://media.api-sports.io/football/players/318083.png",
                "reason": "Knee Injury",
                "since": "2026-10-30"
            },
            {
                "player": "P. Mwene",
                "photo": "https://media.api-sports.io/football/players/25915.png",
                "reason": "Ankle Injury",
                "since": "2026-11-28"
            }
        ],
        "sc-paderborn-07": [
            {
                "player": "N. Awortwie-Grant",
                "photo": "https://media.api-sports.io/football/players/373443.png",
                "reason": "Knee Injury",
                "since": "2026-11-21"
            },
            {
                "player": "L. Eickel",
                "photo": "https://media.api-sports.io/football/players/606733.png",
                "reason": "Back Injury",
                "since": "2026-10-10"
            },
            {
                "player": "T. Gayret",
                "photo": "https://media.api-sports.io/football/players/108640.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "S. Michel",
                "photo": "https://media.api-sports.io/football/players/24826.png",
                "reason": "Injury",
                "since": "2026-10-31"
            },
            {
                "player": "F. Gotze",
                "photo": "https://media.api-sports.io/football/players/25289.png",
                "reason": "Concussion",
                "since": "2026-09-05"
            },
            {
                "player": "S. Klaas",
                "photo": "https://media.api-sports.io/football/players/26333.png",
                "reason": "Muscle Injury",
                "since": "2026-10-24"
            },
            {
                "player": "M. Hoffmeier",
                "photo": "https://media.api-sports.io/football/players/119173.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "O. Batista Meier",
                "photo": "https://media.api-sports.io/football/players/70099.png",
                "reason": "Ankle Injury",
                "since": "2026-10-31"
            }
        ],
        "borussia-monchengladbach": [
            {
                "player": "J. Castrop",
                "photo": "https://media.api-sports.io/football/players/280358.png",
                "reason": "Shoulder Injury",
                "since": "2026-10-23"
            },
            {
                "player": "F. C. Chiarodia",
                "photo": "https://media.api-sports.io/football/players/322627.png",
                "reason": "Muscle Injury",
                "since": "2026-08-29"
            },
            {
                "player": "T. Cvancara",
                "photo": "https://media.api-sports.io/football/players/80434.png",
                "reason": "Groin Injury",
                "since": "2026-08-29"
            },
            {
                "player": "Y. Konoplya",
                "photo": "https://media.api-sports.io/football/players/125418.png",
                "reason": "Knee Injury",
                "since": "2026-09-19"
            },
            {
                "player": "Z. Uno",
                "photo": "https://media.api-sports.io/football/players/351084.png",
                "reason": "Lacking Match Fitness",
                "since": "2026-09-19"
            },
            {
                "player": "D. Hashioka",
                "photo": "https://media.api-sports.io/football/players/33095.png",
                "reason": "Injury",
                "since": "2026-11-27"
            },
            {
                "player": "E. Leopold",
                "photo": "https://media.api-sports.io/football/players/178250.png",
                "reason": "Knee Injury",
                "since": "2026-11-27"
            },
            {
                "player": "N. Kuhn",
                "photo": "https://media.api-sports.io/football/players/38753.png",
                "reason": "Muscle Injury",
                "since": "2026-11-06"
            },
            {
                "player": "T. Kleindienst",
                "photo": "https://media.api-sports.io/football/players/26256.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "F. Honorat",
                "photo": "https://media.api-sports.io/football/players/20784.png",
                "reason": "Muscle Injury",
                "since": "2026-11-06"
            },
            {
                "player": "K. Itakura",
                "photo": "https://media.api-sports.io/football/players/38114.png",
                "reason": "Red Card",
                "since": "2026-11-21"
            },
            {
                "player": "H. Bolin",
                "photo": "https://media.api-sports.io/football/players/335095.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "K. Diks",
                "photo": "https://media.api-sports.io/football/players/31043.png",
                "reason": "Personal Reasons",
                "since": "2026-11-06"
            },
            {
                "player": "F. Fleck",
                "photo": "https://media.api-sports.io/football/players/585704.png",
                "reason": "Muscle Injury",
                "since": "2026-11-06"
            },
            {
                "player": "J. Leszczynski",
                "photo": "https://media.api-sports.io/football/players/462217.png",
                "reason": "Knee Injury",
                "since": "2026-11-27"
            },
            {
                "player": "I. Lidberg",
                "photo": "https://media.api-sports.io/football/players/47895.png",
                "reason": "Thigh Injury",
                "since": "2026-10-23"
            },
            {
                "player": "M. Nicolas",
                "photo": "https://media.api-sports.io/football/players/25626.png",
                "reason": "Injury",
                "since": "2026-11-06"
            },
            {
                "player": "L. Ullrich",
                "photo": "https://media.api-sports.io/football/players/327646.png",
                "reason": "Broken Collarbone",
                "since": "2026-11-27"
            },
            {
                "player": "R. Hack",
                "photo": "https://media.api-sports.io/football/players/725.png",
                "reason": "Muscle Injury",
                "since": "2026-11-27"
            }
        ],
        "union-berlin": [
            {
                "player": "O. Burke",
                "photo": "https://media.api-sports.io/football/players/1124.png",
                "reason": "Achilles Tendon Injury",
                "since": "2026-09-18"
            },
            {
                "player": "M. Friedrich",
                "photo": "https://media.api-sports.io/football/players/24839.png",
                "reason": "Knock",
                "since": "2026-09-18"
            },
            {
                "player": "A. Ilic",
                "photo": "https://media.api-sports.io/football/players/45892.png",
                "reason": "Illness",
                "since": "2026-11-01"
            },
            {
                "player": "A. Markgraf",
                "photo": "https://media.api-sports.io/football/players/413294.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "S. Nsoki",
                "photo": "https://media.api-sports.io/football/players/270.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "F. Ronnow",
                "photo": "https://media.api-sports.io/football/players/1798.png",
                "reason": "Muscle Injury",
                "since": "2026-08-29"
            },
            {
                "player": "K. Imeri",
                "photo": "https://media.api-sports.io/football/players/48612.png",
                "reason": "Injury",
                "since": "2026-10-24"
            },
            {
                "player": "J. Juranovic",
                "photo": "https://media.api-sports.io/football/players/14330.png",
                "reason": "Illness",
                "since": "2026-11-28"
            },
            {
                "player": "R. Skov",
                "photo": "https://media.api-sports.io/football/players/1298.png",
                "reason": "Injury",
                "since": "2026-11-28"
            },
            {
                "player": "F. Uduokhai",
                "photo": "https://media.api-sports.io/football/players/25406.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "L. Burcu",
                "photo": "https://media.api-sports.io/football/players/430354.png",
                "reason": "Injury",
                "since": "2026-11-28"
            },
            {
                "player": "R. Khedira",
                "photo": "https://media.api-sports.io/football/players/25300.png",
                "reason": "Injury",
                "since": "2026-11-28"
            },
            {
                "player": "Z. Van Den Bosch",
                "photo": "https://media.api-sports.io/football/players/303679.png",
                "reason": "Yellow Cards",
                "since": "2026-11-28"
            }
        ],
        "eintracht-frankfurt": [
            {
                "player": "N. Collins",
                "photo": "https://media.api-sports.io/football/players/269531.png",
                "reason": "Back Injury",
                "since": "2026-09-06"
            },
            {
                "player": "R. Doan",
                "photo": "https://media.api-sports.io/football/players/2598.png",
                "reason": "Muscle Injury",
                "since": "2026-08-29"
            },
            {
                "player": "A. Knauff",
                "photo": "https://media.api-sports.io/football/players/161922.png",
                "reason": "Muscle Injury",
                "since": "2026-09-12"
            },
            {
                "player": "J. Ngankam",
                "photo": "https://media.api-sports.io/football/players/162771.png",
                "reason": "Groin Injury",
                "since": "2026-11-28"
            },
            {
                "player": "F. Chaibi",
                "photo": "https://media.api-sports.io/football/players/276670.png",
                "reason": "Illness",
                "since": "2026-09-19"
            },
            {
                "player": "J. Maluze",
                "photo": "https://media.api-sports.io/football/players/585451.png",
                "reason": "Illness",
                "since": "2026-10-10"
            },
            {
                "player": "M. Pimpong",
                "photo": "https://media.api-sports.io/football/players/585850.png",
                "reason": "Muscle Injury",
                "since": "2026-10-24"
            },
            {
                "player": "E. Baum",
                "photo": "https://media.api-sports.io/football/players/382492.png",
                "reason": "Red Card",
                "since": "2026-11-21"
            },
            {
                "player": "C. Uzun",
                "photo": "https://media.api-sports.io/football/players/339887.png",
                "reason": "Illness",
                "since": "2026-11-28"
            }
        ],
        "bayern-munchen": [
            {
                "player": "T. Buchmann",
                "photo": "https://media.api-sports.io/football/players/330612.png",
                "reason": "Knee Injury",
                "since": "2026-10-25"
            },
            {
                "player": "S. Gnabry",
                "photo": "https://media.api-sports.io/football/players/510.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "J. Musiala",
                "photo": "https://media.api-sports.io/football/players/181812.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "M. Neuer",
                "photo": "https://media.api-sports.io/football/players/497.png",
                "reason": "Foot Injury",
                "since": "2026-11-28"
            },
            {
                "player": "L. Diaz",
                "photo": "https://media.api-sports.io/football/players/2489.png",
                "reason": "Muscle Injury",
                "since": "2026-11-20"
            },
            {
                "player": "Kim Min-Jae",
                "photo": "https://media.api-sports.io/football/players/2897.png",
                "reason": "Groin Injury",
                "since": "2026-10-25"
            },
            {
                "player": "J. Kimmich",
                "photo": "https://media.api-sports.io/football/players/502.png",
                "reason": "Personal Reasons",
                "since": "2026-10-25"
            },
            {
                "player": "A. Pavlovic",
                "photo": "https://media.api-sports.io/football/players/328033.png",
                "reason": "Calf Injury",
                "since": "2026-10-25"
            },
            {
                "player": "A. Davies",
                "photo": "https://media.api-sports.io/football/players/509.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-28"
            },
            {
                "player": "I. Saibari",
                "photo": "https://media.api-sports.io/football/players/161897.png",
                "reason": "Ankle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "H. Kane",
                "photo": "https://media.api-sports.io/football/players/184.png",
                "reason": "Ankle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "M. Olise",
                "photo": "https://media.api-sports.io/football/players/19617.png",
                "reason": "Leg Injury",
                "since": "2026-11-28"
            }
        ],
        "vfb-stuttgart": [
            {
                "player": "J. Arevalo",
                "photo": "https://media.api-sports.io/football/players/350799.png",
                "reason": "Back Injury",
                "since": "2026-09-04"
            },
            {
                "player": "L. Assignon",
                "photo": "https://media.api-sports.io/football/players/180731.png",
                "reason": "Shoulder Injury",
                "since": "2026-09-19"
            },
            {
                "player": "J. Diehl",
                "photo": "https://media.api-sports.io/football/players/287927.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "C. Fuhrich",
                "photo": "https://media.api-sports.io/football/players/24798.png",
                "reason": "Muscle Injury",
                "since": "2026-08-28"
            },
            {
                "player": "L. Jaquez",
                "photo": "https://media.api-sports.io/football/players/349344.png",
                "reason": "Ribs Injury",
                "since": "2026-11-21"
            },
            {
                "player": "N. Nartey",
                "photo": "https://media.api-sports.io/football/players/24806.png",
                "reason": "Thigh Injury",
                "since": "2026-10-23"
            },
            {
                "player": "L. Sauer",
                "photo": "https://media.api-sports.io/football/players/342163.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "D. Seimen",
                "photo": "https://media.api-sports.io/football/players/327993.png",
                "reason": "Thigh Injury",
                "since": "2026-09-19"
            },
            {
                "player": "D. Zagadou",
                "photo": "https://media.api-sports.io/football/players/13.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "T. Tomas",
                "photo": "https://media.api-sports.io/football/players/265363.png",
                "reason": "Muscle Injury",
                "since": "2026-10-23"
            },
            {
                "player": "M. Herwerth",
                "photo": "https://media.api-sports.io/football/players/420353.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "A. Al Dakhil",
                "photo": "https://media.api-sports.io/football/players/323449.png",
                "reason": "Knee Injury",
                "since": "2026-10-17"
            },
            {
                "player": "M. Mittelstadt",
                "photo": "https://media.api-sports.io/football/players/25342.png",
                "reason": "Heel Injury",
                "since": "2026-10-17"
            },
            {
                "player": "A. Stiller",
                "photo": "https://media.api-sports.io/football/players/137210.png",
                "reason": "Groin Injury",
                "since": "2026-11-21"
            },
            {
                "player": "J. Vagnoman",
                "photo": "https://media.api-sports.io/football/players/24868.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            }
        ],
        "sv-elversberg": [
            {
                "player": "L. Seifert",
                "photo": "https://media.api-sports.io/football/players/583807.png",
                "reason": "Ankle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "T. Zimmerschied",
                "photo": "https://media.api-sports.io/football/players/177362.png",
                "reason": "Ankle Injury",
                "since": "2026-10-30"
            },
            {
                "player": "F. Onyeka",
                "photo": "https://media.api-sports.io/football/players/392254.png",
                "reason": "Foot Injury",
                "since": "2026-10-17"
            },
            {
                "player": "C. Campbell",
                "photo": "https://media.api-sports.io/football/players/328617.png",
                "reason": "Ankle Injury",
                "since": "2026-10-17"
            },
            {
                "player": "N. Darvich",
                "photo": "https://media.api-sports.io/football/players/412704.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "J. Gyamerah",
                "photo": "https://media.api-sports.io/football/players/25063.png",
                "reason": "Thigh Injury",
                "since": "2026-10-30"
            },
            {
                "player": "N. Mickelson",
                "photo": "https://media.api-sports.io/football/players/39331.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            }
        ],
        "bayer-leverkusen": [
            {
                "player": "E. Ben Seghir",
                "photo": "https://media.api-sports.io/football/players/343320.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "M. Culbreath",
                "photo": "https://media.api-sports.io/football/players/444961.png",
                "reason": "Foot Injury",
                "since": "2026-10-25"
            },
            {
                "player": "K. Eichhorn",
                "photo": "https://media.api-sports.io/football/players/503467.png",
                "reason": "Illness",
                "since": "2026-11-29"
            },
            {
                "player": "M. Terrier",
                "photo": "https://media.api-sports.io/football/players/663.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "G. Doue",
                "photo": "https://media.api-sports.io/football/players/161747.png",
                "reason": "Calf Injury",
                "since": "2026-10-31"
            },
            {
                "player": "N. Tella",
                "photo": "https://media.api-sports.io/football/players/231029.png",
                "reason": "Injury",
                "since": "2026-09-20"
            },
            {
                "player": "C. Kofane",
                "photo": "https://media.api-sports.io/football/players/505295.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "L. Bade",
                "photo": "https://media.api-sports.io/football/players/174918.png",
                "reason": "Head Injury",
                "since": "2026-10-31"
            },
            {
                "player": "M. Diaby",
                "photo": "https://media.api-sports.io/football/players/277.png",
                "reason": "Hamstring Injury",
                "since": "2026-10-31"
            },
            {
                "player": "L. Vazquez",
                "photo": "https://media.api-sports.io/football/players/757.png",
                "reason": "Injury",
                "since": "2026-11-29"
            }
        ],
        "sc-freiburg": [
            {
                "player": "F. Muslija",
                "photo": "https://media.api-sports.io/football/players/25383.png",
                "reason": "Knee Injury",
                "since": "2026-08-30"
            },
            {
                "player": "P. Osterhage",
                "photo": "https://media.api-sports.io/football/players/163022.png",
                "reason": "Muscle Injury",
                "since": "2026-09-05"
            },
            {
                "player": "R. Yamamoto",
                "photo": "https://media.api-sports.io/football/players/33805.png",
                "reason": "Injury",
                "since": "2026-08-30"
            },
            {
                "player": "B. Ogbus",
                "photo": "https://media.api-sports.io/football/players/361393.png",
                "reason": "Injury",
                "since": "2026-10-11"
            },
            {
                "player": "B. Yilmaz",
                "photo": "https://media.api-sports.io/football/players/353142.png",
                "reason": "Red Card",
                "since": "2026-11-21"
            },
            {
                "player": "Y. Suzuki",
                "photo": "https://media.api-sports.io/football/players/199143.png",
                "reason": "Red Card",
                "since": "2026-10-18"
            },
            {
                "player": "P. Treu",
                "photo": "https://media.api-sports.io/football/players/178769.png",
                "reason": "Ankle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "Y. Engelhardt",
                "photo": "https://media.api-sports.io/football/players/178709.png",
                "reason": "Injury",
                "since": "2026-10-25"
            }
        ],
        "werder-bremen": [
            {
                "player": "F. Agu",
                "photo": "https://media.api-sports.io/football/players/26319.png",
                "reason": "Calf Injury",
                "since": "2026-11-27"
            },
            {
                "player": "K. Topp",
                "photo": "https://media.api-sports.io/football/players/334334.png",
                "reason": "Knee Injury",
                "since": "2026-11-27"
            },
            {
                "player": "M. Weiser",
                "photo": "https://media.api-sports.io/football/players/973.png",
                "reason": "Knee Injury",
                "since": "2026-09-05"
            },
            {
                "player": "O. Wojcik",
                "photo": "https://media.api-sports.io/football/players/270836.png",
                "reason": "Muscle Injury",
                "since": "2026-08-30"
            },
            {
                "player": "J. Njinmah",
                "photo": "https://media.api-sports.io/football/players/177807.png",
                "reason": "Muscle Injury",
                "since": "2026-11-27"
            },
            {
                "player": "J. Stage",
                "photo": "https://media.api-sports.io/football/players/15592.png",
                "reason": "Muscle Injury",
                "since": "2026-11-27"
            },
            {
                "player": "S. Lynen",
                "photo": "https://media.api-sports.io/football/players/38798.png",
                "reason": "Hip Injury",
                "since": "2026-10-17"
            },
            {
                "player": "M. N'Diaye",
                "photo": "https://media.api-sports.io/football/players/175415.png",
                "reason": "Groin Injury",
                "since": "2026-11-27"
            },
            {
                "player": "S. Alvero",
                "photo": "https://media.api-sports.io/football/players/193720.png",
                "reason": "Calf Injury",
                "since": "2026-11-27"
            },
            {
                "player": "S. Musah",
                "photo": "https://media.api-sports.io/football/players/432519.png",
                "reason": "Muscle Injury",
                "since": "2026-11-27"
            },
            {
                "player": "P. Erevbenagie",
                "photo": "https://media.api-sports.io/football/players/623771.png",
                "reason": "Ankle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "N. Stark",
                "photo": "https://media.api-sports.io/football/players/2916.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "M. Grull",
                "photo": "https://media.api-sports.io/football/players/7073.png",
                "reason": "Calf Injury",
                "since": "2026-11-27"
            }
        ],
        "borussia-dortmund": [
            {
                "player": "R. Bensebaini",
                "photo": "https://media.api-sports.io/football/players/2194.png",
                "reason": "Ribs Injury",
                "since": "2026-09-05"
            },
            {
                "player": "E. Can",
                "photo": "https://media.api-sports.io/football/players/864.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "M. Kaba",
                "photo": "https://media.api-sports.io/football/players/479116.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "N. Schlotterbeck",
                "photo": "https://media.api-sports.io/football/players/26243.png",
                "reason": "Ankle Injury",
                "since": "2026-09-05"
            },
            {
                "player": "S. Inacio",
                "photo": "https://media.api-sports.io/football/players/478991.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "G. Konstantelias",
                "photo": "https://media.api-sports.io/football/players/162410.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "J. Lerma",
                "photo": "https://media.api-sports.io/football/players/465666.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "K. Karetsas",
                "photo": "https://media.api-sports.io/football/players/404891.png",
                "reason": "Ankle Injury",
                "since": "2026-10-24"
            },
            {
                "player": "F. Mane",
                "photo": "https://media.api-sports.io/football/players/341839.png",
                "reason": "Muscle Injury",
                "since": "2026-10-09"
            },
            {
                "player": "C. Chukwuemeka",
                "photo": "https://media.api-sports.io/football/players/138935.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "J. Ryerson",
                "photo": "https://media.api-sports.io/football/players/24845.png",
                "reason": "Ribs Injury",
                "since": "2026-10-09"
            },
            {
                "player": "K. Prates",
                "photo": "https://media.api-sports.io/football/players/507692.png",
                "reason": "Muscle Injury",
                "since": "2026-10-24"
            },
            {
                "player": "S. Guirassy",
                "photo": "https://media.api-sports.io/football/players/21393.png",
                "reason": "Thigh Injury",
                "since": "2026-11-21"
            }
        ],
        "hamburger-sv": [
            {
                "player": "M. Muheim",
                "photo": "https://media.api-sports.io/football/players/48489.png",
                "reason": "Calf Injury",
                "since": "2026-11-28"
            },
            {
                "player": "W. Omari",
                "photo": "https://media.api-sports.io/football/players/162265.png",
                "reason": "Personal Reasons",
                "since": "2026-09-06"
            },
            {
                "player": "A. Rossing-Lelesiit",
                "photo": "https://media.api-sports.io/football/players/470282.png",
                "reason": "Ankle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "K. Amoako",
                "photo": "https://media.api-sports.io/football/players/355176.png",
                "reason": "Illness",
                "since": "2026-09-13"
            },
            {
                "player": "S. Bornauw",
                "photo": "https://media.api-sports.io/football/players/1408.png",
                "reason": "Face Injury",
                "since": "2026-11-01"
            },
            {
                "player": "M. Vuskovic",
                "photo": "https://media.api-sports.io/football/players/14335.png",
                "reason": "Back Injury",
                "since": "2026-11-22"
            },
            {
                "player": "P. Daka",
                "photo": "https://media.api-sports.io/football/players/1098.png",
                "reason": "Thigh Injury",
                "since": "2026-10-17"
            },
            {
                "player": "Z. El Ouahdi",
                "photo": "https://media.api-sports.io/football/players/283252.png",
                "reason": "Illness",
                "since": "2026-10-10"
            },
            {
                "player": "A. Gronbaek",
                "photo": "https://media.api-sports.io/football/players/263177.png",
                "reason": "Thigh Injury",
                "since": "2026-10-10"
            },
            {
                "player": "B. Jatta",
                "photo": "https://media.api-sports.io/football/players/24880.png",
                "reason": "Groin Injury",
                "since": "2026-10-17"
            },
            {
                "player": "A. S. Lokonga",
                "photo": "https://media.api-sports.io/football/players/1427.png",
                "reason": "Calf Injury",
                "since": "2026-11-28"
            },
            {
                "player": "N. Remberg",
                "photo": "https://media.api-sports.io/football/players/260898.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "N. Capaldo",
                "photo": "https://media.api-sports.io/football/players/5973.png",
                "reason": "Muscle Injury",
                "since": "2026-11-06"
            },
            {
                "player": "B. Nadir",
                "photo": "https://media.api-sports.io/football/players/283216.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "Y. Poulsen",
                "photo": "https://media.api-sports.io/football/players/1167.png",
                "reason": "Thigh Injury",
                "since": "2026-11-28"
            },
            {
                "player": "F. Vieira",
                "photo": "https://media.api-sports.io/football/players/41725.png",
                "reason": "Thigh Injury",
                "since": "2026-11-06"
            },
            {
                "player": "J. Torunarigha",
                "photo": "https://media.api-sports.io/football/players/25346.png",
                "reason": "Hip Injury",
                "since": "2026-11-22"
            }
        ],
        "fc-augsburg": [
            {
                "player": "T. Breithaupt",
                "photo": "https://media.api-sports.io/football/players/202755.png",
                "reason": "Toe Injury",
                "since": "2026-10-10"
            },
            {
                "player": "S. Mounie",
                "photo": "https://media.api-sports.io/football/players/3395.png",
                "reason": "Injury",
                "since": "2026-11-29"
            },
            {
                "player": "K. Jakic",
                "photo": "https://media.api-sports.io/football/players/14395.png",
                "reason": "Injury",
                "since": "2026-09-06"
            },
            {
                "player": "A. Kade",
                "photo": "https://media.api-sports.io/football/players/279993.png",
                "reason": "Calf Injury",
                "since": "2026-09-19"
            },
            {
                "player": "F. Sakar",
                "photo": "https://media.api-sports.io/football/players/479269.png",
                "reason": "Ankle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "S. Suso",
                "photo": "https://media.api-sports.io/football/players/343159.png",
                "reason": "Inactive",
                "since": "2026-10-17"
            },
            {
                "player": "T. Schnitzer",
                "photo": "https://media.api-sports.io/football/players/585671.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "N. Banks",
                "photo": "https://media.api-sports.io/football/players/413065.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "A. Claude-Maurice",
                "photo": "https://media.api-sports.io/football/players/20634.png",
                "reason": "Muscle Injury",
                "since": "2026-10-24"
            },
            {
                "player": "J. Bah",
                "photo": "https://media.api-sports.io/football/players/449509.png",
                "reason": "Red Card",
                "since": "2026-10-31"
            },
            {
                "player": "C. Brackelmann",
                "photo": "https://media.api-sports.io/football/players/178403.png",
                "reason": "Illness",
                "since": "2026-11-22"
            },
            {
                "player": "H. Massengo",
                "photo": "https://media.api-sports.io/football/players/110.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "C. Matsima",
                "photo": "https://media.api-sports.io/football/players/163039.png",
                "reason": "Groin Injury",
                "since": "2026-11-29"
            },
            {
                "player": "J. Gouweleeuw",
                "photo": "https://media.api-sports.io/football/players/25290.png",
                "reason": "Thigh Injury",
                "since": "2026-11-29"
            }
        ],
        "fc-schalke-04": [
            {
                "player": "E. Hojlund",
                "photo": "https://media.api-sports.io/football/players/339875.png",
                "reason": "Heel Injury",
                "since": "2026-09-05"
            },
            {
                "player": "T. Kalas",
                "photo": "https://media.api-sports.io/football/players/19262.png",
                "reason": "Lacking Match Fitness",
                "since": "2026-09-11"
            },
            {
                "player": "K. Karaman",
                "photo": "https://media.api-sports.io/football/players/25466.png",
                "reason": "Muscle Injury",
                "since": "2026-10-24"
            },
            {
                "player": "A. Gantenbein",
                "photo": "https://media.api-sports.io/football/players/266192.png",
                "reason": "Muscle Injury",
                "since": "2026-10-31"
            },
            {
                "player": "B. Lasme",
                "photo": "https://media.api-sports.io/football/players/24228.png",
                "reason": "Thigh Injury",
                "since": "2026-11-28"
            },
            {
                "player": "R. Schallenberg",
                "photo": "https://media.api-sports.io/football/players/88140.png",
                "reason": "Leg Injury",
                "since": "2026-11-28"
            },
            {
                "player": "D. Ljubicic",
                "photo": "https://media.api-sports.io/football/players/1725.png",
                "reason": "Knee Injury",
                "since": "2026-10-24"
            },
            {
                "player": "M. Sylla",
                "photo": "https://media.api-sports.io/football/players/115.png",
                "reason": "Leg Injury",
                "since": "2026-10-31"
            },
            {
                "player": "J. Bachmann",
                "photo": "https://media.api-sports.io/football/players/26397.png",
                "reason": "Hip Injury",
                "since": "2026-10-31"
            },
            {
                "player": "S. El-Faouzi",
                "photo": "https://media.api-sports.io/football/players/280090.png",
                "reason": "Broken nose",
                "since": "2026-10-31"
            },
            {
                "player": "R. Gosens",
                "photo": "https://media.api-sports.io/football/players/30422.png",
                "reason": "Knee Injury",
                "since": "2026-11-21"
            },
            {
                "player": "L. Vozar",
                "photo": "https://media.api-sports.io/football/players/585777.png",
                "reason": "Thigh Injury",
                "since": "2026-11-28"
            },
            {
                "player": "M. Wober",
                "photo": "https://media.api-sports.io/football/players/2048.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "T. Becker",
                "photo": "https://media.api-sports.io/football/players/90977.png",
                "reason": "Foot Injury",
                "since": "2026-11-28"
            }
        ],
        "lens": [
            {
                "player": "K. Antonio",
                "photo": "https://media.api-sports.io/football/players/441264.png",
                "reason": "Red Card",
                "since": "2026-08-29"
            },
            {
                "player": "S. Baidoo",
                "photo": "https://media.api-sports.io/football/players/322984.png",
                "reason": "Knee Injury",
                "since": "2026-09-18"
            },
            {
                "player": "N. Celik",
                "photo": "https://media.api-sports.io/football/players/395589.png",
                "reason": "Inactive",
                "since": "2026-10-30"
            },
            {
                "player": "J. Chavez",
                "photo": "https://media.api-sports.io/football/players/237191.png",
                "reason": "Coach's decision",
                "since": "2026-10-30"
            },
            {
                "player": "J. Gradit",
                "photo": "https://media.api-sports.io/football/players/21635.png",
                "reason": "Injury",
                "since": "2026-11-21"
            },
            {
                "player": "S. Abdulhamid",
                "photo": "https://media.api-sports.io/football/players/44594.png",
                "reason": "Contusion",
                "since": "2026-09-18"
            },
            {
                "player": "O. Edouard",
                "photo": "https://media.api-sports.io/football/players/1135.png",
                "reason": "Groin Injury",
                "since": "2026-11-28"
            },
            {
                "player": "S. Sagnan",
                "photo": "https://media.api-sports.io/football/players/437139.png",
                "reason": "Red Card",
                "since": "2026-09-13"
            },
            {
                "player": "Y. Titraoui",
                "photo": "https://media.api-sports.io/football/players/327599.png",
                "reason": "Injury",
                "since": "2026-09-18"
            },
            {
                "player": "T. Hazard",
                "photo": "https://media.api-sports.io/football/players/2929.png",
                "reason": "Coach's decision",
                "since": "2026-10-09"
            },
            {
                "player": "J. Todibo",
                "photo": "https://media.api-sports.io/football/players/138.png",
                "reason": "Inactive",
                "since": "2026-10-09"
            },
            {
                "player": "M. Udol",
                "photo": "https://media.api-sports.io/football/players/20525.png",
                "reason": "Red Card",
                "since": "2026-10-17"
            },
            {
                "player": "F. Ivanovic",
                "photo": "https://media.api-sports.io/football/players/202951.png",
                "reason": "Concussion",
                "since": "2026-11-21"
            },
            {
                "player": "I. Ganiou",
                "photo": "https://media.api-sports.io/football/players/369500.png",
                "reason": "Jumpers Knee",
                "since": "2026-11-08"
            },
            {
                "player": "M. Nawrocki",
                "photo": "https://media.api-sports.io/football/players/178708.png",
                "reason": "Jumpers Knee",
                "since": "2027-01-03"
            },
            {
                "player": "A. Sima",
                "photo": "https://media.api-sports.io/football/players/277191.png",
                "reason": "Muscle Bruise",
                "since": "2026-12-12"
            },
            {
                "player": "A. Bulatovic",
                "photo": "https://media.api-sports.io/football/players/394950.png",
                "reason": "Neck Injury",
                "since": "2026-11-21"
            },
            {
                "player": "R. Aguilar",
                "photo": "https://media.api-sports.io/football/players/21568.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            }
        ],
        "auxerre": [
            {
                "player": "T. Bair",
                "photo": "https://media.api-sports.io/football/players/51293.png",
                "reason": "Suspended",
                "since": "2026-08-22"
            },
            {
                "player": "S. Fofana",
                "photo": "https://media.api-sports.io/football/players/193505.png",
                "reason": "Groin Injury",
                "since": "2026-11-29"
            },
            {
                "player": "R. Labeau Lascary",
                "photo": "https://media.api-sports.io/football/players/326073.png",
                "reason": "Injury",
                "since": "2026-11-01"
            },
            {
                "player": "M. Senaya",
                "photo": "https://media.api-sports.io/football/players/191240.png",
                "reason": "Hamstring Injury",
                "since": "2026-10-25"
            },
            {
                "player": "F. Sierralta",
                "photo": "https://media.api-sports.io/football/players/31016.png",
                "reason": "Injury",
                "since": "2026-09-04"
            },
            {
                "player": "T. Siwe",
                "photo": "https://media.api-sports.io/football/players/402542.png",
                "reason": "Muscle Injury",
                "since": "2026-10-25"
            },
            {
                "player": "Wei Xiangxin",
                "photo": "https://media.api-sports.io/football/players/511151.png",
                "reason": "Inactive",
                "since": "2026-08-29"
            },
            {
                "player": "C. Makosso",
                "photo": "https://media.api-sports.io/football/players/412926.png",
                "reason": "Yellow Cards",
                "since": "2026-10-11"
            },
            {
                "player": "F. Oppegard",
                "photo": "https://media.api-sports.io/football/players/215827.png",
                "reason": "Illness",
                "since": "2026-09-04"
            },
            {
                "player": "A. Tuanzebe",
                "photo": "https://media.api-sports.io/football/players/19182.png",
                "reason": "Lacking Match Fitness",
                "since": "2026-09-04"
            },
            {
                "player": "R. Mandengue",
                "photo": "https://media.api-sports.io/football/players/435514.png",
                "reason": "Muscle Injury",
                "since": "2026-10-18"
            },
            {
                "player": "L. Dioubate",
                "photo": "https://media.api-sports.io/football/players/629378.png",
                "reason": "Red Card",
                "since": "2026-11-07"
            },
            {
                "player": "B. Okoh",
                "photo": "https://media.api-sports.io/football/players/115588.png",
                "reason": "Jumpers Knee",
                "since": "2027-02-20"
            },
            {
                "player": "A. Diousse",
                "photo": "https://media.api-sports.io/football/players/30748.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "C. Akpa",
                "photo": "https://media.api-sports.io/football/players/191189.png",
                "reason": "Inactive",
                "since": "2026-11-21"
            },
            {
                "player": "D. Namaso",
                "photo": "https://media.api-sports.io/football/players/19625.png",
                "reason": "Ankle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "L. Sy",
                "photo": "https://media.api-sports.io/football/players/193953.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            }
        ],
        "marseille": [
            {
                "player": "L. Balerdi",
                "photo": "https://media.api-sports.io/football/players/6.png",
                "reason": "Calf Injury",
                "since": "2026-08-21"
            },
            {
                "player": "F. Moumbagna",
                "photo": "https://media.api-sports.io/football/players/102447.png",
                "reason": "Injury",
                "since": "2026-08-21"
            },
            {
                "player": "I. Paixao",
                "photo": "https://media.api-sports.io/football/players/9363.png",
                "reason": "Muscle Injury",
                "since": "2026-08-30"
            },
            {
                "player": "G. Kondogbia",
                "photo": "https://media.api-sports.io/football/players/926.png",
                "reason": "Tendon Injury",
                "since": "2026-11-29"
            },
            {
                "player": "T. Nnadi",
                "photo": "https://media.api-sports.io/football/players/354298.png",
                "reason": "Knee Injury",
                "since": "2026-09-20"
            },
            {
                "player": "A. Koum Mbondo",
                "photo": "https://media.api-sports.io/football/players/392683.png",
                "reason": "Inactive",
                "since": "2026-09-11"
            },
            {
                "player": "P. Hojbjerg",
                "photo": "https://media.api-sports.io/football/players/2735.png",
                "reason": "Muscle Injury",
                "since": "2026-10-18"
            },
            {
                "player": "T. Weah",
                "photo": "https://media.api-sports.io/football/players/1138.png",
                "reason": "Red Card",
                "since": "2026-10-11"
            },
            {
                "player": "D. Cornelius",
                "photo": "https://media.api-sports.io/football/players/51295.png",
                "reason": "Hip Injury",
                "since": "2026-12-06"
            },
            {
                "player": "Emerson",
                "photo": "https://media.api-sports.io/football/players/2284.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            }
        ],
        "strasbourg": [
            {
                "player": "I. Doukoure",
                "photo": "https://media.api-sports.io/football/players/271542.png",
                "reason": "Injury",
                "since": "2026-10-25"
            },
            {
                "player": "M. Godo",
                "photo": "https://media.api-sports.io/football/players/359386.png",
                "reason": "Muscle Injury",
                "since": "2026-10-17"
            },
            {
                "player": "S. El Mourabet",
                "photo": "https://media.api-sports.io/football/players/415431.png",
                "reason": "Red Card",
                "since": "2026-09-06"
            },
            {
                "player": "M. Oyedele",
                "photo": "https://media.api-sports.io/football/players/303016.png",
                "reason": "Injury",
                "since": "2026-09-06"
            },
            {
                "player": "S. Nanasi",
                "photo": "https://media.api-sports.io/football/players/226803.png",
                "reason": "Injury",
                "since": "2026-10-25"
            },
            {
                "player": "S. Amo-Ameyaw",
                "photo": "https://media.api-sports.io/football/players/334035.png",
                "reason": "Inactive",
                "since": "2026-10-25"
            },
            {
                "player": "F. Balde",
                "photo": "https://media.api-sports.io/football/players/380939.png",
                "reason": "Leg Injury",
                "since": "2026-11-28"
            },
            {
                "player": "J. Panichelli",
                "photo": "https://media.api-sports.io/football/players/390742.png",
                "reason": "Jumpers Knee",
                "since": "2027-05-08"
            },
            {
                "player": "Oso",
                "photo": "https://media.api-sports.io/football/players/341453.png",
                "reason": "Injury",
                "since": "2026-11-28"
            },
            {
                "player": "G. Reyna",
                "photo": "https://media.api-sports.io/football/players/161921.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "D. Essugo",
                "photo": "https://media.api-sports.io/football/players/308678.png",
                "reason": "Injury",
                "since": "2026-11-28"
            },
            {
                "player": "J. Mitchell",
                "photo": "https://media.api-sports.io/football/players/297583.png",
                "reason": "Injury",
                "since": "2026-11-28"
            }
        ],
        "nice": [
            {
                "player": "T. Moffi",
                "photo": "https://media.api-sports.io/football/players/69971.png",
                "reason": "Inactive",
                "since": "2026-08-22"
            },
            {
                "player": "A. Witsel",
                "photo": "https://media.api-sports.io/football/players/20.png",
                "reason": "Inactive",
                "since": "2026-08-22"
            },
            {
                "player": "A. Abdi",
                "photo": "https://media.api-sports.io/football/players/49583.png",
                "reason": "Muscle Injury",
                "since": "2026-10-30"
            },
            {
                "player": "M. Sanson",
                "photo": "https://media.api-sports.io/football/players/1914.png",
                "reason": "Knee Injury",
                "since": "2026-10-11"
            },
            {
                "player": "A. Seidu",
                "photo": "https://media.api-sports.io/football/players/196187.png",
                "reason": "Loan agreement",
                "since": "2026-10-30"
            },
            {
                "player": "M. Bombito",
                "photo": "https://media.api-sports.io/football/players/407017.png",
                "reason": "Leg Injury",
                "since": "2026-11-28"
            },
            {
                "player": "L. Abergel",
                "photo": "https://media.api-sports.io/football/players/20917.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "A. Mendy",
                "photo": "https://media.api-sports.io/football/players/313937.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "M. Abdelmonem",
                "photo": "https://media.api-sports.io/football/players/196343.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            }
        ],
        "lorient": [
            {
                "player": "M. Bamba",
                "photo": "https://media.api-sports.io/football/players/200873.png",
                "reason": "Injury",
                "since": "2026-11-28"
            },
            {
                "player": "B. Fadiga",
                "photo": "https://media.api-sports.io/football/players/162018.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "N. Mbamba",
                "photo": "https://media.api-sports.io/football/players/298006.png",
                "reason": "Muscle Injury",
                "since": "2026-10-18"
            },
            {
                "player": "P. Katseris",
                "photo": "https://media.api-sports.io/football/players/384112.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "I. Baldé",
                "photo": "https://media.api-sports.io/football/players/274278.png",
                "reason": "Achilles Tendon Problems",
                "since": "2026-11-08"
            },
            {
                "player": "I. Toure",
                "photo": "https://media.api-sports.io/football/players/195893.png",
                "reason": "Groin Injury",
                "since": "2026-11-28"
            }
        ],
        "toulouse": [
            {
                "player": "A. Francis",
                "photo": "https://media.api-sports.io/football/players/118345.png",
                "reason": "Muscle Injury",
                "since": "2026-09-19"
            },
            {
                "player": "A. Vossah",
                "photo": "https://media.api-sports.io/football/players/514464.png",
                "reason": "Yellow Cards",
                "since": "2026-08-22"
            },
            {
                "player": "R. Nicolaisen",
                "photo": "https://media.api-sports.io/football/players/15793.png",
                "reason": "Calf Injury",
                "since": "2026-09-19"
            },
            {
                "player": "G. Restes",
                "photo": "https://media.api-sports.io/football/players/325346.png",
                "reason": "Injury",
                "since": "2026-09-12"
            },
            {
                "player": "J. Vignolo",
                "photo": "https://media.api-sports.io/football/players/457025.png",
                "reason": "Inactive",
                "since": "2026-10-10"
            },
            {
                "player": "M. Niflore",
                "photo": "https://media.api-sports.io/football/players/551204.png",
                "reason": "Knee Injury",
                "since": "2026-11-06"
            },
            {
                "player": "S. Oppong",
                "photo": "https://media.api-sports.io/football/players/508069.png",
                "reason": "Calf Injury",
                "since": "2026-10-25"
            },
            {
                "player": "A. Dønnum",
                "photo": "https://media.api-sports.io/football/players/39115.png",
                "reason": "Yellow Card",
                "since": "2026-11-06"
            },
            {
                "player": "M. Amougou",
                "photo": "https://media.api-sports.io/football/players/395762.png",
                "reason": "Escape Clause",
                "since": "2026-11-06"
            },
            {
                "player": "R. Messali",
                "photo": "https://media.api-sports.io/football/players/334952.png",
                "reason": "Thigh Injury",
                "since": "2026-11-29"
            }
        ],
        "lyon": [
            {
                "player": "Abner Vinicius",
                "photo": "https://media.api-sports.io/football/players/9700.png",
                "reason": "Rest",
                "since": "2026-08-22"
            },
            {
                "player": "R. Kluivert",
                "photo": "https://media.api-sports.io/football/players/193293.png",
                "reason": "Inactive",
                "since": "2026-08-29"
            },
            {
                "player": "A. Maitland-Niles",
                "photo": "https://media.api-sports.io/football/players/1456.png",
                "reason": "Rest",
                "since": "2026-08-22"
            },
            {
                "player": "K. Merah",
                "photo": "https://media.api-sports.io/football/players/519664.png",
                "reason": "Ankle Injury",
                "since": "2026-08-22"
            },
            {
                "player": "M. Niakhate",
                "photo": "https://media.api-sports.io/football/players/25916.png",
                "reason": "Muscle Injury",
                "since": "2026-10-09"
            },
            {
                "player": "J. Duranville",
                "photo": "https://media.api-sports.io/football/players/368230.png",
                "reason": "Inactive",
                "since": "2026-11-29"
            },
            {
                "player": "N. Kamara",
                "photo": "https://media.api-sports.io/football/players/493026.png",
                "reason": "Inactive",
                "since": "2026-09-19"
            },
            {
                "player": "A. Gomes Rodriguez",
                "photo": "https://media.api-sports.io/football/players/409794.png",
                "reason": "Inactive",
                "since": "2026-09-04"
            },
            {
                "player": "A. Hamdani",
                "photo": "https://media.api-sports.io/football/players/623922.png",
                "reason": "Inactive",
                "since": "2026-09-12"
            },
            {
                "player": "Steeve Kango",
                "photo": "https://media.api-sports.io/football/players/645969.png",
                "reason": "Concussion",
                "since": "2026-11-08"
            },
            {
                "player": "K. Nakamura",
                "photo": "https://media.api-sports.io/football/players/33321.png",
                "reason": "Red Card",
                "since": "2026-10-26"
            },
            {
                "player": "M. Ouédraogo",
                "photo": "https://media.api-sports.io/football/players/412049.png",
                "reason": "Jumpers Knee",
                "since": "2026-12-06"
            },
            {
                "player": "M. de Carvalho",
                "photo": "https://media.api-sports.io/football/players/438692.png",
                "reason": "Inactive",
                "since": "2026-09-04"
            },
            {
                "player": "N. Tagliafico",
                "photo": "https://media.api-sports.io/football/players/529.png",
                "reason": "Muscle Injury",
                "since": "2026-10-26"
            },
            {
                "player": "R. Himbert",
                "photo": "https://media.api-sports.io/football/players/497617.png",
                "reason": "Inactive",
                "since": "2026-11-08"
            },
            {
                "player": "T. Morton",
                "photo": "https://media.api-sports.io/football/players/162590.png",
                "reason": "Groin Injury",
                "since": "2026-11-29"
            },
            {
                "player": "L. Openda",
                "photo": "https://media.api-sports.io/football/players/86.png",
                "reason": "Leg Injury",
                "since": "2026-12-06"
            },
            {
                "player": "P. Sulc",
                "photo": "https://media.api-sports.io/football/players/66387.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "C. Mata",
                "photo": "https://media.api-sports.io/football/players/68.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "M. Bidstrup",
                "photo": "https://media.api-sports.io/football/players/162189.png",
                "reason": "Foot Injury",
                "since": "2026-11-29"
            },
            {
                "player": "L. Diarra",
                "photo": "https://media.api-sports.io/football/players/392671.png",
                "reason": "Injury",
                "since": "2026-11-29"
            }
        ],
        "estac-troyes": [
            {
                "player": "I. Boura",
                "photo": "https://media.api-sports.io/football/players/174596.png",
                "reason": "Hip Injury",
                "since": "2026-10-25"
            },
            {
                "player": "A. Fatah",
                "photo": "https://media.api-sports.io/football/players/345107.png",
                "reason": "Hamstring Injury",
                "since": "2026-08-29"
            },
            {
                "player": "Y. Titi",
                "photo": "https://media.api-sports.io/football/players/395810.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "P. Gozzi",
                "photo": "https://media.api-sports.io/football/players/859.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-28"
            },
            {
                "player": "M. Ifnaoui",
                "photo": "https://media.api-sports.io/football/players/275478.png",
                "reason": "Calf Injury",
                "since": "2026-09-19"
            },
            {
                "player": "A. Phliponeau",
                "photo": "https://media.api-sports.io/football/players/1913.png",
                "reason": "Knee Injury",
                "since": "2026-09-19"
            },
            {
                "player": "A. Ouzenadji",
                "photo": "https://media.api-sports.io/football/players/442933.png",
                "reason": "Knee Injury",
                "since": "2026-10-31"
            },
            {
                "player": "Y. Kone",
                "photo": "https://media.api-sports.io/football/players/670620.png",
                "reason": "Knee Injury",
                "since": "2026-11-28"
            },
            {
                "player": "J. M. Diaz",
                "photo": "https://media.api-sports.io/football/players/365742.png",
                "reason": "Yellow Cards",
                "since": "2026-11-20"
            },
            {
                "player": "N. Donkor",
                "photo": "https://media.api-sports.io/football/players/613201.png",
                "reason": "Injury",
                "since": "2026-11-28"
            }
        ],
        "paris-fc": [
            {
                "player": "J. Ikoné",
                "photo": "https://media.api-sports.io/football/players/22229.png",
                "reason": "Thigh Problems",
                "since": "2026-11-07"
            },
            {
                "player": "E. Mbemba",
                "photo": "https://media.api-sports.io/football/players/490981.png",
                "reason": "Leg Injury",
                "since": "2026-09-19"
            },
            {
                "player": "L. Koleosho",
                "photo": "https://media.api-sports.io/football/players/359603.png",
                "reason": "Muscle Injury",
                "since": "2026-11-01"
            },
            {
                "player": "Otavio",
                "photo": "https://media.api-sports.io/football/players/266013.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "T. De Smet",
                "photo": "https://media.api-sports.io/football/players/8474.png",
                "reason": "Inactive",
                "since": "2026-09-12"
            },
            {
                "player": "V. Marchetti",
                "photo": "https://media.api-sports.io/football/players/20925.png",
                "reason": "Inactive",
                "since": "2026-10-10"
            },
            {
                "player": "A. Camara",
                "photo": "https://media.api-sports.io/football/players/84218.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-07"
            },
            {
                "player": "S. Chergui",
                "photo": "https://media.api-sports.io/football/players/20869.png",
                "reason": "Knee Injury",
                "since": "2026-11-22"
            },
            {
                "player": "N. Sangui",
                "photo": "https://media.api-sports.io/football/players/389322.png",
                "reason": "Muscle Bruise",
                "since": "2027-01-02"
            }
        ],
        "le-mans": [
            {
                "player": "H. Voyer",
                "photo": "https://media.api-sports.io/football/players/174605.png",
                "reason": "Thigh Injury",
                "since": "2026-10-25"
            },
            {
                "player": "R. Bamba",
                "photo": "https://media.api-sports.io/football/players/363226.png",
                "reason": "Loan agreement",
                "since": "2026-08-30"
            },
            {
                "player": "E. Colas",
                "photo": "https://media.api-sports.io/football/players/174939.png",
                "reason": "Injury",
                "since": "2026-10-31"
            },
            {
                "player": "Y. Larouci",
                "photo": "https://media.api-sports.io/football/players/138828.png",
                "reason": "Groin Injury",
                "since": "2026-10-25"
            },
            {
                "player": "S. Yohou",
                "photo": "https://media.api-sports.io/football/players/20602.png",
                "reason": "Thigh Injury",
                "since": "2026-08-30"
            },
            {
                "player": "T. Eyoum",
                "photo": "https://media.api-sports.io/football/players/270515.png",
                "reason": "Coach's decision",
                "since": "2026-10-16"
            },
            {
                "player": "W. Harhouz",
                "photo": "https://media.api-sports.io/football/players/381116.png",
                "reason": "Coach's decision",
                "since": "2026-09-13"
            },
            {
                "player": "N. Kocik",
                "photo": "https://media.api-sports.io/football/players/24189.png",
                "reason": "Ankle Injury",
                "since": "2026-09-05"
            },
            {
                "player": "E. Quarshie",
                "photo": "https://media.api-sports.io/football/players/24259.png",
                "reason": "Coach's decision",
                "since": "2026-10-16"
            },
            {
                "player": "D. Sidibe",
                "photo": "https://media.api-sports.io/football/players/102.png",
                "reason": "Foot Injury",
                "since": "2026-11-28"
            },
            {
                "player": "L. Buades",
                "photo": "https://media.api-sports.io/football/players/21448.png",
                "reason": "Knock",
                "since": "2026-09-19"
            },
            {
                "player": "M. Rossignol",
                "photo": "https://media.api-sports.io/football/players/349631.png",
                "reason": "Injury",
                "since": "2026-10-16"
            },
            {
                "player": "A. Bourabaa",
                "photo": "https://media.api-sports.io/football/players/608142.png",
                "reason": "Ankle Injury",
                "since": "2026-11-28"
            }
        ],
        "stade-brestois-29": [
            {
                "player": "H. Magnetti",
                "photo": "https://media.api-sports.io/football/players/20558.png",
                "reason": "Muscle Injury",
                "since": "2026-08-22"
            },
            {
                "player": "J. Bourgault",
                "photo": "https://media.api-sports.io/football/players/369556.png",
                "reason": "Knee Injury",
                "since": "2026-08-29"
            },
            {
                "player": "R. Cagnon",
                "photo": "https://media.api-sports.io/football/players/158587.png",
                "reason": "Shoulder Injury",
                "since": "2026-09-20"
            },
            {
                "player": "M. Diambou",
                "photo": "https://media.api-sports.io/football/players/302915.png",
                "reason": "Ankle Injury",
                "since": "2026-09-20"
            },
            {
                "player": "M. Balde",
                "photo": "https://media.api-sports.io/football/players/41323.png",
                "reason": "Injury",
                "since": "2026-09-13"
            },
            {
                "player": "N. Edjouma",
                "photo": "https://media.api-sports.io/football/players/430816.png",
                "reason": "Loan agreement",
                "since": "2026-10-17"
            },
            {
                "player": "G. Versini",
                "photo": "https://media.api-sports.io/football/players/327697.png",
                "reason": "Leg Injury",
                "since": "2026-10-23"
            },
            {
                "player": "R. Le Guen",
                "photo": "https://media.api-sports.io/football/players/498791.png",
                "reason": "Broken Leg",
                "since": "2026-11-27"
            },
            {
                "player": "B. Chardonnet",
                "photo": "https://media.api-sports.io/football/players/20546.png",
                "reason": "Calf Injury",
                "since": "2026-12-06"
            }
        ],
        "angers": [
            {
                "player": "H. Belkebla",
                "photo": "https://media.api-sports.io/football/players/20554.png",
                "reason": "Thigh Injury",
                "since": "2026-09-12"
            },
            {
                "player": "L. Mouton",
                "photo": "https://media.api-sports.io/football/players/289555.png",
                "reason": "Inactive",
                "since": "2026-09-19"
            },
            {
                "player": "U. Simbakoli",
                "photo": "https://media.api-sports.io/football/players/275385.png",
                "reason": "Muscle Injury",
                "since": "2026-10-10"
            },
            {
                "player": "O. Camara",
                "photo": "https://media.api-sports.io/football/players/271540.png",
                "reason": "Thigh Injury",
                "since": "2026-10-18"
            },
            {
                "player": "J. Lefort",
                "photo": "https://media.api-sports.io/football/players/21381.png",
                "reason": "Yellow Cards",
                "since": "2026-11-22"
            },
            {
                "player": "A. El Ouazzani",
                "photo": "https://media.api-sports.io/football/players/193188.png",
                "reason": "Groin Injury",
                "since": "2026-11-08"
            },
            {
                "player": "B. Diatta",
                "photo": "https://media.api-sports.io/football/players/655113.png",
                "reason": "Ankle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "A. Bermont",
                "photo": "https://media.api-sports.io/football/players/402066.png",
                "reason": "Loan Agreement",
                "since": "2026-11-28"
            }
        ],
        "lille": [
            {
                "player": "B. Andre",
                "photo": "https://media.api-sports.io/football/players/2204.png",
                "reason": "Yellow Cards",
                "since": "2026-08-23"
            },
            {
                "player": "S. Diaoune",
                "photo": "https://media.api-sports.io/football/players/487381.png",
                "reason": "Inactive",
                "since": "2026-09-03"
            },
            {
                "player": "T. Nianzou",
                "photo": "https://media.api-sports.io/football/players/133110.png",
                "reason": "Leg Injury",
                "since": "2026-11-28"
            },
            {
                "player": "L. Srdanovic",
                "photo": "https://media.api-sports.io/football/players/394211.png",
                "reason": "Inactive",
                "since": "2026-09-03"
            },
            {
                "player": "E. Mbappe",
                "photo": "https://media.api-sports.io/football/players/386287.png",
                "reason": "Ankle Injury",
                "since": "2026-10-10"
            },
            {
                "player": "A. Ueda",
                "photo": "https://media.api-sports.io/football/players/72155.png",
                "reason": "Foot Injury",
                "since": "2026-12-05"
            },
            {
                "player": "Tiago Santos",
                "photo": "https://media.api-sports.io/football/players/379329.png",
                "reason": "Jumpers Knee",
                "since": "2026-12-05"
            },
            {
                "player": "H. Igamane",
                "photo": "https://media.api-sports.io/football/players/306979.png",
                "reason": "Jumpers Knee",
                "since": "2027-05-29"
            }
        ],
        "le-havre": [
            {
                "player": "A. Toure",
                "photo": "https://media.api-sports.io/football/players/21103.png",
                "reason": "Knee Injury",
                "since": "2026-10-30"
            },
            {
                "player": "P. Argney",
                "photo": "https://media.api-sports.io/football/players/395808.png",
                "reason": "Injury",
                "since": "2026-09-19"
            },
            {
                "player": "J. Mwanga",
                "photo": "https://media.api-sports.io/football/players/282549.png",
                "reason": "Red Card",
                "since": "2026-09-12"
            },
            {
                "player": "R. Ndiaye",
                "photo": "https://media.api-sports.io/football/players/128342.png",
                "reason": "Muscle Injury",
                "since": "2026-11-20"
            },
            {
                "player": "I. Bouneb",
                "photo": "https://media.api-sports.io/football/players/395765.png",
                "reason": "Inactive",
                "since": "2026-10-30"
            },
            {
                "player": "A. Seko",
                "photo": "https://media.api-sports.io/football/players/33165.png",
                "reason": "Yellow Card",
                "since": "2026-11-08"
            },
            {
                "player": "S. Nakamura",
                "photo": "https://media.api-sports.io/football/players/508070.png",
                "reason": "Injury",
                "since": "2026-11-20"
            },
            {
                "player": "E. Jelert",
                "photo": "https://media.api-sports.io/football/players/341234.png",
                "reason": "Thigh Problems",
                "since": "2026-11-08"
            },
            {
                "player": "L. Mpasi-Nzau",
                "photo": "https://media.api-sports.io/football/players/24012.png",
                "reason": "Achilles Tendon Injury",
                "since": "2026-11-28"
            },
            {
                "player": "F. Mambimbi",
                "photo": "https://media.api-sports.io/football/players/961.png",
                "reason": "Achilles Tendon Problems",
                "since": "2027-01-24"
            },
            {
                "player": "Stephan Zagadou",
                "photo": "https://media.api-sports.io/football/players/513415.png",
                "reason": "Jumpers Knee",
                "since": "2027-03-06"
            },
            {
                "player": "T. Pembele",
                "photo": "https://media.api-sports.io/football/players/162067.png",
                "reason": "Muscle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "D. Mosengo",
                "photo": "https://media.api-sports.io/football/players/460805.png",
                "reason": "Ankle Injury",
                "since": "2026-11-28"
            },
            {
                "player": "E. Koffi",
                "photo": "https://media.api-sports.io/football/players/437349.png",
                "reason": "Red Card",
                "since": "2026-11-28"
            }
        ],
        "monaco": [
            {
                "player": "M. Abline",
                "photo": "https://media.api-sports.io/football/players/161622.png",
                "reason": "Foot Injury",
                "since": "2026-08-23"
            },
            {
                "player": "F. Balogun",
                "photo": "https://media.api-sports.io/football/players/138835.png",
                "reason": "Injury",
                "since": "2026-09-12"
            },
            {
                "player": "E. Diop",
                "photo": "https://media.api-sports.io/football/players/374361.png",
                "reason": "Ankle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "A. Fati",
                "photo": "https://media.api-sports.io/football/players/135775.png",
                "reason": "Hamstring Injury",
                "since": "2026-11-29"
            },
            {
                "player": "C. Mawissa",
                "photo": "https://media.api-sports.io/football/players/371916.png",
                "reason": "Groin Injury",
                "since": "2026-11-21"
            },
            {
                "player": "T. Minamino",
                "photo": "https://media.api-sports.io/football/players/1101.png",
                "reason": "Lacking Match Fitness",
                "since": "2026-09-12"
            },
            {
                "player": "J. Teze",
                "photo": "https://media.api-sports.io/football/players/231.png",
                "reason": "Injury",
                "since": "2026-09-18"
            },
            {
                "player": "M. Coulibaly",
                "photo": "https://media.api-sports.io/football/players/419035.png",
                "reason": "Suspended",
                "since": "2026-11-29"
            },
            {
                "player": "M. Biereth",
                "photo": "https://media.api-sports.io/football/players/283026.png",
                "reason": "Inactive",
                "since": "2026-09-18"
            },
            {
                "player": "S. Idumbo-Muzambo",
                "photo": "https://media.api-sports.io/football/players/340152.png",
                "reason": "Groin Injury",
                "since": "2026-12-05"
            },
            {
                "player": "A. Soubeir",
                "photo": "https://media.api-sports.io/football/players/671702.png",
                "reason": "Injury",
                "since": "2026-09-18"
            },
            {
                "player": "P. Brunner",
                "photo": "https://media.api-sports.io/football/players/386276.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "E. Dier",
                "photo": "https://media.api-sports.io/football/players/175.png",
                "reason": "Muscle Injury",
                "since": "2026-10-25"
            },
            {
                "player": "M. Salisu",
                "photo": "https://media.api-sports.io/football/players/47480.png",
                "reason": "Knee Injury",
                "since": "2026-11-29"
            },
            {
                "player": "A. Golovin",
                "photo": "https://media.api-sports.io/football/players/109.png",
                "reason": "Calf Injury",
                "since": "2026-11-29"
            },
            {
                "player": "P. Kohn",
                "photo": "https://media.api-sports.io/football/players/7313.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            }
        ],
        "rennes": [
            {
                "player": "M. Camara",
                "photo": "https://media.api-sports.io/football/players/24147.png",
                "reason": "Ankle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "S. Fofana",
                "photo": "https://media.api-sports.io/football/players/30807.png",
                "reason": "Inactive",
                "since": "2026-08-23"
            },
            {
                "player": "B. Samba",
                "photo": "https://media.api-sports.io/football/players/21628.png",
                "reason": "Injury",
                "since": "2026-11-29"
            },
            {
                "player": "A. Ait Boudlal",
                "photo": "https://media.api-sports.io/football/players/417830.png",
                "reason": "Inactive",
                "since": "2026-09-06"
            },
            {
                "player": "D. Cisse",
                "photo": "https://media.api-sports.io/football/players/343792.png",
                "reason": "Inactive",
                "since": "2026-09-11"
            },
            {
                "player": "A. Nordin",
                "photo": "https://media.api-sports.io/football/players/22097.png",
                "reason": "Inactive",
                "since": "2026-10-11"
            },
            {
                "player": "G. Oliveira",
                "photo": "https://media.api-sports.io/football/players/400525.png",
                "reason": "Inactive",
                "since": "2026-09-11"
            },
            {
                "player": "Q. Merlin",
                "photo": "https://media.api-sports.io/football/players/272460.png",
                "reason": "Inactive",
                "since": "2026-10-11"
            },
            {
                "player": "E. Lepaul",
                "photo": "https://media.api-sports.io/football/players/163004.png",
                "reason": "Sprained Ankle",
                "since": "2026-11-08"
            },
            {
                "player": "P. Frankowski",
                "photo": "https://media.api-sports.io/football/players/3007.png",
                "reason": "Muscle Injury",
                "since": "2026-11-22"
            },
            {
                "player": "C. Cresswell",
                "photo": "https://media.api-sports.io/football/players/278392.png",
                "reason": "Loan Agreement",
                "since": "2026-11-29"
            },
            {
                "player": "V. Rongier",
                "photo": "https://media.api-sports.io/football/players/21102.png",
                "reason": "Thigh Injury",
                "since": "2026-11-29"
            },
            {
                "player": "A. Thomasson",
                "photo": "https://media.api-sports.io/football/players/22261.png",
                "reason": "Red Card",
                "since": "2026-11-29"
            }
        ],
        "paris-saint-germain": [
            {
                "player": "B. Barcola",
                "photo": "https://media.api-sports.io/football/players/161904.png",
                "reason": "Inactive",
                "since": "2026-08-28"
            },
            {
                "player": "I. Mbaye",
                "photo": "https://media.api-sports.io/football/players/446249.png",
                "reason": "Inactive",
                "since": "2026-08-28"
            },
            {
                "player": "N. Mendes",
                "photo": "https://media.api-sports.io/football/players/263482.png",
                "reason": "Thigh Injury",
                "since": "2026-11-28"
            },
            {
                "player": "O. Dembélé",
                "photo": "https://media.api-sports.io/football/players/153.png",
                "reason": "Thigh Problems",
                "since": "2026-11-07"
            },
            {
                "player": "J. Neves",
                "photo": "https://media.api-sports.io/football/players/335051.png",
                "reason": "Illness",
                "since": "2026-08-28"
            },
            {
                "player": "L. Digne",
                "photo": "https://media.api-sports.io/football/players/2724.png",
                "reason": "Inactive",
                "since": "2026-09-04"
            },
            {
                "player": "S. Mayulu",
                "photo": "https://media.api-sports.io/football/players/409216.png",
                "reason": "Muscle Injury",
                "since": "2026-10-17"
            },
            {
                "player": "I. Zabarnyi",
                "photo": "https://media.api-sports.io/football/players/161671.png",
                "reason": "Coach's decision",
                "since": "2026-09-13"
            },
            {
                "player": "A. Hakimi",
                "photo": "https://media.api-sports.io/football/players/9.png",
                "reason": "Thigh Injury",
                "since": "2026-09-20"
            },
            {
                "player": "Q. Ndjantou",
                "photo": "https://media.api-sports.io/football/players/471107.png",
                "reason": "Inactive",
                "since": "2026-09-20"
            },
            {
                "player": "A. Longoni",
                "photo": "https://media.api-sports.io/football/players/606062.png",
                "reason": "Thigh Injury",
                "since": "2026-11-28"
            },
            {
                "player": "Marquinhos",
                "photo": "https://media.api-sports.io/football/players/257.png",
                "reason": "Thigh Problems",
                "since": "2026-11-07"
            },
            {
                "player": "M. Akliouche",
                "photo": "https://media.api-sports.io/football/players/274300.png",
                "reason": "Calf Injury",
                "since": "2026-11-07"
            },
            {
                "player": "K. Kvaratskhelia",
                "photo": "https://media.api-sports.io/football/players/483.png",
                "reason": "Knee Injury - ACL",
                "since": "2026-11-28"
            },
            {
                "player": "D. Doue",
                "photo": "https://media.api-sports.io/football/players/343027.png",
                "reason": "Knee Injury - ACL",
                "since": "2026-11-28"
            }
        ]
    },
    "history": {
        "2026-11-12": [],
        "2026-11-13": [
            {
                "league": "Liga de Expansion MX",
                "date": "2026-11-13",
                "time": "09:00",
                "home": "Monarcas",
                "away": "Leones Negros UDG",
                "stadium": "Estadio Morelos",
                "round": "Semi-finals",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2284.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2307.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Leones Negros UDG",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 38,
                        "away": 62
                    },
                    "poisson": {
                        "home": 40,
                        "away": 60
                    },
                    "h2h": {
                        "home": 40,
                        "away": 60
                    },
                    "goals": {
                        "home": 46,
                        "away": 54
                    }
                }
            }
        ],
        "2026-11-15": [
            {
                "league": "Liga MX",
                "date": "2026-11-15",
                "time": "06:00",
                "home": "Club Queretaro",
                "away": "Monterrey",
                "stadium": "Estadio La Corregidora",
                "round": "Apertura - 7",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/2290.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2282.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Monterrey",
                "comparison": {
                    "form": {
                        "home": 0,
                        "away": 100
                    },
                    "att": {
                        "home": 25,
                        "away": 75
                    },
                    "def": {
                        "home": 40,
                        "away": 60
                    },
                    "poisson": {
                        "home": 48,
                        "away": 52
                    },
                    "h2h": {
                        "home": 7,
                        "away": 93
                    },
                    "goals": {
                        "home": 25,
                        "away": 75
                    }
                },
                "goals": [
                    {
                        "minute": "48",
                        "player": "Diego Rossi",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "40",
                        "player": "Ricardo Chávez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+3",
                        "player": "Jorge Rodríguez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "50",
                        "player": "Daniel Parra",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "51",
                        "player": "Guillermo Allison",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "51",
                        "player": "Roberto de la Rosa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "68",
                        "player": "Denilson Muñoz",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Lucas Abascia",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Eduardo Perez",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "90+3",
                        "player": "Diego Reyes",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga de Expansion MX",
                "date": "2026-11-15",
                "time": "10:00",
                "home": "CA La Paz",
                "away": "Piratas",
                "stadium": "Estadio Guaycura",
                "round": "Semi-finals",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/19024.png",
                "awayLogo": "https://media.api-sports.io/football/teams/27935.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : CA La Paz or draw",
                "comparison": {
                    "form": {
                        "home": 61,
                        "away": 39
                    },
                    "att": {
                        "home": 55,
                        "away": 45
                    },
                    "def": {
                        "home": 44,
                        "away": 56
                    },
                    "poisson": {
                        "home": 53,
                        "away": 47
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 75,
                        "away": 25
                    }
                },
                "goals": [
                    {
                        "minute": "24",
                        "player": "Ibe Doumbouya",
                        "team": "away"
                    },
                    {
                        "minute": "82",
                        "player": "Israel Larios",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "1",
                        "player": "Diego Cruz",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "26",
                        "player": "Omar Soto",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "33",
                        "player": "Fernando Illescas",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Uziel García",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Eduardo Torres",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "Kenneth Jaime",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Horacio Torres",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Christian Fernandez",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-11-16": [
            {
                "league": "Liga de Expansion MX",
                "date": "2026-11-16",
                "time": "01:00",
                "home": "Leones Negros UDG",
                "away": "Monarcas",
                "stadium": "Estadio Jalisco",
                "round": "Semi-finals",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2307.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2284.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Leones Negros UDG or draw",
                "comparison": {
                    "form": {
                        "home": 43,
                        "away": 57
                    },
                    "att": {
                        "home": 47,
                        "away": 53
                    },
                    "def": {
                        "home": 60,
                        "away": 40
                    },
                    "poisson": {
                        "home": 49,
                        "away": 51
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 58,
                        "away": 42
                    }
                },
                "cards": [
                    {
                        "minute": "41",
                        "player": "",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "44",
                        "player": "Alejandro Bravo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+5",
                        "player": "Alejandro Andrade",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "Mauro Valenzuela",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "83",
                        "player": "Alejandro Bravo",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "84",
                        "player": "Diego De Buen",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Joél Pérez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "José Flores",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Orlando Botello",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-11-20": [
            {
                "league": "MLS",
                "date": "2026-11-20",
                "time": "07:30",
                "home": "Orlando City SC",
                "away": "FC Cincinnati",
                "stadium": "Exploria Stadium",
                "round": "Round of 32",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/1598.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2242.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or FC Cincinnati",
                "comparison": {
                    "form": {
                        "home": 44,
                        "away": 56
                    },
                    "att": {
                        "home": 56,
                        "away": 44
                    },
                    "def": {
                        "home": 36,
                        "away": 64
                    },
                    "poisson": {
                        "home": 64,
                        "away": 36
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 40,
                        "away": 60
                    }
                },
                "goals": [
                    {
                        "minute": "26",
                        "player": "Martin Ojeda",
                        "team": "home"
                    },
                    {
                        "minute": "43",
                        "player": "Evander",
                        "team": "away"
                    },
                    {
                        "minute": "49",
                        "player": "Evander",
                        "team": "away"
                    },
                    {
                        "minute": "85",
                        "player": "Samuel Mawuena Gidi",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "51",
                        "player": "Tom Barlow",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "59",
                        "player": "Pavel Bucha",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "63",
                        "player": "Obinna Nwobodo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "José Martínez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "Daryl Dike",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Iván Angulo",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-20",
                "time": "10:00",
                "home": "Seattle Sounders",
                "away": "Real Salt Lake",
                "stadium": "Lumen Field",
                "round": "Round of 32",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/1595.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1606.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Real Salt Lake",
                "comparison": {
                    "form": {
                        "home": 29,
                        "away": 71
                    },
                    "att": {
                        "home": 35,
                        "away": 65
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 56,
                        "away": 44
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "36",
                        "player": "Albert Rusnák",
                        "team": "home"
                    },
                    {
                        "minute": "63",
                        "player": "Morgan Guilavogui",
                        "team": "away"
                    },
                    {
                        "minute": "92",
                        "player": "Sergi Solans",
                        "team": "away"
                    },
                    {
                        "minute": "94",
                        "player": "Lukas Engel",
                        "team": "away"
                    },
                    {
                        "minute": "95",
                        "player": "Paul Rothrock",
                        "team": "home"
                    },
                    {
                        "minute": "95",
                        "player": "Aiden Hezarkhani",
                        "team": "away"
                    },
                    {
                        "minute": "96",
                        "player": "Snyder Brunell",
                        "team": "home"
                    },
                    {
                        "minute": "97",
                        "player": "Philip Quinton",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "34",
                        "player": "Dominik Marczuk",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "41",
                        "player": "Morgan Guilavogui",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+2",
                        "player": "Kee-Hee Kim",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "Cristian Roldán",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-20",
                "time": "15:30",
                "home": "PSS Sleman",
                "away": "Arema FC",
                "stadium": "Maguwoharjo Stadium",
                "round": "Pekan 10",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/3882.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2438.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : PSS Sleman or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 40,
                        "away": 60
                    },
                    "att": {
                        "home": 46,
                        "away": 54
                    },
                    "def": {
                        "home": 58,
                        "away": 42
                    },
                    "poisson": {
                        "home": 64,
                        "away": 36
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 55,
                        "away": 45
                    }
                },
                "goals": [
                    {
                        "minute": "1",
                        "player": "A. Farisi",
                        "team": "away"
                    },
                    {
                        "minute": "44",
                        "player": "Careca",
                        "team": "away"
                    },
                    {
                        "minute": "90+4",
                        "player": "M. Zijlstra",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "19",
                        "player": "M. Bagayoko",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Samuel Otusanya",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-20",
                "time": "15:30",
                "home": "Garudayaksa",
                "away": "Persepam Madura Utd",
                "stadium": "Pakansari Stadium",
                "round": "Pekan 10",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/26645.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2444.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Persepam Madura Utd",
                "comparison": {
                    "form": {
                        "home": 47,
                        "away": 53
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 38,
                        "away": 63
                    },
                    "poisson": {
                        "home": 48,
                        "away": 52
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "71",
                        "player": "J. Jean",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "18",
                        "player": "G. Numberi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "P. Ricardo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "D. Sapari",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "D. Holec",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-20",
                "time": "19:00",
                "home": "Dewa United",
                "away": "Persita",
                "stadium": "Indomilk Arena",
                "round": "Pekan 10",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/17902.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4244.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Dewa United or draw",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 42,
                        "away": 58
                    },
                    "def": {
                        "home": 43,
                        "away": 57
                    },
                    "poisson": {
                        "home": 39,
                        "away": 61
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 92,
                        "away": 8
                    }
                },
                "goals": [
                    {
                        "minute": "54",
                        "player": "R. Rodriguez",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "47",
                        "player": "N. Kuipers",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "72",
                        "player": "N. Sadaoui",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "89",
                        "player": "E. Bessa",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-11-21": [
            {
                "league": "Bundesliga",
                "date": "2026-11-21",
                "time": "02:30",
                "home": "Bayern München",
                "away": "1. FC Köln",
                "stadium": "Allianz Arena",
                "round": "Pekan 10",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/157.png",
                "awayLogo": "https://media.api-sports.io/football/teams/192.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Winner : Bayern München and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 69,
                        "away": 31
                    },
                    "att": {
                        "home": 79,
                        "away": 21
                    },
                    "def": {
                        "home": 42,
                        "away": 58
                    },
                    "poisson": {
                        "home": 90,
                        "away": 10
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 83,
                        "away": 17
                    }
                },
                "goals": [
                    {
                        "minute": "12",
                        "player": "Mikey Moore",
                        "team": "away"
                    },
                    {
                        "minute": "37",
                        "player": "Nathaniel Brown",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "56",
                        "player": "Paul Okon-Engstler",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "62",
                        "player": "Dayot Upamecano",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Said El Mala",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Ligue 1",
                "date": "2026-11-21",
                "time": "02:45",
                "home": "Estac Troyes",
                "away": "Le Havre",
                "stadium": "Stade de l'Aube",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/110.png",
                "awayLogo": "https://media.api-sports.io/football/teams/111.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Estac Troyes or draw",
                "comparison": {
                    "form": {
                        "home": 100,
                        "away": 0
                    },
                    "att": {
                        "home": 38,
                        "away": 63
                    },
                    "def": {
                        "home": 71,
                        "away": 29
                    },
                    "poisson": {
                        "home": 36,
                        "away": 64
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 71,
                        "away": 29
                    }
                },
                "goals": [
                    {
                        "minute": "3",
                        "player": "Josh Maja",
                        "team": "away"
                    },
                    {
                        "minute": "19",
                        "player": "Antoine Mille",
                        "team": "home"
                    },
                    {
                        "minute": "69",
                        "player": "Antoine Mille",
                        "team": "home"
                    },
                    {
                        "minute": "90+8",
                        "player": "Renaud Ripart",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "34",
                        "player": "Josh Maja",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Junior Mwanga",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Dermane Karim",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Ismaël Boura",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "Ahmed Touba",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Enzo Koffi",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-11-21",
                "time": "02:45",
                "home": "Cercle Brugge",
                "away": "KVC Westerlo",
                "stadium": "Jan Breydel Stadium",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/741.png",
                "awayLogo": "https://media.api-sports.io/football/teams/261.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or KVC Westerlo and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 46,
                        "away": 54
                    },
                    "att": {
                        "home": 38,
                        "away": 62
                    },
                    "def": {
                        "home": 56,
                        "away": 44
                    },
                    "poisson": {
                        "home": 34,
                        "away": 66
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "71",
                        "player": "S. Ngoura",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "29",
                        "player": "Ibrahim Diakité",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "35",
                        "player": "Tunde Akinsola",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "42",
                        "player": "Royer Caicedo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "57",
                        "player": "Amando Lapage",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Andreas Jungdal",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+6",
                        "player": "Steve Ngoura",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-11-21",
                "time": "03:00",
                "home": "Athletic Club",
                "away": "Espanyol",
                "stadium": "San Mamés Stadium",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/531.png",
                "awayLogo": "https://media.api-sports.io/football/teams/540.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Athletic Club or draw",
                "comparison": {
                    "form": {
                        "home": 62,
                        "away": 38
                    },
                    "att": {
                        "home": 73,
                        "away": 27
                    },
                    "def": {
                        "home": 44,
                        "away": 56
                    },
                    "poisson": {
                        "home": 64,
                        "away": 36
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 53,
                        "away": 47
                    }
                },
                "goals": [
                    {
                        "minute": "66",
                        "player": "Roberto Fernández Jaén",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "58",
                        "player": "Iñaki Williams",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "70",
                        "player": "Iñigo Ruiz De Galarreta",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "83",
                        "player": "Yeray Álvarez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Clemens Riedel",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-21",
                "time": "08:00",
                "home": "Puebla",
                "away": "Atletico San Luis",
                "stadium": "Estadio Cuauhtémoc",
                "round": "Apertura - 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/2291.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2314.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Atletico San Luis",
                "comparison": {
                    "form": {
                        "home": 36,
                        "away": 64
                    },
                    "att": {
                        "home": 64,
                        "away": 36
                    },
                    "def": {
                        "home": 29,
                        "away": 71
                    },
                    "poisson": {
                        "home": 40,
                        "away": 60
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 17,
                        "away": 83
                    }
                },
                "goals": [
                    {
                        "minute": "4",
                        "player": "Mathías Adrián Tomás Borges",
                        "team": "home"
                    },
                    {
                        "minute": "48",
                        "player": "Felipe Mora",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "37",
                        "player": "Kevin Velasco",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Eduardo Aguila",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-21",
                "time": "10:00",
                "home": "FC Juarez",
                "away": "Atlas",
                "stadium": "Estadio Olímpico Benito Juárez",
                "round": "Apertura - 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/2298.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2283.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Atlas",
                "comparison": {
                    "form": {
                        "home": 44,
                        "away": 56
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 60,
                        "away": 40
                    },
                    "poisson": {
                        "home": 27,
                        "away": 73
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 47,
                        "away": 53
                    }
                },
                "goals": [
                    {
                        "minute": "19",
                        "player": "Víctor Ríos",
                        "team": "away"
                    },
                    {
                        "minute": "23",
                        "player": "Oscar Estupiñan",
                        "team": "home"
                    },
                    {
                        "minute": "76",
                        "player": "Luca Dupuy",
                        "team": "home"
                    },
                    {
                        "minute": "83",
                        "player": "Juan Sánchez",
                        "team": "away"
                    },
                    {
                        "minute": "90+3",
                        "player": "Elías Montiel",
                        "team": "away"
                    },
                    {
                        "minute": "90+8",
                        "player": "José Luis Rodríguez",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "53",
                        "player": "Madson de Souza Silva",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Jorge Sánchez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Gilberto Sepulveda",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-21",
                "time": "10:10",
                "home": "Club Tijuana",
                "away": "Atlante FC",
                "stadium": "Estadio Caliente ",
                "round": "Apertura - 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2280.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2312.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Club Tijuana or draw",
                "comparison": {
                    "form": {
                        "home": 67,
                        "away": 33
                    },
                    "att": {
                        "home": 71,
                        "away": 29
                    },
                    "def": {
                        "home": 53,
                        "away": 47
                    },
                    "poisson": {
                        "home": 74,
                        "away": 26
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "77",
                        "player": "Gilberto Mora",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "22",
                        "player": "Jesus Gomez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Unai Bilbao",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45",
                        "player": "Ivan Tona",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+1",
                        "player": "Gilberto Adame",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "57",
                        "player": "Daniel González",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Luis Sánchez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "79",
                        "player": "Martín Sarrafiore",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-21",
                "time": "15:30",
                "home": "Persebaya Surabaya",
                "away": "Java United",
                "stadium": "Gelora Bung Tomo Stadium",
                "round": "Pekan 10",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/2446.png",
                "awayLogo": "https://media.api-sports.io/football/teams/22409.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Persebaya Surabaya or draw",
                "comparison": {
                    "form": {
                        "home": 31,
                        "away": 69
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 45,
                        "away": 55
                    },
                    "poisson": {
                        "home": 62,
                        "away": 38
                    },
                    "h2h": {
                        "home": 64,
                        "away": 36
                    },
                    "goals": {
                        "home": 57,
                        "away": 43
                    }
                },
                "goals": [
                    {
                        "minute": "3",
                        "player": "M. Pereira",
                        "team": "home"
                    },
                    {
                        "minute": "36",
                        "player": "R. Syuhada",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "46",
                        "player": "Vander",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "R. Irianto",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "K. Hirose",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Jefferson",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Y. Sayuri",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-21",
                "time": "15:30",
                "home": "Persik Kediri",
                "away": "PSIM Yogyakarta",
                "stadium": "Brawijaya Stadium",
                "round": "Pekan 10",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/4241.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4235.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Persik Kediri or draw",
                "comparison": {
                    "form": {
                        "home": 43,
                        "away": 57
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 66,
                        "away": 34
                    },
                    "h2h": {
                        "home": 64,
                        "away": 36
                    },
                    "goals": {
                        "home": 58,
                        "away": 42
                    }
                },
                "goals": [
                    {
                        "minute": "56",
                        "player": "E. Vidal",
                        "team": "away"
                    },
                    {
                        "minute": "83",
                        "player": "S. Castel",
                        "team": "home"
                    },
                    {
                        "minute": "90+8",
                        "player": "J. Toral",
                        "team": "home"
                    },
                    {
                        "minute": "90+10",
                        "player": "M. Loria",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "21",
                        "player": "A. Irfan",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "25",
                        "player": "J. van den Avert",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "E. Vidal",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "M. Ama Ola",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Super Lig",
                "date": "2026-11-21",
                "time": "17:30",
                "home": "Gençlerbirliği S.K.",
                "away": "Gaziantep FK",
                "stadium": "Eryaman Stadyumu",
                "round": "Pekan 12",
                "statusCode": "2H",
                "minuteDisplay": "65'",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/997.png",
                "awayLogo": "https://media.api-sports.io/football/teams/3573.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Gençlerbirliği S.K. or draw",
                "comparison": {
                    "form": {
                        "home": 100,
                        "away": 0
                    },
                    "att": {
                        "home": 78,
                        "away": 22
                    },
                    "def": {
                        "home": 60,
                        "away": 40
                    },
                    "poisson": {
                        "home": 62,
                        "away": 38
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "9",
                        "player": "A. Traore",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "30",
                        "player": "A. Celik",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-11-22": [
            {
                "league": "Serie A",
                "date": "2026-11-22",
                "time": "00:00",
                "home": "Parma",
                "away": "AS Roma",
                "stadium": "Ennio Tardini",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 5,
                "homeLogo": "https://media.api-sports.io/football/teams/523.png",
                "awayLogo": "https://media.api-sports.io/football/teams/497.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : AS Roma",
                "comparison": {
                    "form": {
                        "home": 24,
                        "away": 76
                    },
                    "att": {
                        "home": 23,
                        "away": 77
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 14,
                        "away": 86
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 31,
                        "away": 69
                    }
                },
                "goals": [
                    {
                        "minute": "39",
                        "player": "Donyell Malen",
                        "team": "away"
                    },
                    {
                        "minute": "54",
                        "player": "Nesta Elphege",
                        "team": "home"
                    },
                    {
                        "minute": "68",
                        "player": "Donyell Malen",
                        "team": "away"
                    },
                    {
                        "minute": "71",
                        "player": "Rodrigo Mora",
                        "team": "away"
                    },
                    {
                        "minute": "77",
                        "player": "Donyell Malen",
                        "team": "away"
                    },
                    {
                        "minute": "90",
                        "player": "Donyell Malen",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "43",
                        "player": "Emanuele Valeri",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-11-22",
                "time": "00:15",
                "home": "Genk",
                "away": "RAAL La Louvière",
                "stadium": "Cegeka Arena",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/742.png",
                "awayLogo": "https://media.api-sports.io/football/teams/5902.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Genk",
                "comparison": {
                    "form": {
                        "home": 67,
                        "away": 33
                    },
                    "att": {
                        "home": 45,
                        "away": 55
                    },
                    "def": {
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 92,
                        "away": 8
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "10",
                        "player": "B. Heynen",
                        "team": "home"
                    },
                    {
                        "minute": "22",
                        "player": "C. Ravych",
                        "team": "home"
                    },
                    {
                        "minute": "32",
                        "player": "R. Durosinmi",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "21",
                        "player": "Wagane Faye",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "26",
                        "player": "Josue Ndenge Kongolo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Yllan Okou",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Mustapha Isah",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Matte Smets",
                        "team": "home",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-11-22",
                "time": "00:30",
                "home": "Newcastle",
                "away": "Arsenal",
                "stadium": "St James' Park",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/34.png",
                "awayLogo": "https://media.api-sports.io/football/teams/42.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Arsenal and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 21,
                        "away": 79
                    },
                    "att": {
                        "home": 36,
                        "away": 64
                    },
                    "def": {
                        "home": 13,
                        "away": 88
                    },
                    "poisson": {
                        "home": 29,
                        "away": 71
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 42,
                        "away": 58
                    }
                },
                "goals": [
                    {
                        "minute": "33",
                        "player": "Eberechi Eze",
                        "team": "away"
                    },
                    {
                        "minute": "49",
                        "player": "Harvey Barnes",
                        "team": "home"
                    },
                    {
                        "minute": "62",
                        "player": "Malick Thiaw",
                        "team": "home"
                    },
                    {
                        "minute": "78",
                        "player": "Noni Madueke",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "23",
                        "player": "Amar Dedić",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Declan Rice",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Harvey Barnes",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Dan Burn",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Noni Madueke",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+10",
                        "player": "Viktor Gyökeres",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-11-22",
                "time": "00:30",
                "home": "Sevilla",
                "away": "Real Betis",
                "stadium": "Estadio Ramón Sánchez-Pizjuán",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/536.png",
                "awayLogo": "https://media.api-sports.io/football/teams/543.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Real Betis",
                "comparison": {
                    "form": {
                        "home": 33,
                        "away": 67
                    },
                    "att": {
                        "home": 39,
                        "away": 61
                    },
                    "def": {
                        "home": 44,
                        "away": 56
                    },
                    "poisson": {
                        "home": 41,
                        "away": 59
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 42,
                        "away": 58
                    }
                },
                "goals": [
                    {
                        "minute": "50",
                        "player": "Antony Matheus dos Santos",
                        "team": "away"
                    },
                    {
                        "minute": "90+1",
                        "player": "Kike Salas",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "11",
                        "player": "Junior Firpo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "11",
                        "player": "Cucho Hernández",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "15",
                        "player": "Lucien Agoumé",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "18",
                        "player": "Kike Salas",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "61",
                        "player": "Andrés Castrín",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "79",
                        "player": "Héctor Bellerín",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Robbie Ure",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Juan Antonio Iglesias Sánchez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Pablo Fornals",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+7",
                        "player": "Manuel Bueno Sebastián",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+7",
                        "player": "Julio Diaz",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Bundesliga",
                "date": "2026-11-22",
                "time": "00:30",
                "home": "FC Schalke 04",
                "away": "VfB Stuttgart",
                "stadium": "VELTINS-Arena",
                "round": "Pekan 10",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/174.png",
                "awayLogo": "https://media.api-sports.io/football/teams/172.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or VfB Stuttgart and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 10,
                        "away": 90
                    },
                    "att": {
                        "home": 18,
                        "away": 82
                    },
                    "def": {
                        "home": 46,
                        "away": 54
                    },
                    "poisson": {
                        "home": 0,
                        "away": 100
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 38,
                        "away": 62
                    }
                },
                "cards": [
                    {
                        "minute": "65",
                        "player": "Maximilian Mittelstädt",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-11-22",
                "time": "00:45",
                "home": "Utrecht",
                "away": "Cambuur",
                "stadium": "Stadion Galgenwaard",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/207.png",
                "awayLogo": "https://media.api-sports.io/football/teams/420.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Winner : Cambuur and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 41,
                        "away": 59
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 44,
                        "away": 56
                    },
                    "poisson": {
                        "home": 30,
                        "away": 70
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 58,
                        "away": 42
                    }
                },
                "goals": [
                    {
                        "minute": "25",
                        "player": "Nicolas Binder",
                        "team": "away"
                    },
                    {
                        "minute": "55",
                        "player": "Ilyes Hamache",
                        "team": "away"
                    },
                    {
                        "minute": "60",
                        "player": "Artem Stepanov",
                        "team": "home"
                    },
                    {
                        "minute": "81",
                        "player": "S. van Duijn",
                        "team": "home"
                    },
                    {
                        "minute": "83",
                        "player": "Morgan Costarelli",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "52",
                        "player": "Dani De Wit",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "Mathieu Maertens",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Arthur Zagre",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Billy van Duijl",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Daan Visser",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-11-22",
                "time": "00:45",
                "home": "Feyenoord",
                "away": "Excelsior",
                "stadium": "Stadion Feijenoord",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/209.png",
                "awayLogo": "https://media.api-sports.io/football/teams/196.png",
                "prediction": "3 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Winner : Feyenoord",
                "comparison": {
                    "form": {
                        "home": 100,
                        "away": 0
                    },
                    "att": {
                        "home": 92,
                        "away": 8
                    },
                    "def": {
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 69,
                        "away": 31
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 78,
                        "away": 22
                    }
                },
                "goals": [
                    {
                        "minute": "2",
                        "player": "Givairo Read",
                        "team": "home"
                    },
                    {
                        "minute": "6",
                        "player": "Mario Domínguez Franco",
                        "team": "away"
                    },
                    {
                        "minute": "40",
                        "player": "Irakli Yegoian",
                        "team": "away"
                    },
                    {
                        "minute": "58",
                        "player": "Casper Widell",
                        "team": "away"
                    },
                    {
                        "minute": "67",
                        "player": "Jan Plug",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "81",
                        "player": "Kasey Bos",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Eric da Silva Moreira",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-11-22",
                "time": "00:45",
                "home": "Dundee",
                "away": "Heart Of Midlothian",
                "stadium": "Dens Park",
                "round": "Pekan 14",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 8,
                "homeLogo": "https://media.api-sports.io/football/teams/253.png",
                "awayLogo": "https://media.api-sports.io/football/teams/254.png",
                "prediction": "2 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Combo Double chance : Dundee or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 43,
                        "away": 57
                    },
                    "def": {
                        "home": 64,
                        "away": 36
                    },
                    "poisson": {
                        "home": 68,
                        "away": 32
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 20,
                        "away": 80
                    }
                },
                "goals": [
                    {
                        "minute": "23",
                        "player": "Sabah Kerjota",
                        "team": "away"
                    },
                    {
                        "minute": "25",
                        "player": "Pierre Landry Kabore",
                        "team": "away"
                    },
                    {
                        "minute": "32",
                        "player": "Pierre Landry Kabore",
                        "team": "away"
                    },
                    {
                        "minute": "40",
                        "player": "Ryan Finnigan",
                        "team": "home"
                    },
                    {
                        "minute": "72",
                        "player": "Claudio Rafael Soares Braga",
                        "team": "away"
                    },
                    {
                        "minute": "79",
                        "player": "Severin Sabri Guendouz",
                        "team": "away"
                    },
                    {
                        "minute": "81",
                        "player": "Sabah Kerjota",
                        "team": "away"
                    },
                    {
                        "minute": "89",
                        "player": "Stuart Findlay",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "30",
                        "player": "Joe Westley",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Owen Bevan",
                        "team": "home",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-22",
                "time": "02:00",
                "home": "New England Revolution",
                "away": "Philadelphia Union",
                "stadium": "Boston Stadium",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1609.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1599.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Philadelphia Union",
                "comparison": {
                    "form": {
                        "home": 64,
                        "away": 36
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 54,
                        "away": 46
                    },
                    "h2h": {
                        "home": 40,
                        "away": 60
                    },
                    "goals": {
                        "home": 33,
                        "away": 67
                    }
                },
                "goals": [
                    {
                        "minute": "10",
                        "player": "Nathan Harriel",
                        "team": "away"
                    },
                    {
                        "minute": "73",
                        "player": "Peyton Miller",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "17",
                        "player": "Nathan Harriel",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45",
                        "player": "William Sands",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "Kai Wagner",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-11-22",
                "time": "02:45",
                "home": "Napoli",
                "away": "Torino",
                "stadium": "Maradona Stadium",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/492.png",
                "awayLogo": "https://media.api-sports.io/football/teams/503.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Napoli or draw",
                "comparison": {
                    "form": {
                        "home": 42,
                        "away": 58
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 55,
                        "away": 45
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 67,
                        "away": 33
                    }
                },
                "goals": [
                    {
                        "minute": "73",
                        "player": "Scott McTominay",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "54",
                        "player": "Pietro Comuzzo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Billy Gilmour",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "Frank Anguissa",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Ligue 1",
                "date": "2026-11-22",
                "time": "02:45",
                "home": "Lille",
                "away": "Lyon",
                "stadium": "Stade Pierre-Mauroy",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/79.png",
                "awayLogo": "https://media.api-sports.io/football/teams/80.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Lille or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 65,
                        "away": 35
                    },
                    "att": {
                        "home": 55,
                        "away": 45
                    },
                    "def": {
                        "home": 70,
                        "away": 30
                    },
                    "poisson": {
                        "home": 79,
                        "away": 21
                    },
                    "h2h": {
                        "home": 7,
                        "away": 93
                    },
                    "goals": {
                        "home": 30,
                        "away": 70
                    }
                },
                "goals": [
                    {
                        "minute": "40",
                        "player": "Mads Bidstrup",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "90+3",
                        "player": "Corentin Tolisso",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Ligue 1",
                "date": "2026-11-22",
                "time": "02:45",
                "home": "Monaco",
                "away": "Auxerre",
                "stadium": "Stade Louis II",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/91.png",
                "awayLogo": "https://media.api-sports.io/football/teams/108.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Monaco or draw",
                "comparison": {
                    "form": {
                        "home": 43,
                        "away": 57
                    },
                    "att": {
                        "home": 45,
                        "away": 55
                    },
                    "def": {
                        "home": 60,
                        "away": 40
                    },
                    "poisson": {
                        "home": 76,
                        "away": 24
                    },
                    "h2h": {
                        "home": 93,
                        "away": 7
                    },
                    "goals": {
                        "home": 68,
                        "away": 32
                    }
                },
                "goals": [
                    {
                        "minute": "29",
                        "player": "Romain Faivre",
                        "team": "away"
                    },
                    {
                        "minute": "82",
                        "player": "Edan Diop",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "88",
                        "player": "Filipe Luís",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "Paul Nardi",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Ligue 1",
                "date": "2026-11-22",
                "time": "02:45",
                "home": "Strasbourg",
                "away": "Stade Brestois 29",
                "stadium": "Stade de la Meinau",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/95.png",
                "awayLogo": "https://media.api-sports.io/football/teams/106.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Stade Brestois 29",
                "comparison": {
                    "form": {
                        "home": 23,
                        "away": 77
                    },
                    "att": {
                        "home": 42,
                        "away": 58
                    },
                    "def": {
                        "home": 25,
                        "away": 75
                    },
                    "poisson": {
                        "home": 48,
                        "away": 52
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 31,
                        "away": 69
                    }
                },
                "goals": [
                    {
                        "minute": "22",
                        "player": "Noah Edjouma",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "13",
                        "player": "Dario Essugo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "13",
                        "player": "Vitor Matos",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "24",
                        "player": "Sebastian Nanasi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Lucas Tousart",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Diogo Sousa",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+7",
                        "player": "J. Lachuer",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Ligue 1",
                "date": "2026-11-22",
                "time": "02:45",
                "home": "Lens",
                "away": "Toulouse",
                "stadium": "Stade Bollaert-Delelis",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/116.png",
                "awayLogo": "https://media.api-sports.io/football/teams/96.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Lens or draw",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 45,
                        "away": 55
                    },
                    "poisson": {
                        "home": 50,
                        "away": 50
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 69,
                        "away": 31
                    }
                },
                "goals": [
                    {
                        "minute": "39",
                        "player": "Jacen Russell-Rowe",
                        "team": "away"
                    },
                    {
                        "minute": "47",
                        "player": "Michaël Cuisance",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "28",
                        "player": "Niko Sigur",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "33",
                        "player": "Florian Thauvin",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Santiago Hidalgo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "62",
                        "player": "Amadou Haidara",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-11-22",
                "time": "02:45",
                "home": "KV Mechelen",
                "away": "Club Brugge KV",
                "stadium": "Veoliastadion Achter De Kazerne",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 5,
                "homeLogo": "https://media.api-sports.io/football/teams/266.png",
                "awayLogo": "https://media.api-sports.io/football/teams/569.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Winner : Club Brugge KV and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 43,
                        "away": 57
                    },
                    "att": {
                        "home": 35,
                        "away": 65
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 17,
                        "away": 83
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 32,
                        "away": 68
                    }
                },
                "goals": [
                    {
                        "minute": "32",
                        "player": "F. Lemarechal",
                        "team": "away"
                    },
                    {
                        "minute": "36",
                        "player": "N. Tresoldi",
                        "team": "away"
                    },
                    {
                        "minute": "61",
                        "player": "N. Tresoldi",
                        "team": "away"
                    },
                    {
                        "minute": "76",
                        "player": "H. Siquet",
                        "team": "away"
                    },
                    {
                        "minute": "83",
                        "player": "R. Vermant",
                        "team": "away"
                    },
                    {
                        "minute": "84",
                        "player": "G. Diouf",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "43",
                        "player": "Simion Michez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "55",
                        "player": "Kobe Corbanie",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-11-22",
                "time": "02:45",
                "home": "Zulte Waregem",
                "away": "Antwerp",
                "stadium": "Elindus Arena",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/600.png",
                "awayLogo": "https://media.api-sports.io/football/teams/740.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Antwerp",
                "comparison": {
                    "form": {
                        "home": 0,
                        "away": 100
                    },
                    "att": {
                        "home": 30,
                        "away": 70
                    },
                    "def": {
                        "home": 41,
                        "away": 59
                    },
                    "poisson": {
                        "home": 56,
                        "away": 44
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 33,
                        "away": 67
                    }
                },
                "goals": [
                    {
                        "minute": "8",
                        "player": "A. Vermeeren",
                        "team": "away"
                    },
                    {
                        "minute": "45",
                        "player": "M. Fofana",
                        "team": "away"
                    },
                    {
                        "minute": "54",
                        "player": "T. Hedl",
                        "team": "home"
                    },
                    {
                        "minute": "65",
                        "player": "M. Mbaye",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "29",
                        "player": "Álvaro Cortés",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "Arthur Vermeeren",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Malick Mbaye",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Álvaro Cortés",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Álvaro Cortés",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "80",
                        "player": "Taishi Brandon Nozawa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Yannick Cappelle",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Ibrahim Salah",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-11-22",
                "time": "03:00",
                "home": "Real Madrid",
                "away": "Celta Vigo",
                "stadium": "Santiago Bernabéu Stadium",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/541.png",
                "awayLogo": "https://media.api-sports.io/football/teams/538.png",
                "prediction": "2 - 0",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Winner : Real Madrid",
                "comparison": {
                    "form": {
                        "home": 71,
                        "away": 29
                    },
                    "att": {
                        "home": 87,
                        "away": 13
                    },
                    "def": {
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 95,
                        "away": 5
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 60,
                        "away": 40
                    }
                },
                "goals": [
                    {
                        "minute": "6",
                        "player": "Pablo Durán Fernández",
                        "team": "away"
                    },
                    {
                        "minute": "66",
                        "player": "Jude Bellingham",
                        "team": "home"
                    },
                    {
                        "minute": "85",
                        "player": "Carlos Espí",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "74",
                        "player": "Yoel Lago",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "Javier Rodríguez Galiano",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Carlos Espí",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-11-22",
                "time": "03:00",
                "home": "Groningen",
                "away": "Heerenveen",
                "stadium": "Hitachi Capital Mobility Stadion",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/202.png",
                "awayLogo": "https://media.api-sports.io/football/teams/210.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Heerenveen and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 52,
                        "away": 48
                    },
                    "def": {
                        "home": 32,
                        "away": 68
                    },
                    "poisson": {
                        "home": 43,
                        "away": 57
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 55,
                        "away": 45
                    }
                },
                "goals": [
                    {
                        "minute": "41",
                        "player": "Dylan Vente",
                        "team": "away"
                    },
                    {
                        "minute": "57",
                        "player": "Thom Van Bergen",
                        "team": "home"
                    },
                    {
                        "minute": "73",
                        "player": "Dylan Vente",
                        "team": "away"
                    },
                    {
                        "minute": "80",
                        "player": "Dirk Proper",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "6",
                        "player": "Vasilios Zagaritis",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "7",
                        "player": "Jorg Schreuders",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Dylan Vente",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-11-22",
                "time": "03:00",
                "home": "Telstar",
                "away": "PEC Zwolle",
                "stadium": "Sportpark Schoonenberg",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/427.png",
                "awayLogo": "https://media.api-sports.io/football/teams/193.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or PEC Zwolle",
                "comparison": {
                    "form": {
                        "home": 38,
                        "away": 62
                    },
                    "att": {
                        "home": 65,
                        "away": 35
                    },
                    "def": {
                        "home": 24,
                        "away": 76
                    },
                    "poisson": {
                        "home": 53,
                        "away": 47
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 7,
                        "away": 93
                    }
                },
                "goals": [
                    {
                        "minute": "16",
                        "player": "Simon Graves Jensen",
                        "team": "away"
                    },
                    {
                        "minute": "22",
                        "player": "Dylan Mbayo",
                        "team": "away"
                    },
                    {
                        "minute": "31",
                        "player": "Dylan Mbayo",
                        "team": "away"
                    },
                    {
                        "minute": "54",
                        "player": "Ibrahim Cissoko",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "26",
                        "player": "Ibrahim Cissoko",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-11-22",
                "time": "03:00",
                "home": "Motherwell",
                "away": "Rangers",
                "stadium": "Fir Park",
                "round": "Pekan 14",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/256.png",
                "awayLogo": "https://media.api-sports.io/football/teams/257.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Rangers",
                "comparison": {
                    "form": {
                        "home": 31,
                        "away": 69
                    },
                    "att": {
                        "home": 32,
                        "away": 68
                    },
                    "def": {
                        "home": 38,
                        "away": 62
                    },
                    "poisson": {
                        "home": 22,
                        "away": 78
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 45,
                        "away": 55
                    }
                },
                "goals": [
                    {
                        "minute": "8",
                        "player": "Emmanuel Fernandez",
                        "team": "away"
                    },
                    {
                        "minute": "21",
                        "player": "Jake Max Girdwood-Reich",
                        "team": "home"
                    },
                    {
                        "minute": "88",
                        "player": "Ryan Naderi",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "68",
                        "player": "Callum Hendry",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Ryan Naderi",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-22",
                "time": "04:00",
                "home": "FC Dallas",
                "away": "Portland Timbers",
                "stadium": "Toyota Stadium(Texas)",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1597.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1617.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : FC Dallas or draw",
                "comparison": {
                    "form": {
                        "home": 38,
                        "away": 62
                    },
                    "att": {
                        "home": 45,
                        "away": 55
                    },
                    "def": {
                        "home": 45,
                        "away": 55
                    },
                    "poisson": {
                        "home": 58,
                        "away": 42
                    },
                    "h2h": {
                        "home": 75,
                        "away": 25
                    },
                    "goals": {
                        "home": 62,
                        "away": 38
                    }
                },
                "goals": [
                    {
                        "minute": "53",
                        "player": "Joaquín Valiente Cioli",
                        "team": "home"
                    },
                    {
                        "minute": "55",
                        "player": "Joaquín Valiente Cioli",
                        "team": "home"
                    },
                    {
                        "minute": "90+4",
                        "player": "Samuel Sarver",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "32",
                        "player": "Herman Johansson",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Bernard Kamungo",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Copa Sudamericana",
                "date": "2026-11-22",
                "time": "05:30",
                "home": "Atletico-MG",
                "away": "Boca Juniors",
                "stadium": "Estadio Metropolitano Roberto Meléndez",
                "round": "Final",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/1062.png",
                "awayLogo": "https://media.api-sports.io/football/teams/451.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Boca Juniors",
                "comparison": {
                    "form": {
                        "home": 41,
                        "away": 59
                    },
                    "att": {
                        "home": 53,
                        "away": 47
                    },
                    "def": {
                        "home": 27,
                        "away": 73
                    },
                    "poisson": {
                        "home": 41,
                        "away": 59
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "16",
                        "player": "Santiago Ascacibar",
                        "team": "away"
                    },
                    {
                        "minute": "48",
                        "player": "Miguel Merentiel",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "45",
                        "player": "Ruan Tressoldi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Bernard Anício Caldeira Duarte",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Tomás Belmonte",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Frederico Rodrigues de Paula Santos",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-22",
                "time": "05:50",
                "home": "CF Pachuca",
                "away": "Toluca",
                "stadium": "Estadio Hidalgo",
                "round": "Apertura - 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2292.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2281.png",
                "prediction": "2 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : CF Pachuca or draw",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
                    },
                    "att": {
                        "home": 52,
                        "away": 48
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 41,
                        "away": 59
                    },
                    "h2h": {
                        "home": 62,
                        "away": 38
                    },
                    "goals": {
                        "home": 57,
                        "away": 43
                    }
                },
                "goals": [
                    {
                        "minute": "47",
                        "player": "Alan Bautista",
                        "team": "home"
                    },
                    {
                        "minute": "89",
                        "player": "Salomón Rondón",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "11",
                        "player": "Carlos Moreno",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "50",
                        "player": "Rodolfo Pizarro",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "57",
                        "player": "Alexis Vega",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Jorge Berlanga",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Jesús Gallardo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Hugo Gonzalez",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-22",
                "time": "06:00",
                "home": "Santos Laguna",
                "away": "Leon",
                "stadium": "Estadio TSM Corona",
                "round": "Apertura - 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/2285.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2289.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Santos Laguna or draw",
                "comparison": {
                    "form": {
                        "home": 71,
                        "away": 29
                    },
                    "att": {
                        "home": 58,
                        "away": 42
                    },
                    "def": {
                        "home": 69,
                        "away": 31
                    },
                    "poisson": {
                        "home": 79,
                        "away": 21
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 53,
                        "away": 47
                    }
                },
                "goals": [
                    {
                        "minute": "37",
                        "player": "Emmanuel Echeverria",
                        "team": "home"
                    },
                    {
                        "minute": "50",
                        "player": "Ramiro Sordo",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "Ismael Díaz",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "19",
                        "player": "Jesús Lara",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+1",
                        "player": "Kevin Palacios",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "45+1",
                        "player": "Luis Valadez",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-22",
                "time": "06:00",
                "home": "Inter Miami",
                "away": "Columbus Crew",
                "stadium": "Nu Stadium",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/9568.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1613.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Columbus Crew and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 35,
                        "away": 65
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 36,
                        "away": 64
                    },
                    "poisson": {
                        "home": 55,
                        "away": 45
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 63,
                        "away": 37
                    }
                },
                "goals": [
                    {
                        "minute": "9",
                        "player": "Gonzalo Tapia",
                        "team": "away"
                    },
                    {
                        "minute": "52",
                        "player": "Taha Habroune",
                        "team": "away"
                    },
                    {
                        "minute": "58",
                        "player": "Gonzalo Tapia",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "13",
                        "player": "Gonzalo Lujan",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "Gonzalo Lujan",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "43",
                        "player": "Dylan Chambost",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+4",
                        "player": "Lionel Messi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+4",
                        "player": "Gonzalo Tapia",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+5",
                        "player": "Yannick Bright",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "47",
                        "player": "Germán Berterame",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Ian Fray",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Josef Martínez",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-22",
                "time": "08:00",
                "home": "U.N.A.M. - Pumas",
                "away": "Monterrey",
                "stadium": "Estadio Olímpico Universitario",
                "round": "Apertura - 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/2286.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2282.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Monterrey",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 47,
                        "away": 53
                    },
                    "def": {
                        "home": 56,
                        "away": 44
                    },
                    "poisson": {
                        "home": 50,
                        "away": 50
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 39,
                        "away": 61
                    }
                },
                "goals": [
                    {
                        "minute": "74",
                        "player": "Lucas Orellano",
                        "team": "away"
                    },
                    {
                        "minute": "90+1",
                        "player": "Lucas Orellano",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "45+3",
                        "player": "Nathanael Ananias",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "53",
                        "player": "Carlos Salcedo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Carlos Salcedo",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "70",
                        "player": "Victor Arteaga",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Álvaro Angulo",
                        "team": "home",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Liga de Expansion MX",
                "date": "2026-11-22",
                "time": "09:00",
                "home": "Monarcas",
                "away": "CA La Paz",
                "stadium": "Estadio Morelos",
                "round": "Apertura - Play Offs",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/2284.png",
                "awayLogo": "https://media.api-sports.io/football/teams/19024.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Monarcas or draw",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 40,
                        "away": 60
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 63,
                        "away": 38
                    }
                },
                "goals": [
                    {
                        "minute": "9",
                        "player": "Michell Rodríguez",
                        "team": "home"
                    },
                    {
                        "minute": "22",
                        "player": "Ángel Robles",
                        "team": "away"
                    },
                    {
                        "minute": "41",
                        "player": "Diego De Buen",
                        "team": "home"
                    },
                    {
                        "minute": "45+3",
                        "player": "Raul Sandoval",
                        "team": "home"
                    },
                    {
                        "minute": "68",
                        "player": "Gabriel Martínez",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "40",
                        "player": "Eduardo Torres",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "44",
                        "player": "Ulises Zurita",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Josecarlos Van Rankin",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Johan Alonzo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Yahir Del Aguila",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-22",
                "time": "10:00",
                "home": "Tigres UANL",
                "away": "Club America",
                "stadium": "Estadio Universitario",
                "round": "Apertura - 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2279.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2287.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Club America and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 27,
                        "away": 73
                    },
                    "def": {
                        "home": 47,
                        "away": 53
                    },
                    "poisson": {
                        "home": 40,
                        "away": 60
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 47,
                        "away": 53
                    }
                },
                "goals": [
                    {
                        "minute": "90+1",
                        "player": "Juan Brunetta",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "19",
                        "player": "Edwin Cerrillo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Cesar Araujo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "63",
                        "player": "Franco Rossano",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Alan Cervantes",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Israel Reyes",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Juan Brunetta",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-22",
                "time": "15:30",
                "home": "Isenmulang Kalteng",
                "away": "Pusamania Borneo",
                "stadium": "Stadion Sriwedari",
                "round": "Pekan 10",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/24993.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2442.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Pusamania Borneo and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 55,
                        "away": 45
                    },
                    "poisson": {
                        "home": 25,
                        "away": 75
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "cards": [
                    {
                        "minute": "15",
                        "player": "I. Mendonca",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "24",
                        "player": "K. Nishioka",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "D. Sonriza",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Super Lig",
                "date": "2026-11-22",
                "time": "17:30",
                "home": "Erzurumspor FK",
                "away": "Göztepe",
                "stadium": "Kazim Karabekir Stadyumu",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/1009.png",
                "awayLogo": "https://media.api-sports.io/football/teams/994.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Double chance : draw or Göztepe",
                "comparison": {
                    "form": {
                        "home": 37,
                        "away": 63
                    },
                    "att": {
                        "home": 39,
                        "away": 61
                    },
                    "def": {
                        "home": 40,
                        "away": 60
                    },
                    "poisson": {
                        "home": 27,
                        "away": 73
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 33,
                        "away": 67
                    }
                },
                "goals": [
                    {
                        "minute": "70",
                        "player": "E. Bekiroglu",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "9",
                        "player": "A. Kurtulan",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "G. Kerk",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "M. Cardoso",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-11-22",
                "time": "18:15",
                "home": "Twente",
                "away": "Willem II",
                "stadium": "De Grolsch Veste",
                "round": "Pekan 13",
                "statusCode": "2H",
                "minuteDisplay": "82'",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/415.png",
                "awayLogo": "https://media.api-sports.io/football/teams/195.png",
                "prediction": "4 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Combo Winner : Twente and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 89,
                        "away": 11
                    },
                    "att": {
                        "home": 75,
                        "away": 25
                    },
                    "def": {
                        "home": 80,
                        "away": 20
                    },
                    "poisson": {
                        "home": 88,
                        "away": 12
                    },
                    "h2h": {
                        "home": 85,
                        "away": 15
                    },
                    "goals": {
                        "home": 71,
                        "away": 29
                    }
                },
                "goals": [
                    {
                        "minute": "53",
                        "player": "Devin Haen",
                        "team": "away"
                    },
                    {
                        "minute": "59",
                        "player": "Ramiz Zerrouki",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "33",
                        "player": "Nathan Tjoe-A-On",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Nathan Tjoe-A-On",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-11-22",
                "time": "18:30",
                "home": "Juventus",
                "away": "Venezia",
                "stadium": "Allianz Stadium",
                "round": "Pekan 12",
                "statusCode": "2H",
                "minuteDisplay": "70'",
                "homeScore": 3,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/496.png",
                "awayLogo": "https://media.api-sports.io/football/teams/517.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Juventus or draw",
                "comparison": {
                    "form": {
                        "home": 54,
                        "away": 46
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 42,
                        "away": 58
                    },
                    "poisson": {
                        "home": 84,
                        "away": 16
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 57,
                        "away": 43
                    }
                },
                "goals": [
                    {
                        "minute": "53",
                        "player": "Nick Woltemade",
                        "team": "home"
                    },
                    {
                        "minute": "59",
                        "player": "Teun Koopmeiners",
                        "team": "home"
                    },
                    {
                        "minute": "65",
                        "player": "Juan Cabal",
                        "team": "home"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-22",
                "time": "19:00",
                "home": "Persib Bandung",
                "away": "Bali United",
                "stadium": "Gelora Bandung Lautan Api Stadium",
                "round": "Pekan 10",
                "statusCode": "HT",
                "minuteDisplay": "HT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2445.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2448.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Persib Bandung or draw",
                "comparison": {
                    "form": {
                        "home": 47,
                        "away": 53
                    },
                    "att": {
                        "home": 36,
                        "away": 64
                    },
                    "def": {
                        "home": 56,
                        "away": 44
                    },
                    "poisson": {
                        "home": 69,
                        "away": 31
                    },
                    "h2h": {
                        "home": 93,
                        "away": 7
                    },
                    "goals": {
                        "home": 63,
                        "away": 38
                    }
                },
                "cards": [
                    {
                        "minute": "43",
                        "player": "Uilliam",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-11-22",
                "time": "19:30",
                "home": "SK Beveren",
                "away": "Gent",
                "stadium": "Freethielstadion",
                "round": "Pekan 12",
                "statusCode": "1H",
                "minuteDisplay": "26'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/738.png",
                "awayLogo": "https://media.api-sports.io/football/teams/631.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Double chance : draw or Gent",
                "comparison": {
                    "form": {
                        "home": 8,
                        "away": 92
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 19,
                        "away": 81
                    },
                    "poisson": {
                        "home": 37,
                        "away": 63
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 19,
                        "away": 81
                    }
                }
            }
        ],
        "2026-11-23": [
            {
                "league": "Serie A",
                "date": "2026-11-23",
                "time": "00:00",
                "home": "AC Milan",
                "away": "Frosinone",
                "stadium": "San Siro/Giuseppe Meazza",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 5,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/489.png",
                "awayLogo": "https://media.api-sports.io/football/teams/512.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : AC Milan or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 55,
                        "away": 45
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 66,
                        "away": 34
                    },
                    "h2h": {
                        "home": 85,
                        "away": 15
                    },
                    "goals": {
                        "home": 65,
                        "away": 35
                    }
                },
                "goals": [
                    {
                        "minute": "4",
                        "player": "Gabriele Calvani",
                        "team": "away"
                    },
                    {
                        "minute": "19",
                        "player": "Gonçalo Ramos",
                        "team": "home"
                    },
                    {
                        "minute": "25",
                        "player": "Patrizio Masini",
                        "team": "away"
                    },
                    {
                        "minute": "48",
                        "player": "Ardon Jashari",
                        "team": "home"
                    },
                    {
                        "minute": "60",
                        "player": "Alphadjo Cissè",
                        "team": "home"
                    },
                    {
                        "minute": "68",
                        "player": "Christian Pulisic",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "34",
                        "player": "Giorgio Cittadini",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Giacomo Calò",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "57",
                        "player": "Ilario Monterisi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Anthony Oyono",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Alphadjo Cissè",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-11-23",
                "time": "00:30",
                "home": "Osasuna",
                "away": "Malaga",
                "stadium": "Estadio El Sadar",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/727.png",
                "awayLogo": "https://media.api-sports.io/football/teams/535.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Osasuna or draw",
                "comparison": {
                    "form": {
                        "home": 67,
                        "away": 33
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 52,
                        "away": 48
                    },
                    "poisson": {
                        "home": 78,
                        "away": 22
                    },
                    "h2h": {
                        "home": 62,
                        "away": 38
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "20",
                        "player": "Ante Budimir",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "42",
                        "player": "Alejandro Catena",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Asier Osambela",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Raul García",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Alejandro Catena",
                        "team": "home",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-11-23",
                "time": "00:30",
                "home": "Anderlecht",
                "away": "OH Leuven",
                "stadium": "Lotto Park",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/554.png",
                "awayLogo": "https://media.api-sports.io/football/teams/260.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Anderlecht or draw",
                "comparison": {
                    "form": {
                        "home": 48,
                        "away": 52
                    },
                    "att": {
                        "home": 53,
                        "away": 47
                    },
                    "def": {
                        "home": 36,
                        "away": 64
                    },
                    "poisson": {
                        "home": 89,
                        "away": 11
                    },
                    "h2h": {
                        "home": 64,
                        "away": 36
                    },
                    "goals": {
                        "home": 67,
                        "away": 33
                    }
                },
                "goals": [
                    {
                        "minute": "86",
                        "player": "A. Bertaccini",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "19",
                        "player": "M. Stroeykens",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "53",
                        "player": "O. Gil",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "S. Schrijvers",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "M. Winkler",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "D. Opoku",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-11-23",
                "time": "01:15",
                "home": "Lommel United",
                "away": "Standard Liege",
                "stadium": "Soevereinstadion",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/259.png",
                "awayLogo": "https://media.api-sports.io/football/teams/733.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Lommel United or draw",
                "comparison": {
                    "form": {
                        "home": 69,
                        "away": 31
                    },
                    "att": {
                        "home": 60,
                        "away": 40
                    },
                    "def": {
                        "home": 55,
                        "away": 45
                    },
                    "poisson": {
                        "home": 74,
                        "away": 26
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 33,
                        "away": 67
                    }
                },
                "goals": [
                    {
                        "minute": "5",
                        "player": "D. Eckert",
                        "team": "away"
                    },
                    {
                        "minute": "55",
                        "player": "A. Abid",
                        "team": "away"
                    },
                    {
                        "minute": "90",
                        "player": "D. Konadu",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "49",
                        "player": "Shawn Adewoye",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Ibrahim Karamoko",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-11-23",
                "time": "02:45",
                "home": "Atalanta",
                "away": "Inter",
                "stadium": "New Balance Arena",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 4,
                "homeLogo": "https://media.api-sports.io/football/teams/499.png",
                "awayLogo": "https://media.api-sports.io/football/teams/505.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Inter",
                "comparison": {
                    "form": {
                        "home": 29,
                        "away": 71
                    },
                    "att": {
                        "home": 47,
                        "away": 53
                    },
                    "def": {
                        "home": 29,
                        "away": 71
                    },
                    "poisson": {
                        "home": 38,
                        "away": 62
                    },
                    "h2h": {
                        "home": 7,
                        "away": 93
                    },
                    "goals": {
                        "home": 9,
                        "away": 91
                    }
                },
                "goals": [
                    {
                        "minute": "16",
                        "player": "Pio Esposito",
                        "team": "away"
                    },
                    {
                        "minute": "32",
                        "player": "Pio Esposito",
                        "team": "away"
                    },
                    {
                        "minute": "35",
                        "player": "Elif  Elmas",
                        "team": "home"
                    },
                    {
                        "minute": "52",
                        "player": "Pio Esposito",
                        "team": "away"
                    },
                    {
                        "minute": "72",
                        "player": "Charles De Ketelaere",
                        "team": "home"
                    },
                    {
                        "minute": "76",
                        "player": "Petar Sučić",
                        "team": "away"
                    },
                    {
                        "minute": "80",
                        "player": "Charles De Ketelaere",
                        "team": "home"
                    },
                    {
                        "minute": "90+1",
                        "player": "Franck Kessié",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "60",
                        "player": "Giorgio Scalvini",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Davide Zappacosta",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "Carlos Augusto",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Ligue 1",
                "date": "2026-11-23",
                "time": "02:45",
                "home": "Marseille",
                "away": "Le Mans",
                "stadium": "Orange Vélodrome",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/81.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1298.png",
                "prediction": "3 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Winner : Marseille",
                "comparison": {
                    "form": {
                        "home": 88,
                        "away": 12
                    },
                    "att": {
                        "home": 83,
                        "away": 17
                    },
                    "def": {
                        "home": 63,
                        "away": 38
                    },
                    "poisson": {
                        "home": 72,
                        "away": 28
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "33",
                        "player": "Amine Gouiri",
                        "team": "home"
                    },
                    {
                        "minute": "40",
                        "player": "Igor Paixão",
                        "team": "home"
                    },
                    {
                        "minute": "70",
                        "player": "Louis Mafouta",
                        "team": "away"
                    },
                    {
                        "minute": "84",
                        "player": "Erwan Colas",
                        "team": "away"
                    },
                    {
                        "minute": "90+5",
                        "player": "Jean Vercruysse",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "53",
                        "player": "Antoine Rabillard",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Tochukwu Nnadi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Geoffrey Kondogbia",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Harold Voyer",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Himad Abdelli",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Rayan Bamba",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Daouda Traore",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-11-23",
                "time": "03:00",
                "home": "Getafe",
                "away": "Atletico Madrid",
                "stadium": "Coliseum Alfonso Pérez",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/546.png",
                "awayLogo": "https://media.api-sports.io/football/teams/530.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Atletico Madrid",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 36,
                        "away": 64
                    },
                    "def": {
                        "home": 21,
                        "away": 79
                    },
                    "poisson": {
                        "home": 42,
                        "away": 58
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 20,
                        "away": 80
                    }
                },
                "goals": [
                    {
                        "minute": "10",
                        "player": "Alejandro Baena Rodríguez",
                        "team": "away"
                    },
                    {
                        "minute": "30",
                        "player": "Johnny Cardoso",
                        "team": "away"
                    },
                    {
                        "minute": "90+2",
                        "player": "Alejandro Grimaldo",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "36",
                        "player": "Johnny Cardoso",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "49",
                        "player": "Robin Le Normand",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Dakonam Ortega Djené",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Mario Martín Rielves",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Dakonam Ortega Djené",
                        "team": "home",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-23",
                "time": "04:00",
                "home": "Nashville SC",
                "away": "FC Cincinnati",
                "stadium": "Geodis Park",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/9569.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2242.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Nashville SC or draw",
                "comparison": {
                    "form": {
                        "home": 52,
                        "away": 48
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 63,
                        "away": 38
                    },
                    "poisson": {
                        "home": 79,
                        "away": 21
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 63,
                        "away": 38
                    }
                },
                "goals": [
                    {
                        "minute": "7",
                        "player": "Patrick Yazbek",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "39",
                        "player": "Miles Robinson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45",
                        "player": "José Martínez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+2",
                        "player": "Patrick Yazbek",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Tyrell Malacia",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "David Douděra",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Ayoub Jabbari",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-23",
                "time": "06:07",
                "home": "Guadalajara Chivas",
                "away": "Cruz Azul",
                "stadium": "Estadio Akron",
                "round": "Apertura - 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2278.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2295.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Cruz Azul",
                "comparison": {
                    "form": {
                        "home": 42,
                        "away": 58
                    },
                    "att": {
                        "home": 35,
                        "away": 65
                    },
                    "def": {
                        "home": 56,
                        "away": 44
                    },
                    "poisson": {
                        "home": 53,
                        "away": 47
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 40,
                        "away": 60
                    }
                },
                "goals": [
                    {
                        "minute": "21",
                        "player": "Efrain Alvarez",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "35",
                        "player": "Carlos Rodriguez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "38",
                        "player": "Carlos Rotondi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "Fernando González",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Ángel Márquez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Gonzalo Piovi",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-23",
                "time": "06:30",
                "home": "Chicago Fire",
                "away": "Charlotte",
                "stadium": "SeatGeek Stadium",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/1607.png",
                "awayLogo": "https://media.api-sports.io/football/teams/18310.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Chicago Fire or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 47,
                        "away": 53
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 42,
                        "away": 58
                    },
                    "poisson": {
                        "home": 55,
                        "away": 45
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 62,
                        "away": 38
                    }
                },
                "goals": [
                    {
                        "minute": "48",
                        "player": "Liel Abada",
                        "team": "away"
                    },
                    {
                        "minute": "68",
                        "player": "Robert Lewandowski",
                        "team": "home"
                    },
                    {
                        "minute": "90+12",
                        "player": "Pep Biel",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "74",
                        "player": "Harry Toffolo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Morrison Agyemang",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "Jonathan Bamba",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-23",
                "time": "08:10",
                "home": "Club Queretaro",
                "away": "Necaxa",
                "stadium": "Estadio La Corregidora",
                "round": "Apertura - 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/2290.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2288.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Necaxa",
                "comparison": {
                    "form": {
                        "home": 0,
                        "away": 100
                    },
                    "att": {
                        "home": 60,
                        "away": 40
                    },
                    "def": {
                        "home": 31,
                        "away": 69
                    },
                    "poisson": {
                        "home": 53,
                        "away": 47
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 43,
                        "away": 57
                    }
                },
                "goals": [
                    {
                        "minute": "13",
                        "player": "Ali Ávila",
                        "team": "home"
                    },
                    {
                        "minute": "15",
                        "player": "Miguel Rodriguez",
                        "team": "away"
                    },
                    {
                        "minute": "75",
                        "player": "Enzo Giménez",
                        "team": "home"
                    },
                    {
                        "minute": "89",
                        "player": "Julián Carranza",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "71",
                        "player": "Lucas Abascia",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "83",
                        "player": "Diego Reyes",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-23",
                "time": "08:30",
                "home": "Vancouver Whitecaps",
                "away": "Real Salt Lake",
                "stadium": "BC Place",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1603.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1606.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Vancouver Whitecaps or draw",
                "comparison": {
                    "form": {
                        "home": 55,
                        "away": 45
                    },
                    "att": {
                        "home": 59,
                        "away": 41
                    },
                    "def": {
                        "home": 56,
                        "away": 44
                    },
                    "poisson": {
                        "home": 76,
                        "away": 24
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 67,
                        "away": 33
                    }
                },
                "goals": [
                    {
                        "minute": "44",
                        "player": "Édier Ocampo",
                        "team": "home"
                    },
                    {
                        "minute": "55",
                        "player": "Bruno Caicedo",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "45+1",
                        "player": "Andrés Cubas",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "46",
                        "player": "Juan Sanabria",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "59",
                        "player": "Oliver Love Larraz",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Pablo Andrés Mastroeni",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "DeAndre Yedlin",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-11-24": [
            {
                "league": "Super Lig",
                "date": "2026-11-24",
                "time": "00:00",
                "home": "Başakşehir",
                "away": "Çorum FK",
                "stadium": "Basaksehir Fatih Terim Stadium",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/564.png",
                "awayLogo": "https://media.api-sports.io/football/teams/6343.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Başakşehir or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 53,
                        "away": 47
                    },
                    "def": {
                        "home": 60,
                        "away": 40
                    },
                    "poisson": {
                        "home": 59,
                        "away": 41
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 80,
                        "away": 20
                    }
                },
                "goals": [
                    {
                        "minute": "29",
                        "player": "J. Ramirez",
                        "team": "away"
                    },
                    {
                        "minute": "68",
                        "player": "E. Mahmic",
                        "team": "away"
                    },
                    {
                        "minute": "78",
                        "player": "E. Shomurodov",
                        "team": "home"
                    },
                    {
                        "minute": "82",
                        "player": "B. Yildirim",
                        "team": "home"
                    },
                    {
                        "minute": "86",
                        "player": "B. Yildirim",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "B. Yildirim",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "69",
                        "player": "Ermin Mahmić",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "79",
                        "player": "Emircan Gürlük",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "Mohammed Diomande",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-11-24",
                "time": "02:45",
                "home": "Monza",
                "away": "Fiorentina",
                "stadium": "Stadio Brianteo",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1579.png",
                "awayLogo": "https://media.api-sports.io/football/teams/502.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Fiorentina and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 38,
                        "away": 63
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 52,
                        "away": 48
                    },
                    "poisson": {
                        "home": 52,
                        "away": 48
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "45",
                        "player": "Gustavo Varela",
                        "team": "home"
                    },
                    {
                        "minute": "51",
                        "player": "Gustavo Varela",
                        "team": "home"
                    },
                    {
                        "minute": "59",
                        "player": "Jay Robinson",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "80",
                        "player": "Radu Drăguşin",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-11-24",
                "time": "03:00",
                "home": "Brentford",
                "away": "Everton",
                "stadium": "Gtech Community Stadium",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/55.png",
                "awayLogo": "https://media.api-sports.io/football/teams/45.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Brentford or draw",
                "comparison": {
                    "form": {
                        "home": 42,
                        "away": 58
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 76,
                        "away": 24
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 54,
                        "away": 46
                    }
                },
                "goals": [
                    {
                        "minute": "23",
                        "player": "Keane Lewis-Potter",
                        "team": "home"
                    },
                    {
                        "minute": "25",
                        "player": "Keane Lewis-Potter",
                        "team": "home"
                    },
                    {
                        "minute": "67",
                        "player": "Vitaly Janelt",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "Fabio Carvalho",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "24",
                        "player": "Vitaliy Mykolenko",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "James Tarkowski",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-11-24",
                "time": "03:00",
                "home": "Levante",
                "away": "Elche",
                "stadium": "Estadio Ciudad de Valencia",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/539.png",
                "awayLogo": "https://media.api-sports.io/football/teams/797.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Levante or draw",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 63,
                        "away": 38
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 34,
                        "away": 66
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 57,
                        "away": 43
                    }
                },
                "goals": [
                    {
                        "minute": "62",
                        "player": "Roy Revivo",
                        "team": "away"
                    },
                    {
                        "minute": "88",
                        "player": "Daniel Requena Sánchez",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "28",
                        "player": "Luís Manuel Ferreira de Castro",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Aïssa Mandi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "53",
                        "player": "Thiago Cruz Fernandez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Oriol Rey",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Federico Redondo Solari",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Daniel Requena Sánchez",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-24",
                "time": "08:00",
                "home": "St. Louis City",
                "away": "Los Angeles FC",
                "stadium": "Citypark",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/20787.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1616.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Los Angeles FC",
                "comparison": {
                    "form": {
                        "home": 38,
                        "away": 63
                    },
                    "att": {
                        "home": 38,
                        "away": 62
                    },
                    "def": {
                        "home": 47,
                        "away": 53
                    },
                    "poisson": {
                        "home": 57,
                        "away": 43
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 31,
                        "away": 69
                    }
                },
                "goals": [
                    {
                        "minute": "34",
                        "player": "Daniel Edelman",
                        "team": "home"
                    },
                    {
                        "minute": "51",
                        "player": "Sang-bin Jung",
                        "team": "home"
                    },
                    {
                        "minute": "62",
                        "player": "Sergi Palencia",
                        "team": "away"
                    },
                    {
                        "minute": "78",
                        "player": "Simon Becher",
                        "team": "home"
                    },
                    {
                        "minute": "85",
                        "player": "Denis Bouanga",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "80",
                        "player": "Eddie Segura",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Yoann Damet",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "Tomas Ostrak",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-11-25": [
            {
                "league": "UEFA Champions League",
                "date": "2026-11-25",
                "time": "00:45",
                "home": "Bodo/Glimt",
                "away": "Lask Linz",
                "stadium": "Aspmyra Stadion",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/327.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1026.png",
                "prediction": "2 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Bodo/Glimt or draw",
                "comparison": {
                    "form": {
                        "home": 44,
                        "away": 56
                    },
                    "att": {
                        "home": 32,
                        "away": 68
                    },
                    "def": {
                        "home": 53,
                        "away": 47
                    },
                    "poisson": {
                        "home": 83,
                        "away": 17
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "90+2",
                        "player": "Melayro Bogarde",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "71",
                        "player": "Krystof Daněk",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Jostein Gundersen",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-25",
                "time": "00:45",
                "home": "Galatasaray",
                "away": "Aston Villa",
                "stadium": "Rams Park",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/645.png",
                "awayLogo": "https://media.api-sports.io/football/teams/66.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Aston Villa and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 40,
                        "away": 60
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 40,
                        "away": 60
                    },
                    "poisson": {
                        "home": 46,
                        "away": 54
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "77",
                        "player": "Deniz Gül",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "41",
                        "player": "Nicolas Jackson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "52",
                        "player": "John McGinn",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "53",
                        "player": "Aleksey Batrakov",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Yunus Akgün",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "João Gomes",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Ross Barkley",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-11-25",
                "time": "02:45",
                "home": "Hibernian",
                "away": "Dundee",
                "stadium": "Easter Road",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/249.png",
                "awayLogo": "https://media.api-sports.io/football/teams/253.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Hibernian or draw",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 63,
                        "away": 38
                    },
                    "poisson": {
                        "home": 28,
                        "away": 72
                    },
                    "h2h": {
                        "home": 93,
                        "away": 7
                    },
                    "goals": {
                        "home": 72,
                        "away": 28
                    }
                },
                "goals": [
                    {
                        "minute": "40",
                        "player": "Martin Boyle",
                        "team": "home"
                    },
                    {
                        "minute": "42",
                        "player": "Nicky Cadden",
                        "team": "home"
                    },
                    {
                        "minute": "67",
                        "player": "Joe Wright",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "37",
                        "player": "Ryan Finnigan",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "Jamie McGrath",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Brad Halliday",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "Alex Williams",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-25",
                "time": "03:00",
                "home": "Arsenal",
                "away": "Borussia Dortmund",
                "stadium": "Emirates Stadium",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/42.png",
                "awayLogo": "https://media.api-sports.io/football/teams/165.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Arsenal or draw",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 53,
                        "away": 47
                    },
                    "def": {
                        "home": 63,
                        "away": 38
                    },
                    "poisson": {
                        "home": 100,
                        "away": 0
                    },
                    "h2h": {
                        "home": 40,
                        "away": 60
                    },
                    "goals": {
                        "home": 46,
                        "away": 54
                    }
                },
                "goals": [
                    {
                        "minute": "10",
                        "player": "Viktor Gyökeres",
                        "team": "home"
                    },
                    {
                        "minute": "55",
                        "player": "Maximilian Beier",
                        "team": "away"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-25",
                "time": "03:00",
                "home": "Manchester City",
                "away": "Napoli",
                "stadium": "Etihad Stadium",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/50.png",
                "awayLogo": "https://media.api-sports.io/football/teams/492.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Combo Winner : Manchester City and +2.5 goals",
                "comparison": {
                    "form": {
                        "home": 75,
                        "away": 25
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 61,
                        "away": 39
                    },
                    "poisson": {
                        "home": 77,
                        "away": 23
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 63,
                        "away": 38
                    }
                },
                "goals": [
                    {
                        "minute": "55",
                        "player": "Rasmus Højlund",
                        "team": "away"
                    },
                    {
                        "minute": "67",
                        "player": "Ayyoub Bouaddi",
                        "team": "home"
                    },
                    {
                        "minute": "76",
                        "player": "Noa Lang",
                        "team": "away"
                    },
                    {
                        "minute": "86",
                        "player": "Rayan Cherki",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "82",
                        "player": "Marc Guéhi",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-25",
                "time": "03:00",
                "home": "RB Leipzig",
                "away": "Lens",
                "stadium": "Leipzig Red Bull Arena",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/173.png",
                "awayLogo": "https://media.api-sports.io/football/teams/116.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Lens and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 56,
                        "away": 44
                    },
                    "def": {
                        "home": 59,
                        "away": 41
                    },
                    "poisson": {
                        "home": 54,
                        "away": 46
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 33,
                        "away": 67
                    }
                },
                "goals": [
                    {
                        "minute": "6",
                        "player": "David Raum",
                        "team": "home"
                    },
                    {
                        "minute": "9",
                        "player": "Antonio Nusa",
                        "team": "home"
                    },
                    {
                        "minute": "58",
                        "player": "Matthieu Udol",
                        "team": "away"
                    },
                    {
                        "minute": "90+4",
                        "player": "Antonio Nusa",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "35",
                        "player": "Ismaelo Ganiou",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Florian Sotoca",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "61",
                        "player": "Matthieu Udol",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "63",
                        "player": "Brajan Gruda",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "79",
                        "player": "Michał Skóraś",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Neil El Aynaoui",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-25",
                "time": "03:00",
                "home": "Feyenoord",
                "away": "FC Porto",
                "stadium": "Stadion Feijenoord",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/209.png",
                "awayLogo": "https://media.api-sports.io/football/teams/212.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or FC Porto and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 39,
                        "away": 61
                    },
                    "poisson": {
                        "home": 38,
                        "away": 62
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 57,
                        "away": 43
                    }
                },
                "goals": [
                    {
                        "minute": "2",
                        "player": "Oussama Targhalline",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "13",
                        "player": "Victor Froholdt",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "22",
                        "player": "Alberto Costa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Jakub Kiwior",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Thijs Kraaijeveld",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Gonçalo Borges",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Pablo Rosario",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-25",
                "time": "03:00",
                "home": "Real Madrid",
                "away": "PSV Eindhoven",
                "stadium": "Santiago Bernabéu Stadium",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 5,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/541.png",
                "awayLogo": "https://media.api-sports.io/football/teams/197.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Real Madrid or draw",
                "comparison": {
                    "form": {
                        "home": 75,
                        "away": 25
                    },
                    "att": {
                        "home": 81,
                        "away": 19
                    },
                    "def": {
                        "home": 36,
                        "away": 64
                    },
                    "poisson": {
                        "home": 67,
                        "away": 33
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "32",
                        "player": "Ivan Perišić",
                        "team": "away"
                    },
                    {
                        "minute": "50",
                        "player": "Federico Valverde",
                        "team": "home"
                    },
                    {
                        "minute": "60",
                        "player": "Jude Bellingham",
                        "team": "home"
                    },
                    {
                        "minute": "64",
                        "player": "Kylian Mbappé",
                        "team": "home"
                    },
                    {
                        "minute": "84",
                        "player": "Kylian Mbappé",
                        "team": "home"
                    },
                    {
                        "minute": "87",
                        "player": "Vinícius Júnior",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "30",
                        "player": "Aurélien Tchouaméni",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "42",
                        "player": "Filip Kostić",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "44",
                        "player": "Antonio Rüdiger",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Eduardo Camavinga",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-25",
                "time": "03:00",
                "home": "Slovan Bratislava",
                "away": "Real Betis",
                "stadium": "Tehelne Pole Stadion",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/656.png",
                "awayLogo": "https://media.api-sports.io/football/teams/543.png",
                "prediction": "1 - 3",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Double chance : draw or Real Betis",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 27,
                        "away": 73
                    },
                    "def": {
                        "home": 25,
                        "away": 75
                    },
                    "poisson": {
                        "home": 35,
                        "away": 65
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "43",
                        "player": "Cucho Hernández",
                        "team": "away"
                    },
                    {
                        "minute": "57",
                        "player": "Cucho Hernández",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "7",
                        "player": "Facundo Bernal",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "29",
                        "player": "Rahim Ibrahim",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-25",
                "time": "03:00",
                "home": "Como",
                "away": "AEK Athens FC",
                "stadium": "Stadio Giuseppe Sinigaglia",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/895.png",
                "awayLogo": "https://media.api-sports.io/football/teams/575.png",
                "prediction": "4 - 2",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Combo Winner : Como and +2.5 goals",
                "comparison": {
                    "form": {
                        "home": 60,
                        "away": 40
                    },
                    "att": {
                        "home": 68,
                        "away": 32
                    },
                    "def": {
                        "home": 65,
                        "away": 35
                    },
                    "poisson": {
                        "home": 92,
                        "away": 8
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "57",
                        "player": "Luis Milla",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "12",
                        "player": "Nico Paz",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "48",
                        "player": "Yan Couto",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Lovro Majer",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "Răzvan Marin",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Stavros Pilios",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-11-25",
                "time": "03:00",
                "home": "Rangers",
                "away": "Aberdeen",
                "stadium": "Ibrox Stadium",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/257.png",
                "awayLogo": "https://media.api-sports.io/football/teams/252.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Rangers or draw",
                "comparison": {
                    "form": {
                        "home": 65,
                        "away": 35
                    },
                    "att": {
                        "home": 57,
                        "away": 43
                    },
                    "def": {
                        "home": 69,
                        "away": 31
                    },
                    "poisson": {
                        "home": 77,
                        "away": 23
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 91,
                        "away": 9
                    }
                },
                "goals": [
                    {
                        "minute": "30",
                        "player": "Brad Lyons",
                        "team": "away"
                    },
                    {
                        "minute": "46",
                        "player": "Ryan Naderi",
                        "team": "home"
                    },
                    {
                        "minute": "47",
                        "player": "Djeidi Gassama",
                        "team": "home"
                    },
                    {
                        "minute": "56",
                        "player": "Nicolas Raskin",
                        "team": "home"
                    },
                    {
                        "minute": "57",
                        "player": "Findlay Marshall",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "34",
                        "player": "Afeez Aremu Olalekan",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "Brad Lyons",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "41",
                        "player": "Findlay Marshall",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "James Penrice",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Nesta Guinness-Walker",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Tochi Chukwuani",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Mario Frick",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-25",
                "time": "10:00",
                "home": "San Jose Earthquakes",
                "away": "Houston Dynamo",
                "stadium": "Avaya Stadium",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/1596.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1600.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : San Jose Earthquakes or draw",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 60,
                        "away": 40
                    },
                    "def": {
                        "home": 38,
                        "away": 63
                    },
                    "poisson": {
                        "home": 51,
                        "away": 49
                    },
                    "h2h": {
                        "home": 62,
                        "away": 38
                    },
                    "goals": {
                        "home": 55,
                        "away": 45
                    }
                },
                "goals": [
                    {
                        "minute": "11",
                        "player": "Ronaldo Vieira",
                        "team": "home"
                    },
                    {
                        "minute": "24",
                        "player": "Eduard Löwen",
                        "team": "home"
                    },
                    {
                        "minute": "80",
                        "player": "Duncan McGuire",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "23",
                        "player": "Agustin Resch",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "30",
                        "player": "Artur",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Timo Werner",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "70",
                        "player": "Reid Roberts",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Agustin Resch",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "82",
                        "player": "Lucas Halter",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Jamar Ricketts",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-11-26": [
            {
                "league": "UEFA Champions League",
                "date": "2026-11-26",
                "time": "00:45",
                "home": "Slavia Praha",
                "away": "Villarreal",
                "stadium": "Sinobo Stadium",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/560.png",
                "awayLogo": "https://media.api-sports.io/football/teams/533.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Winner : Villarreal and +2.5 goals",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 38,
                        "away": 62
                    },
                    "def": {
                        "home": 61,
                        "away": 39
                    },
                    "poisson": {
                        "home": 37,
                        "away": 63
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 33,
                        "away": 67
                    }
                },
                "goals": [
                    {
                        "minute": "62",
                        "player": "Tajon Buchanan",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "4",
                        "player": "Michal Sadílek",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "12",
                        "player": "Sergi Cardona Bermúdez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "29",
                        "player": "Ange N'Guessan",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+2",
                        "player": "Renato Veiga",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Tajon Buchanan",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Carlos Romero",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-26",
                "time": "00:45",
                "home": "Sabah FA",
                "away": "Barcelona",
                "stadium": "Baku Olympic Stadium",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 4,
                "homeLogo": "https://media.api-sports.io/football/teams/13976.png",
                "awayLogo": "https://media.api-sports.io/football/teams/529.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Barcelona and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 40,
                        "away": 60
                    },
                    "att": {
                        "home": 39,
                        "away": 61
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 68,
                        "away": 32
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "31",
                        "player": "Anthony Gordon",
                        "team": "away"
                    },
                    {
                        "minute": "51",
                        "player": "Anthony Gordon",
                        "team": "away"
                    },
                    {
                        "minute": "55",
                        "player": "Karim Adeyemi",
                        "team": "away"
                    },
                    {
                        "minute": "60",
                        "player": "Gabriel Jesus",
                        "team": "away"
                    },
                    {
                        "minute": "63",
                        "player": "Joy Lance Mickels",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "69",
                        "player": "Ivan Lepinjica",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-26",
                "time": "03:00",
                "home": "Lille",
                "away": "Bayern München",
                "stadium": "Stade Pierre-Mauroy",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/79.png",
                "awayLogo": "https://media.api-sports.io/football/teams/157.png",
                "prediction": "1 - 3",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Combo Winner : Bayern München and +2.5 goals",
                "comparison": {
                    "form": {
                        "home": 11,
                        "away": 89
                    },
                    "att": {
                        "home": 25,
                        "away": 75
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 19,
                        "away": 81
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 13,
                        "away": 88
                    }
                },
                "goals": [
                    {
                        "minute": "15",
                        "player": "Dayot Upamecano",
                        "team": "away"
                    },
                    {
                        "minute": "62",
                        "player": "Ayase Ueda",
                        "team": "home"
                    },
                    {
                        "minute": "65",
                        "player": "Aleksandar Pavlović",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "53",
                        "player": "Konrad Laimer",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "59",
                        "player": "Davide Ancelotti",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-26",
                "time": "03:00",
                "home": "Paris Saint Germain",
                "away": "AS Roma",
                "stadium": "Parc des Princes",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/85.png",
                "awayLogo": "https://media.api-sports.io/football/teams/497.png",
                "prediction": "4 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Winner : Paris Saint Germain and +2.5 goals",
                "comparison": {
                    "form": {
                        "home": 75,
                        "away": 25
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 62,
                        "away": 38
                    },
                    "poisson": {
                        "home": 76,
                        "away": 24
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "5",
                        "player": "Mario Hermoso",
                        "team": "away"
                    },
                    {
                        "minute": "31",
                        "player": "Ilya Zabarnyi",
                        "team": "home"
                    },
                    {
                        "minute": "62",
                        "player": "Ousmane Dembélé",
                        "team": "home"
                    },
                    {
                        "minute": "78",
                        "player": "Donyell Malen",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "41",
                        "player": "Gianluca Mancini",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "Wesley Vinícius França Lima",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-26",
                "time": "03:00",
                "home": "Sporting CP",
                "away": "Manchester United",
                "stadium": "Estádio José Alvalade",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/228.png",
                "awayLogo": "https://media.api-sports.io/football/teams/33.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Sporting CP or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 60,
                        "away": 40
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 84,
                        "away": 16
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "33",
                        "player": "Luis Suárez",
                        "team": "home"
                    },
                    {
                        "minute": "48",
                        "player": "Bruno Fernandes",
                        "team": "away"
                    },
                    {
                        "minute": "50",
                        "player": "Bruno Fernandes",
                        "team": "away"
                    },
                    {
                        "minute": "80",
                        "player": "Luis Suárez",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "31",
                        "player": "Senne Lammens",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Youri Tielemans",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "53",
                        "player": "Eduardo Quaresma",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Nestory Irankunda",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Youri Tielemans",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-26",
                "time": "03:00",
                "home": "Inter",
                "away": "VfB Stuttgart",
                "stadium": "San Siro/Giuseppe Meazza",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/505.png",
                "awayLogo": "https://media.api-sports.io/football/teams/172.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or VfB Stuttgart",
                "comparison": {
                    "form": {
                        "home": 46,
                        "away": 54
                    },
                    "att": {
                        "home": 53,
                        "away": 47
                    },
                    "def": {
                        "home": 40,
                        "away": 60
                    },
                    "poisson": {
                        "home": 32,
                        "away": 68
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "57",
                        "player": "Petar Sučić",
                        "team": "home"
                    },
                    {
                        "minute": "74",
                        "player": "Lautaro Martínez",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "13",
                        "player": "Marcus Thuram",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "48",
                        "player": "Finn Jeltsch",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Manuel Akanji",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-26",
                "time": "03:00",
                "home": "Atletico Madrid",
                "away": "Viking",
                "stadium": "Riyadh Air Metropolitano",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/530.png",
                "awayLogo": "https://media.api-sports.io/football/teams/759.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Viking",
                "comparison": {
                    "form": {
                        "home": 36,
                        "away": 64
                    },
                    "att": {
                        "home": 25,
                        "away": 75
                    },
                    "def": {
                        "home": 69,
                        "away": 31
                    },
                    "poisson": {
                        "home": 58,
                        "away": 42
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "19",
                        "player": "Alexander Sørloth",
                        "team": "home"
                    },
                    {
                        "minute": "24",
                        "player": "Julián Álvarez",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "46",
                        "player": "Gianni Stensness",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Henrik Falchener",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-26",
                "time": "03:00",
                "home": "Shakhtar Donetsk",
                "away": "Fenerbahçe",
                "stadium": "Stamford Bridge",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/550.png",
                "awayLogo": "https://media.api-sports.io/football/teams/611.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Shakhtar Donetsk or draw",
                "comparison": {
                    "form": {
                        "home": 33,
                        "away": 67
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 75,
                        "away": 25
                    },
                    "poisson": {
                        "home": 68,
                        "away": 32
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 75,
                        "away": 25
                    }
                },
                "goals": [
                    {
                        "minute": "56",
                        "player": "Vedat Muriqi",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "53",
                        "player": "Ismail Yüksek",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Valeriy Bondar",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Pedro Henrique",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Champions League",
                "date": "2026-11-26",
                "time": "03:00",
                "home": "Club Brugge KV",
                "away": "Liverpool",
                "stadium": "Jan Breydel Stadium",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/569.png",
                "awayLogo": "https://media.api-sports.io/football/teams/40.png",
                "prediction": "4 - 3",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Club Brugge KV or draw and +2.5 goals",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 59,
                        "away": 41
                    },
                    "poisson": {
                        "home": 47,
                        "away": 53
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "13",
                        "player": "Alexander Isak",
                        "team": "away"
                    },
                    {
                        "minute": "79",
                        "player": "Florian Wirtz",
                        "team": "away"
                    },
                    {
                        "minute": "82",
                        "player": "Alexander Isak",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "63",
                        "player": "Andoni Iraola",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-26",
                "time": "08:00",
                "home": "Toluca",
                "away": "Atlas",
                "stadium": "Estadio Nemesio Diez",
                "round": "Quarter-finals",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2281.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2283.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Toluca or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 46,
                        "away": 54
                    },
                    "att": {
                        "home": 45,
                        "away": 55
                    },
                    "def": {
                        "home": 68,
                        "away": 32
                    },
                    "poisson": {
                        "home": 56,
                        "away": 44
                    },
                    "h2h": {
                        "home": 85,
                        "away": 15
                    },
                    "goals": {
                        "home": 68,
                        "away": 32
                    }
                },
                "goals": [
                    {
                        "minute": "15",
                        "player": "Hélio Júnio Nunes de Castro",
                        "team": "home"
                    },
                    {
                        "minute": "54",
                        "player": "Hélio Júnio Nunes de Castro",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "21",
                        "player": "Alexis Vega",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Antonio Briseño",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Ryan Mmaee",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-26",
                "time": "10:10",
                "home": "Monterrey",
                "away": "Club America",
                "stadium": "Estadio BBVA",
                "round": "Quarter-finals",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2282.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2287.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Monterrey or draw",
                "comparison": {
                    "form": {
                        "home": 70,
                        "away": 30
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 48,
                        "away": 52
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "cards": [
                    {
                        "minute": "11",
                        "player": "Ricardo Chávez",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "44",
                        "player": "Erick Sánchez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "50",
                        "player": "Oscar Andres Perea Abonce",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Edwin Cerrillo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "Alan Cervantes",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Israel Reyes",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Carlos Álvarez",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-26",
                "time": "15:30",
                "home": "Pusamania Borneo",
                "away": "Persita",
                "stadium": "Stadion Segiri",
                "round": "Pekan 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/2442.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4244.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Persita",
                "comparison": {
                    "form": {
                        "home": 33,
                        "away": 67
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 45,
                        "away": 55
                    },
                    "poisson": {
                        "home": 15,
                        "away": 85
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 63,
                        "away": 38
                    }
                },
                "goals": [
                    {
                        "minute": "35",
                        "player": "J. Villa",
                        "team": "home"
                    },
                    {
                        "minute": "43",
                        "player": "A. Ramalingom",
                        "team": "away"
                    },
                    {
                        "minute": "59",
                        "player": "I. Mendonca",
                        "team": "home"
                    },
                    {
                        "minute": "75",
                        "player": "A. Ramalingom",
                        "team": "away"
                    },
                    {
                        "minute": "90+1",
                        "player": "R. Rodriguez",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "49",
                        "player": "D. Sonriza",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "M. Jardel",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "K. Teguh",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "R. Adi",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-11-27": [
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Brighton",
                "away": "Universitatea Craiova",
                "stadium": "American Express Stadium",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/51.png",
                "awayLogo": "https://media.api-sports.io/football/teams/632.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Double chance : Brighton or draw",
                "comparison": {
                    "form": {
                        "home": 61,
                        "away": 39
                    },
                    "att": {
                        "home": 60,
                        "away": 40
                    },
                    "def": {
                        "home": 100,
                        "away": 0
                    },
                    "poisson": {
                        "home": 100,
                        "away": 0
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "3",
                        "player": "Ibrahim Osman",
                        "team": "home"
                    },
                    {
                        "minute": "33",
                        "player": "Maxim De Cuyper",
                        "team": "home"
                    },
                    {
                        "minute": "61",
                        "player": "Charalampos Kostoulas",
                        "team": "home"
                    },
                    {
                        "minute": "63",
                        "player": "Ibrahim Osman",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "39",
                        "player": "Vladimir Screciu",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "54",
                        "player": "Yasin Ayari",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Oleksandr Romanchuk",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Costinha",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Nicușor Bancu",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Ajax",
                "away": "FC Thun",
                "stadium": "Johan Cruijff Arena",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/194.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1012.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Ajax",
                "comparison": {
                    "form": {
                        "home": 80,
                        "away": 20
                    },
                    "att": {
                        "home": 86,
                        "away": 14
                    },
                    "def": {
                        "home": 27,
                        "away": 73
                    },
                    "poisson": {
                        "home": 100,
                        "away": 0
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "6",
                        "player": "R. Bounida",
                        "team": "home"
                    },
                    {
                        "minute": "41",
                        "player": "Marcos Leonardo",
                        "team": "home"
                    },
                    {
                        "minute": "70",
                        "player": "R. Bounida",
                        "team": "home"
                    },
                    {
                        "minute": "89",
                        "player": "S. Berghuis",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "34",
                        "player": "Thilo Kehrer",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Furkan Dursun",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Fabio Fehr",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Heart Of Midlothian",
                "away": "Monaco",
                "stadium": "Tynecastle Park",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/254.png",
                "awayLogo": "https://media.api-sports.io/football/teams/91.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Combo Double chance : draw or Monaco and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 29,
                        "away": 71
                    },
                    "poisson": {
                        "home": 31,
                        "away": 69
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "15",
                        "player": "J. Altena",
                        "team": "home"
                    },
                    {
                        "minute": "25",
                        "player": "F. Balogun",
                        "team": "away"
                    },
                    {
                        "minute": "41",
                        "player": "E. Diop",
                        "team": "away"
                    },
                    {
                        "minute": "44",
                        "player": "S. Kerjota",
                        "team": "home"
                    },
                    {
                        "minute": "69",
                        "player": "",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "F. Balogun",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "28",
                        "player": "Matthis Abline",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Takumi Minamino",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "50",
                        "player": "Christian Mawissa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "68",
                        "player": "Mathys Detourbet",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Jordi Altena",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "83",
                        "player": "Pierre Landry Kaboré",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Brann",
                "away": "Aarhus",
                "stadium": "Brann Stadion",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 4,
                "homeLogo": "https://media.api-sports.io/football/teams/319.png",
                "awayLogo": "https://media.api-sports.io/football/teams/406.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Brann or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 85,
                        "away": 15
                    },
                    "att": {
                        "home": 92,
                        "away": 8
                    },
                    "def": {
                        "home": 25,
                        "away": 75
                    },
                    "poisson": {
                        "home": 100,
                        "away": 0
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "25",
                        "player": "T. Bech",
                        "team": "away"
                    },
                    {
                        "minute": "39",
                        "player": "D. L. Gretarsson",
                        "team": "away"
                    },
                    {
                        "minute": "51",
                        "player": "N. Castro",
                        "team": "home"
                    },
                    {
                        "minute": "56",
                        "player": "S. Tchamche",
                        "team": "away"
                    },
                    {
                        "minute": "60",
                        "player": "M. Knudsen",
                        "team": "away"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "FK Jablonec",
                "away": "FC Lugano",
                "stadium": "Stadion Střelnice",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1122.png",
                "awayLogo": "https://media.api-sports.io/football/teams/606.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or FC Lugano",
                "comparison": {
                    "form": {
                        "home": 28,
                        "away": 72
                    },
                    "att": {
                        "home": 26,
                        "away": 74
                    },
                    "def": {
                        "home": 55,
                        "away": 45
                    },
                    "poisson": {
                        "home": 100,
                        "away": 0
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "70",
                        "player": "Martin Cedidla",
                        "team": "home"
                    },
                    {
                        "minute": "85",
                        "player": "Lamin Jawo",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "25",
                        "player": "Nelson Okeke",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "28",
                        "player": "Joel Bichsel",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "Jiri Slama",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Vakhtang TChanturishvili",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Egnatia Rrogozhinë",
                "away": "Lincoln Red Imps FC",
                "stadium": "Egnatia Stadium",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/3327.png",
                "awayLogo": "https://media.api-sports.io/football/teams/667.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Lincoln Red Imps FC",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 25,
                        "away": 75
                    },
                    "def": {
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 28,
                        "away": 72
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "47",
                        "player": "Alessandro Albanese",
                        "team": "home"
                    },
                    {
                        "minute": "79",
                        "player": "Yussef Flalhi Idrissi",
                        "team": "away"
                    },
                    {
                        "minute": "81",
                        "player": "Fernando Medeiros",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "49",
                        "player": "Nano",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "61",
                        "player": "Altin Kryeziu",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Guillem Jaime",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "José Manuel Martínez Oliver",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "Christian Rutjens",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "Albano Aleksi",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Pafos",
                "away": "FC Midtjylland",
                "stadium": "Stelios Kyriakides Stadium",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/3403.png",
                "awayLogo": "https://media.api-sports.io/football/teams/397.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or FC Midtjylland",
                "comparison": {
                    "form": {
                        "home": 42,
                        "away": 58
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 47,
                        "away": 53
                    },
                    "poisson": {
                        "home": 27,
                        "away": 73
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "44",
                        "player": "Mileta Rajovic",
                        "team": "away"
                    },
                    {
                        "minute": "82",
                        "player": "Mikel Gogorza",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "24",
                        "player": "Ivan Šunjić",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "41",
                        "player": "David Goldar",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "70",
                        "player": "Pedro Bravo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Mikael Uhre",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Alexandre Brito",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "FC Iberia 1999",
                "away": "Getafe",
                "stadium": "Mikheil Meskhi Stadium",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/3502.png",
                "awayLogo": "https://media.api-sports.io/football/teams/546.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Getafe",
                "comparison": {
                    "form": {
                        "home": 20,
                        "away": 80
                    },
                    "att": {
                        "home": 22,
                        "away": 78
                    },
                    "def": {
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 53,
                        "away": 47
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "25",
                        "player": "G. Kobuladze",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "22",
                        "player": "Lucas Cafe",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "32",
                        "player": "Ramón Terrats",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "Davinchi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Orel Mangala",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "59",
                        "player": "Orel Mangala",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "59",
                        "player": "Orel Mangala",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "65",
                        "player": "Giorgi Kobuladze",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "Andrés García",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Kauno Žalgiris",
                "away": "Riga",
                "stadium": "Darius and Girėnas Stadium",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/3872.png",
                "awayLogo": "https://media.api-sports.io/football/teams/10124.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Winner : Riga",
                "comparison": {
                    "form": {
                        "home": 0,
                        "away": 100
                    },
                    "att": {
                        "home": 17,
                        "away": 83
                    },
                    "def": {
                        "home": 27,
                        "away": 73
                    },
                    "poisson": {
                        "home": 13,
                        "away": 87
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "56",
                        "player": "A. Kalik",
                        "team": "home"
                    },
                    {
                        "minute": "61",
                        "player": "G. Debeljuh",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "19",
                        "player": "Iago Siqueira",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Iago Siqueira",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Iago Siqueira",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "45+4",
                        "player": "Kenan Pirić",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "47",
                        "player": "Joris Moutachy",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Muhammed Badamosi",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Marseille",
                "away": "Levski Sofia",
                "stadium": "Orange Vélodrome",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/81.png",
                "awayLogo": "https://media.api-sports.io/football/teams/646.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Combo Double chance : draw or Levski Sofia and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 30,
                        "away": 70
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 0,
                        "away": 100
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "28",
                        "player": "A. Gouiri",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "27",
                        "player": "Aldair",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Álex Centelles",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "70",
                        "player": "Neal Maupay",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Celta Vigo",
                "away": "Bournemouth",
                "stadium": "Municipal de Balaídos",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/538.png",
                "awayLogo": "https://media.api-sports.io/football/teams/35.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Winner : Bournemouth",
                "comparison": {
                    "form": {
                        "home": 20,
                        "away": 80
                    },
                    "att": {
                        "home": 27,
                        "away": 73
                    },
                    "def": {
                        "home": 25,
                        "away": 75
                    },
                    "poisson": {
                        "home": 14,
                        "away": 86
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "19",
                        "player": "I. Aspas",
                        "team": "home"
                    },
                    {
                        "minute": "47",
                        "player": "A. Rodriguez",
                        "team": "away"
                    },
                    {
                        "minute": "78",
                        "player": "Rayan",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "23",
                        "player": "Bafodé Diakité",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "30",
                        "player": "Álvaro Rodriguez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "33",
                        "player": "Alex Scott",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Javi Rodríguez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "Javier Rueda",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Iago Aspas",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Beşiktaş",
                "away": "Hapoel Beer Sheva",
                "stadium": "Batumi Arena",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/549.png",
                "awayLogo": "https://media.api-sports.io/football/teams/563.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Beşiktaş",
                "comparison": {
                    "form": {
                        "home": 88,
                        "away": 13
                    },
                    "att": {
                        "home": 92,
                        "away": 8
                    },
                    "def": {
                        "home": 47,
                        "away": 53
                    },
                    "poisson": {
                        "home": 95,
                        "away": 5
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 71,
                        "away": 29
                    }
                },
                "goals": [
                    {
                        "minute": "75",
                        "player": "J. Olaitan",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "O. Kokcu",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "J. East",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "22",
                        "player": "Salih Özcan",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "22",
                        "player": "Yonas Malede",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Forson Amankwah",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "Junior Olaitan",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Kassoum Ouattara",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+6",
                        "player": "Yasin Özcan",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Orkun Kökçü",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+6",
                        "player": "Eliel Peretz",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Olympiakos Piraeus",
                "away": "AC Milan",
                "stadium": "Karaiskakis Stadium",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 4,
                "homeLogo": "https://media.api-sports.io/football/teams/553.png",
                "awayLogo": "https://media.api-sports.io/football/teams/489.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Olympiakos Piraeus or draw",
                "comparison": {
                    "form": {
                        "home": 77,
                        "away": 23
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 88,
                        "away": 13
                    },
                    "poisson": {
                        "home": 64,
                        "away": 36
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "31",
                        "player": "M. Maignan",
                        "team": "away"
                    },
                    {
                        "minute": "49",
                        "player": "Jota Silva",
                        "team": "home"
                    },
                    {
                        "minute": "56",
                        "player": "O. Hutchinson",
                        "team": "away"
                    },
                    {
                        "minute": "63",
                        "player": "A. Cisse",
                        "team": "away"
                    },
                    {
                        "minute": "71",
                        "player": "C. Pulisic",
                        "team": "away"
                    },
                    {
                        "minute": "90",
                        "player": "D. Moreira",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "43",
                        "player": "Jota Silva",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Koni De Winter",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Remo Freuler",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "61",
                        "player": "Panagiotis Retsos",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "61",
                        "player": "Sankhoun Diawara",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Plzen",
                "away": "Benfica",
                "stadium": "Doosan Arena",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/567.png",
                "awayLogo": "https://media.api-sports.io/football/teams/211.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Combo Winner : Benfica and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 29,
                        "away": 71
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 27,
                        "away": 73
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "30",
                        "player": "P. Hrosovsky",
                        "team": "home"
                    },
                    {
                        "minute": "43",
                        "player": "P. Adu",
                        "team": "home"
                    },
                    {
                        "minute": "44",
                        "player": "C. Kabongo",
                        "team": "home"
                    },
                    {
                        "minute": "46",
                        "player": "C. Kabongo",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "77",
                        "player": "Adam Gabriel",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Andreas Schjelderup",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Red Bull Salzburg",
                "away": "Ararat-Armenia",
                "stadium": "Red Bull Arena",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/571.png",
                "awayLogo": "https://media.api-sports.io/football/teams/3683.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Red Bull Salzburg or draw",
                "comparison": {
                    "form": {
                        "home": 70,
                        "away": 30
                    },
                    "att": {
                        "home": 55,
                        "away": 45
                    },
                    "def": {
                        "home": 64,
                        "away": 36
                    },
                    "poisson": {
                        "home": 58,
                        "away": 42
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "48",
                        "player": "Bartosz Mazurek",
                        "team": "home"
                    },
                    {
                        "minute": "51",
                        "player": "Maxence Carlier",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "36",
                        "player": "Karen Muradyan",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "49",
                        "player": "Gaoussou Diakité",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Alexandros Malis",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Zhirayr Shaghoyan",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "Zidane Banjaqui",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Dinamo Zagreb",
                "away": "Bayer Leverkusen",
                "stadium": "Stadion Maksimir",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/620.png",
                "awayLogo": "https://media.api-sports.io/football/teams/168.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Bayer Leverkusen",
                "comparison": {
                    "form": {
                        "home": 44,
                        "away": 56
                    },
                    "att": {
                        "home": 38,
                        "away": 62
                    },
                    "def": {
                        "home": 20,
                        "away": 80
                    },
                    "poisson": {
                        "home": 0,
                        "away": 100
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "10",
                        "player": "M. Tillman",
                        "team": "away"
                    },
                    {
                        "minute": "45",
                        "player": "J. Quansah",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "48",
                        "player": "Lukas Kačavenda",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Luka Stojković",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Kirill Kravtsov",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Loïc Badé",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "00:45",
                "home": "Union St. Gilloise",
                "away": "Lech Poznan",
                "stadium": "Den Dreef Stadium",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/1393.png",
                "awayLogo": "https://media.api-sports.io/football/teams/347.png",
                "prediction": "3 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Winner : Union St. Gilloise",
                "comparison": {
                    "form": {
                        "home": 83,
                        "away": 17
                    },
                    "att": {
                        "home": 71,
                        "away": 29
                    },
                    "def": {
                        "home": 88,
                        "away": 13
                    },
                    "poisson": {
                        "home": 82,
                        "away": 18
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "15",
                        "player": "Y. Agnero",
                        "team": "away"
                    },
                    {
                        "minute": "18",
                        "player": "L. Palma",
                        "team": "away"
                    },
                    {
                        "minute": "54",
                        "player": "R. Florucz",
                        "team": "home"
                    },
                    {
                        "minute": "66",
                        "player": "K. Rodriguez",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "42",
                        "player": "Ross Sykes",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "44",
                        "player": "Guilherme Smith",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+1",
                        "player": "Robert Gumny",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Radosław Murawski",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Michal Gurgul",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "SC Freiburg",
                "away": "Twente",
                "stadium": "Europa-Park-Stadion",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/160.png",
                "awayLogo": "https://media.api-sports.io/football/teams/415.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Twente and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 48,
                        "away": 52
                    },
                    "def": {
                        "home": 36,
                        "away": 64
                    },
                    "poisson": {
                        "home": 45,
                        "away": 55
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "11",
                        "player": "C. Irie",
                        "team": "home"
                    },
                    {
                        "minute": "62",
                        "player": "Y. Taha",
                        "team": "away"
                    },
                    {
                        "minute": "90",
                        "player": "N. Beste",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "45+1",
                        "player": "Christian Günter",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Bart van Rooij",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Yannick Engelhardt",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Jan-Niklas Beste",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Lucas Höler",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Wout Weghorst",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Stav Lemkin",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "SC Braga",
                "away": "KuPS",
                "stadium": "Estádio Municipal de Braga",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/217.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1165.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : SC Braga or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 62,
                        "away": 38
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 70,
                        "away": 30
                    },
                    "poisson": {
                        "home": 100,
                        "away": 0
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "18",
                        "player": "P. Victor",
                        "team": "home"
                    },
                    {
                        "minute": "31",
                        "player": "F. Navarro",
                        "team": "home"
                    },
                    {
                        "minute": "71",
                        "player": "M. Dorgeles",
                        "team": "home"
                    },
                    {
                        "minute": "82",
                        "player": "J. Milosevic",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "37",
                        "player": "Samuel Pasanen",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "63",
                        "player": "Valentín Gasc",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Demir Ege Tıknaz",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "FC Nordsjaelland",
                "away": "Panathinaikos",
                "stadium": "Right to Dream Park",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/398.png",
                "awayLogo": "https://media.api-sports.io/football/teams/617.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Panathinaikos",
                "comparison": {
                    "form": {
                        "home": 38,
                        "away": 62
                    },
                    "att": {
                        "home": 35,
                        "away": 65
                    },
                    "def": {
                        "home": 46,
                        "away": 54
                    },
                    "poisson": {
                        "home": 66,
                        "away": 34
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "45",
                        "player": "A. Jagusic",
                        "team": "away"
                    },
                    {
                        "minute": "55",
                        "player": "E. Rastoder",
                        "team": "away"
                    },
                    {
                        "minute": "61",
                        "player": "A. Lind",
                        "team": "home"
                    },
                    {
                        "minute": "78",
                        "player": "V. Kristiansen",
                        "team": "away"
                    },
                    {
                        "minute": "80",
                        "player": "A. Lind",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "36",
                        "player": "Adriano Jagušić",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Justin Janssen",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "Hjalte Boe Rasmussen",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Vicente Taborda",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "HNK Hajduk Split",
                "away": "St. Truiden",
                "stadium": "Stadion Poljud",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/608.png",
                "awayLogo": "https://media.api-sports.io/football/teams/735.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Combo Double chance : HNK Hajduk Split or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 59,
                        "away": 41
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 14,
                        "away": 86
                    },
                    "poisson": {
                        "home": 0,
                        "away": 100
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "45",
                        "player": "S. Bazdar",
                        "team": "away"
                    },
                    {
                        "minute": "51",
                        "player": "S. Shinkawa",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "33",
                        "player": "Nelson Ishiwatari",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "39",
                        "player": "Léo Kokubo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "42",
                        "player": "Dalisson de Almeida",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Adam Huram",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Anđelo Šutalo",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "Gent",
                "away": "FK Crvena Zvezda",
                "stadium": "Planet Group Arena",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/631.png",
                "awayLogo": "https://media.api-sports.io/football/teams/598.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Gent or draw",
                "comparison": {
                    "form": {
                        "home": 67,
                        "away": 33
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 60,
                        "away": 40
                    },
                    "poisson": {
                        "home": 77,
                        "away": 23
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 20,
                        "away": 80
                    }
                },
                "goals": [
                    {
                        "minute": "26",
                        "player": "Tiago Araújo",
                        "team": "home"
                    },
                    {
                        "minute": "85",
                        "player": "Matej Gashtarov",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "14",
                        "player": "Siebe Van Der Heyden",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "22",
                        "player": "Rade Krunić",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "41",
                        "player": "Matej Gashtarov",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "79",
                        "player": "Stefan Gudelj",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "CSKA Sofia",
                "away": "Trabzonspor",
                "stadium": "Balgarska Armiya Stadium",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/853.png",
                "awayLogo": "https://media.api-sports.io/football/teams/998.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Combo Winner : Trabzonspor and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 14,
                        "away": 86
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 16,
                        "away": 84
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "32",
                        "player": "S. Lopes Cabral",
                        "team": "away"
                    },
                    {
                        "minute": "69",
                        "player": "M. Salah",
                        "team": "away"
                    },
                    {
                        "minute": "90",
                        "player": "N. Saviolo",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "10",
                        "player": "Tamimou Ouorou",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "35",
                        "player": "Mohamed Salah",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "39",
                        "player": "Noah Saviolo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "52",
                        "player": "Bruno Jordão",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "59",
                        "player": "Stefano Sensi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "Fabinho",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "Inter Club d'Escaldes",
                "away": "FC Copenhagen",
                "stadium": "Estadi de la FAF",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/3342.png",
                "awayLogo": "https://media.api-sports.io/football/teams/400.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Double chance : draw or FC Copenhagen",
                "comparison": {
                    "form": {
                        "home": 27,
                        "away": 73
                    },
                    "att": {
                        "home": 31,
                        "away": 69
                    },
                    "def": {
                        "home": 31,
                        "away": 69
                    },
                    "poisson": {
                        "home": 39,
                        "away": 61
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "19",
                        "player": "David Lopez",
                        "team": "home"
                    },
                    {
                        "minute": "59",
                        "player": "F. Chouaib",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "46",
                        "player": "Thomas Delaney",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "Thomas Delaney",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "Thomas Delaney",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "57",
                        "player": "Ákos Markgráf",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "83",
                        "player": "Pablo Molina",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "Borac Banja Luka",
                "away": "Atalanta",
                "stadium": "Gradski Stadium",
                "round": "League Stage - 4",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/3364.png",
                "awayLogo": "https://media.api-sports.io/football/teams/499.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Borac Banja Luka or draw",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 64,
                        "away": 36
                    },
                    "def": {
                        "home": 40,
                        "away": 60
                    },
                    "poisson": {
                        "home": 93,
                        "away": 7
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "22",
                        "player": "L. Juricic",
                        "team": "home"
                    },
                    {
                        "minute": "29",
                        "player": "M. Deket",
                        "team": "home"
                    },
                    {
                        "minute": "86",
                        "player": "N. Krstovic",
                        "team": "away"
                    },
                    {
                        "minute": "90",
                        "player": "S. Kolasinac",
                        "team": "away"
                    },
                    {
                        "minute": "90",
                        "player": "D. Zappacosta",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "17",
                        "player": "Bart Meijers",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "32",
                        "player": "Omar Sijarić",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Jonathan Rowe",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "50",
                        "player": "Mario Pašalić",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Abel Pascual",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "88",
                        "player": "Sebastian Herrera",
                        "team": "home",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "Crystal Palace",
                "away": "Real Sociedad",
                "stadium": "Selhurst Park",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/52.png",
                "awayLogo": "https://media.api-sports.io/football/teams/548.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Real Sociedad",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 40,
                        "away": 60
                    },
                    "poisson": {
                        "home": 36,
                        "away": 64
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "66",
                        "player": "M. Sarr",
                        "team": "away"
                    },
                    {
                        "minute": "73",
                        "player": "J. Mateta",
                        "team": "home"
                    },
                    {
                        "minute": "81",
                        "player": "D. McNeil",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "31",
                        "player": "Axel Disasi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Jon Martin",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Jon Martin",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Jon Martin",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "72",
                        "player": "Unai Marrero",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Yéremy Pino",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Mikel Oyarzabal",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Carlos Soler",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "Lyon",
                "away": "Lillestrom",
                "stadium": "Groupama Stadium",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/80.png",
                "awayLogo": "https://media.api-sports.io/football/teams/321.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Lyon or draw",
                "comparison": {
                    "form": {
                        "home": 64,
                        "away": 36
                    },
                    "att": {
                        "home": 60,
                        "away": 40
                    },
                    "def": {
                        "home": 61,
                        "away": 39
                    },
                    "poisson": {
                        "home": 55,
                        "away": 45
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "89",
                        "player": "",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "43",
                        "player": "Felix Vá",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "49",
                        "player": "Gustav Kjolstad Nyheim",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "53",
                        "player": "Steeve Kango",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Zachary Athekame",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "1899 Hoffenheim",
                "away": "Sturm Graz",
                "stadium": "Prezero Arena",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/167.png",
                "awayLogo": "https://media.api-sports.io/football/teams/637.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : 1899 Hoffenheim",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 100,
                        "away": 0
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "43",
                        "player": "Oumar Diakité",
                        "team": "away"
                    },
                    {
                        "minute": "72",
                        "player": "Adam Hložek",
                        "team": "home"
                    },
                    {
                        "minute": "80",
                        "player": "Bambasé Conté",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "Max Moerstedt",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "5",
                        "player": "Luis Balbo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Albert Vallci",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Jon Gorenc Stanković",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "NEC Nijmegen",
                "away": "Rennes",
                "stadium": "Stadion de Goffert",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/413.png",
                "awayLogo": "https://media.api-sports.io/football/teams/94.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : NEC Nijmegen or draw",
                "comparison": {
                    "form": {
                        "home": 54,
                        "away": 46
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 25,
                        "away": 75
                    },
                    "poisson": {
                        "home": 62,
                        "away": 38
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "29",
                        "player": "B. Linssen",
                        "team": "home"
                    },
                    {
                        "minute": "36",
                        "player": "A. Thomasson",
                        "team": "away"
                    },
                    {
                        "minute": "81",
                        "player": "T. Chery",
                        "team": "home"
                    },
                    {
                        "minute": "89",
                        "player": "C. Bischoff",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "15",
                        "player": "Deveron Fonville",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Adrien Thomasson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "59",
                        "player": "Abdelhamid Ait Boudlal",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "83",
                        "player": "Willum Thor Willumsson",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Kevin Kers",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Charlie Cresswell",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "Juventus",
                "away": "Omonia Nicosia",
                "stadium": "Allianz Stadium",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/496.png",
                "awayLogo": "https://media.api-sports.io/football/teams/3402.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Juventus or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 52,
                        "away": 48
                    },
                    "def": {
                        "home": 69,
                        "away": 31
                    },
                    "poisson": {
                        "home": 74,
                        "away": 26
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "15",
                        "player": "L. Satka",
                        "team": "away"
                    },
                    {
                        "minute": "37",
                        "player": "A. Cambiaso",
                        "team": "home"
                    },
                    {
                        "minute": "43",
                        "player": "J. Ekhator",
                        "team": "home"
                    },
                    {
                        "minute": "68",
                        "player": "F. Conceicao",
                        "team": "home"
                    },
                    {
                        "minute": "73",
                        "player": "J. Boga",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "10",
                        "player": "Florin Tănase",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "34",
                        "player": "Jhon Lucumí",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Jure Balkovec",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "Sparta Praha",
                "away": "AZ Alkmaar",
                "stadium": "Stadion Letná",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 4,
                "homeLogo": "https://media.api-sports.io/football/teams/628.png",
                "awayLogo": "https://media.api-sports.io/football/teams/201.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : AZ Alkmaar",
                "comparison": {
                    "form": {
                        "home": 40,
                        "away": 60
                    },
                    "att": {
                        "home": 46,
                        "away": 54
                    },
                    "def": {
                        "home": 40,
                        "away": 60
                    },
                    "poisson": {
                        "home": 9,
                        "away": 91
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 14,
                        "away": 86
                    }
                },
                "goals": [
                    {
                        "minute": "4",
                        "player": "J. Brunes",
                        "team": "home"
                    },
                    {
                        "minute": "27",
                        "player": "P. Vydra",
                        "team": "home"
                    },
                    {
                        "minute": "52",
                        "player": "P. Koopmeiners",
                        "team": "away"
                    },
                    {
                        "minute": "68",
                        "player": "R. Daal",
                        "team": "away"
                    },
                    {
                        "minute": "73",
                        "player": "A. Oufkir",
                        "team": "away"
                    },
                    {
                        "minute": "84",
                        "player": "A. Oufkir",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "44",
                        "player": "Josimar Alcócer",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Peer Koopmeiners",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Ayoub Oufkir",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Wesley Hoedt",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "Ferencvarosi TC",
                "away": "Celje",
                "stadium": "Groupama Aréna",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/651.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4360.png",
                "prediction": "3 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Combo Winner : Ferencvarosi TC and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 79,
                        "away": 21
                    },
                    "att": {
                        "home": 75,
                        "away": 25
                    },
                    "def": {
                        "home": 75,
                        "away": 25
                    },
                    "poisson": {
                        "home": 81,
                        "away": 19
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "cards": [
                    {
                        "minute": "42",
                        "player": "Artemijus Tutyškinas",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "Sunderland",
                "away": "Jagiellonia",
                "stadium": "Stadium of Light",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/746.png",
                "awayLogo": "https://media.api-sports.io/football/teams/336.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Jagiellonia and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 54,
                        "away": 46
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 33,
                        "away": 67
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "47",
                        "player": "T. Tuterov",
                        "team": "home"
                    },
                    {
                        "minute": "52",
                        "player": "K. Jozwiak",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "37",
                        "player": "Chris Rigg",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Eryk Kozłowski",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Jeremy Agbonifo",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "OFI",
                "away": "Anderlecht",
                "stadium": "Pankritio Stadium",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/1124.png",
                "awayLogo": "https://media.api-sports.io/football/teams/554.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Anderlecht and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 43,
                        "away": 57
                    },
                    "poisson": {
                        "home": 33,
                        "away": 67
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "20",
                        "player": "T. Bentayeb",
                        "team": "away"
                    },
                    {
                        "minute": "39",
                        "player": "T. Aasgaard",
                        "team": "away"
                    },
                    {
                        "minute": "54",
                        "player": "T. Fountas",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "A. Bertaccini",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "11",
                        "player": "Konstantinos Kostoulas",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Ali Maamar",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Mihajlo Cvetković",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Nikolaos Athanasiou",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Giulian Biancone",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Mario Stroeykens",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Giannis Theodosoulakis",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa League",
                "date": "2026-11-27",
                "time": "03:00",
                "home": "Torreense",
                "away": "Celtic",
                "stadium": "Estádio Dr. Magalhães Pessoa",
                "round": "League Stage - 5",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/4799.png",
                "awayLogo": "https://media.api-sports.io/football/teams/247.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Winner : Torreense and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 67,
                        "away": 33
                    },
                    "att": {
                        "home": 54,
                        "away": 46
                    },
                    "def": {
                        "home": 55,
                        "away": 45
                    },
                    "poisson": {
                        "home": 76,
                        "away": 24
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "9",
                        "player": "J. Vazquez",
                        "team": "home"
                    },
                    {
                        "minute": "19",
                        "player": "D. Jean",
                        "team": "home"
                    },
                    {
                        "minute": "84",
                        "player": "C. Duran",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "35",
                        "player": "Jota",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Javi Vázquez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "61",
                        "player": "Mohamed Ali Diadié",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Jonathan Mutombo",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-27",
                "time": "08:00",
                "home": "CF Pachuca",
                "away": "Guadalajara Chivas",
                "stadium": "Estadio Hidalgo",
                "round": "Quarter-finals",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/2292.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2278.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Guadalajara Chivas",
                "comparison": {
                    "form": {
                        "home": 48,
                        "away": 52
                    },
                    "att": {
                        "home": 60,
                        "away": 40
                    },
                    "def": {
                        "home": 43,
                        "away": 57
                    },
                    "poisson": {
                        "home": 36,
                        "away": 64
                    },
                    "h2h": {
                        "home": 7,
                        "away": 93
                    },
                    "goals": {
                        "home": 20,
                        "away": 80
                    }
                },
                "goals": [
                    {
                        "minute": "6",
                        "player": "Eduardo Bauermann",
                        "team": "home"
                    },
                    {
                        "minute": "48",
                        "player": "O. Idrissi",
                        "team": "home"
                    },
                    {
                        "minute": "90+2",
                        "player": "O. Idrissi",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "32",
                        "player": "G. Milito",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "39",
                        "player": "D. Aguirre",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "J. Berlanga",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "42",
                        "player": "O. Idrissi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "O. Govea",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "C. Moreno",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+3",
                        "player": "J. Castillo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "B. Gonzalez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "O. Idrissi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "O. Idrissi",
                        "team": "home",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-27",
                "time": "10:10",
                "home": "Leon",
                "away": "Cruz Azul",
                "stadium": "Estadio León",
                "round": "Quarter-finals",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 4,
                "homeLogo": "https://media.api-sports.io/football/teams/2289.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2295.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Cruz Azul",
                "comparison": {
                    "form": {
                        "home": 40,
                        "away": 60
                    },
                    "att": {
                        "home": 41,
                        "away": 59
                    },
                    "def": {
                        "home": 55,
                        "away": 45
                    },
                    "poisson": {
                        "home": 47,
                        "away": 53
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 37,
                        "away": 63
                    }
                },
                "goals": [
                    {
                        "minute": "8",
                        "player": "José Paradela",
                        "team": "away"
                    },
                    {
                        "minute": "30",
                        "player": "Rodrigo Echeverría",
                        "team": "home"
                    },
                    {
                        "minute": "66",
                        "player": "José Paradela",
                        "team": "away"
                    },
                    {
                        "minute": "73",
                        "player": "Gabriel Fernández",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "5",
                        "player": "Luis Valadez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "Ángel Márquez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "44",
                        "player": "Gonzalo Piovi",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-11-28": [
            {
                "league": "Super Lig",
                "date": "2026-11-28",
                "time": "00:00",
                "home": "Alanyaspor",
                "away": "Konyaspor",
                "stadium": "Alanya Oba Stadyumu",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/996.png",
                "awayLogo": "https://media.api-sports.io/football/teams/607.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Alanyaspor or draw",
                "comparison": {
                    "form": {
                        "home": 0,
                        "away": 100
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 42,
                        "away": 58
                    },
                    "poisson": {
                        "home": 65,
                        "away": 35
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 71,
                        "away": 29
                    }
                },
                "goals": [
                    {
                        "minute": "15",
                        "player": "Ianis Hagi",
                        "team": "home"
                    },
                    {
                        "minute": "23",
                        "player": "Jackson Muleka",
                        "team": "away"
                    },
                    {
                        "minute": "90+7",
                        "player": "Mostafa Mohamed Ahmed Abdalla",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "19",
                        "player": "İbrahim Kaya",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "52",
                        "player": "Florent Hadergjonaj",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Nuno Miguel Reis Lima",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Meschack Elia",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Paulo Victor",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Deniz Türüç",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "Antonio Simao Muanza",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+8",
                        "player": "Mostafa Mohamed Ahmed Abdalla",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+8",
                        "player": "Deniz Ertas",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Super Lig",
                "date": "2026-11-28",
                "time": "00:00",
                "home": "Rizespor",
                "away": "Kasımpaşa",
                "stadium": "Çaykur Didi Stadyumu",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/1007.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1004.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Kasımpaşa",
                "comparison": {
                    "form": {
                        "home": 35,
                        "away": 65
                    },
                    "att": {
                        "home": 42,
                        "away": 58
                    },
                    "def": {
                        "home": 36,
                        "away": 64
                    },
                    "poisson": {
                        "home": 18,
                        "away": 82
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "22",
                        "player": "Qazim Laci",
                        "team": "home"
                    },
                    {
                        "minute": "32",
                        "player": "Claudio Winck",
                        "team": "away"
                    },
                    {
                        "minute": "47",
                        "player": "Elson Mendes",
                        "team": "away"
                    },
                    {
                        "minute": "81",
                        "player": "Emrecan Bulut",
                        "team": "home"
                    },
                    {
                        "minute": "90+1",
                        "player": "Gennaro Borrelli",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "44",
                        "player": "Ali Yavuz Kol",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "63",
                        "player": "Adem Arous",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Moussa Diakité",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-11-28",
                "time": "02:00",
                "home": "Groningen",
                "away": "Willem II",
                "stadium": "Hitachi Capital Mobility Stadion",
                "round": "Pekan 14",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/202.png",
                "awayLogo": "https://media.api-sports.io/football/teams/195.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Groningen or draw and +2.5 goals",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 53,
                        "away": 47
                    },
                    "poisson": {
                        "home": 77,
                        "away": 23
                    },
                    "h2h": {
                        "home": 85,
                        "away": 15
                    },
                    "goals": {
                        "home": 75,
                        "away": 25
                    }
                },
                "goals": [
                    {
                        "minute": "38",
                        "player": "Calvin Twigt",
                        "team": "away"
                    },
                    {
                        "minute": "90+3",
                        "player": "Thom Van Bergen",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "55",
                        "player": "Per van Loon",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "kasper boogaard",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Devin Haen",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Bundesliga",
                "date": "2026-11-28",
                "time": "02:30",
                "home": "Werder Bremen",
                "away": "Borussia Mönchengladbach",
                "stadium": "Weser-Stadion",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/162.png",
                "awayLogo": "https://media.api-sports.io/football/teams/163.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Werder Bremen",
                "comparison": {
                    "form": {
                        "home": 71,
                        "away": 29
                    },
                    "att": {
                        "home": 69,
                        "away": 31
                    },
                    "def": {
                        "home": 62,
                        "away": 38
                    },
                    "poisson": {
                        "home": 84,
                        "away": 16
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 48,
                        "away": 52
                    }
                },
                "goals": [
                    {
                        "minute": "27",
                        "player": "Kevin Diks",
                        "team": "away"
                    },
                    {
                        "minute": "38",
                        "player": "Eren Dinkci",
                        "team": "home"
                    },
                    {
                        "minute": "46",
                        "player": "Franck Honorat",
                        "team": "away"
                    },
                    {
                        "minute": "78",
                        "player": "Franck Honorat",
                        "team": "away"
                    },
                    {
                        "minute": "85",
                        "player": "Eren Dinkci",
                        "team": "home"
                    },
                    {
                        "minute": "90+2",
                        "player": "Niclas Füllkrug",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "36",
                        "player": "Jens Castrop",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "44",
                        "player": "Niclas Füllkrug",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "44",
                        "player": "Philipp Sander",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "55",
                        "player": "Shuto Machino",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "57",
                        "player": "Mick Schmetgens",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-11-28",
                "time": "02:45",
                "home": "Venezia",
                "away": "Bologna",
                "stadium": "Stadio Pier Luigi Penzo",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/517.png",
                "awayLogo": "https://media.api-sports.io/football/teams/500.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Bologna",
                "comparison": {
                    "form": {
                        "home": 19,
                        "away": 81
                    },
                    "att": {
                        "home": 15,
                        "away": 85
                    },
                    "def": {
                        "home": 36,
                        "away": 64
                    },
                    "poisson": {
                        "home": 20,
                        "away": 80
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 42,
                        "away": 58
                    }
                },
                "cards": [
                    {
                        "minute": "15",
                        "player": "Juan Jesus",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "16",
                        "player": "Nadir Zortea",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "22",
                        "player": "Martin Vitik",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "28",
                        "player": "Antoine Hainaut",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "49",
                        "player": "Jens Odgaard",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Albion Rrahmani",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Ligue 1",
                "date": "2026-11-28",
                "time": "02:45",
                "home": "Stade Brestois 29",
                "away": "Paris FC",
                "stadium": "Stade Francis-Le-Blé",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/106.png",
                "awayLogo": "https://media.api-sports.io/football/teams/114.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Paris FC",
                "comparison": {
                    "form": {
                        "home": 45,
                        "away": 55
                    },
                    "att": {
                        "home": 35,
                        "away": 65
                    },
                    "def": {
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 58,
                        "away": 42
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 36,
                        "away": 64
                    }
                },
                "goals": [
                    {
                        "minute": "21",
                        "player": "Luck Zogbe",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "2",
                        "player": "Pierre Lees Melou",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "30",
                        "player": "Lucas Tousart",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "Luca Koleosho",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "Ilan Kebbal",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Egil Selvik",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-11-28",
                "time": "02:45",
                "home": "OH Leuven",
                "away": "Kortrijk",
                "stadium": "Den Dreef Stadium",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/260.png",
                "awayLogo": "https://media.api-sports.io/football/teams/734.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : OH Leuven or draw",
                "comparison": {
                    "form": {
                        "home": 89,
                        "away": 11
                    },
                    "att": {
                        "home": 78,
                        "away": 22
                    },
                    "def": {
                        "home": 64,
                        "away": 36
                    },
                    "poisson": {
                        "home": 90,
                        "away": 10
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 57,
                        "away": 43
                    }
                },
                "goals": [
                    {
                        "minute": "14",
                        "player": "Jamie Lawrence",
                        "team": "home"
                    },
                    {
                        "minute": "54",
                        "player": "Goduine Koyalipou",
                        "team": "away"
                    },
                    {
                        "minute": "70",
                        "player": "James Willy Ndjeungoue",
                        "team": "away"
                    },
                    {
                        "minute": "89",
                        "player": "Robin Mirisola",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "30",
                        "player": "Matthew Anderson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Jamie Lawrence",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Brecht Dejaegere",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-11-28",
                "time": "03:00",
                "home": "Nottingham Forest",
                "away": "Chelsea",
                "stadium": "City Ground",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/65.png",
                "awayLogo": "https://media.api-sports.io/football/teams/49.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Chelsea",
                "comparison": {
                    "form": {
                        "home": 40,
                        "away": 60
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 43,
                        "away": 57
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 40,
                        "away": 60
                    }
                },
                "goals": [
                    {
                        "minute": "5",
                        "player": "Igor Jesus",
                        "team": "home"
                    },
                    {
                        "minute": "51",
                        "player": "Morgan Gibbs-White",
                        "team": "home"
                    },
                    {
                        "minute": "54",
                        "player": "Emanuel Emegha",
                        "team": "away"
                    },
                    {
                        "minute": "72",
                        "player": "Morgan Gibbs-White",
                        "team": "home"
                    },
                    {
                        "minute": "89",
                        "player": "Emanuel Emegha",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "49",
                        "player": "Wesley Fofana",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "61",
                        "player": "Jordan Henderson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "70",
                        "player": "Xabier Alonso Olano",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Pedro Neto",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Liam Delap",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Ibrahim Sangaré",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-11-28",
                "time": "03:00",
                "home": "Levante",
                "away": "Racing Santander",
                "stadium": "Estadio Ciudad de Valencia",
                "round": "Pekan 14",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/539.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4665.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Levante or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 36,
                        "away": 64
                    },
                    "att": {
                        "home": 42,
                        "away": 58
                    },
                    "def": {
                        "home": 60,
                        "away": 40
                    },
                    "poisson": {
                        "home": 73,
                        "away": 27
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "42",
                        "player": "Iván Romero",
                        "team": "home"
                    },
                    {
                        "minute": "66",
                        "player": "Pablo García",
                        "team": "away"
                    },
                    {
                        "minute": "81",
                        "player": "Yassir Zabiri",
                        "team": "away"
                    },
                    {
                        "minute": "90+5",
                        "player": "Pablo García",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "25",
                        "player": "Pedro Felipe",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "57",
                        "player": "Daniel Requena Sánchez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Iker Luque",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Jon Ander Olasagasti",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-11-28",
                "time": "03:15",
                "home": "Maritimo",
                "away": "Nacional",
                "stadium": "Estádio do Marítimo",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/214.png",
                "awayLogo": "https://media.api-sports.io/football/teams/225.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Maritimo or draw",
                "comparison": {
                    "form": {
                        "home": 14,
                        "away": 86
                    },
                    "att": {
                        "home": 43,
                        "away": 57
                    },
                    "def": {
                        "home": 38,
                        "away": 62
                    },
                    "poisson": {
                        "home": 52,
                        "away": 48
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 85,
                        "away": 15
                    }
                },
                "goals": [
                    {
                        "minute": "36",
                        "player": "Song Min-kyu",
                        "team": "away"
                    },
                    {
                        "minute": "51",
                        "player": "Markus Jensen",
                        "team": "away"
                    },
                    {
                        "minute": "90+4",
                        "player": "Samuel Bamba",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "31",
                        "player": "Paulo Henrique",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "31",
                        "player": "Miguel Baeza",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "39",
                        "player": "Gábor Szalai",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "57",
                        "player": "Williams Kokolo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Maurice Boakye",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Renato Marin",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Chico Gonçalves",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Matchoi Djaló",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "Romain Correia",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Romain Correia",
                        "team": "home",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-28",
                "time": "08:00",
                "home": "Columbus Crew",
                "away": "Inter Miami",
                "stadium": "ScottsMiracle-Gro Field",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1613.png",
                "awayLogo": "https://media.api-sports.io/football/teams/9568.png",
                "prediction": "3 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Columbus Crew or draw",
                "comparison": {
                    "form": {
                        "home": 75,
                        "away": 25
                    },
                    "att": {
                        "home": 70,
                        "away": 30
                    },
                    "def": {
                        "home": 69,
                        "away": 31
                    },
                    "poisson": {
                        "home": 49,
                        "away": 51
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 47,
                        "away": 53
                    }
                },
                "goals": [
                    {
                        "minute": "90+2",
                        "player": "Santiago Rodriguez",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "18",
                        "player": "Fricio Caicedo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45",
                        "player": "Santiago Rodriguez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Gonzalo Tapia",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "79",
                        "player": "Matías Galarza",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "83",
                        "player": "Sean Zawadzki",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-28",
                "time": "10:00",
                "home": "Real Salt Lake",
                "away": "Vancouver Whitecaps",
                "stadium": "Rio Tinto Stadium",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/1606.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1603.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Double chance : draw or Vancouver Whitecaps",
                "comparison": {
                    "form": {
                        "home": 37,
                        "away": 63
                    },
                    "att": {
                        "home": 32,
                        "away": 68
                    },
                    "def": {
                        "home": 30,
                        "away": 70
                    },
                    "poisson": {
                        "home": 41,
                        "away": 59
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 21,
                        "away": 79
                    }
                },
                "goals": [
                    {
                        "minute": "58",
                        "player": "Emmanuel Sabbi",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "16",
                        "player": "Philip Quinton",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Andrés Cubas",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "Morgan Guilavogui",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Bruno Caicedo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Juan Sanabria",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "Yadaly Diaby",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-28",
                "time": "15:30",
                "home": "PSM Makassar",
                "away": "Dewa United",
                "stadium": "Gelora BJ Habibie",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/2441.png",
                "awayLogo": "https://media.api-sports.io/football/teams/17902.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Dewa United",
                "comparison": {
                    "form": {
                        "home": 40,
                        "away": 60
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 70,
                        "away": 30
                    },
                    "poisson": {
                        "home": 41,
                        "away": 59
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "18",
                        "player": "T. Marukawa",
                        "team": "away"
                    },
                    {
                        "minute": "31",
                        "player": "Pedro",
                        "team": "away"
                    },
                    {
                        "minute": "57",
                        "player": "A. Buffon",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "16",
                        "player": "Ko Myeong-Seok",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "20",
                        "player": "K. Tanaka",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "30",
                        "player": "R. Struick",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "A. Tanjung",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "38",
                        "player": "R. Fandi",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "45+5",
                        "player": "A. Raehan",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "A. Messidoro",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "Pedro",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "M. Hidayat",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-28",
                "time": "15:30",
                "home": "Bali United",
                "away": "Bhayangkara FC",
                "stadium": "Kapten I Wayan Dipta Stadium",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2448.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2443.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Bali United",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
                    },
                    "att": {
                        "home": 81,
                        "away": 19
                    },
                    "def": {
                        "home": 43,
                        "away": 57
                    },
                    "poisson": {
                        "home": 85,
                        "away": 15
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 56,
                        "away": 44
                    }
                },
                "goals": [
                    {
                        "minute": "27",
                        "player": "M. Dugandzic",
                        "team": "home"
                    },
                    {
                        "minute": "48",
                        "player": "R. Arjuna",
                        "team": "home"
                    },
                    {
                        "minute": "60",
                        "player": "Queven",
                        "team": "home"
                    },
                    {
                        "minute": "69",
                        "player": "M. Dugandzic",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "38",
                        "player": "M. Sidibe",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+2",
                        "player": "M. Dugandzic",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Moises Gaucho",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "62",
                        "player": "Allano",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "B. Adi",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-28",
                "time": "15:30",
                "home": "PSIM Yogyakarta",
                "away": "Persijap",
                "stadium": "Mandala Krida Stadium",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/4235.png",
                "awayLogo": "https://media.api-sports.io/football/teams/11132.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : PSIM Yogyakarta or draw",
                "comparison": {
                    "form": {
                        "home": 71,
                        "away": 29
                    },
                    "att": {
                        "home": 63,
                        "away": 38
                    },
                    "def": {
                        "home": 54,
                        "away": 46
                    },
                    "poisson": {
                        "home": 67,
                        "away": 33
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "34",
                        "player": "Y. Yamadera",
                        "team": "home"
                    },
                    {
                        "minute": "65",
                        "player": "V. Kalezic",
                        "team": "away"
                    },
                    {
                        "minute": "70",
                        "player": "M. Iqbal",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "90",
                        "player": "R. Cahyana",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "E. Vidal",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-28",
                "time": "15:30",
                "home": "Isenmulang Kalteng",
                "away": "PSS Sleman",
                "stadium": "Stadion Sriwedari",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/24993.png",
                "awayLogo": "https://media.api-sports.io/football/teams/3882.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Combo Double chance : Isenmulang Kalteng or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 86,
                        "away": 14
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 69,
                        "away": 31
                    },
                    "poisson": {
                        "home": 39,
                        "away": 61
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "23",
                        "player": "A. Silva",
                        "team": "home"
                    },
                    {
                        "minute": "30",
                        "player": "Rafael Ribeiro",
                        "team": "home"
                    },
                    {
                        "minute": "33",
                        "player": "M. Bagayoko",
                        "team": "away"
                    },
                    {
                        "minute": "45+3",
                        "player": "M. Manneh",
                        "team": "home"
                    },
                    {
                        "minute": "61",
                        "player": "M. Manneh",
                        "team": "home"
                    },
                    {
                        "minute": "65",
                        "player": "Matheus Fornazari",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "16",
                        "player": "K. Gomes",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "16",
                        "player": "Gustavo Tocantins",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "32",
                        "player": "C. Mutzi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "39",
                        "player": "Rafael Ribeiro",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "M. Bagayoko",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-28",
                "time": "19:00",
                "home": "Persepam Madura Utd",
                "away": "Java United",
                "stadium": "Gelora Ratu Pamelingan Stadium",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/2444.png",
                "awayLogo": "https://media.api-sports.io/football/teams/22409.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Java United",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 46,
                        "away": 54
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 72,
                        "away": 28
                    },
                    "h2h": {
                        "home": 36,
                        "away": 64
                    },
                    "goals": {
                        "home": 36,
                        "away": 64
                    }
                },
                "goals": [
                    {
                        "minute": "5",
                        "player": "Lulinha",
                        "team": "home"
                    },
                    {
                        "minute": "48",
                        "player": "L. Brambilla",
                        "team": "away"
                    },
                    {
                        "minute": "54",
                        "player": "Iran Junior",
                        "team": "home"
                    },
                    {
                        "minute": "80",
                        "player": "Gustavo",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "27",
                        "player": "G. Numberi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "47",
                        "player": "P. Monteiro",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-28",
                "time": "19:00",
                "home": "Persija",
                "away": "Garudayaksa",
                "stadium": "Bung Karno Stadium",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 5,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/10134.png",
                "awayLogo": "https://media.api-sports.io/football/teams/26645.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Persija",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 59,
                        "away": 41
                    },
                    "def": {
                        "home": 64,
                        "away": 36
                    },
                    "poisson": {
                        "home": 83,
                        "away": 17
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "15",
                        "player": "Kwon Chang-Hoon",
                        "team": "home"
                    },
                    {
                        "minute": "29",
                        "player": "A. Jeremejeff",
                        "team": "home"
                    },
                    {
                        "minute": "50",
                        "player": "B. Rubio",
                        "team": "away"
                    },
                    {
                        "minute": "63",
                        "player": "A. Jeremejeff",
                        "team": "home"
                    },
                    {
                        "minute": "66",
                        "player": "W. Prasetyo",
                        "team": "away"
                    },
                    {
                        "minute": "74",
                        "player": "I. Mamut",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "35",
                        "player": "W. Prasetyo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "39",
                        "player": "D. Kolinger",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "M. Sihran",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-11-28",
                "time": "20:00",
                "home": "Real Betis",
                "away": "Rayo Vallecano",
                "stadium": "Estadio de la Cartuja",
                "round": "Pekan 14",
                "statusCode": "2H",
                "minuteDisplay": "86'",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/543.png",
                "awayLogo": "https://media.api-sports.io/football/teams/728.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Real Betis",
                "comparison": {
                    "form": {
                        "home": 67,
                        "away": 33
                    },
                    "att": {
                        "home": 64,
                        "away": 36
                    },
                    "def": {
                        "home": 46,
                        "away": 54
                    },
                    "poisson": {
                        "home": 74,
                        "away": 26
                    },
                    "h2h": {
                        "home": 36,
                        "away": 64
                    },
                    "goals": {
                        "home": 40,
                        "away": 60
                    }
                },
                "goals": [
                    {
                        "minute": "72",
                        "player": "Jorge De Frutos",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "19",
                        "player": "Sergio Camello",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45",
                        "player": "Junior Firpo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Isco",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Unai López",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Abde Ezzalzouli",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Super Lig",
                "date": "2026-11-28",
                "time": "20:00",
                "home": "Samsunspor",
                "away": "Gençlerbirliği S.K.",
                "stadium": "Samsun 19 Mayıs Stadyumu",
                "round": "Pekan 13",
                "statusCode": "2H",
                "minuteDisplay": "90+1'",
                "homeScore": 3,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/3603.png",
                "awayLogo": "https://media.api-sports.io/football/teams/997.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Samsunspor or draw",
                "comparison": {
                    "form": {
                        "home": 33,
                        "away": 67
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 32,
                        "away": 68
                    },
                    "poisson": {
                        "home": 82,
                        "away": 18
                    },
                    "h2h": {
                        "home": 85,
                        "away": 15
                    },
                    "goals": {
                        "home": 67,
                        "away": 33
                    }
                },
                "goals": [
                    {
                        "minute": "7",
                        "player": "Mohamed Bayo",
                        "team": "home"
                    },
                    {
                        "minute": "26",
                        "player": "Tanguy Coulibaly",
                        "team": "home"
                    },
                    {
                        "minute": "39",
                        "player": "Tanguy Coulibaly",
                        "team": "home"
                    },
                    {
                        "minute": "58",
                        "player": "Pedro Manuel Lobo Peixoto Mineiro Mendes",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "13",
                        "player": "Elliot Watt",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "30",
                        "player": "Cheikh Niasse",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "34",
                        "player": "İrfan Can Eğribayat",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "Strahinja Erakovic",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Oğulcan Ulgun",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Bilal Bayazit",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Adama Traore",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-11-28",
                "time": "21:00",
                "home": "Frosinone",
                "away": "Parma",
                "stadium": "PSC Arena",
                "round": "Pekan 13",
                "statusCode": "HT",
                "minuteDisplay": "HT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/512.png",
                "awayLogo": "https://media.api-sports.io/football/teams/523.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Frosinone",
                "comparison": {
                    "form": {
                        "home": 64,
                        "away": 36
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 45,
                        "away": 55
                    },
                    "poisson": {
                        "home": 81,
                        "away": 19
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 44,
                        "away": 56
                    }
                },
                "cards": [
                    {
                        "minute": "28",
                        "player": "Enrico Delprato",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "33",
                        "player": "Ilario Monterisi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "41",
                        "player": "Hans Nicolussi Caviglia",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Bundesliga",
                "date": "2026-11-28",
                "time": "21:30",
                "home": "FSV Mainz 05",
                "away": "Union Berlin",
                "stadium": "MEWA Arena",
                "round": "Pekan 11",
                "statusCode": "1H",
                "minuteDisplay": "19'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/164.png",
                "awayLogo": "https://media.api-sports.io/football/teams/182.png",
                "prediction": "2 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : FSV Mainz 05 or draw",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 43,
                        "away": 57
                    },
                    "poisson": {
                        "home": 84,
                        "away": 16
                    },
                    "h2h": {
                        "home": 25,
                        "away": 75
                    },
                    "goals": {
                        "home": 40,
                        "away": 60
                    }
                }
            },
            {
                "league": "Bundesliga",
                "date": "2026-11-28",
                "time": "21:30",
                "home": "Hamburger SV",
                "away": "Bayern München",
                "stadium": "Volksparkstadion",
                "round": "Pekan 11",
                "statusCode": "1H",
                "minuteDisplay": "19'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/175.png",
                "awayLogo": "https://media.api-sports.io/football/teams/157.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Winner : Bayern München",
                "comparison": {
                    "form": {
                        "home": 35,
                        "away": 65
                    },
                    "att": {
                        "home": 26,
                        "away": 74
                    },
                    "def": {
                        "home": 40,
                        "away": 60
                    },
                    "poisson": {
                        "home": 24,
                        "away": 76
                    },
                    "h2h": {
                        "home": 7,
                        "away": 93
                    },
                    "goals": {
                        "home": 8,
                        "away": 92
                    }
                }
            },
            {
                "league": "Bundesliga",
                "date": "2026-11-28",
                "time": "21:30",
                "home": "SC Paderborn 07",
                "away": "FC Schalke 04",
                "stadium": "Home Deluxe Arena",
                "round": "Pekan 11",
                "statusCode": "1H",
                "minuteDisplay": "19'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/185.png",
                "awayLogo": "https://media.api-sports.io/football/teams/174.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Combo Double chance : SC Paderborn 07 or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 75,
                        "away": 25
                    },
                    "att": {
                        "home": 83,
                        "away": 17
                    },
                    "def": {
                        "home": 38,
                        "away": 62
                    },
                    "poisson": {
                        "home": 51,
                        "away": 49
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 45,
                        "away": 55
                    }
                }
            },
            {
                "league": "Bundesliga",
                "date": "2026-11-28",
                "time": "21:30",
                "home": "1. FC Köln",
                "away": "SV Elversberg",
                "stadium": "RheinEnergieStadion",
                "round": "Pekan 11",
                "statusCode": "1H",
                "minuteDisplay": "19'",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/192.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1660.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : 1. FC Köln or draw",
                "comparison": {
                    "form": {
                        "home": 33,
                        "away": 67
                    },
                    "att": {
                        "home": 25,
                        "away": 75
                    },
                    "def": {
                        "home": 69,
                        "away": 31
                    },
                    "poisson": {
                        "home": 60,
                        "away": 40
                    },
                    "h2h": {
                        "home": 88,
                        "away": 13
                    },
                    "goals": {
                        "home": 63,
                        "away": 38
                    }
                },
                "goals": [
                    {
                        "minute": "8",
                        "player": "Marius Bülter",
                        "team": "home"
                    },
                    {
                        "minute": "16",
                        "player": "Said El Mala",
                        "team": "home"
                    }
                ]
            }
        ],
        "2026-11-29": [
            {
                "league": "Serie A",
                "date": "2026-11-29",
                "time": "00:00",
                "home": "Torino",
                "away": "Lazio",
                "stadium": "Stadio Olimpico Grande Torino",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/503.png",
                "awayLogo": "https://media.api-sports.io/football/teams/487.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Lazio",
                "comparison": {
                    "form": {
                        "home": 24,
                        "away": 76
                    },
                    "att": {
                        "home": 26,
                        "away": 74
                    },
                    "def": {
                        "home": 36,
                        "away": 64
                    },
                    "poisson": {
                        "home": 15,
                        "away": 85
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 47,
                        "away": 53
                    }
                },
                "goals": [
                    {
                        "minute": "42",
                        "player": "Oliver Provstgaard",
                        "team": "away"
                    },
                    {
                        "minute": "44",
                        "player": "Gustav Isaksen",
                        "team": "away"
                    },
                    {
                        "minute": "62",
                        "player": "Che Adams",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "87",
                        "player": "Saúl Coco",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-11-29",
                "time": "00:15",
                "home": "Cercle Brugge",
                "away": "KV Mechelen",
                "stadium": "Jan Breydel Stadium",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/741.png",
                "awayLogo": "https://media.api-sports.io/football/teams/266.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or KV Mechelen",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 58,
                        "away": 42
                    },
                    "poisson": {
                        "home": 49,
                        "away": 51
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 38,
                        "away": 62
                    }
                },
                "goals": [
                    {
                        "minute": "3",
                        "player": "Steve Ngoura",
                        "team": "home"
                    },
                    {
                        "minute": "9",
                        "player": "Myron Van Brederode",
                        "team": "away"
                    },
                    {
                        "minute": "34",
                        "player": "Steve Ngoura",
                        "team": "home"
                    },
                    {
                        "minute": "76",
                        "player": "Steve Ngoura",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "17",
                        "player": "Hannes Van Der Bruggen",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "35",
                        "player": "Kobe Corbanie",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Dikeni Salifou",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "79",
                        "player": "Royer Caicedo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "Luc Marijnissen",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Simion Michez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Luc Marijnissen",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-11-29",
                "time": "00:30",
                "home": "Elche",
                "away": "Atletico Madrid",
                "stadium": "Estadio Manuel Martínez Valero",
                "round": "Pekan 14",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/797.png",
                "awayLogo": "https://media.api-sports.io/football/teams/530.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Atletico Madrid",
                "comparison": {
                    "form": {
                        "home": 29,
                        "away": 71
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 8,
                        "away": 92
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 36,
                        "away": 64
                    }
                },
                "goals": [
                    {
                        "minute": "5",
                        "player": "Alejandro Grimaldo",
                        "team": "away"
                    },
                    {
                        "minute": "7",
                        "player": "Lee Kang-In",
                        "team": "away"
                    },
                    {
                        "minute": "26",
                        "player": "Martim Neto",
                        "team": "home"
                    },
                    {
                        "minute": "41",
                        "player": "Julián Álvarez",
                        "team": "away"
                    },
                    {
                        "minute": "48",
                        "player": "Buba Sangaré",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "43",
                        "player": "Marc Pubill",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "Buba Sangaré",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Roy Revivo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "Alejandro Grimaldo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Marcos Llorente",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Ezequiel Ponce",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Bundesliga",
                "date": "2026-11-29",
                "time": "00:30",
                "home": "VfB Stuttgart",
                "away": "Eintracht Frankfurt",
                "stadium": "MHP Arena",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/172.png",
                "awayLogo": "https://media.api-sports.io/football/teams/169.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Eintracht Frankfurt",
                "comparison": {
                    "form": {
                        "home": 41,
                        "away": 59
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 40,
                        "away": 60
                    },
                    "poisson": {
                        "home": 58,
                        "away": 42
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 56,
                        "away": 44
                    }
                },
                "goals": [
                    {
                        "minute": "42",
                        "player": "Grischa Prömel",
                        "team": "home"
                    },
                    {
                        "minute": "45+2",
                        "player": "Ansgar Knauff",
                        "team": "away"
                    },
                    {
                        "minute": "53",
                        "player": "Luca Jaquez",
                        "team": "home"
                    },
                    {
                        "minute": "62",
                        "player": "Younes Ebnoutalib",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "45",
                        "player": "Luca Jaquez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "49",
                        "player": "Atakan Karazor",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Robin Koch",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Jeffrey Julian Gaston Chabot",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Maximilian Mittelstädt",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-29",
                "time": "00:30",
                "home": "Charlotte",
                "away": "Chicago Fire",
                "stadium": "Bank of America Stadium",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/18310.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1607.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Charlotte or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 59,
                        "away": 41
                    },
                    "att": {
                        "home": 54,
                        "away": 46
                    },
                    "def": {
                        "home": 63,
                        "away": 37
                    },
                    "poisson": {
                        "home": 62,
                        "away": 38
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 35,
                        "away": 65
                    }
                },
                "goals": [
                    {
                        "minute": "8",
                        "player": "Allan Saint-Maximin",
                        "team": "home"
                    },
                    {
                        "minute": "54",
                        "player": "Maren Haile-Selassie",
                        "team": "away"
                    },
                    {
                        "minute": "90+5",
                        "player": "Idan Toklomati Jorno",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "43",
                        "player": "Andrew Privett",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Maren Haile-Selassie",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "David Schnegg",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+6",
                        "player": "Idan Toklomati Jorno",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-11-29",
                "time": "00:30",
                "home": "Ipswich",
                "away": "Aston Villa",
                "stadium": "Portman Road Stadium",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/57.png",
                "awayLogo": "https://media.api-sports.io/football/teams/66.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Aston Villa",
                "comparison": {
                    "form": {
                        "home": 18,
                        "away": 82
                    },
                    "att": {
                        "home": 43,
                        "away": 57
                    },
                    "def": {
                        "home": 38,
                        "away": 63
                    },
                    "poisson": {
                        "home": 45,
                        "away": 55
                    },
                    "h2h": {
                        "home": 25,
                        "away": 75
                    },
                    "goals": {
                        "home": 33,
                        "away": 67
                    }
                },
                "goals": [
                    {
                        "minute": "16",
                        "player": " Alysson Edward Franco da Rocha",
                        "team": "away"
                    },
                    {
                        "minute": "18",
                        "player": "Emersonn",
                        "team": "home"
                    },
                    {
                        "minute": "26",
                        "player": "João Gomes",
                        "team": "away"
                    },
                    {
                        "minute": "56",
                        "player": "Leif Davis",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "1",
                        "player": "Boubacar Kamara",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "9",
                        "player": " Alysson Edward Franco da Rocha",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "38",
                        "player": "João Gomes",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "55",
                        "player": "John McGinn",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Emersonn",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Matty Cash",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Saša Lukić",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-11-29",
                "time": "00:45",
                "home": "PSV Eindhoven",
                "away": "GO Ahead Eagles",
                "stadium": "Philips Stadion",
                "round": "Pekan 14",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/197.png",
                "awayLogo": "https://media.api-sports.io/football/teams/410.png",
                "prediction": "3 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Winner : PSV Eindhoven and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 63,
                        "away": 38
                    },
                    "att": {
                        "home": 78,
                        "away": 22
                    },
                    "def": {
                        "home": 65,
                        "away": 35
                    },
                    "poisson": {
                        "home": 90,
                        "away": 10
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 58,
                        "away": 42
                    }
                },
                "goals": [
                    {
                        "minute": "30",
                        "player": "Filip Kostić",
                        "team": "home"
                    },
                    {
                        "minute": "36",
                        "player": "Ruben van Bommel",
                        "team": "home"
                    },
                    {
                        "minute": "82",
                        "player": "Ruben van Bommel",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "Kiliann Sildillia",
                        "team": "home"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-11-29",
                "time": "00:45",
                "home": "Motherwell",
                "away": "Hibernian",
                "stadium": "Fir Park",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/256.png",
                "awayLogo": "https://media.api-sports.io/football/teams/249.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Motherwell or draw",
                "comparison": {
                    "form": {
                        "home": 42,
                        "away": 58
                    },
                    "att": {
                        "home": 38,
                        "away": 62
                    },
                    "def": {
                        "home": 53,
                        "away": 47
                    },
                    "poisson": {
                        "home": 23,
                        "away": 77
                    },
                    "h2h": {
                        "home": 85,
                        "away": 15
                    },
                    "goals": {
                        "home": 75,
                        "away": 25
                    }
                },
                "goals": [
                    {
                        "minute": "30",
                        "player": "Emmanuel Longelo",
                        "team": "home"
                    },
                    {
                        "minute": "43",
                        "player": "Oscar Priestman",
                        "team": "home"
                    },
                    {
                        "minute": "79",
                        "player": "Callum Hendry",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "74",
                        "player": "Martin Boyle",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-11-29",
                "time": "01:00",
                "home": "Academico Viseu",
                "away": "Alverca",
                "stadium": "Estadio do Fontelo",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/238.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4724.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Academico Viseu or draw",
                "comparison": {
                    "form": {
                        "home": 63,
                        "away": 37
                    },
                    "att": {
                        "home": 57,
                        "away": 43
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 48,
                        "away": 52
                    },
                    "h2h": {
                        "home": 88,
                        "away": 13
                    },
                    "goals": {
                        "home": 82,
                        "away": 18
                    }
                },
                "goals": [
                    {
                        "minute": "43",
                        "player": "Dawda Camara Sankharé",
                        "team": "away"
                    },
                    {
                        "minute": "61",
                        "player": "Ian Luccas",
                        "team": "away"
                    },
                    {
                        "minute": "89",
                        "player": "Paulo Rafael Pereira Araujo",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "2",
                        "player": "Nikos Michelis",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "7",
                        "player": "Anthony Correia",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "17",
                        "player": "Bruno Miguel Nogueira Pinheiro",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "34",
                        "player": "Yaya Bojang",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+1",
                        "player": "Francisco Chiquinho",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-29",
                "time": "02:30",
                "home": "Houston Dynamo",
                "away": "San Jose Earthquakes",
                "stadium": "BBVA Compass Stadium",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/1600.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1596.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or San Jose Earthquakes",
                "comparison": {
                    "form": {
                        "home": 36,
                        "away": 64
                    },
                    "att": {
                        "home": 30,
                        "away": 70
                    },
                    "def": {
                        "home": 63,
                        "away": 38
                    },
                    "poisson": {
                        "home": 47,
                        "away": 53
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 38,
                        "away": 62
                    }
                },
                "goals": [
                    {
                        "minute": "6",
                        "player": "Mateusz Bogusz",
                        "team": "home"
                    },
                    {
                        "minute": "13",
                        "player": "Lucas Halter",
                        "team": "home"
                    },
                    {
                        "minute": "58",
                        "player": "Ousseni Bouda",
                        "team": "away"
                    },
                    {
                        "minute": "68",
                        "player": "Paul Marie",
                        "team": "away"
                    },
                    {
                        "minute": "90+4",
                        "player": "Lyle Foster",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "64",
                        "player": "Jack Jasinski",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Artur",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-11-29",
                "time": "02:45",
                "home": "Inter",
                "away": "Genoa",
                "stadium": "San Siro/Giuseppe Meazza",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/505.png",
                "awayLogo": "https://media.api-sports.io/football/teams/495.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Inter or draw",
                "comparison": {
                    "form": {
                        "home": 45,
                        "away": 55
                    },
                    "att": {
                        "home": 58,
                        "away": 42
                    },
                    "def": {
                        "home": 27,
                        "away": 73
                    },
                    "poisson": {
                        "home": 74,
                        "away": 26
                    },
                    "h2h": {
                        "home": 93,
                        "away": 7
                    },
                    "goals": {
                        "home": 69,
                        "away": 31
                    }
                },
                "goals": [
                    {
                        "minute": "29",
                        "player": "Lautaro Martínez",
                        "team": "home"
                    },
                    {
                        "minute": "40",
                        "player": "Marcus Thuram",
                        "team": "home"
                    },
                    {
                        "minute": "45+3",
                        "player": "Petar Sučić",
                        "team": "home"
                    },
                    {
                        "minute": "54",
                        "player": "Marcus Thuram",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "17",
                        "player": "Nicolò Barella",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "28",
                        "player": "Carlos Augusto",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Alessandro Marcandalli",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Ligue 1",
                "date": "2026-11-29",
                "time": "02:45",
                "home": "Nice",
                "away": "Estac Troyes",
                "stadium": "Allianz Riviera",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/84.png",
                "awayLogo": "https://media.api-sports.io/football/teams/110.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Nice or draw",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 38,
                        "away": 62
                    },
                    "poisson": {
                        "home": 79,
                        "away": 21
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 70,
                        "away": 30
                    }
                },
                "goals": [
                    {
                        "minute": "8",
                        "player": "Youssouf Ndayishimiye",
                        "team": "home"
                    },
                    {
                        "minute": "24",
                        "player": "Mouhamed Diop",
                        "team": "away"
                    },
                    {
                        "minute": "36",
                        "player": "Sepe Elye Wahi",
                        "team": "home"
                    },
                    {
                        "minute": "65",
                        "player": "Sepe Elye Wahi",
                        "team": "home"
                    },
                    {
                        "minute": "69",
                        "player": "Sepe Elye Wahi",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "47",
                        "player": "Sofiane Diop",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Ligue 1",
                "date": "2026-11-29",
                "time": "02:45",
                "home": "Paris Saint Germain",
                "away": "Lorient",
                "stadium": "Parc des Princes",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/85.png",
                "awayLogo": "https://media.api-sports.io/football/teams/97.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Paris Saint Germain or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 65,
                        "away": 35
                    },
                    "att": {
                        "home": 78,
                        "away": 22
                    },
                    "def": {
                        "home": 43,
                        "away": 57
                    },
                    "poisson": {
                        "home": 49,
                        "away": 51
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 53,
                        "away": 47
                    }
                },
                "goals": [
                    {
                        "minute": "32",
                        "player": "Senny Mayulu",
                        "team": "home"
                    },
                    {
                        "minute": "67",
                        "player": "Ousmane Dembélé",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "84",
                        "player": "Quentin Ndjantou",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Ligue 1",
                "date": "2026-11-29",
                "time": "02:45",
                "home": "Le Havre",
                "away": "Strasbourg",
                "stadium": "Stade Océane",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/111.png",
                "awayLogo": "https://media.api-sports.io/football/teams/95.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Strasbourg and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 0,
                        "away": 100
                    },
                    "att": {
                        "home": 46,
                        "away": 54
                    },
                    "def": {
                        "home": 39,
                        "away": 61
                    },
                    "poisson": {
                        "home": 25,
                        "away": 75
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "7",
                        "player": "Conrad Harder",
                        "team": "away"
                    },
                    {
                        "minute": "58",
                        "player": "Sebastian Nanasi",
                        "team": "away"
                    },
                    {
                        "minute": "88",
                        "player": "Samir El-Mourabet",
                        "team": "away"
                    },
                    {
                        "minute": "90",
                        "player": "Sota Nakamura",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "34",
                        "player": "Ismael Doukoure",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "49",
                        "player": "Mbwana Ally Samatta",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "53",
                        "player": "Tyrese Noubissie",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Ligue 1",
                "date": "2026-11-29",
                "time": "02:45",
                "home": "Le Mans",
                "away": "Lille",
                "stadium": "MMArena",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/1298.png",
                "awayLogo": "https://media.api-sports.io/football/teams/79.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Lille",
                "comparison": {
                    "form": {
                        "home": 38,
                        "away": 62
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 31,
                        "away": 69
                    },
                    "poisson": {
                        "home": 27,
                        "away": 73
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 33,
                        "away": 67
                    }
                },
                "goals": [
                    {
                        "minute": "45+2",
                        "player": "Louis Mafouta",
                        "team": "home"
                    },
                    {
                        "minute": "61",
                        "player": "Ayase Ueda",
                        "team": "away"
                    },
                    {
                        "minute": "88",
                        "player": "Antoine Rabillard",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "18",
                        "player": "Benjamin André",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "35",
                        "player": "Nabil Bentaleb",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "41",
                        "player": "Isaac Cossier",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Harold Voyer",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "53",
                        "player": "Rayan Bamba",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "68",
                        "player": "Maxima Goffi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Erwan Colas",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Dilane Bakwa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+6",
                        "player": "Basar Onal",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-11-29",
                "time": "02:45",
                "home": "Lommel United",
                "away": "Zulte Waregem",
                "stadium": "Soeverein Stadion",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/259.png",
                "awayLogo": "https://media.api-sports.io/football/teams/600.png",
                "prediction": "3 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Double chance : Lommel United or draw",
                "comparison": {
                    "form": {
                        "home": 89,
                        "away": 11
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 68,
                        "away": 32
                    },
                    "poisson": {
                        "home": 76,
                        "away": 24
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 70,
                        "away": 30
                    }
                },
                "goals": [
                    {
                        "minute": "48",
                        "player": "Anosike Ementa",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "53",
                        "player": "Enrique Lofolomo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "57",
                        "player": "Tristan Gooijer",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Dries Wouters",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Jason Van Duiven",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Tobias Hedl",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-11-29",
                "time": "02:45",
                "home": "Charleroi",
                "away": "SK Beveren",
                "stadium": "Stade du Pays de Charleroi",
                "round": "Pekan 13",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/736.png",
                "awayLogo": "https://media.api-sports.io/football/teams/738.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Combo Winner : Charleroi and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 71,
                        "away": 29
                    },
                    "att": {
                        "home": 65,
                        "away": 35
                    },
                    "def": {
                        "home": 60,
                        "away": 40
                    },
                    "poisson": {
                        "home": 82,
                        "away": 18
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 73,
                        "away": 27
                    }
                },
                "cards": [
                    {
                        "minute": "19",
                        "player": "Aurelien Scheidler",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "Stephane Keller",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "Mardochée Nzita",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Christophe Janssens",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Dominic Thompson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Cheick Keita",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-11-29",
                "time": "03:00",
                "home": "Real Madrid",
                "away": "Alaves",
                "stadium": "Santiago Bernabéu Stadium",
                "round": "Pekan 14",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/541.png",
                "awayLogo": "https://media.api-sports.io/football/teams/542.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Winner : Real Madrid",
                "comparison": {
                    "form": {
                        "home": 75,
                        "away": 25
                    },
                    "att": {
                        "home": 70,
                        "away": 30
                    },
                    "def": {
                        "home": 77,
                        "away": 23
                    },
                    "poisson": {
                        "home": 92,
                        "away": 8
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 76,
                        "away": 24
                    }
                },
                "goals": [
                    {
                        "minute": "22",
                        "player": "Toni Martínez",
                        "team": "away"
                    },
                    {
                        "minute": "61",
                        "player": "Angel Pérez Hidalgo",
                        "team": "away"
                    },
                    {
                        "minute": "69",
                        "player": "Kylian Mbappé",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "45+1",
                        "player": "José Mário dos Santos Mourinho Félix",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Antonio Sivera",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Ibrahima Konaté",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Jude Bellingham",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Mamadou Selu Diallo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Jonny Otto",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Jude Bellingham",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "90+6",
                        "player": "Bernardo Silva",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-11-29",
                "time": "03:00",
                "home": "Cambuur",
                "away": "Sparta Rotterdam",
                "stadium": "Kooi Stadion",
                "round": "Pekan 14",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/420.png",
                "awayLogo": "https://media.api-sports.io/football/teams/426.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Cambuur or draw and +2.5 goals",
                "comparison": {
                    "form": {
                        "home": 63,
                        "away": 38
                    },
                    "att": {
                        "home": 65,
                        "away": 35
                    },
                    "def": {
                        "home": 58,
                        "away": 42
                    },
                    "poisson": {
                        "home": 50,
                        "away": 50
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 45,
                        "away": 55
                    }
                },
                "goals": [
                    {
                        "minute": "16",
                        "player": "Ilyes Hamache",
                        "team": "home"
                    },
                    {
                        "minute": "47",
                        "player": "Milan Zonneveld",
                        "team": "away"
                    },
                    {
                        "minute": "50",
                        "player": "Rafik El Arguioui",
                        "team": "home"
                    },
                    {
                        "minute": "64",
                        "player": "Joel Ideho",
                        "team": "away"
                    }
                ]
            },
            {
                "league": "Copa Libertadores",
                "date": "2026-11-29",
                "time": "03:00",
                "home": "Palmeiras",
                "away": "Estudiantes L.P.",
                "stadium": "Estadio Centenario",
                "round": "Final",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/121.png",
                "awayLogo": "https://media.api-sports.io/football/teams/450.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Estudiantes L.P. and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 57,
                        "away": 43
                    },
                    "def": {
                        "home": 17,
                        "away": 83
                    },
                    "poisson": {
                        "home": 35,
                        "away": 65
                    },
                    "h2h": {
                        "home": 0,
                        "away": 0
                    },
                    "goals": {
                        "home": 0,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "52",
                        "player": "Ramon Sosa",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "23",
                        "player": "Leandro Gonzalez Pirez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "33",
                        "player": "José Manuel López",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "34",
                        "player": "Agustin Giay",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "35",
                        "player": "Tiago Tomas Palacios",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Carlos Miguel",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "41",
                        "player": "Marcos Rojo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Eric Meza",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Alexander Barboza",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Santiago Núñez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Abel Fernando Moreira Ferreira",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-11-29",
                "time": "03:30",
                "home": "Vitória SC",
                "away": "Estrela",
                "stadium": "Estádio D. Afonso Henriques",
                "round": "Pekan 12",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/224.png",
                "awayLogo": "https://media.api-sports.io/football/teams/15130.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Double chance : Vitória SC or draw",
                "comparison": {
                    "form": {
                        "home": 100,
                        "away": 0
                    },
                    "att": {
                        "home": 70,
                        "away": 30
                    },
                    "def": {
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 71,
                        "away": 29
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 67,
                        "away": 33
                    }
                },
                "goals": [
                    {
                        "minute": "14",
                        "player": "Gustavo Silva",
                        "team": "home"
                    },
                    {
                        "minute": "38",
                        "player": "Joan Jordan",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "37",
                        "player": "Oliwier Zych",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "50",
                        "player": "Gustavo Silva",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Arnel Jakupović",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Alisson Souza",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Fábio Samuel Amorim Silva",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Ahmed Sidibé",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "Tom Moustier",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Tomás Ferreira Rodrigues",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Luan Patrick",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "Beni Souza",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+6",
                        "player": "Beni Souza",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-29",
                "time": "04:30",
                "home": "Philadelphia Union",
                "away": "New England Revolution",
                "stadium": "Talen Energy Stadium",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1599.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1609.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or New England Revolution",
                "comparison": {
                    "form": {
                        "home": 31,
                        "away": 69
                    },
                    "att": {
                        "home": 38,
                        "away": 62
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 59,
                        "away": 41
                    },
                    "h2h": {
                        "home": 40,
                        "away": 60
                    },
                    "goals": {
                        "home": 45,
                        "away": 55
                    }
                },
                "goals": [
                    {
                        "minute": "86",
                        "player": "Milan Iloski",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "90+3",
                        "player": "Matt Turner",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-29",
                "time": "06:30",
                "home": "FC Cincinnati",
                "away": "Nashville SC",
                "stadium": "TQL Stadium",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2242.png",
                "awayLogo": "https://media.api-sports.io/football/teams/9569.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Nashville SC",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 38,
                        "away": 63
                    },
                    "poisson": {
                        "home": 31,
                        "away": 69
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 38,
                        "away": 62
                    }
                },
                "goals": [
                    {
                        "minute": "88",
                        "player": "Samuel Mawuena Gidi",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "41",
                        "player": "Miles Robinson",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+10",
                        "player": "Julian Malatini",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-29",
                "time": "08:00",
                "home": "Atlas",
                "away": "Toluca",
                "stadium": "Estadio Jalisco",
                "round": "Quarter-finals",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/2283.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2281.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Toluca",
                "comparison": {
                    "form": {
                        "home": 47,
                        "away": 53
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 29,
                        "away": 71
                    },
                    "poisson": {
                        "home": 35,
                        "away": 65
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 31,
                        "away": 69
                    }
                },
                "goals": [
                    {
                        "minute": "17",
                        "player": "Aldo Rocha",
                        "team": "home"
                    },
                    {
                        "minute": "45+1",
                        "player": "Kevin Zenon",
                        "team": "home"
                    },
                    {
                        "minute": "77",
                        "player": "Alexis Vega",
                        "team": "away"
                    },
                    {
                        "minute": "90+5",
                        "player": "Hélio Júnio Nunes de Castro",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "10",
                        "player": "Manuel Capasso",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "15",
                        "player": "Diego Barbosa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+6",
                        "player": "Hélio Júnio Nunes de Castro",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-29",
                "time": "08:30",
                "home": "Los Angeles FC",
                "away": "St. Louis City",
                "stadium": "Banc of California Stadium",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/1616.png",
                "awayLogo": "https://media.api-sports.io/football/teams/20787.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Los Angeles FC or draw",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 54,
                        "away": 46
                    },
                    "def": {
                        "home": 45,
                        "away": 55
                    },
                    "poisson": {
                        "home": 60,
                        "away": 40
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 59,
                        "away": 41
                    }
                },
                "goals": [
                    {
                        "minute": "7",
                        "player": "Son Heung-min",
                        "team": "home"
                    },
                    {
                        "minute": "20",
                        "player": "Denis Bouanga",
                        "team": "home"
                    },
                    {
                        "minute": "22",
                        "player": "Son Heung-min",
                        "team": "home"
                    },
                    {
                        "minute": "80",
                        "player": "Damion Downs",
                        "team": "away"
                    },
                    {
                        "minute": "85",
                        "player": "Leo Walta",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "30",
                        "player": "Fallou Fall",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "47",
                        "player": "Timo Baumgartl",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "52",
                        "player": "Sergio Vasquez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Christopher Durkin",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "72",
                        "player": "Yoann Damet",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Charles-Emile Brunet",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga de Expansion MX",
                "date": "2026-11-29",
                "time": "10:00",
                "home": "CA La Paz",
                "away": "Monarcas",
                "stadium": "Estadio Guaycura",
                "round": "Final",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/19024.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2284.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Monarcas",
                "comparison": {
                    "form": {
                        "home": 32,
                        "away": 68
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 25,
                        "away": 75
                    },
                    "poisson": {
                        "home": 52,
                        "away": 48
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 35,
                        "away": 65
                    }
                },
                "goals": [
                    {
                        "minute": "9",
                        "player": "Eduardo Torres",
                        "team": "home"
                    },
                    {
                        "minute": "35",
                        "player": "Martín Barragán",
                        "team": "home"
                    },
                    {
                        "minute": "36",
                        "player": "Martín Barragán",
                        "team": "home"
                    },
                    {
                        "minute": "82",
                        "player": "Orlando Botello",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "27",
                        "player": "Gabriel Martínez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "32",
                        "player": "Ángel Robles",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "Ramón Pasquel",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Marco García",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "79",
                        "player": "José Flores",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Orlando Botello",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga MX",
                "date": "2026-11-29",
                "time": "10:10",
                "home": "Club America",
                "away": "Monterrey",
                "stadium": "Estadio Banorte",
                "round": "Quarter-finals",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/2287.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2282.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Club America or draw",
                "comparison": {
                    "form": {
                        "home": 33,
                        "away": 67
                    },
                    "att": {
                        "home": 45,
                        "away": 55
                    },
                    "def": {
                        "home": 54,
                        "away": 46
                    },
                    "poisson": {
                        "home": 65,
                        "away": 35
                    },
                    "h2h": {
                        "home": 75,
                        "away": 25
                    },
                    "goals": {
                        "home": 60,
                        "away": 40
                    }
                },
                "goals": [
                    {
                        "minute": "70",
                        "player": "Lucas Orellano",
                        "team": "away"
                    },
                    {
                        "minute": "82",
                        "player": "Uros Djurdjevic",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "32",
                        "player": "Fidel Ambriz",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "49",
                        "player": "Jorge Rodríguez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "68",
                        "player": "Edwin Cerrillo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Erick Sánchez",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-11-29",
                "time": "10:45",
                "home": "Portland Timbers",
                "away": "FC Dallas",
                "stadium": "Providence Park",
                "round": "Round of 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/1617.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1597.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or FC Dallas",
                "comparison": {
                    "form": {
                        "home": 55,
                        "away": 45
                    },
                    "att": {
                        "home": 52,
                        "away": 48
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 49,
                        "away": 51
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 31,
                        "away": 69
                    }
                },
                "goals": [
                    {
                        "minute": "12",
                        "player": "Petar Musa",
                        "team": "away"
                    },
                    {
                        "minute": "76",
                        "player": "Ran Binyamin",
                        "team": "away"
                    },
                    {
                        "minute": "79",
                        "player": "Jose Caicedo",
                        "team": "home"
                    },
                    {
                        "minute": "85",
                        "player": "Gage Guerra",
                        "team": "home"
                    },
                    {
                        "minute": "91",
                        "player": "Logan Farrington",
                        "team": "away"
                    },
                    {
                        "minute": "92",
                        "player": "Vincent Janssen",
                        "team": "home"
                    },
                    {
                        "minute": "93",
                        "player": "Santiago Moreno",
                        "team": "away"
                    },
                    {
                        "minute": "94",
                        "player": "David Da Costa",
                        "team": "home"
                    },
                    {
                        "minute": "95",
                        "player": "Shaquell Moore",
                        "team": "away"
                    },
                    {
                        "minute": "97",
                        "player": "Samuel Sarver",
                        "team": "away"
                    },
                    {
                        "minute": "97",
                        "player": "Kamal Miller",
                        "team": "home"
                    },
                    {
                        "minute": "98",
                        "player": "Ramiro",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "25",
                        "player": "Osaze Urhoghide",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "44",
                        "player": "Herman Johansson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Kristoffer Velde",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Christian Cappis",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Gage Guerra",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "James Pantemis",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-29",
                "time": "15:30",
                "home": "Arema FC",
                "away": "Persebaya Surabaya",
                "stadium": "Kanjuruhan Stadium",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2438.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2446.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Persebaya Surabaya",
                "comparison": {
                    "form": {
                        "home": 55,
                        "away": 45
                    },
                    "att": {
                        "home": 64,
                        "away": 36
                    },
                    "def": {
                        "home": 31,
                        "away": 69
                    },
                    "poisson": {
                        "home": 67,
                        "away": 33
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 29,
                        "away": 71
                    }
                },
                "goals": [
                    {
                        "minute": "11",
                        "player": "A. Farisi",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "25",
                        "player": "T. Firmansyah",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Walber",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "A. Maulana",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Gledson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Careca",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "M. Zijlstra",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+7",
                        "player": "Walisson Maia",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-11-29",
                "time": "15:30",
                "home": "Persita",
                "away": "Persib Bandung",
                "stadium": "Utama Sport Center Kelapa Dua",
                "round": "Pekan 11",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/4244.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2445.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Persib Bandung",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 53,
                        "away": 47
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 50,
                        "away": 50
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 44,
                        "away": 56
                    }
                },
                "goals": [
                    {
                        "minute": "44",
                        "player": "B. Putra",
                        "team": "away"
                    },
                    {
                        "minute": "45+1",
                        "player": "H. Caraka",
                        "team": "home"
                    },
                    {
                        "minute": "53",
                        "player": "H. Caraka",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "57",
                        "player": "Luquinhas",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+6",
                        "player": "L. Menalo",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Super Lig",
                "date": "2026-11-29",
                "time": "17:30",
                "home": "Çorum FK",
                "away": "Kocaelispor",
                "stadium": "Corum City Stadium",
                "round": "Pekan 13",
                "statusCode": "1H",
                "minuteDisplay": "45+1'",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/6343.png",
                "awayLogo": "https://media.api-sports.io/football/teams/7411.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Kocaelispor",
                "comparison": {
                    "form": {
                        "home": 43,
                        "away": 57
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 28,
                        "away": 72
                    },
                    "poisson": {
                        "home": 35,
                        "away": 65
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 33,
                        "away": 67
                    }
                },
                "goals": [
                    {
                        "minute": "16",
                        "player": "Daniel Agyei",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "25",
                        "player": "Gonçalo Sousa",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            }
        ]
    },
    "upcoming": {
        "2026-12-01": [
            {
                "league": "Serie A",
                "date": "2026-12-01",
                "time": "00:30",
                "home": "Lecce",
                "away": "Atalanta",
                "stadium": "Stadio Via del Mare",
                "round": "Pekan 13",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/867.png",
                "awayLogo": "https://media.api-sports.io/football/teams/499.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Atalanta",
                "comparison": {
                    "form": {
                        "home": 14,
                        "away": 86
                    },
                    "att": {
                        "home": 21,
                        "away": 79
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 35,
                        "away": 65
                    },
                    "h2h": {
                        "home": 7,
                        "away": 93
                    },
                    "goals": {
                        "home": 13,
                        "away": 88
                    }
                }
            },
            {
                "league": "Super Lig",
                "date": "2026-12-01",
                "time": "01:00",
                "home": "Beşiktaş",
                "away": "Galatasaray",
                "stadium": "Tüpraş Stadium",
                "round": "Pekan 13",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/549.png",
                "awayLogo": "https://media.api-sports.io/football/teams/645.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Beşiktaş or draw",
                "comparison": {
                    "form": {
                        "home": 40,
                        "away": 60
                    },
                    "att": {
                        "home": 46,
                        "away": 54
                    },
                    "def": {
                        "home": 45,
                        "away": 55
                    },
                    "poisson": {
                        "home": 69,
                        "away": 31
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 64,
                        "away": 36
                    }
                }
            },
            {
                "league": "Serie A",
                "date": "2026-12-01",
                "time": "02:45",
                "home": "Cagliari",
                "away": "AC Milan",
                "stadium": "Unipol Domus",
                "round": "Pekan 13",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/490.png",
                "awayLogo": "https://media.api-sports.io/football/teams/489.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Double chance : draw or AC Milan",
                "comparison": {
                    "form": {
                        "home": 20,
                        "away": 80
                    },
                    "att": {
                        "home": 22,
                        "away": 78
                    },
                    "def": {
                        "home": 41,
                        "away": 59
                    },
                    "poisson": {
                        "home": 28,
                        "away": 72
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 39,
                        "away": 61
                    }
                }
            },
            {
                "league": "LaLiga",
                "date": "2026-12-01",
                "time": "03:00",
                "home": "Espanyol",
                "away": "Getafe",
                "stadium": "RCDE Stadium",
                "round": "Pekan 14",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/540.png",
                "awayLogo": "https://media.api-sports.io/football/teams/546.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Espanyol or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 64,
                        "away": 36
                    },
                    "att": {
                        "home": 43,
                        "away": 57
                    },
                    "def": {
                        "home": 79,
                        "away": 21
                    },
                    "poisson": {
                        "home": 100,
                        "away": 0
                    },
                    "h2h": {
                        "home": 40,
                        "away": 60
                    },
                    "goals": {
                        "home": 43,
                        "away": 57
                    }
                }
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-01",
                "time": "03:15",
                "home": "Benfica",
                "away": "Famalicao",
                "stadium": "Estádio da Luz",
                "round": "Pekan 12",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/211.png",
                "awayLogo": "https://media.api-sports.io/football/teams/242.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Benfica or draw",
                "comparison": {
                    "form": {
                        "home": 57,
                        "away": 43
                    },
                    "att": {
                        "home": 47,
                        "away": 53
                    },
                    "def": {
                        "home": 54,
                        "away": 46
                    },
                    "poisson": {
                        "home": 64,
                        "away": 36
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 54,
                        "away": 46
                    }
                }
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-01",
                "time": "03:15",
                "home": "Casa Pia",
                "away": "SC Braga",
                "stadium": "Estadio Municipal de Rio Maior",
                "round": "Pekan 12",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/4716.png",
                "awayLogo": "https://media.api-sports.io/football/teams/217.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or SC Braga",
                "comparison": {
                    "form": {
                        "home": 54,
                        "away": 46
                    },
                    "att": {
                        "home": 45,
                        "away": 55
                    },
                    "def": {
                        "home": 55,
                        "away": 45
                    },
                    "poisson": {
                        "home": 7,
                        "away": 93
                    },
                    "h2h": {
                        "home": 40,
                        "away": 60
                    },
                    "goals": {
                        "home": 39,
                        "away": 61
                    }
                }
            }
        ],
        "2026-12-02": [
            {
                "league": "Premier League",
                "date": "2026-12-02",
                "time": "03:00",
                "home": "Coventry",
                "away": "Ipswich",
                "stadium": "Coventry Building Society Arena",
                "round": "Pekan 13",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/1346.png",
                "awayLogo": "https://media.api-sports.io/football/teams/57.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Ipswich and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 67,
                        "away": 33
                    },
                    "att": {
                        "home": 54,
                        "away": 46
                    },
                    "def": {
                        "home": 47,
                        "away": 53
                    },
                    "poisson": {
                        "home": 54,
                        "away": 46
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 19,
                        "away": 81
                    }
                }
            }
        ]
    },
    "predictionStats": {
        "thisMonth": 469,
        "correctScore": 156,
        "correctWinner": 839,
        "winnerAccuracy": 44,
        "ouAccuracy": 56,
        "month": "2026-11",
        "totalEvaluated": 1887,
        "ouEvaluated": 1887,
        "ouCorrect": 1048
    },
    "recentPredictions": [
        {
            "key": "Çorum FK|Kocaelispor|17:30",
            "match": "Çorum FK vs Kocaelispor",
            "predicted": "1 - 2",
            "result": "0 - 1",
            "correct": true
        },
        {
            "key": "Persita|Persib Bandung|15:30",
            "match": "Persita vs Persib Bandung",
            "predicted": "2 - 1",
            "result": "2 - 1",
            "correct": true
        },
        {
            "key": "Arema FC|Persebaya Surabaya|15:30",
            "match": "Arema FC vs Persebaya Surabaya",
            "predicted": "1 - 2",
            "result": "1 - 0",
            "correct": false
        },
        {
            "key": "Portland Timbers|FC Dallas|10:45",
            "match": "Portland Timbers vs FC Dallas",
            "predicted": "2 - 3",
            "result": "2 - 2",
            "correct": false
        },
        {
            "key": "Club America|Monterrey|10:10",
            "match": "Club America vs Monterrey",
            "predicted": "2 - 1",
            "result": "0 - 2",
            "correct": false
        },
        {
            "key": "CA La Paz|Monarcas|10:00",
            "match": "CA La Paz vs Monarcas",
            "predicted": "1 - 2",
            "result": "3 - 1",
            "correct": false
        },
        {
            "key": "Los Angeles FC|St. Louis City|08:30",
            "match": "Los Angeles FC vs St. Louis City",
            "predicted": "3 - 2",
            "result": "4 - 1",
            "correct": true
        },
        {
            "key": "Atlas|Toluca|08:00",
            "match": "Atlas vs Toluca",
            "predicted": "1 - 2",
            "result": "2 - 2",
            "correct": false
        },
        {
            "key": "FC Cincinnati|Nashville SC|06:30",
            "match": "FC Cincinnati vs Nashville SC",
            "predicted": "1 - 2",
            "result": "1 - 0",
            "correct": false
        },
        {
            "key": "Philadelphia Union|New England Revolution|04:30",
            "match": "Philadelphia Union vs New England Revolution",
            "predicted": "1 - 2",
            "result": "1 - 0",
            "correct": false
        },
        {
            "key": "Vitória SC|Estrela|03:30",
            "match": "Vitória SC vs Estrela",
            "predicted": "2 - 1",
            "result": "1 - 1",
            "correct": false
        },
        {
            "key": "Palmeiras|Estudiantes L.P.|03:00",
            "match": "Palmeiras vs Estudiantes L.P.",
            "predicted": "1 - 2",
            "result": "1 - 0",
            "correct": false
        },
        {
            "key": "Cambuur|Sparta Rotterdam|03:00",
            "match": "Cambuur vs Sparta Rotterdam",
            "predicted": "3 - 2",
            "result": "2 - 2",
            "correct": false
        },
        {
            "key": "Real Madrid|Alaves|03:00",
            "match": "Real Madrid vs Alaves",
            "predicted": "2 - 1",
            "result": "1 - 2",
            "correct": false
        },
        {
            "key": "Charleroi|SK Beveren|02:45",
            "match": "Charleroi vs SK Beveren",
            "predicted": "3 - 2",
            "result": "0 - 0",
            "correct": false
        },
        {
            "key": "Lommel United|Zulte Waregem|02:45",
            "match": "Lommel United vs Zulte Waregem",
            "predicted": "3 - 1",
            "result": "0 - 1",
            "correct": false
        },
        {
            "key": "Le Mans|Lille|02:45",
            "match": "Le Mans vs Lille",
            "predicted": "1 - 2",
            "result": "2 - 1",
            "correct": false
        },
        {
            "key": "Le Havre|Strasbourg|02:45",
            "match": "Le Havre vs Strasbourg",
            "predicted": "2 - 3",
            "result": "1 - 3",
            "correct": true
        },
        {
            "key": "Paris Saint Germain|Lorient|02:45",
            "match": "Paris Saint Germain vs Lorient",
            "predicted": "2 - 1",
            "result": "2 - 0",
            "correct": true
        },
        {
            "key": "Nice|Estac Troyes|02:45",
            "match": "Nice vs Estac Troyes",
            "predicted": "2 - 1",
            "result": "4 - 1",
            "correct": true
        }
    ]
};
