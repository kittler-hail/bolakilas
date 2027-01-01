/* =========================================================
   BOLAKILAS — DATA HARIAN
   File ini di-generate OTOMATIS oleh fetch-schedule.js (sumber data:
   API-Football v3) pada 2027-01-01T23:02:54.403Z.

   Field hasil fetch (matches, standings, history, upcoming) akan
   TERTIMPA tiap kali script dijalankan ulang — jangan diedit manual.

   Field bigMatch.prediction / bigMatch.analysis / bigMatch.h2h /
   bigMatch.form / bigMatch.background / bigMatch.homeLogo /
   bigMatch.awayLogo BOLEH diedit manual: script ini mendeteksi &
   mempertahankan perubahan itu selama fixture (home vs away,
   tanggal) masih sama di run berikutnya.
   ========================================================= */

const siteData = {
    "date": "2027-01-02",
    "bigMatch": {
        "league": "Premier League",
        "date": "2027-01-02",
        "time": "03:00",
        "home": "Leeds",
        "away": "Everton",
        "stadium": "Elland Road",
        "prediction": "2 - 1",
        "analysis": "Leeds bertemu Everton dalam laga Premier League. Analisis API-Football: Winner : Leeds.",
        "statusCode": "FT",
        "minuteDisplay": "FT",
        "homeScore": 3,
        "awayScore": 1,
        "odds": {
            "home": 45,
            "draw": 45,
            "away": 10
        },
        "probability": {
            "home": 45,
            "draw": 45,
            "away": 10
        },
        "apiFixtureId": 1557552,
        "homeTeamId": 63,
        "awayTeamId": 45,
        "homeLogo": "https://media.api-sports.io/football/teams/63.png",
        "awayLogo": "https://media.api-sports.io/football/teams/45.png",
        "h2h": [
            {
                "home": "Leeds",
                "away": "Everton",
                "score": "3-1"
            },
            {
                "home": "Everton",
                "away": "Leeds",
                "score": "1-1"
            },
            {
                "home": "Leeds",
                "away": "Everton",
                "score": "1-0"
            },
            {
                "home": "Everton",
                "away": "Leeds",
                "score": "1-0"
            },
            {
                "home": "Leeds",
                "away": "Everton",
                "score": "1-1"
            }
        ],
        "form": {
            "home": {
                "results": [
                    "D",
                    "W",
                    "L",
                    "W",
                    "W"
                ],
                "cleanSheets": 8,
                "failedToScore": 6,
                "goalsFor": 30,
                "goalsAgainst": 15,
                "winStreak": 3,
                "attack": 71,
                "defense": 73
            },
            "away": {
                "results": [
                    "D",
                    "L",
                    "L",
                    "L",
                    "D"
                ],
                "cleanSheets": 5,
                "failedToScore": 6,
                "goalsFor": 18,
                "goalsAgainst": 25,
                "winStreak": 2,
                "attack": 29,
                "defense": 27
            }
        }
    },
    "matches": [
        {
            "league": "Premier League",
            "date": "2027-01-02",
            "time": "03:00",
            "home": "Leeds",
            "away": "Everton",
            "stadium": "Elland Road",
            "round": "Pekan 19",
            "statusCode": "FT",
            "minuteDisplay": "FT",
            "homeScore": 3,
            "awayScore": 1,
            "homeLogo": "https://media.api-sports.io/football/teams/63.png",
            "awayLogo": "https://media.api-sports.io/football/teams/45.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Winner : Leeds",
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
                    "home": 73,
                    "away": 27
                },
                "poisson": {
                    "home": 88,
                    "away": 12
                },
                "h2h": {
                    "home": 38,
                    "away": 62
                },
                "goals": {
                    "home": 33,
                    "away": 67
                }
            },
            "goals": [
                {
                    "minute": "9",
                    "player": "Noah Okafor",
                    "team": "home"
                },
                {
                    "minute": "24",
                    "player": "Sean Longstaff",
                    "team": "home"
                },
                {
                    "minute": "45",
                    "player": "Dominic Calvert-Lewin",
                    "team": "home"
                },
                {
                    "minute": "80",
                    "player": "Charly Alcaraz",
                    "team": "away"
                }
            ],
            "cards": [
                {
                    "minute": "46",
                    "player": "Vitaliy Mykolenko",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "76",
                    "player": "Jayden Bogle",
                    "team": "home",
                    "type": "yellow"
                },
                {
                    "minute": "88",
                    "player": "Harrison Armstrong",
                    "team": "away",
                    "type": "yellow"
                },
                {
                    "minute": "90",
                    "player": "James Garner",
                    "team": "away",
                    "type": "yellow"
                }
            ]
        },
        {
            "league": "Serie A",
            "date": "2027-01-02",
            "time": "18:30",
            "home": "Cagliari",
            "away": "Genoa",
            "stadium": "Unipol Domus",
            "round": "Pekan 17",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/490.png",
            "awayLogo": "https://media.api-sports.io/football/teams/495.png",
            "prediction": "1 - 2",
            "odds": {
                "home": 10,
                "draw": 45,
                "away": 45
            },
            "advice": "Combo Double chance : draw or Genoa and -3.5 goals",
            "comparison": {
                "form": {
                    "home": 20,
                    "away": 80
                },
                "att": {
                    "home": 20,
                    "away": 80
                },
                "def": {
                    "home": 61,
                    "away": 39
                },
                "poisson": {
                    "home": 58,
                    "away": 42
                },
                "h2h": {
                    "home": 25,
                    "away": 75
                },
                "goals": {
                    "home": 33,
                    "away": 67
                }
            }
        },
        {
            "league": "Premier League",
            "date": "2027-01-02",
            "time": "19:30",
            "home": "Brighton",
            "away": "Manchester United",
            "stadium": "American Express Stadium",
            "round": "Pekan 19",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/51.png",
            "awayLogo": "https://media.api-sports.io/football/teams/33.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Brighton or draw",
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
                    "home": 75,
                    "away": 25
                },
                "poisson": {
                    "home": 94,
                    "away": 6
                },
                "h2h": {
                    "home": 60,
                    "away": 40
                },
                "goals": {
                    "home": 48,
                    "away": 52
                }
            }
        },
        {
            "league": "Scottish Premiership",
            "date": "2027-01-02",
            "time": "19:30",
            "home": "Dundee",
            "away": "Dundee Utd",
            "stadium": "Dens Park",
            "round": "Pekan 22",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/253.png",
            "awayLogo": "https://media.api-sports.io/football/teams/1386.png",
            "prediction": "1 - 2",
            "odds": {
                "home": 10,
                "draw": 45,
                "away": 45
            },
            "advice": "Double chance : draw or Dundee Utd",
            "comparison": {
                "form": {
                    "home": 40,
                    "away": 60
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
                    "home": 39,
                    "away": 61
                },
                "h2h": {
                    "home": 50,
                    "away": 50
                },
                "goals": {
                    "home": 42,
                    "away": 58
                }
            }
        },
        {
            "league": "LaLiga",
            "date": "2027-01-02",
            "time": "20:00",
            "home": "Rayo Vallecano",
            "away": "Atletico Madrid",
            "stadium": "Estadio de Vallecas",
            "round": "Pekan 18",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/728.png",
            "awayLogo": "https://media.api-sports.io/football/teams/530.png",
            "prediction": "2 - 3",
            "odds": {
                "home": 10,
                "draw": 45,
                "away": 45
            },
            "advice": "Combo Double chance : draw or Atletico Madrid and +1.5 goals",
            "comparison": {
                "form": {
                    "home": 56,
                    "away": 44
                },
                "att": {
                    "home": 32,
                    "away": 68
                },
                "def": {
                    "home": 55,
                    "away": 45
                },
                "poisson": {
                    "home": 26,
                    "away": 74
                },
                "h2h": {
                    "home": 29,
                    "away": 71
                },
                "goals": {
                    "home": 44,
                    "away": 56
                }
            }
        },
        {
            "league": "Serie A",
            "date": "2027-01-02",
            "time": "21:00",
            "home": "Fiorentina",
            "away": "Lazio",
            "stadium": "Stadio Artemio Franchi",
            "round": "Pekan 17",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/502.png",
            "awayLogo": "https://media.api-sports.io/football/teams/487.png",
            "prediction": "1 - 2",
            "odds": {
                "home": 10,
                "draw": 45,
                "away": 45
            },
            "advice": "Combo Winner : Lazio and +1.5 goals",
            "comparison": {
                "form": {
                    "home": 19,
                    "away": 81
                },
                "att": {
                    "home": 21,
                    "away": 79
                },
                "def": {
                    "home": 40,
                    "away": 60
                },
                "poisson": {
                    "home": 15,
                    "away": 85
                },
                "h2h": {
                    "home": 93,
                    "away": 7
                },
                "goals": {
                    "home": 64,
                    "away": 36
                }
            }
        },
        {
            "league": "Serie A",
            "date": "2027-01-02",
            "time": "21:00",
            "home": "Torino",
            "away": "Venezia",
            "stadium": "Stadio Olimpico Grande Torino",
            "round": "Pekan 17",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/503.png",
            "awayLogo": "https://media.api-sports.io/football/teams/517.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Torino or draw",
            "comparison": {
                "form": {
                    "home": 50,
                    "away": 50
                },
                "att": {
                    "home": 70,
                    "away": 30
                },
                "def": {
                    "home": 47,
                    "away": 53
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
            }
        },
        {
            "league": "Premier League",
            "date": "2027-01-02",
            "time": "22:00",
            "home": "Liverpool",
            "away": "Coventry",
            "stadium": "Anfield",
            "round": "Pekan 19",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/40.png",
            "awayLogo": "https://media.api-sports.io/football/teams/1346.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 50,
                "draw": 50,
                "away": 33
            },
            "advice": "Double chance : Liverpool or draw",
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
                    "home": 70,
                    "away": 30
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
            }
        },
        {
            "league": "Premier League",
            "date": "2027-01-02",
            "time": "22:00",
            "home": "Arsenal",
            "away": "Ipswich",
            "stadium": "Emirates Stadium",
            "round": "Pekan 19",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/42.png",
            "awayLogo": "https://media.api-sports.io/football/teams/57.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 50,
                "draw": 50,
                "away": 33
            },
            "advice": "Winner : Arsenal",
            "comparison": {
                "form": {
                    "home": 92,
                    "away": 8
                },
                "att": {
                    "home": 92,
                    "away": 8
                },
                "def": {
                    "home": 68,
                    "away": 32
                },
                "poisson": {
                    "home": 85,
                    "away": 15
                },
                "h2h": {
                    "home": 100,
                    "away": 0
                },
                "goals": {
                    "home": 82,
                    "away": 18
                }
            }
        },
        {
            "league": "Premier League",
            "date": "2027-01-02",
            "time": "22:00",
            "home": "Brentford",
            "away": "Crystal Palace",
            "stadium": "Gtech Community Stadium",
            "round": "Pekan 19",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/55.png",
            "awayLogo": "https://media.api-sports.io/football/teams/52.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Brentford or draw",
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
                    "home": 60,
                    "away": 40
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
                    "home": 44,
                    "away": 56
                }
            }
        },
        {
            "league": "Premier League",
            "date": "2027-01-02",
            "time": "22:00",
            "home": "Nottingham Forest",
            "away": "Fulham",
            "stadium": "City Ground",
            "round": "Pekan 19",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/65.png",
            "awayLogo": "https://media.api-sports.io/football/teams/36.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Nottingham Forest or draw",
            "comparison": {
                "form": {
                    "home": 86,
                    "away": 14
                },
                "att": {
                    "home": 67,
                    "away": 33
                },
                "def": {
                    "home": 65,
                    "away": 35
                },
                "poisson": {
                    "home": 61,
                    "away": 39
                },
                "h2h": {
                    "home": 7,
                    "away": 93
                },
                "goals": {
                    "home": 22,
                    "away": 78
                }
            }
        },
        {
            "league": "Premier League",
            "date": "2027-01-02",
            "time": "22:00",
            "home": "Sunderland",
            "away": "Hull City",
            "stadium": "Stadium of Light",
            "round": "Pekan 19",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/746.png",
            "awayLogo": "https://media.api-sports.io/football/teams/64.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Sunderland or draw",
            "comparison": {
                "form": {
                    "home": 53,
                    "away": 47
                },
                "att": {
                    "home": 54,
                    "away": 46
                },
                "def": {
                    "home": 57,
                    "away": 43
                },
                "poisson": {
                    "home": 34,
                    "away": 66
                },
                "h2h": {
                    "home": 60,
                    "away": 40
                },
                "goals": {
                    "home": 60,
                    "away": 40
                }
            }
        },
        {
            "league": "Scottish Premiership",
            "date": "2027-01-02",
            "time": "22:00",
            "home": "Heart Of Midlothian",
            "away": "Kilmarnock",
            "stadium": "Tynecastle Park",
            "round": "Pekan 22",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/254.png",
            "awayLogo": "https://media.api-sports.io/football/teams/250.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Heart Of Midlothian or draw",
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
                    "home": 78,
                    "away": 22
                },
                "h2h": {
                    "home": 62,
                    "away": 38
                },
                "goals": {
                    "home": 67,
                    "away": 33
                }
            }
        },
        {
            "league": "Scottish Premiership",
            "date": "2027-01-02",
            "time": "22:00",
            "home": "Motherwell",
            "away": "ST Johnstone",
            "stadium": "Fir Park",
            "round": "Pekan 22",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/256.png",
            "awayLogo": "https://media.api-sports.io/football/teams/258.png",
            "prediction": "2 - 1",
            "odds": {
                "home": 45,
                "draw": 45,
                "away": 10
            },
            "advice": "Double chance : Motherwell or draw",
            "comparison": {
                "form": {
                    "home": 71,
                    "away": 29
                },
                "att": {
                    "home": 40,
                    "away": 60
                },
                "def": {
                    "home": 70,
                    "away": 30
                },
                "poisson": {
                    "home": 54,
                    "away": 46
                },
                "h2h": {
                    "home": 50,
                    "away": 50
                },
                "goals": {
                    "home": 50,
                    "away": 50
                }
            }
        },
        {
            "league": "Scottish Premiership",
            "date": "2027-01-02",
            "time": "22:00",
            "home": "Falkirk",
            "away": "Hibernian",
            "stadium": "Falkirk Stadium",
            "round": "Pekan 22",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/1389.png",
            "awayLogo": "https://media.api-sports.io/football/teams/249.png",
            "prediction": "1 - 2",
            "odds": {
                "home": 10,
                "draw": 45,
                "away": 45
            },
            "advice": "Double chance : draw or Hibernian",
            "comparison": {
                "form": {
                    "home": 22,
                    "away": 78
                },
                "att": {
                    "home": 33,
                    "away": 67
                },
                "def": {
                    "home": 50,
                    "away": 50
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
                    "home": 47,
                    "away": 53
                }
            }
        },
        {
            "league": "LaLiga",
            "date": "2027-01-02",
            "time": "22:15",
            "home": "Levante",
            "away": "Valencia",
            "stadium": "Estadio Ciudad de Valencia",
            "round": "Pekan 18",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/539.png",
            "awayLogo": "https://media.api-sports.io/football/teams/532.png",
            "prediction": "1 - 2",
            "odds": {
                "home": 10,
                "draw": 45,
                "away": 45
            },
            "advice": "Double chance : draw or Valencia",
            "comparison": {
                "form": {
                    "home": 20,
                    "away": 80
                },
                "att": {
                    "home": 46,
                    "away": 54
                },
                "def": {
                    "home": 33,
                    "away": 67
                },
                "poisson": {
                    "home": 38,
                    "away": 62
                },
                "h2h": {
                    "home": 15,
                    "away": 85
                },
                "goals": {
                    "home": 33,
                    "away": 67
                }
            }
        },
        {
            "league": "Ligue 1",
            "date": "2027-01-02",
            "time": "23:00",
            "home": "Stade Brestois 29",
            "away": "Marseille",
            "stadium": "Stade Francis-Le-Blé",
            "round": "Pekan 15",
            "statusCode": "NS",
            "homeLogo": "https://media.api-sports.io/football/teams/106.png",
            "awayLogo": "https://media.api-sports.io/football/teams/81.png",
            "prediction": "1 - 2",
            "odds": {
                "home": 10,
                "draw": 45,
                "away": 45
            },
            "advice": "Double chance : draw or Marseille",
            "comparison": {
                "form": {
                    "home": 43,
                    "away": 57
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
                    "home": 42,
                    "away": 58
                },
                "h2h": {
                    "home": 40,
                    "away": 60
                },
                "goals": {
                    "home": 29,
                    "away": 71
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
                "played": 18,
                "win": 12,
                "draw": 5,
                "lose": 1,
                "gd": 15,
                "points": 41
            },
            {
                "rank": 2,
                "team": "Manchester City",
                "logo": "https://media.api-sports.io/football/teams/50.png",
                "played": 18,
                "win": 10,
                "draw": 5,
                "lose": 3,
                "gd": 12,
                "points": 35
            },
            {
                "rank": 3,
                "team": "Brighton",
                "logo": "https://media.api-sports.io/football/teams/51.png",
                "played": 18,
                "win": 10,
                "draw": 4,
                "lose": 4,
                "gd": 25,
                "points": 34
            },
            {
                "rank": 4,
                "team": "Leeds",
                "logo": "https://media.api-sports.io/football/teams/63.png",
                "played": 19,
                "win": 9,
                "draw": 6,
                "lose": 4,
                "gd": 15,
                "points": 33
            },
            {
                "rank": 5,
                "team": "Liverpool",
                "logo": "https://media.api-sports.io/football/teams/40.png",
                "played": 18,
                "win": 9,
                "draw": 6,
                "lose": 3,
                "gd": 10,
                "points": 33
            },
            {
                "rank": 6,
                "team": "Brentford",
                "logo": "https://media.api-sports.io/football/teams/55.png",
                "played": 18,
                "win": 7,
                "draw": 8,
                "lose": 3,
                "gd": 14,
                "points": 29
            },
            {
                "rank": 7,
                "team": "Chelsea",
                "logo": "https://media.api-sports.io/football/teams/49.png",
                "played": 18,
                "win": 9,
                "draw": 2,
                "lose": 7,
                "gd": 7,
                "points": 29
            },
            {
                "rank": 8,
                "team": "Aston Villa",
                "logo": "https://media.api-sports.io/football/teams/66.png",
                "played": 18,
                "win": 7,
                "draw": 7,
                "lose": 4,
                "gd": 5,
                "points": 28
            },
            {
                "rank": 9,
                "team": "Newcastle",
                "logo": "https://media.api-sports.io/football/teams/34.png",
                "played": 18,
                "win": 7,
                "draw": 5,
                "lose": 6,
                "gd": 3,
                "points": 26
            },
            {
                "rank": 10,
                "team": "Bournemouth",
                "logo": "https://media.api-sports.io/football/teams/35.png",
                "played": 18,
                "win": 7,
                "draw": 5,
                "lose": 6,
                "gd": 1,
                "points": 26
            },
            {
                "rank": 11,
                "team": "Hull City",
                "logo": "https://media.api-sports.io/football/teams/64.png",
                "played": 18,
                "win": 6,
                "draw": 7,
                "lose": 5,
                "gd": 1,
                "points": 25
            },
            {
                "rank": 12,
                "team": "Tottenham",
                "logo": "https://media.api-sports.io/football/teams/47.png",
                "played": 18,
                "win": 6,
                "draw": 6,
                "lose": 6,
                "gd": 1,
                "points": 24
            },
            {
                "rank": 13,
                "team": "Nottingham Forest",
                "logo": "https://media.api-sports.io/football/teams/65.png",
                "played": 18,
                "win": 4,
                "draw": 7,
                "lose": 7,
                "gd": -6,
                "points": 19
            },
            {
                "rank": 14,
                "team": "Everton",
                "logo": "https://media.api-sports.io/football/teams/45.png",
                "played": 19,
                "win": 4,
                "draw": 7,
                "lose": 8,
                "gd": -9,
                "points": 19
            },
            {
                "rank": 15,
                "team": "Manchester United",
                "logo": "https://media.api-sports.io/football/teams/33.png",
                "played": 18,
                "win": 4,
                "draw": 5,
                "lose": 9,
                "gd": -10,
                "points": 17
            },
            {
                "rank": 16,
                "team": "Sunderland",
                "logo": "https://media.api-sports.io/football/teams/746.png",
                "played": 18,
                "win": 4,
                "draw": 5,
                "lose": 9,
                "gd": -11,
                "points": 17
            },
            {
                "rank": 17,
                "team": "Coventry",
                "logo": "https://media.api-sports.io/football/teams/1346.png",
                "played": 18,
                "win": 5,
                "draw": 1,
                "lose": 12,
                "gd": -21,
                "points": 16
            },
            {
                "rank": 18,
                "team": "Fulham",
                "logo": "https://media.api-sports.io/football/teams/36.png",
                "played": 18,
                "win": 2,
                "draw": 7,
                "lose": 9,
                "gd": -13,
                "points": 13
            },
            {
                "rank": 19,
                "team": "Crystal Palace",
                "logo": "https://media.api-sports.io/football/teams/52.png",
                "played": 18,
                "win": 3,
                "draw": 4,
                "lose": 11,
                "gd": -18,
                "points": 13
            },
            {
                "rank": 20,
                "team": "Ipswich",
                "logo": "https://media.api-sports.io/football/teams/57.png",
                "played": 18,
                "win": 3,
                "draw": 4,
                "lose": 11,
                "gd": -21,
                "points": 13
            }
        ],
        "LaLiga": [
            {
                "rank": 1,
                "team": "Barcelona",
                "logo": "https://media.api-sports.io/football/teams/529.png",
                "played": 18,
                "win": 17,
                "draw": 0,
                "lose": 1,
                "gd": 53,
                "points": 51
            },
            {
                "rank": 2,
                "team": "Real Madrid",
                "logo": "https://media.api-sports.io/football/teams/541.png",
                "played": 18,
                "win": 14,
                "draw": 1,
                "lose": 3,
                "gd": 33,
                "points": 43
            },
            {
                "rank": 3,
                "team": "Atletico Madrid",
                "logo": "https://media.api-sports.io/football/teams/530.png",
                "played": 18,
                "win": 12,
                "draw": 2,
                "lose": 4,
                "gd": 17,
                "points": 38
            },
            {
                "rank": 4,
                "team": "Real Betis",
                "logo": "https://media.api-sports.io/football/teams/543.png",
                "played": 17,
                "win": 9,
                "draw": 4,
                "lose": 4,
                "gd": 4,
                "points": 31
            },
            {
                "rank": 5,
                "team": "Sevilla",
                "logo": "https://media.api-sports.io/football/teams/536.png",
                "played": 17,
                "win": 8,
                "draw": 5,
                "lose": 4,
                "gd": 9,
                "points": 29
            },
            {
                "rank": 6,
                "team": "Athletic Club",
                "logo": "https://media.api-sports.io/football/teams/531.png",
                "played": 17,
                "win": 7,
                "draw": 6,
                "lose": 4,
                "gd": 10,
                "points": 27
            },
            {
                "rank": 7,
                "team": "Villarreal",
                "logo": "https://media.api-sports.io/football/teams/533.png",
                "played": 17,
                "win": 8,
                "draw": 3,
                "lose": 6,
                "gd": 8,
                "points": 27
            },
            {
                "rank": 8,
                "team": "Real Sociedad",
                "logo": "https://media.api-sports.io/football/teams/548.png",
                "played": 18,
                "win": 8,
                "draw": 1,
                "lose": 9,
                "gd": -9,
                "points": 25
            },
            {
                "rank": 9,
                "team": "Alaves",
                "logo": "https://media.api-sports.io/football/teams/542.png",
                "played": 17,
                "win": 6,
                "draw": 6,
                "lose": 5,
                "gd": 3,
                "points": 24
            },
            {
                "rank": 10,
                "team": "Espanyol",
                "logo": "https://media.api-sports.io/football/teams/540.png",
                "played": 17,
                "win": 5,
                "draw": 6,
                "lose": 6,
                "gd": 2,
                "points": 21
            },
            {
                "rank": 11,
                "team": "Rayo Vallecano",
                "logo": "https://media.api-sports.io/football/teams/728.png",
                "played": 17,
                "win": 6,
                "draw": 3,
                "lose": 8,
                "gd": -11,
                "points": 21
            },
            {
                "rank": 12,
                "team": "Racing Santander",
                "logo": "https://media.api-sports.io/football/teams/4665.png",
                "played": 17,
                "win": 6,
                "draw": 3,
                "lose": 8,
                "gd": -15,
                "points": 21
            },
            {
                "rank": 13,
                "team": "Deportivo La Coruna",
                "logo": "https://media.api-sports.io/football/teams/544.png",
                "played": 17,
                "win": 4,
                "draw": 7,
                "lose": 6,
                "gd": -7,
                "points": 19
            },
            {
                "rank": 14,
                "team": "Osasuna",
                "logo": "https://media.api-sports.io/football/teams/727.png",
                "played": 17,
                "win": 5,
                "draw": 4,
                "lose": 8,
                "gd": -15,
                "points": 19
            },
            {
                "rank": 15,
                "team": "Valencia",
                "logo": "https://media.api-sports.io/football/teams/532.png",
                "played": 17,
                "win": 4,
                "draw": 5,
                "lose": 8,
                "gd": -10,
                "points": 17
            },
            {
                "rank": 16,
                "team": "Getafe",
                "logo": "https://media.api-sports.io/football/teams/546.png",
                "played": 17,
                "win": 4,
                "draw": 4,
                "lose": 9,
                "gd": -17,
                "points": 16
            },
            {
                "rank": 17,
                "team": "Celta Vigo",
                "logo": "https://media.api-sports.io/football/teams/538.png",
                "played": 17,
                "win": 2,
                "draw": 8,
                "lose": 7,
                "gd": -7,
                "points": 14
            },
            {
                "rank": 18,
                "team": "Levante",
                "logo": "https://media.api-sports.io/football/teams/539.png",
                "played": 17,
                "win": 2,
                "draw": 7,
                "lose": 8,
                "gd": -9,
                "points": 13
            },
            {
                "rank": 19,
                "team": "Elche",
                "logo": "https://media.api-sports.io/football/teams/797.png",
                "played": 17,
                "win": 2,
                "draw": 6,
                "lose": 9,
                "gd": -11,
                "points": 12
            },
            {
                "rank": 20,
                "team": "Malaga",
                "logo": "https://media.api-sports.io/football/teams/535.png",
                "played": 17,
                "win": 0,
                "draw": 5,
                "lose": 12,
                "gd": -28,
                "points": 5
            }
        ],
        "Serie A": [
            {
                "rank": 1,
                "team": "Lazio",
                "logo": "https://media.api-sports.io/football/teams/487.png",
                "played": 16,
                "win": 13,
                "draw": 3,
                "lose": 0,
                "gd": 25,
                "points": 42
            },
            {
                "rank": 2,
                "team": "Inter",
                "logo": "https://media.api-sports.io/football/teams/505.png",
                "played": 16,
                "win": 11,
                "draw": 4,
                "lose": 1,
                "gd": 23,
                "points": 37
            },
            {
                "rank": 3,
                "team": "AC Milan",
                "logo": "https://media.api-sports.io/football/teams/489.png",
                "played": 16,
                "win": 10,
                "draw": 5,
                "lose": 1,
                "gd": 16,
                "points": 35
            },
            {
                "rank": 4,
                "team": "AS Roma",
                "logo": "https://media.api-sports.io/football/teams/497.png",
                "played": 16,
                "win": 10,
                "draw": 3,
                "lose": 3,
                "gd": 24,
                "points": 33
            },
            {
                "rank": 5,
                "team": "Como",
                "logo": "https://media.api-sports.io/football/teams/895.png",
                "played": 16,
                "win": 10,
                "draw": 3,
                "lose": 3,
                "gd": 12,
                "points": 33
            },
            {
                "rank": 6,
                "team": "Juventus",
                "logo": "https://media.api-sports.io/football/teams/496.png",
                "played": 16,
                "win": 8,
                "draw": 3,
                "lose": 5,
                "gd": 10,
                "points": 27
            },
            {
                "rank": 7,
                "team": "Frosinone",
                "logo": "https://media.api-sports.io/football/teams/512.png",
                "played": 16,
                "win": 8,
                "draw": 3,
                "lose": 5,
                "gd": 5,
                "points": 27
            },
            {
                "rank": 8,
                "team": "Bologna",
                "logo": "https://media.api-sports.io/football/teams/500.png",
                "played": 16,
                "win": 7,
                "draw": 4,
                "lose": 5,
                "gd": 4,
                "points": 25
            },
            {
                "rank": 9,
                "team": "Atalanta",
                "logo": "https://media.api-sports.io/football/teams/499.png",
                "played": 16,
                "win": 6,
                "draw": 5,
                "lose": 5,
                "gd": 1,
                "points": 23
            },
            {
                "rank": 10,
                "team": "Napoli",
                "logo": "https://media.api-sports.io/football/teams/492.png",
                "played": 16,
                "win": 5,
                "draw": 6,
                "lose": 5,
                "gd": 4,
                "points": 21
            },
            {
                "rank": 11,
                "team": "Torino",
                "logo": "https://media.api-sports.io/football/teams/503.png",
                "played": 16,
                "win": 5,
                "draw": 4,
                "lose": 7,
                "gd": -3,
                "points": 19
            },
            {
                "rank": 12,
                "team": "Monza",
                "logo": "https://media.api-sports.io/football/teams/1579.png",
                "played": 16,
                "win": 6,
                "draw": 1,
                "lose": 9,
                "gd": -5,
                "points": 19
            },
            {
                "rank": 13,
                "team": "Cagliari",
                "logo": "https://media.api-sports.io/football/teams/490.png",
                "played": 16,
                "win": 5,
                "draw": 2,
                "lose": 9,
                "gd": -11,
                "points": 17
            },
            {
                "rank": 14,
                "team": "Genoa",
                "logo": "https://media.api-sports.io/football/teams/495.png",
                "played": 16,
                "win": 5,
                "draw": 2,
                "lose": 9,
                "gd": -12,
                "points": 17
            },
            {
                "rank": 15,
                "team": "Sassuolo",
                "logo": "https://media.api-sports.io/football/teams/488.png",
                "played": 16,
                "win": 4,
                "draw": 3,
                "lose": 9,
                "gd": -12,
                "points": 15
            },
            {
                "rank": 16,
                "team": "Lecce",
                "logo": "https://media.api-sports.io/football/teams/867.png",
                "played": 16,
                "win": 4,
                "draw": 1,
                "lose": 11,
                "gd": -18,
                "points": 13
            },
            {
                "rank": 17,
                "team": "Fiorentina",
                "logo": "https://media.api-sports.io/football/teams/502.png",
                "played": 16,
                "win": 3,
                "draw": 3,
                "lose": 10,
                "gd": -13,
                "points": 12
            },
            {
                "rank": 18,
                "team": "Udinese",
                "logo": "https://media.api-sports.io/football/teams/494.png",
                "played": 16,
                "win": 3,
                "draw": 3,
                "lose": 10,
                "gd": -15,
                "points": 12
            },
            {
                "rank": 19,
                "team": "Venezia",
                "logo": "https://media.api-sports.io/football/teams/517.png",
                "played": 16,
                "win": 3,
                "draw": 2,
                "lose": 11,
                "gd": -17,
                "points": 11
            },
            {
                "rank": 20,
                "team": "Parma",
                "logo": "https://media.api-sports.io/football/teams/523.png",
                "played": 16,
                "win": 3,
                "draw": 2,
                "lose": 11,
                "gd": -18,
                "points": 11
            }
        ],
        "Bundesliga": [
            {
                "rank": 1,
                "team": "Bayer Leverkusen",
                "logo": "https://media.api-sports.io/football/teams/168.png",
                "played": 14,
                "win": 10,
                "draw": 1,
                "lose": 3,
                "gd": 16,
                "points": 31
            },
            {
                "rank": 2,
                "team": "SC Freiburg",
                "logo": "https://media.api-sports.io/football/teams/160.png",
                "played": 14,
                "win": 9,
                "draw": 3,
                "lose": 2,
                "gd": 15,
                "points": 30
            },
            {
                "rank": 3,
                "team": "Borussia Dortmund",
                "logo": "https://media.api-sports.io/football/teams/165.png",
                "played": 14,
                "win": 9,
                "draw": 3,
                "lose": 2,
                "gd": 10,
                "points": 30
            },
            {
                "rank": 4,
                "team": "Bayern München",
                "logo": "https://media.api-sports.io/football/teams/157.png",
                "played": 14,
                "win": 8,
                "draw": 5,
                "lose": 1,
                "gd": 21,
                "points": 29
            },
            {
                "rank": 5,
                "team": "RB Leipzig",
                "logo": "https://media.api-sports.io/football/teams/173.png",
                "played": 14,
                "win": 8,
                "draw": 1,
                "lose": 5,
                "gd": 15,
                "points": 25
            },
            {
                "rank": 6,
                "team": "FC Augsburg",
                "logo": "https://media.api-sports.io/football/teams/170.png",
                "played": 14,
                "win": 6,
                "draw": 3,
                "lose": 5,
                "gd": 7,
                "points": 21
            },
            {
                "rank": 7,
                "team": "SV Elversberg",
                "logo": "https://media.api-sports.io/football/teams/1660.png",
                "played": 14,
                "win": 6,
                "draw": 2,
                "lose": 6,
                "gd": -1,
                "points": 20
            },
            {
                "rank": 8,
                "team": "Eintracht Frankfurt",
                "logo": "https://media.api-sports.io/football/teams/169.png",
                "played": 14,
                "win": 5,
                "draw": 5,
                "lose": 4,
                "gd": -6,
                "points": 20
            },
            {
                "rank": 9,
                "team": "1899 Hoffenheim",
                "logo": "https://media.api-sports.io/football/teams/167.png",
                "played": 14,
                "win": 6,
                "draw": 1,
                "lose": 7,
                "gd": 0,
                "points": 19
            },
            {
                "rank": 10,
                "team": "Werder Bremen",
                "logo": "https://media.api-sports.io/football/teams/162.png",
                "played": 14,
                "win": 5,
                "draw": 4,
                "lose": 5,
                "gd": 0,
                "points": 19
            },
            {
                "rank": 11,
                "team": "1. FC Köln",
                "logo": "https://media.api-sports.io/football/teams/192.png",
                "played": 14,
                "win": 4,
                "draw": 5,
                "lose": 5,
                "gd": 2,
                "points": 17
            },
            {
                "rank": 12,
                "team": "FSV Mainz 05",
                "logo": "https://media.api-sports.io/football/teams/164.png",
                "played": 14,
                "win": 5,
                "draw": 2,
                "lose": 7,
                "gd": -3,
                "points": 17
            },
            {
                "rank": 13,
                "team": "VfB Stuttgart",
                "logo": "https://media.api-sports.io/football/teams/172.png",
                "played": 14,
                "win": 5,
                "draw": 2,
                "lose": 7,
                "gd": -3,
                "points": 17
            },
            {
                "rank": 14,
                "team": "Hamburger SV",
                "logo": "https://media.api-sports.io/football/teams/175.png",
                "played": 14,
                "win": 5,
                "draw": 2,
                "lose": 7,
                "gd": -15,
                "points": 17
            },
            {
                "rank": 15,
                "team": "SC Paderborn 07",
                "logo": "https://media.api-sports.io/football/teams/185.png",
                "played": 14,
                "win": 3,
                "draw": 4,
                "lose": 7,
                "gd": -5,
                "points": 13
            },
            {
                "rank": 16,
                "team": "FC Schalke 04",
                "logo": "https://media.api-sports.io/football/teams/174.png",
                "played": 14,
                "win": 3,
                "draw": 4,
                "lose": 7,
                "gd": -11,
                "points": 13
            },
            {
                "rank": 17,
                "team": "Union Berlin",
                "logo": "https://media.api-sports.io/football/teams/182.png",
                "played": 14,
                "win": 1,
                "draw": 4,
                "lose": 9,
                "gd": -25,
                "points": 7
            },
            {
                "rank": 18,
                "team": "Borussia Mönchengladbach",
                "logo": "https://media.api-sports.io/football/teams/163.png",
                "played": 14,
                "win": 1,
                "draw": 3,
                "lose": 10,
                "gd": -17,
                "points": 6
            }
        ],
        "Ligue 1": [
            {
                "rank": 1,
                "team": "Paris Saint Germain",
                "logo": "https://media.api-sports.io/football/teams/85.png",
                "played": 14,
                "win": 11,
                "draw": 2,
                "lose": 1,
                "gd": 19,
                "points": 35
            },
            {
                "rank": 2,
                "team": "Marseille",
                "logo": "https://media.api-sports.io/football/teams/81.png",
                "played": 14,
                "win": 9,
                "draw": 0,
                "lose": 5,
                "gd": 11,
                "points": 27
            },
            {
                "rank": 3,
                "team": "Paris FC",
                "logo": "https://media.api-sports.io/football/teams/114.png",
                "played": 14,
                "win": 7,
                "draw": 3,
                "lose": 4,
                "gd": 8,
                "points": 24
            },
            {
                "rank": 4,
                "team": "Lyon",
                "logo": "https://media.api-sports.io/football/teams/80.png",
                "played": 14,
                "win": 7,
                "draw": 2,
                "lose": 5,
                "gd": 5,
                "points": 23
            },
            {
                "rank": 5,
                "team": "Monaco",
                "logo": "https://media.api-sports.io/football/teams/91.png",
                "played": 14,
                "win": 6,
                "draw": 5,
                "lose": 3,
                "gd": 3,
                "points": 23
            },
            {
                "rank": 6,
                "team": "Rennes",
                "logo": "https://media.api-sports.io/football/teams/94.png",
                "played": 14,
                "win": 7,
                "draw": 2,
                "lose": 5,
                "gd": 2,
                "points": 23
            },
            {
                "rank": 7,
                "team": "Lille",
                "logo": "https://media.api-sports.io/football/teams/79.png",
                "played": 14,
                "win": 6,
                "draw": 4,
                "lose": 4,
                "gd": 3,
                "points": 22
            },
            {
                "rank": 8,
                "team": "Lorient",
                "logo": "https://media.api-sports.io/football/teams/97.png",
                "played": 14,
                "win": 6,
                "draw": 4,
                "lose": 4,
                "gd": 3,
                "points": 22
            },
            {
                "rank": 9,
                "team": "Stade Brestois 29",
                "logo": "https://media.api-sports.io/football/teams/106.png",
                "played": 14,
                "win": 6,
                "draw": 3,
                "lose": 5,
                "gd": 6,
                "points": 21
            },
            {
                "rank": 10,
                "team": "Lens",
                "logo": "https://media.api-sports.io/football/teams/116.png",
                "played": 14,
                "win": 6,
                "draw": 2,
                "lose": 6,
                "gd": 5,
                "points": 20
            },
            {
                "rank": 11,
                "team": "Nice",
                "logo": "https://media.api-sports.io/football/teams/84.png",
                "played": 14,
                "win": 6,
                "draw": 2,
                "lose": 6,
                "gd": 3,
                "points": 20
            },
            {
                "rank": 12,
                "team": "Toulouse",
                "logo": "https://media.api-sports.io/football/teams/96.png",
                "played": 14,
                "win": 4,
                "draw": 6,
                "lose": 4,
                "gd": 0,
                "points": 18
            },
            {
                "rank": 13,
                "team": "Le Mans",
                "logo": "https://media.api-sports.io/football/teams/1298.png",
                "played": 14,
                "win": 3,
                "draw": 6,
                "lose": 5,
                "gd": -7,
                "points": 15
            },
            {
                "rank": 14,
                "team": "Estac Troyes",
                "logo": "https://media.api-sports.io/football/teams/110.png",
                "played": 14,
                "win": 4,
                "draw": 2,
                "lose": 8,
                "gd": -11,
                "points": 14
            },
            {
                "rank": 15,
                "team": "Strasbourg",
                "logo": "https://media.api-sports.io/football/teams/95.png",
                "played": 14,
                "win": 4,
                "draw": 1,
                "lose": 9,
                "gd": -6,
                "points": 13
            },
            {
                "rank": 16,
                "team": "Auxerre",
                "logo": "https://media.api-sports.io/football/teams/108.png",
                "played": 14,
                "win": 3,
                "draw": 4,
                "lose": 7,
                "gd": -13,
                "points": 13
            },
            {
                "rank": 17,
                "team": "Angers",
                "logo": "https://media.api-sports.io/football/teams/77.png",
                "played": 14,
                "win": 3,
                "draw": 2,
                "lose": 9,
                "gd": -17,
                "points": 11
            },
            {
                "rank": 18,
                "team": "Le Havre",
                "logo": "https://media.api-sports.io/football/teams/111.png",
                "played": 14,
                "win": 2,
                "draw": 2,
                "lose": 10,
                "gd": -14,
                "points": 8
            }
        ],
        "Liga 1 (Indonesia)": [
            {
                "rank": 1,
                "team": "Dewa United",
                "logo": "https://media.api-sports.io/football/teams/17902.png",
                "played": 17,
                "win": 11,
                "draw": 4,
                "lose": 2,
                "gd": 21,
                "points": 37
            },
            {
                "rank": 2,
                "team": "Persija",
                "logo": "https://media.api-sports.io/football/teams/10134.png",
                "played": 17,
                "win": 11,
                "draw": 3,
                "lose": 3,
                "gd": 21,
                "points": 36
            },
            {
                "rank": 3,
                "team": "Persita",
                "logo": "https://media.api-sports.io/football/teams/4244.png",
                "played": 17,
                "win": 9,
                "draw": 5,
                "lose": 3,
                "gd": 11,
                "points": 32
            },
            {
                "rank": 4,
                "team": "Persib Bandung",
                "logo": "https://media.api-sports.io/football/teams/2445.png",
                "played": 16,
                "win": 9,
                "draw": 3,
                "lose": 4,
                "gd": 13,
                "points": 30
            },
            {
                "rank": 5,
                "team": "Bali United",
                "logo": "https://media.api-sports.io/football/teams/2448.png",
                "played": 17,
                "win": 9,
                "draw": 3,
                "lose": 5,
                "gd": 20,
                "points": 30
            },
            {
                "rank": 6,
                "team": "Bhayangkara FC",
                "logo": "https://media.api-sports.io/football/teams/2443.png",
                "played": 17,
                "win": 6,
                "draw": 9,
                "lose": 2,
                "gd": 3,
                "points": 27
            },
            {
                "rank": 7,
                "team": "Pusamania Borneo",
                "logo": "https://media.api-sports.io/football/teams/2442.png",
                "played": 16,
                "win": 8,
                "draw": 2,
                "lose": 6,
                "gd": 6,
                "points": 26
            },
            {
                "rank": 8,
                "team": "Persepam Madura Utd",
                "logo": "https://media.api-sports.io/football/teams/2444.png",
                "played": 17,
                "win": 7,
                "draw": 4,
                "lose": 6,
                "gd": 3,
                "points": 25
            },
            {
                "rank": 9,
                "team": "Persik Kediri",
                "logo": "https://media.api-sports.io/football/teams/4241.png",
                "played": 17,
                "win": 7,
                "draw": 2,
                "lose": 8,
                "gd": -1,
                "points": 23
            },
            {
                "rank": 10,
                "team": "PSM Makassar",
                "logo": "https://media.api-sports.io/football/teams/2441.png",
                "played": 17,
                "win": 5,
                "draw": 7,
                "lose": 5,
                "gd": -5,
                "points": 22
            },
            {
                "rank": 11,
                "team": "Java United",
                "logo": "https://media.api-sports.io/football/teams/22409.png",
                "played": 17,
                "win": 6,
                "draw": 6,
                "lose": 5,
                "gd": 0,
                "points": 22
            },
            {
                "rank": 12,
                "team": "Arema FC",
                "logo": "https://media.api-sports.io/football/teams/2438.png",
                "played": 17,
                "win": 6,
                "draw": 3,
                "lose": 8,
                "gd": -8,
                "points": 21
            },
            {
                "rank": 13,
                "team": "Isenmulang Kalteng",
                "logo": "https://media.api-sports.io/football/teams/24993.png",
                "played": 17,
                "win": 6,
                "draw": 4,
                "lose": 7,
                "gd": -10,
                "points": 20
            },
            {
                "rank": 14,
                "team": "PSIM Yogyakarta",
                "logo": "https://media.api-sports.io/football/teams/4235.png",
                "played": 17,
                "win": 5,
                "draw": 4,
                "lose": 8,
                "gd": -4,
                "points": 19
            },
            {
                "rank": 15,
                "team": "Garudayaksa",
                "logo": "https://media.api-sports.io/football/teams/26645.png",
                "played": 17,
                "win": 5,
                "draw": 2,
                "lose": 10,
                "gd": -19,
                "points": 17
            },
            {
                "rank": 16,
                "team": "Persebaya Surabaya",
                "logo": "https://media.api-sports.io/football/teams/2446.png",
                "played": 17,
                "win": 3,
                "draw": 5,
                "lose": 9,
                "gd": -12,
                "points": 14
            },
            {
                "rank": 17,
                "team": "PSS Sleman",
                "logo": "https://media.api-sports.io/football/teams/3882.png",
                "played": 17,
                "win": 3,
                "draw": 4,
                "lose": 10,
                "gd": -11,
                "points": 13
            },
            {
                "rank": 18,
                "team": "Persijap",
                "logo": "https://media.api-sports.io/football/teams/11132.png",
                "played": 17,
                "win": 0,
                "draw": 2,
                "lose": 15,
                "gd": -28,
                "points": 2
            }
        ]
    },
    "standingsUpdated": "02/01/2027 06:02 WIB",
    "topScorers": {
        "Premier League": [
            {
                "rank": 1,
                "name": "E. Haaland",
                "photo": "https://media.api-sports.io/football/players/1100.png",
                "team": "Manchester City",
                "teamLogo": "https://media.api-sports.io/football/teams/50.png",
                "value": 16
            },
            {
                "rank": 2,
                "name": "D. Calvert-Lewin",
                "photo": "https://media.api-sports.io/football/players/18766.png",
                "team": "Leeds",
                "teamLogo": "https://media.api-sports.io/football/teams/63.png",
                "value": 11
            },
            {
                "rank": 3,
                "name": "N. Jackson",
                "photo": "https://media.api-sports.io/football/players/283058.png",
                "team": "Aston Villa",
                "teamLogo": "https://media.api-sports.io/football/teams/66.png",
                "value": 10
            },
            {
                "rank": 4,
                "name": "H. Barnes",
                "photo": "https://media.api-sports.io/football/players/18778.png",
                "team": "Newcastle",
                "teamLogo": "https://media.api-sports.io/football/teams/34.png",
                "value": 10
            },
            {
                "rank": 5,
                "name": "João Pedro",
                "photo": "https://media.api-sports.io/football/players/10329.png",
                "team": "Chelsea",
                "teamLogo": "https://media.api-sports.io/football/teams/49.png",
                "value": 9
            },
            {
                "rank": 6,
                "name": "Alysson Edward",
                "photo": "https://media.api-sports.io/football/players/464004.png",
                "team": "Aston Villa",
                "teamLogo": "https://media.api-sports.io/football/teams/66.png",
                "value": 8
            },
            {
                "rank": 7,
                "name": "Bruno Fernandes",
                "photo": "https://media.api-sports.io/football/players/1485.png",
                "team": "Manchester United",
                "teamLogo": "https://media.api-sports.io/football/teams/33.png",
                "value": 8
            },
            {
                "rank": 8,
                "name": "M. Rogers",
                "photo": "https://media.api-sports.io/football/players/19170.png",
                "team": "Chelsea",
                "teamLogo": "https://media.api-sports.io/football/teams/49.png",
                "value": 7
            },
            {
                "rank": 9,
                "name": "T. Barry",
                "photo": "https://media.api-sports.io/football/players/343684.png",
                "team": "Everton",
                "teamLogo": "https://media.api-sports.io/football/teams/45.png",
                "value": 7
            },
            {
                "rank": 10,
                "name": "A. Isak",
                "photo": "https://media.api-sports.io/football/players/2864.png",
                "team": "Liverpool",
                "teamLogo": "https://media.api-sports.io/football/teams/40.png",
                "value": 7
            }
        ],
        "LaLiga": [
            {
                "rank": 1,
                "name": "Raphinha",
                "photo": "https://media.api-sports.io/football/players/1496.png",
                "team": "Barcelona",
                "teamLogo": "https://media.api-sports.io/football/teams/529.png",
                "value": 24
            },
            {
                "rank": 2,
                "name": "Kylian Mbappé",
                "photo": "https://media.api-sports.io/football/players/278.png",
                "team": "Real Madrid",
                "teamLogo": "https://media.api-sports.io/football/teams/541.png",
                "value": 17
            },
            {
                "rank": 3,
                "name": "M. Zabiri",
                "photo": "https://media.api-sports.io/football/players/457101.png",
                "team": "Racing Santander",
                "teamLogo": "https://media.api-sports.io/football/teams/4665.png",
                "value": 13
            },
            {
                "rank": 4,
                "name": "Lamine Yamal",
                "photo": "https://media.api-sports.io/football/players/386828.png",
                "team": "Barcelona",
                "teamLogo": "https://media.api-sports.io/football/teams/529.png",
                "value": 12
            },
            {
                "rank": 5,
                "name": "Fermín",
                "photo": "https://media.api-sports.io/football/players/340626.png",
                "team": "Barcelona",
                "teamLogo": "https://media.api-sports.io/football/teams/529.png",
                "value": 10
            },
            {
                "rank": 6,
                "name": "A. Budimir",
                "photo": "https://media.api-sports.io/football/players/46746.png",
                "team": "Osasuna",
                "teamLogo": "https://media.api-sports.io/football/teams/727.png",
                "value": 10
            },
            {
                "rank": 7,
                "name": "Roberto Fernández",
                "photo": "https://media.api-sports.io/football/players/312990.png",
                "team": "Espanyol",
                "teamLogo": "https://media.api-sports.io/football/teams/540.png",
                "value": 9
            },
            {
                "rank": 8,
                "name": "Adrián Niño Heredia",
                "photo": "https://media.api-sports.io/football/players/386850.png",
                "team": "Malaga",
                "teamLogo": "https://media.api-sports.io/football/teams/535.png",
                "value": 9
            },
            {
                "rank": 9,
                "name": "G. Mikautadze",
                "photo": "https://media.api-sports.io/football/players/180496.png",
                "team": "Villarreal",
                "teamLogo": "https://media.api-sports.io/football/teams/533.png",
                "value": 8
            },
            {
                "rank": 10,
                "name": "L. Boyé",
                "photo": "https://media.api-sports.io/football/players/608.png",
                "team": "Alaves",
                "teamLogo": "https://media.api-sports.io/football/teams/542.png",
                "value": 8
            }
        ],
        "Serie A": [
            {
                "rank": 1,
                "name": "D. Malen",
                "photo": "https://media.api-sports.io/football/players/249.png",
                "team": "AS Roma",
                "teamLogo": "https://media.api-sports.io/football/teams/497.png",
                "value": 14
            },
            {
                "rank": 2,
                "name": "Gustavo Varela",
                "photo": "https://media.api-sports.io/football/players/340547.png",
                "team": "Monza",
                "teamLogo": "https://media.api-sports.io/football/teams/1579.png",
                "value": 13
            },
            {
                "rank": 3,
                "name": "N. Krstović",
                "photo": "https://media.api-sports.io/football/players/66817.png",
                "team": "Atalanta",
                "teamLogo": "https://media.api-sports.io/football/teams/499.png",
                "value": 11
            },
            {
                "rank": 4,
                "name": "M. Thuram",
                "photo": "https://media.api-sports.io/football/players/21509.png",
                "team": "Inter",
                "teamLogo": "https://media.api-sports.io/football/teams/505.png",
                "value": 10
            },
            {
                "rank": 5,
                "name": "F. Esposito",
                "photo": "https://media.api-sports.io/football/players/345808.png",
                "team": "Inter",
                "teamLogo": "https://media.api-sports.io/football/teams/505.png",
                "value": 9
            },
            {
                "rank": 6,
                "name": "A. Raimondo",
                "photo": "https://media.api-sports.io/football/players/314254.png",
                "team": "Frosinone",
                "teamLogo": "https://media.api-sports.io/football/teams/512.png",
                "value": 9
            },
            {
                "rank": 7,
                "name": "T. Noslin",
                "photo": "https://media.api-sports.io/football/players/133729.png",
                "team": "Lazio",
                "teamLogo": "https://media.api-sports.io/football/teams/487.png",
                "value": 7
            },
            {
                "rank": 8,
                "name": "Lautaro Martínez",
                "photo": "https://media.api-sports.io/football/players/217.png",
                "team": "Inter",
                "teamLogo": "https://media.api-sports.io/football/teams/505.png",
                "value": 7
            },
            {
                "rank": 9,
                "name": "T. Douvikas",
                "photo": "https://media.api-sports.io/football/players/26845.png",
                "team": "Como",
                "teamLogo": "https://media.api-sports.io/football/teams/895.png",
                "value": 7
            },
            {
                "rank": 10,
                "name": "C. Pulišić",
                "photo": "https://media.api-sports.io/football/players/17.png",
                "team": "AC Milan",
                "teamLogo": "https://media.api-sports.io/football/teams/489.png",
                "value": 7
            }
        ],
        "Ligue 1": [
            {
                "rank": 1,
                "name": "E. Lepaul",
                "photo": "https://media.api-sports.io/football/players/163004.png",
                "team": "Rennes",
                "teamLogo": "https://media.api-sports.io/football/teams/94.png",
                "value": 12
            },
            {
                "rank": 2,
                "name": "A. Gouiri",
                "photo": "https://media.api-sports.io/football/players/85041.png",
                "team": "Marseille",
                "teamLogo": "https://media.api-sports.io/football/teams/81.png",
                "value": 11
            },
            {
                "rank": 3,
                "name": "L. Sinayoko",
                "photo": "https://media.api-sports.io/football/players/90617.png",
                "team": "Paris FC",
                "teamLogo": "https://media.api-sports.io/football/teams/114.png",
                "value": 9
            },
            {
                "rank": 4,
                "name": "E. Wahi",
                "photo": "https://media.api-sports.io/football/players/162707.png",
                "team": "Nice",
                "teamLogo": "https://media.api-sports.io/football/teams/84.png",
                "value": 9
            },
            {
                "rank": 5,
                "name": "C. Archer",
                "photo": "https://media.api-sports.io/football/players/137302.png",
                "team": "Auxerre",
                "teamLogo": "https://media.api-sports.io/football/teams/108.png",
                "value": 7
            },
            {
                "rank": 6,
                "name": "B. Dia",
                "photo": "https://media.api-sports.io/football/players/22015.png",
                "team": "Rennes",
                "teamLogo": "https://media.api-sports.io/football/teams/94.png",
                "value": 7
            },
            {
                "rank": 7,
                "name": "Ferran Torres",
                "photo": "https://media.api-sports.io/football/players/931.png",
                "team": "Paris Saint Germain",
                "teamLogo": "https://media.api-sports.io/football/teams/85.png",
                "value": 6
            },
            {
                "rank": 8,
                "name": "A. Sima",
                "photo": "https://media.api-sports.io/football/players/277191.png",
                "team": "Lens",
                "teamLogo": "https://media.api-sports.io/football/teams/116.png",
                "value": 6
            },
            {
                "rank": 9,
                "name": "L. Ajorque",
                "photo": "https://media.api-sports.io/football/players/22264.png",
                "team": "Stade Brestois 29",
                "teamLogo": "https://media.api-sports.io/football/teams/106.png",
                "value": 6
            },
            {
                "rank": 10,
                "name": "L. Mafouta",
                "photo": "https://media.api-sports.io/football/players/85558.png",
                "team": "Le Mans",
                "teamLogo": "https://media.api-sports.io/football/teams/1298.png",
                "value": 6
            }
        ],
        "Bundesliga": [
            {
                "rank": 1,
                "name": "P. Schick",
                "photo": "https://media.api-sports.io/football/players/794.png",
                "team": "Bayer Leverkusen",
                "teamLogo": "https://media.api-sports.io/football/teams/168.png",
                "value": 14
            },
            {
                "rank": 2,
                "name": "N. Füllkrug",
                "photo": "https://media.api-sports.io/football/players/25391.png",
                "team": "Werder Bremen",
                "teamLogo": "https://media.api-sports.io/football/teams/162.png",
                "value": 11
            },
            {
                "rank": 3,
                "name": "P. Tietz",
                "photo": "https://media.api-sports.io/football/players/26171.png",
                "team": "FSV Mainz 05",
                "teamLogo": "https://media.api-sports.io/football/teams/164.png",
                "value": 9
            },
            {
                "rank": 4,
                "name": "Y. Ebnoutalib",
                "photo": "https://media.api-sports.io/football/players/409190.png",
                "team": "Eintracht Frankfurt",
                "teamLogo": "https://media.api-sports.io/football/teams/169.png",
                "value": 8
            },
            {
                "rank": 5,
                "name": "I. Matanović",
                "photo": "https://media.api-sports.io/football/players/202696.png",
                "team": "SC Freiburg",
                "teamLogo": "https://media.api-sports.io/football/teams/160.png",
                "value": 8
            },
            {
                "rank": 6,
                "name": "C. Nkunku",
                "photo": "https://media.api-sports.io/football/players/269.png",
                "team": "RB Leipzig",
                "teamLogo": "https://media.api-sports.io/football/teams/173.png",
                "value": 8
            },
            {
                "rank": 7,
                "name": "M. Gregoritsch",
                "photo": "https://media.api-sports.io/football/players/25297.png",
                "team": "FC Augsburg",
                "teamLogo": "https://media.api-sports.io/football/teams/170.png",
                "value": 8
            },
            {
                "rank": 8,
                "name": "M. Olise",
                "photo": "https://media.api-sports.io/football/players/19617.png",
                "team": "Bayern München",
                "teamLogo": "https://media.api-sports.io/football/teams/157.png",
                "value": 7
            },
            {
                "rank": 9,
                "name": "Y. Suzuki",
                "photo": "https://media.api-sports.io/football/players/199143.png",
                "team": "SC Freiburg",
                "teamLogo": "https://media.api-sports.io/football/teams/160.png",
                "value": 7
            },
            {
                "rank": 10,
                "name": "F. Nmecha",
                "photo": "https://media.api-sports.io/football/players/637.png",
                "team": "Borussia Dortmund",
                "teamLogo": "https://media.api-sports.io/football/teams/165.png",
                "value": 7
            }
        ],
        "Liga 1 (Indonesia)": [
            {
                "rank": 1,
                "name": "I. Jaya",
                "photo": "https://media.api-sports.io/football/players/29549.png",
                "team": "Bali United",
                "teamLogo": "https://media.api-sports.io/football/teams/2448.png",
                "value": 1
            },
            {
                "rank": 2,
                "name": "T. Yachida",
                "photo": "https://media.api-sports.io/football/players/199898.png",
                "team": "Bali United",
                "teamLogo": "https://media.api-sports.io/football/teams/2448.png",
                "value": 1
            },
            {
                "rank": 3,
                "name": "F. Ramos",
                "photo": "https://media.api-sports.io/football/players/203417.png",
                "team": "PSIM Yogyakarta",
                "teamLogo": "https://media.api-sports.io/football/teams/4235.png",
                "value": 1
            },
            {
                "rank": 4,
                "name": "Careca",
                "photo": "https://media.api-sports.io/football/players/532276.png",
                "team": "Arema FC",
                "teamLogo": "https://media.api-sports.io/football/teams/2438.png",
                "value": 1
            },
            {
                "rank": 5,
                "name": "Pablo Ganet",
                "photo": "https://media.api-sports.io/football/players/104090.png",
                "team": "Persita",
                "teamLogo": "https://media.api-sports.io/football/teams/4244.png",
                "value": 1
            },
            {
                "rank": 6,
                "name": "Pedro Monteiro",
                "photo": "https://media.api-sports.io/football/players/41751.png",
                "team": "Persepam Madura Utd",
                "teamLogo": "https://media.api-sports.io/football/teams/2444.png",
                "value": 1
            },
            {
                "rank": 7,
                "name": "Luquinhas",
                "photo": "https://media.api-sports.io/football/players/564187.png",
                "team": "Persita",
                "teamLogo": "https://media.api-sports.io/football/teams/4244.png",
                "value": 1
            },
            {
                "rank": 8,
                "name": "Adrián Dalmau",
                "photo": "https://media.api-sports.io/football/players/37268.png",
                "team": "PSIM Yogyakarta",
                "teamLogo": "https://media.api-sports.io/football/teams/4235.png",
                "value": 1
            },
            {
                "rank": 9,
                "name": "R. Arjuna",
                "photo": "https://media.api-sports.io/football/players/402429.png",
                "team": "Bali United",
                "teamLogo": "https://media.api-sports.io/football/teams/2448.png",
                "value": 1
            },
            {
                "rank": 10,
                "name": "Vasko Kalezić",
                "photo": "https://media.api-sports.io/football/players/92923.png",
                "team": "Persijap",
                "teamLogo": "https://media.api-sports.io/football/teams/11132.png",
                "value": 1
            }
        ]
    },
    "topAssists": {
        "Premier League": [
            {
                "rank": 1,
                "name": "F. Wirtz",
                "photo": "https://media.api-sports.io/football/players/203224.png",
                "team": "Liverpool",
                "teamLogo": "https://media.api-sports.io/football/teams/40.png",
                "value": 8
            },
            {
                "rank": 2,
                "name": "J. Manzambi",
                "photo": "https://media.api-sports.io/football/players/406244.png",
                "team": "Aston Villa",
                "teamLogo": "https://media.api-sports.io/football/teams/66.png",
                "value": 8
            },
            {
                "rank": 3,
                "name": "M. De Cuyper",
                "photo": "https://media.api-sports.io/football/players/162007.png",
                "team": "Brighton",
                "teamLogo": "https://media.api-sports.io/football/teams/51.png",
                "value": 6
            },
            {
                "rank": 4,
                "name": "J. Gvardiol",
                "photo": "https://media.api-sports.io/football/players/129033.png",
                "team": "Manchester City",
                "teamLogo": "https://media.api-sports.io/football/teams/50.png",
                "value": 6
            },
            {
                "rank": 5,
                "name": "D. Rice",
                "photo": "https://media.api-sports.io/football/players/2937.png",
                "team": "Arsenal",
                "teamLogo": "https://media.api-sports.io/football/teams/42.png",
                "value": 6
            },
            {
                "rank": 6,
                "name": "Bruno Fernandes",
                "photo": "https://media.api-sports.io/football/players/1485.png",
                "team": "Manchester United",
                "teamLogo": "https://media.api-sports.io/football/teams/33.png",
                "value": 5
            },
            {
                "rank": 7,
                "name": "Evanilson",
                "photo": "https://media.api-sports.io/football/players/152856.png",
                "team": "Bournemouth",
                "teamLogo": "https://media.api-sports.io/football/teams/35.png",
                "value": 5
            },
            {
                "rank": 8,
                "name": "P. Groß",
                "photo": "https://media.api-sports.io/football/players/18970.png",
                "team": "Brighton",
                "teamLogo": "https://media.api-sports.io/football/teams/51.png",
                "value": 5
            },
            {
                "rank": 9,
                "name": "Pedro Neto",
                "photo": "https://media.api-sports.io/football/players/1864.png",
                "team": "Chelsea",
                "teamLogo": "https://media.api-sports.io/football/teams/49.png",
                "value": 5
            },
            {
                "rank": 10,
                "name": "J.  McGinn",
                "photo": "https://media.api-sports.io/football/players/19191.png",
                "team": "Aston Villa",
                "teamLogo": "https://media.api-sports.io/football/teams/66.png",
                "value": 5
            }
        ],
        "LaLiga": [
            {
                "rank": 1,
                "name": "Lamine Yamal",
                "photo": "https://media.api-sports.io/football/players/386828.png",
                "team": "Barcelona",
                "teamLogo": "https://media.api-sports.io/football/teams/529.png",
                "value": 11
            },
            {
                "rank": 2,
                "name": "A. Güler",
                "photo": "https://media.api-sports.io/football/players/291964.png",
                "team": "Real Madrid",
                "teamLogo": "https://media.api-sports.io/football/teams/541.png",
                "value": 8
            },
            {
                "rank": 3,
                "name": "Alberto Moleiro",
                "photo": "https://media.api-sports.io/football/players/182519.png",
                "team": "Villarreal",
                "teamLogo": "https://media.api-sports.io/football/teams/533.png",
                "value": 7
            },
            {
                "rank": 4,
                "name": "Javier Hernandez",
                "photo": "https://media.api-sports.io/football/players/388495.png",
                "team": "Espanyol",
                "teamLogo": "https://media.api-sports.io/football/teams/540.png",
                "value": 7
            },
            {
                "rank": 5,
                "name": "Fermín",
                "photo": "https://media.api-sports.io/football/players/340626.png",
                "team": "Barcelona",
                "teamLogo": "https://media.api-sports.io/football/teams/529.png",
                "value": 6
            },
            {
                "rank": 6,
                "name": "J. Bellingham",
                "photo": "https://media.api-sports.io/football/players/129718.png",
                "team": "Real Madrid",
                "teamLogo": "https://media.api-sports.io/football/teams/541.png",
                "value": 6
            },
            {
                "rank": 7,
                "name": "Angel Pérez",
                "photo": "https://media.api-sports.io/football/players/331369.png",
                "team": "Alaves",
                "teamLogo": "https://media.api-sports.io/football/teams/542.png",
                "value": 6
            },
            {
                "rank": 8,
                "name": "J. Álvarez",
                "photo": "https://media.api-sports.io/football/players/6009.png",
                "team": "Atletico Madrid",
                "teamLogo": "https://media.api-sports.io/football/teams/530.png",
                "value": 6
            },
            {
                "rank": 9,
                "name": "Raphinha",
                "photo": "https://media.api-sports.io/football/players/1496.png",
                "team": "Barcelona",
                "teamLogo": "https://media.api-sports.io/football/teams/529.png",
                "value": 5
            },
            {
                "rank": 10,
                "name": "Álex Berenguer",
                "photo": "https://media.api-sports.io/football/players/30510.png",
                "team": "Athletic Club",
                "teamLogo": "https://media.api-sports.io/football/teams/531.png",
                "value": 5
            }
        ],
        "Serie A": [
            {
                "rank": 1,
                "name": "N. Zalewski",
                "photo": "https://media.api-sports.io/football/players/203474.png",
                "team": "Atalanta",
                "teamLogo": "https://media.api-sports.io/football/teams/499.png",
                "value": 8
            },
            {
                "rank": 2,
                "name": "M. Zaccagni",
                "photo": "https://media.api-sports.io/football/players/30937.png",
                "team": "Lazio",
                "teamLogo": "https://media.api-sports.io/football/teams/487.png",
                "value": 7
            },
            {
                "rank": 3,
                "name": "A. Rabiot",
                "photo": "https://media.api-sports.io/football/players/272.png",
                "team": "AC Milan",
                "teamLogo": "https://media.api-sports.io/football/teams/489.png",
                "value": 6
            },
            {
                "rank": 4,
                "name": "Juan Miranda",
                "photo": "https://media.api-sports.io/football/players/134.png",
                "team": "Bologna",
                "teamLogo": "https://media.api-sports.io/football/teams/500.png",
                "value": 6
            },
            {
                "rank": 5,
                "name": "T. Noslin",
                "photo": "https://media.api-sports.io/football/players/133729.png",
                "team": "Lazio",
                "teamLogo": "https://media.api-sports.io/football/teams/487.png",
                "value": 5
            },
            {
                "rank": 6,
                "name": "Lautaro Martínez",
                "photo": "https://media.api-sports.io/football/players/217.png",
                "team": "Inter",
                "teamLogo": "https://media.api-sports.io/football/teams/505.png",
                "value": 5
            },
            {
                "rank": 7,
                "name": "N. Paz",
                "photo": "https://media.api-sports.io/football/players/350037.png",
                "team": "Como",
                "teamLogo": "https://media.api-sports.io/football/teams/895.png",
                "value": 5
            },
            {
                "rank": 8,
                "name": "F. Ghedjemis",
                "photo": "https://media.api-sports.io/football/players/334915.png",
                "team": "Frosinone",
                "teamLogo": "https://media.api-sports.io/football/teams/512.png",
                "value": 5
            },
            {
                "rank": 9,
                "name": "A. Zerbin",
                "photo": "https://media.api-sports.io/football/players/31219.png",
                "team": "Frosinone",
                "teamLogo": "https://media.api-sports.io/football/teams/512.png",
                "value": 5
            },
            {
                "rank": 10,
                "name": "F. Dimarco",
                "photo": "https://media.api-sports.io/football/players/31010.png",
                "team": "Inter",
                "teamLogo": "https://media.api-sports.io/football/teams/505.png",
                "value": 5
            }
        ],
        "Ligue 1": [
            {
                "rank": 1,
                "name": "F. Thauvin",
                "photo": "https://media.api-sports.io/football/players/1922.png",
                "team": "Lens",
                "teamLogo": "https://media.api-sports.io/football/teams/116.png",
                "value": 9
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
                "name": "M. Nagida",
                "photo": "https://media.api-sports.io/football/players/438281.png",
                "team": "Rennes",
                "teamLogo": "https://media.api-sports.io/football/teams/94.png",
                "value": 5
            },
            {
                "rank": 5,
                "name": "A. Gouiri",
                "photo": "https://media.api-sports.io/football/players/85041.png",
                "team": "Marseille",
                "teamLogo": "https://media.api-sports.io/football/teams/81.png",
                "value": 4
            },
            {
                "rank": 6,
                "name": "Gessime Yassine",
                "photo": "https://media.api-sports.io/football/players/369544.png",
                "team": "Strasbourg",
                "teamLogo": "https://media.api-sports.io/football/teams/95.png",
                "value": 4
            },
            {
                "rank": 7,
                "name": "J. Clauss",
                "photo": "https://media.api-sports.io/football/players/25008.png",
                "team": "Nice",
                "teamLogo": "https://media.api-sports.io/football/teams/84.png",
                "value": 4
            },
            {
                "rank": 8,
                "name": "C. Tolisso",
                "photo": "https://media.api-sports.io/football/players/519.png",
                "team": "Lyon",
                "teamLogo": "https://media.api-sports.io/football/teams/80.png",
                "value": 4
            },
            {
                "rank": 9,
                "name": "K. Doumbia",
                "photo": "https://media.api-sports.io/football/players/326068.png",
                "team": "Stade Brestois 29",
                "teamLogo": "https://media.api-sports.io/football/teams/106.png",
                "value": 3
            },
            {
                "rank": 10,
                "name": "Z. Athekame",
                "photo": "https://media.api-sports.io/football/players/396380.png",
                "team": "Lyon",
                "teamLogo": "https://media.api-sports.io/football/teams/80.png",
                "value": 3
            }
        ],
        "Bundesliga": [
            {
                "rank": 1,
                "name": "A. Nusa",
                "photo": "https://media.api-sports.io/football/players/314511.png",
                "team": "RB Leipzig",
                "teamLogo": "https://media.api-sports.io/football/teams/173.png",
                "value": 8
            },
            {
                "rank": 2,
                "name": "H. Kane",
                "photo": "https://media.api-sports.io/football/players/184.png",
                "team": "Bayern München",
                "teamLogo": "https://media.api-sports.io/football/teams/157.png",
                "value": 8
            },
            {
                "rank": 3,
                "name": "M. Grüll",
                "photo": "https://media.api-sports.io/football/players/7073.png",
                "team": "Werder Bremen",
                "teamLogo": "https://media.api-sports.io/football/teams/162.png",
                "value": 7
            },
            {
                "rank": 4,
                "name": "F. Rieder",
                "photo": "https://media.api-sports.io/football/players/163032.png",
                "team": "FC Augsburg",
                "teamLogo": "https://media.api-sports.io/football/teams/170.png",
                "value": 6
            },
            {
                "rank": 5,
                "name": "I. Maza",
                "photo": "https://media.api-sports.io/football/players/380587.png",
                "team": "Bayer Leverkusen",
                "teamLogo": "https://media.api-sports.io/football/teams/168.png",
                "value": 5
            },
            {
                "rank": 6,
                "name": "A. Grønbæk",
                "photo": "https://media.api-sports.io/football/players/263177.png",
                "team": "Hamburger SV",
                "teamLogo": "https://media.api-sports.io/football/teams/175.png",
                "value": 5
            },
            {
                "rank": 7,
                "name": "B. Gruda",
                "photo": "https://media.api-sports.io/football/players/328225.png",
                "team": "RB Leipzig",
                "teamLogo": "https://media.api-sports.io/football/teams/173.png",
                "value": 5
            },
            {
                "rank": 8,
                "name": "T. Gomis",
                "photo": "https://media.api-sports.io/football/players/383665.png",
                "team": "RB Leipzig",
                "teamLogo": "https://media.api-sports.io/football/teams/173.png",
                "value": 4
            },
            {
                "rank": 9,
                "name": "L. Petkov",
                "photo": "https://media.api-sports.io/football/players/177452.png",
                "team": "SV Elversberg",
                "teamLogo": "https://media.api-sports.io/football/teams/1660.png",
                "value": 4
            },
            {
                "rank": 10,
                "name": "S. Becker",
                "photo": "https://media.api-sports.io/football/players/37938.png",
                "team": "FSV Mainz 05",
                "teamLogo": "https://media.api-sports.io/football/teams/164.png",
                "value": 4
            }
        ],
        "Liga 1 (Indonesia)": [
            {
                "rank": 1,
                "name": "Tim Geypens",
                "photo": "https://media.api-sports.io/football/players/455201.png",
                "team": "Bali United",
                "teamLogo": "https://media.api-sports.io/football/teams/2448.png",
                "value": 1
            },
            {
                "rank": 2,
                "name": "Y. Sogodogo",
                "photo": "https://media.api-sports.io/football/players/553820.png",
                "team": "Persijap",
                "teamLogo": "https://media.api-sports.io/football/teams/11132.png",
                "value": 1
            },
            {
                "rank": 3,
                "name": "Mendonça",
                "photo": "https://media.api-sports.io/football/players/307289.png",
                "team": "Persepam Madura Utd",
                "teamLogo": "https://media.api-sports.io/football/teams/2444.png",
                "value": 1
            },
            {
                "rank": 4,
                "name": "E. Vidal",
                "photo": "https://media.api-sports.io/football/players/5773.png",
                "team": "PSIM Yogyakarta",
                "teamLogo": "https://media.api-sports.io/football/teams/4235.png",
                "value": 1
            },
            {
                "rank": 5,
                "name": "Gabriel Silva",
                "photo": "https://media.api-sports.io/football/players/532273.png",
                "team": "Arema FC",
                "teamLogo": "https://media.api-sports.io/football/teams/2438.png",
                "value": 1
            },
            {
                "rank": 6,
                "name": "A. Ramalingom",
                "photo": "https://media.api-sports.io/football/players/21049.png",
                "team": "Persita",
                "teamLogo": "https://media.api-sports.io/football/teams/4244.png",
                "value": 1
            },
            {
                "rank": 7,
                "name": "Zulfan Djiaulhaq",
                "photo": "https://media.api-sports.io/football/players/586586.png",
                "team": "Persita",
                "teamLogo": "https://media.api-sports.io/football/teams/4244.png",
                "value": 1
            },
            {
                "rank": 8,
                "name": "J. van der Sande",
                "photo": "https://media.api-sports.io/football/players/37471.png",
                "team": "Bali United",
                "teamLogo": "https://media.api-sports.io/football/teams/2448.png",
                "value": 1
            },
            {
                "rank": 9,
                "name": "D. da Silva",
                "photo": "https://media.api-sports.io/football/players/564140.png",
                "team": "Java United",
                "teamLogo": "https://media.api-sports.io/football/teams/22409.png",
                "value": 1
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
                "since": "2026-12-30"
            },
            {
                "player": "M. Zubimendi",
                "photo": "https://media.api-sports.io/football/players/47315.png",
                "reason": "Muscle Injury",
                "since": "2026-12-06"
            },
            {
                "player": "D. Raya",
                "photo": "https://media.api-sports.io/football/players/19465.png",
                "reason": "Shoulder Injury",
                "since": "2026-11-29"
            },
            {
                "player": "D. Rice",
                "photo": "https://media.api-sports.io/football/players/2937.png",
                "reason": "Muscle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "K. Arrizabalaga",
                "photo": "https://media.api-sports.io/football/players/2273.png",
                "reason": "Personal Reasons",
                "since": "2027-01-02"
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
                "since": "2026-12-14"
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
                "since": "2027-01-02"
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
                "since": "2027-01-02"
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
                "reason": "Hamstring Injury",
                "since": "2027-01-02"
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
                "reason": "Yellow Cards",
                "since": "2026-12-29"
            },
            {
                "player": "M. Crooks",
                "photo": "https://media.api-sports.io/football/players/19666.png",
                "reason": "Head Injury",
                "since": "2026-12-05"
            },
            {
                "player": "C. Hughes",
                "photo": "https://media.api-sports.io/football/players/331551.png",
                "reason": "Lacking Match Fitness",
                "since": "2026-12-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "E. Matazo",
                "photo": "https://media.api-sports.io/football/players/162991.png",
                "reason": "Knee Injury",
                "since": "2027-01-02"
            },
            {
                "player": "R. Vaz",
                "photo": "https://media.api-sports.io/football/players/435482.png",
                "reason": "Inactive",
                "since": "2026-12-14"
            },
            {
                "player": "O. McBurnie",
                "photo": "https://media.api-sports.io/football/players/19337.png",
                "reason": "Thigh Injury",
                "since": "2027-01-02"
            },
            {
                "player": "L. Coyle",
                "photo": "https://media.api-sports.io/football/players/20073.png",
                "reason": "Concussion",
                "since": "2026-12-29"
            },
            {
                "player": "R. Giles",
                "photo": "https://media.api-sports.io/football/players/18747.png",
                "reason": "Calf Injury",
                "since": "2026-12-26"
            },
            {
                "player": "B. Norton-Cuffy",
                "photo": "https://media.api-sports.io/football/players/284570.png",
                "reason": "Yellow Cards",
                "since": "2026-12-29"
            },
            {
                "player": "E. Stroud",
                "photo": "https://media.api-sports.io/football/players/226765.png",
                "reason": "Calf Injury",
                "since": "2027-01-02"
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
                "reason": "Injury",
                "since": "2027-01-02"
            },
            {
                "player": "M. de Ligt",
                "photo": "https://media.api-sports.io/football/players/532.png",
                "reason": "Injury",
                "since": "2026-12-30"
            },
            {
                "player": "C. Baleba",
                "photo": "https://media.api-sports.io/football/players/356041.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-02"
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
                "reason": "Illness",
                "since": "2026-12-05"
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
                "reason": "Illness",
                "since": "2026-12-13"
            },
            {
                "player": "L. Martinez",
                "photo": "https://media.api-sports.io/football/players/2467.png",
                "reason": "Injury",
                "since": "2027-01-02"
            },
            {
                "player": "M. Rashford",
                "photo": "https://media.api-sports.io/football/players/909.png",
                "reason": "Hip Injury",
                "since": "2026-12-13"
            },
            {
                "player": "B. Sesko",
                "photo": "https://media.api-sports.io/football/players/115589.png",
                "reason": "Leg Injury",
                "since": "2027-01-02"
            },
            {
                "player": "M. Ugarte",
                "photo": "https://media.api-sports.io/football/players/51494.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-02"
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
            },
            {
                "player": "L. Yoro",
                "photo": "https://media.api-sports.io/football/players/342970.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-02"
            },
            {
                "player": "M. Cunha",
                "photo": "https://media.api-sports.io/football/players/1165.png",
                "reason": "Illness",
                "since": "2027-01-02"
            },
            {
                "player": "J. Zirkzee",
                "photo": "https://media.api-sports.io/football/players/70100.png",
                "reason": "Illness",
                "since": "2026-12-30"
            },
            {
                "player": "A. Santos",
                "photo": "https://media.api-sports.io/football/players/305834.png",
                "reason": "Yellow Cards",
                "since": "2027-01-02"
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
                "reason": "Illness",
                "since": "2026-12-13"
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
                "since": "2026-12-20"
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
                "reason": "Knee Injury",
                "since": "2026-12-30"
            },
            {
                "player": "N. Williams",
                "photo": "https://media.api-sports.io/football/players/138780.png",
                "reason": "Ankle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "L. Delap",
                "photo": "https://media.api-sports.io/football/players/161948.png",
                "reason": "Yellow Cards",
                "since": "2026-12-05"
            },
            {
                "player": "J. McAtee",
                "photo": "https://media.api-sports.io/football/players/158697.png",
                "reason": "Muscle Injury",
                "since": "2026-12-27"
            },
            {
                "player": "Murillo",
                "photo": "https://media.api-sports.io/football/players/363695.png",
                "reason": "Yellow Cards",
                "since": "2026-12-20"
            },
            {
                "player": "C. Wood",
                "photo": "https://media.api-sports.io/football/players/18931.png",
                "reason": "Muscle Injury",
                "since": "2026-12-30"
            },
            {
                "player": "Cunha",
                "photo": "https://media.api-sports.io/football/players/362711.png",
                "reason": "Knock",
                "since": "2026-12-30"
            },
            {
                "player": "D. Munoz",
                "photo": "https://media.api-sports.io/football/players/13736.png",
                "reason": "Knee Injury",
                "since": "2027-01-02"
            },
            {
                "player": "O. Diomande",
                "photo": "https://media.api-sports.io/football/players/354753.png",
                "reason": "Illness",
                "since": "2027-01-02"
            },
            {
                "player": "D. Ndoye",
                "photo": "https://media.api-sports.io/football/players/48648.png",
                "reason": "Hip Injury",
                "since": "2027-01-02"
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
                "reason": "Groin Injury",
                "since": "2026-12-26"
            },
            {
                "player": "M. Joseph",
                "photo": "https://media.api-sports.io/football/players/313059.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-01"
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
                "reason": "Muscle Injury",
                "since": "2026-12-12"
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
                "reason": "Rib Injury",
                "since": "2026-12-26"
            },
            {
                "player": "J. Bogle",
                "photo": "https://media.api-sports.io/football/players/19201.png",
                "reason": "Yellow Cards",
                "since": "2026-12-02"
            },
            {
                "player": "B. Aaronson",
                "photo": "https://media.api-sports.io/football/players/50739.png",
                "reason": "Foot Injury",
                "since": "2027-01-01"
            },
            {
                "player": "N. Okafor",
                "photo": "https://media.api-sports.io/football/players/48389.png",
                "reason": "Groin Injury",
                "since": "2026-12-19"
            },
            {
                "player": "E. Ampadu",
                "photo": "https://media.api-sports.io/football/players/2279.png",
                "reason": "Yellow Cards",
                "since": "2026-12-26"
            },
            {
                "player": "J. Bahoya",
                "photo": "https://media.api-sports.io/football/players/369674.png",
                "reason": "Groin Injury",
                "since": "2026-12-26"
            }
        ],
        "newcastle": [
            {
                "player": "Joelinton",
                "photo": "https://media.api-sports.io/football/players/723.png",
                "reason": "Muscle Injury",
                "since": "2026-12-06"
            },
            {
                "player": "V. Livramento",
                "photo": "https://media.api-sports.io/football/players/158694.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
            },
            {
                "player": "D. Burn",
                "photo": "https://media.api-sports.io/football/players/18961.png",
                "reason": "Red Card",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "A. Dedic",
                "photo": "https://media.api-sports.io/football/players/7318.png",
                "reason": "Red Card",
                "since": "2026-12-12"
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
                "reason": "Heel Injury",
                "since": "2026-12-02"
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
                "player": "S. Steur",
                "photo": "https://media.api-sports.io/football/players/469321.png",
                "reason": "Illness",
                "since": "2026-12-12"
            },
            {
                "player": "Y. Wissa",
                "photo": "https://media.api-sports.io/football/players/20649.png",
                "reason": "Yellow Cards",
                "since": "2026-12-26"
            },
            {
                "player": "M. Thiaw",
                "photo": "https://media.api-sports.io/football/players/163189.png",
                "reason": "Head Injury",
                "since": "2026-12-30"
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
                "reason": "Injury",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "V. Munoz",
                "photo": "https://media.api-sports.io/football/players/338751.png",
                "reason": "Illness",
                "since": "2027-01-02"
            },
            {
                "player": "H. Ekitike",
                "photo": "https://media.api-sports.io/football/players/174565.png",
                "reason": "Achilles Tendon Injury",
                "since": "2027-01-02"
            },
            {
                "player": "A. Nallo",
                "photo": "https://media.api-sports.io/football/players/407032.png",
                "reason": "Leg Injury",
                "since": "2027-01-02"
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
            },
            {
                "player": "B. Barcola",
                "photo": "https://media.api-sports.io/football/players/161904.png",
                "reason": "Injury",
                "since": "2026-12-30"
            },
            {
                "player": "A. Mac Allister",
                "photo": "https://media.api-sports.io/football/players/6716.png",
                "reason": "Yellow Cards",
                "since": "2026-12-12"
            },
            {
                "player": "V. van Dijk",
                "photo": "https://media.api-sports.io/football/players/290.png",
                "reason": "Knee Injury",
                "since": "2027-01-02"
            },
            {
                "player": "W. Endo",
                "photo": "https://media.api-sports.io/football/players/8500.png",
                "reason": "Calf Injury",
                "since": "2027-01-02"
            },
            {
                "player": "R. Araujo",
                "photo": "https://media.api-sports.io/football/players/101814.png",
                "reason": "Yellow Cards",
                "since": "2026-12-26"
            },
            {
                "player": "M. Kerkez",
                "photo": "https://media.api-sports.io/football/players/206254.png",
                "reason": "Yellow Cards",
                "since": "2026-12-30"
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
                "since": "2026-12-05"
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
                "reason": "Ankle Injury",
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
                "reason": "Thigh Injury",
                "since": "2027-01-02"
            },
            {
                "player": "P. Struijk",
                "photo": "https://media.api-sports.io/football/players/64003.png",
                "reason": "Injury",
                "since": "2026-12-20"
            },
            {
                "player": "O. Azeez",
                "photo": "https://media.api-sports.io/football/players/282637.png",
                "reason": "Abdominal Strain",
                "since": "2026-11-08"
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
                "since": "2027-01-02"
            },
            {
                "player": "O. Boscagli",
                "photo": "https://media.api-sports.io/football/players/22160.png",
                "reason": "Injury",
                "since": "2026-12-29"
            },
            {
                "player": "L. Dunk",
                "photo": "https://media.api-sports.io/football/players/18963.png",
                "reason": "Hip Injury",
                "since": "2027-01-02"
            },
            {
                "player": "J. Hadjam",
                "photo": "https://media.api-sports.io/football/players/271539.png",
                "reason": "Ankle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "L. Vuskovic",
                "photo": "https://media.api-sports.io/football/players/387521.png",
                "reason": "Ankle Injury",
                "since": "2026-12-02"
            },
            {
                "player": "C. Andres",
                "photo": "https://media.api-sports.io/football/players/388871.png",
                "reason": "Yellow Cards",
                "since": "2026-12-13"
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
                "since": "2026-12-30"
            },
            {
                "player": "L. Goretzka",
                "photo": "https://media.api-sports.io/football/players/511.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "A. da Rocha",
                "photo": "https://media.api-sports.io/football/players/464004.png",
                "reason": "Personal Reasons",
                "since": "2026-12-30"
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
                "reason": "Muscle Injury",
                "since": "2026-12-05"
            },
            {
                "player": "A. Garnacho",
                "photo": "https://media.api-sports.io/football/players/284324.png",
                "reason": "Loan Agreement",
                "since": "2026-12-21"
            },
            {
                "player": "V. Lindelof",
                "photo": "https://media.api-sports.io/football/players/889.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-30"
            },
            {
                "player": "T. Mings",
                "photo": "https://media.api-sports.io/football/players/19179.png",
                "reason": "Red Card",
                "since": "2027-01-02"
            },
            {
                "player": "L. Lynch",
                "photo": "https://media.api-sports.io/football/players/357247.png",
                "reason": "Inactive",
                "since": "2027-01-02"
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
                "reason": "Thigh Injury",
                "since": "2027-01-03"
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
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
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
                "reason": "Injury",
                "since": "2027-01-03"
            },
            {
                "player": "Joao Pedro",
                "photo": "https://media.api-sports.io/football/players/10329.png",
                "reason": "Knee Injury",
                "since": "2026-12-30"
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
                "since": "2027-01-03"
            },
            {
                "player": "M. Lacroix",
                "photo": "https://media.api-sports.io/football/players/20995.png",
                "reason": "Muscle Injury",
                "since": "2026-12-05"
            },
            {
                "player": "R. James",
                "photo": "https://media.api-sports.io/football/players/19545.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
            },
            {
                "player": "J. Gittens",
                "photo": "https://media.api-sports.io/football/players/286894.png",
                "reason": "Ankle Injury",
                "since": "2026-12-27"
            },
            {
                "player": "L. Colwill",
                "photo": "https://media.api-sports.io/football/players/152953.png",
                "reason": "Yellow Cards",
                "since": "2026-12-27"
            },
            {
                "player": "D. Welbeck",
                "photo": "https://media.api-sports.io/football/players/1469.png",
                "reason": "Injury",
                "since": "2027-01-03"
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
            },
            {
                "player": "M. Kovacic",
                "photo": "https://media.api-sports.io/football/players/2291.png",
                "reason": "Inactive",
                "since": "2027-01-03"
            }
        ],
        "tottenham": [
            {
                "player": "Savio",
                "photo": "https://media.api-sports.io/football/players/266657.png",
                "reason": "Muscle Injury",
                "since": "2027-01-03"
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
                "reason": "Injury",
                "since": "2026-12-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "X. Simons",
                "photo": "https://media.api-sports.io/football/players/162016.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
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
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
            },
            {
                "player": "M. Mudryk",
                "photo": "https://media.api-sports.io/football/players/63577.png",
                "reason": "Calf Injury",
                "since": "2027-01-03"
            },
            {
                "player": "M. Tel",
                "photo": "https://media.api-sports.io/football/players/270510.png",
                "reason": "Achilles Tendon Injury",
                "since": "2026-12-06"
            },
            {
                "player": "M. Dubravka",
                "photo": "https://media.api-sports.io/football/players/18886.png",
                "reason": "Injury",
                "since": "2027-01-03"
            },
            {
                "player": "L. Williams-Barnett",
                "photo": "https://media.api-sports.io/football/players/465310.png",
                "reason": "Rest",
                "since": "2026-12-19"
            }
        ],
        "bournemouth": [
            {
                "player": "A. Adli",
                "photo": "https://media.api-sports.io/football/players/129682.png",
                "reason": "Illness",
                "since": "2027-01-02"
            },
            {
                "player": "R. Christie",
                "photo": "https://media.api-sports.io/football/players/1125.png",
                "reason": "Yellow Cards",
                "since": "2027-01-02"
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
                "reason": "Thigh Injury",
                "since": "2026-12-19"
            },
            {
                "player": "J. Sanchez",
                "photo": "https://media.api-sports.io/football/players/182772.png",
                "reason": "Ankle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "A. Toth",
                "photo": "https://media.api-sports.io/football/players/361485.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-02"
            },
            {
                "player": "B. Gannon-Doak",
                "photo": "https://media.api-sports.io/football/players/343576.png",
                "reason": "Concussion",
                "since": "2027-01-02"
            },
            {
                "player": "A. Truffert",
                "photo": "https://media.api-sports.io/football/players/162267.png",
                "reason": "Yellow Cards",
                "since": "2026-12-30"
            },
            {
                "player": "J. Hill",
                "photo": "https://media.api-sports.io/football/players/20093.png",
                "reason": "Head Injury",
                "since": "2027-01-02"
            }
        ],
        "brentford": [
            {
                "player": "A. Milambo",
                "photo": "https://media.api-sports.io/football/players/319517.png",
                "reason": "Injury",
                "since": "2026-12-12"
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
                "reason": "Injury",
                "since": "2027-01-02"
            },
            {
                "player": "N. Collins",
                "photo": "https://media.api-sports.io/football/players/19495.png",
                "reason": "Knee Injury",
                "since": "2027-01-02"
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
                "reason": "Foot Injury",
                "since": "2027-01-02"
            },
            {
                "player": "Y. Yarmolyuk",
                "photo": "https://media.api-sports.io/football/players/263538.png",
                "reason": "Knock",
                "since": "2026-12-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "K. Furo",
                "photo": "https://media.api-sports.io/football/players/393193.png",
                "reason": "Lacking Match Fitness",
                "since": "2026-12-30"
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
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "C. Kelleher",
                "photo": "https://media.api-sports.io/football/players/281.png",
                "reason": "Red Card",
                "since": "2026-12-26"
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
                "since": "2027-01-03"
            },
            {
                "player": "K. Yildiz",
                "photo": "https://media.api-sports.io/football/players/339883.png",
                "reason": "Illness",
                "since": "2026-12-19"
            },
            {
                "player": "J. Cabal",
                "photo": "https://media.api-sports.io/football/players/125674.png",
                "reason": "Thigh Injury",
                "since": "2027-01-03"
            },
            {
                "player": "K. Thuram",
                "photo": "https://media.api-sports.io/football/players/116.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
            },
            {
                "player": "M. Locatelli",
                "photo": "https://media.api-sports.io/football/players/30533.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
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
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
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
            },
            {
                "player": "R. Kolo Muani",
                "photo": "https://media.api-sports.io/football/players/21104.png",
                "reason": "Red Card",
                "since": "2026-12-14"
            }
        ],
        "everton": [
            {
                "player": "C. Norgaard",
                "photo": "https://media.api-sports.io/football/players/30407.png",
                "reason": "Achilles Tendon Injury",
                "since": "2027-01-01"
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
                "reason": "Loan Agreement",
                "since": "2026-12-29"
            },
            {
                "player": "J. Tarkowski",
                "photo": "https://media.api-sports.io/football/players/2936.png",
                "reason": "Red Card",
                "since": "2026-12-02"
            },
            {
                "player": "H. Hackney",
                "photo": "https://media.api-sports.io/football/players/179685.png",
                "reason": "Knock",
                "since": "2026-12-20"
            },
            {
                "player": "J. Garner",
                "photo": "https://media.api-sports.io/football/players/895.png",
                "reason": "Yellow Cards",
                "since": "2026-12-26"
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
                "reason": "Hamstring Injury",
                "since": "2027-01-02"
            },
            {
                "player": "E. Palacios",
                "photo": "https://media.api-sports.io/football/players/6002.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-02"
            },
            {
                "player": "D. Furlong",
                "photo": "https://media.api-sports.io/football/players/19577.png",
                "reason": "Knee Injury",
                "since": "2027-01-02"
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
                "reason": "Injury",
                "since": "2027-01-02"
            },
            {
                "player": "H. Diarra",
                "photo": "https://media.api-sports.io/football/players/327631.png",
                "reason": "Injury",
                "since": "2027-01-02"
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
                "reason": "Thigh Injury",
                "since": "2027-01-02"
            },
            {
                "player": "W. Isidor",
                "photo": "https://media.api-sports.io/football/players/84087.png",
                "reason": "Muscle Injury",
                "since": "2026-12-20"
            },
            {
                "player": "T. Meunier",
                "photo": "https://media.api-sports.io/football/players/264.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "N. Mukiele",
                "photo": "https://media.api-sports.io/football/players/1146.png",
                "reason": "Injury",
                "since": "2026-12-06"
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
                "reason": "Personal Reasons",
                "since": "2027-01-02"
            },
            {
                "player": "D. Ballard",
                "photo": "https://media.api-sports.io/football/players/55904.png",
                "reason": "Muscle Injury",
                "since": "2026-12-20"
            },
            {
                "player": "R. Mundle",
                "photo": "https://media.api-sports.io/football/players/284414.png",
                "reason": "Knee Injury",
                "since": "2027-01-02"
            },
            {
                "player": "G. Xhaka",
                "photo": "https://media.api-sports.io/football/players/1464.png",
                "reason": "Calf Injury",
                "since": "2027-01-02"
            },
            {
                "player": "E. Le Fee",
                "photo": "https://media.api-sports.io/football/players/20638.png",
                "reason": "Muscle Injury",
                "since": "2026-12-30"
            },
            {
                "player": "N. Sadiki",
                "photo": "https://media.api-sports.io/football/players/365331.png",
                "reason": "Calf Injury",
                "since": "2026-12-20"
            },
            {
                "player": "A. Browne",
                "photo": "https://media.api-sports.io/football/players/19446.png",
                "reason": "Ankle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "C. Talbi",
                "photo": "https://media.api-sports.io/football/players/336659.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "C. Rigg",
                "photo": "https://media.api-sports.io/football/players/339201.png",
                "reason": "Injury",
                "since": "2026-12-30"
            },
            {
                "player": "N. Angulo",
                "photo": "https://media.api-sports.io/football/players/311543.png",
                "reason": "Yellow Cards",
                "since": "2026-12-30"
            }
        ],
        "fulham": [
            {
                "player": "J. Andersen",
                "photo": "https://media.api-sports.io/football/players/2729.png",
                "reason": "Knee Injury",
                "since": "2026-12-06"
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
                "reason": "Red Card",
                "since": "2026-12-26"
            },
            {
                "player": "H. Larsson",
                "photo": "https://media.api-sports.io/football/players/335094.png",
                "reason": "Muscle Injury",
                "since": "2026-12-19"
            },
            {
                "player": "R. Sessegnon",
                "photo": "https://media.api-sports.io/football/players/19032.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-02"
            },
            {
                "player": "B. Lecomte",
                "photo": "https://media.api-sports.io/football/players/21566.png",
                "reason": "Achilles Tendon Injury",
                "since": "2027-01-02"
            },
            {
                "player": "E. Smith Rowe",
                "photo": "https://media.api-sports.io/football/players/1161.png",
                "reason": "Injury",
                "since": "2026-12-19"
            },
            {
                "player": "O. Bobb",
                "photo": "https://media.api-sports.io/football/players/278133.png",
                "reason": "Groin Injury",
                "since": "2027-01-02"
            },
            {
                "player": "C. Bassey",
                "photo": "https://media.api-sports.io/football/players/152967.png",
                "reason": "Yellow Cards",
                "since": "2026-12-12"
            },
            {
                "player": "J. King",
                "photo": "https://media.api-sports.io/football/players/389315.png",
                "reason": "Ankle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "S. Charles",
                "photo": "https://media.api-sports.io/football/players/284356.png",
                "reason": "Yellow Cards",
                "since": "2026-12-26"
            }
        ],
        "crystal-palace": [
            {
                "player": "I. Sarr",
                "photo": "https://media.api-sports.io/football/players/2218.png",
                "reason": "Groin Injury",
                "since": "2027-01-02"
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
                "reason": "Loan Agreement",
                "since": "2026-12-02"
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
                "reason": "Calf Injury",
                "since": "2027-01-02"
            },
            {
                "player": "J. Larsen",
                "photo": "https://media.api-sports.io/football/players/2032.png",
                "reason": "Ankle Injury",
                "since": "2026-12-27"
            },
            {
                "player": "Q. Timber",
                "photo": "https://media.api-sports.io/football/players/38747.png",
                "reason": "Ankle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "J. Mateta",
                "photo": "https://media.api-sports.io/football/players/25927.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-02"
            },
            {
                "player": "T. Tomiyasu",
                "photo": "https://media.api-sports.io/football/players/2597.png",
                "reason": "Calf Injury",
                "since": "2026-12-05"
            },
            {
                "player": "C. Riad",
                "photo": "https://media.api-sports.io/football/players/278898.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-02"
            },
            {
                "player": "Y. Pino",
                "photo": "https://media.api-sports.io/football/players/184226.png",
                "reason": "Yellow Cards",
                "since": "2026-11-29"
            },
            {
                "player": "T. Mitchell",
                "photo": "https://media.api-sports.io/football/players/182201.png",
                "reason": "Knee Injury",
                "since": "2026-12-27"
            },
            {
                "player": "H. Ahanor",
                "photo": "https://media.api-sports.io/football/players/453906.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-02"
            },
            {
                "player": "C. Doucoure",
                "photo": "https://media.api-sports.io/football/players/3339.png",
                "reason": "Injury",
                "since": "2027-01-02"
            },
            {
                "player": "D. Kamada",
                "photo": "https://media.api-sports.io/football/players/2601.png",
                "reason": "Yellow Cards",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "A. Amenda",
                "photo": "https://media.api-sports.io/football/players/162414.png",
                "reason": "Calf Injury",
                "since": "2026-12-05"
            },
            {
                "player": "F. Onyeka",
                "photo": "https://media.api-sports.io/football/players/15799.png",
                "reason": "Red Card",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "L. Woolfenden",
                "photo": "https://media.api-sports.io/football/players/17714.png",
                "reason": "Knee Injury",
                "since": "2026-12-05"
            },
            {
                "player": "H. Wright",
                "photo": "https://media.api-sports.io/football/players/427.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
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
                "reason": "Yellow Cards",
                "since": "2026-12-30"
            },
            {
                "player": "J. Rudoni",
                "photo": "https://media.api-sports.io/football/players/20372.png",
                "reason": "Shoulder Injury",
                "since": "2026-12-30"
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
                "reason": "Transfer Negotiations",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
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
                "reason": "Yellow Cards",
                "since": "2026-12-06"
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
                "reason": "Thigh Injury",
                "since": "2027-01-02"
            },
            {
                "player": "R. Sato",
                "photo": "https://media.api-sports.io/football/players/410840.png",
                "reason": "Inactive",
                "since": "2026-11-29"
            },
            {
                "player": "A. Dieng",
                "photo": "https://media.api-sports.io/football/players/4458.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-02"
            },
            {
                "player": "H. Duro",
                "photo": "https://media.api-sports.io/football/players/47264.png",
                "reason": "Red Card",
                "since": "2026-12-19"
            },
            {
                "player": "A. Danjuma",
                "photo": "https://media.api-sports.io/football/players/83.png",
                "reason": "Foot Injury",
                "since": "2027-01-02"
            }
        ],
        "alaves": [
            {
                "player": "F. Garces",
                "photo": "https://media.api-sports.io/football/players/6638.png",
                "reason": "Knee Injury - ACL",
                "since": "2026-12-20"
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
                "reason": "Knee Injury - ACL",
                "since": "2026-12-20"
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
                "player": "H. Novoa",
                "photo": "https://media.api-sports.io/football/players/162170.png",
                "reason": "Knee Injury",
                "since": "2026-12-20"
            },
            {
                "player": "C. Protesoni",
                "photo": "https://media.api-sports.io/football/players/6085.png",
                "reason": "Injury",
                "since": "2026-11-28"
            },
            {
                "player": "L. Boye",
                "photo": "https://media.api-sports.io/football/players/608.png",
                "reason": "Groin Injury",
                "since": "2026-12-12"
            },
            {
                "player": "A. Guevara",
                "photo": "https://media.api-sports.io/football/players/47309.png",
                "reason": "Face Injury",
                "since": "2026-12-20"
            },
            {
                "player": "A. Sivera",
                "photo": "https://media.api-sports.io/football/players/47353.png",
                "reason": "Red Card",
                "since": "2026-12-20"
            }
        ],
        "getafe": [
            {
                "player": "Juanmi",
                "photo": "https://media.api-sports.io/football/players/47320.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
            },
            {
                "player": "C. Uche",
                "photo": "https://media.api-sports.io/football/players/403554.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
            },
            {
                "player": "K. Femenia",
                "photo": "https://media.api-sports.io/football/players/18794.png",
                "reason": "Groin Injury",
                "since": "2027-01-03"
            },
            {
                "player": "M. Martin",
                "photo": "https://media.api-sports.io/football/players/343205.png",
                "reason": "Injury",
                "since": "2027-01-03"
            },
            {
                "player": "A. Abqar",
                "photo": "https://media.api-sports.io/football/players/46813.png",
                "reason": "Muscle Injury",
                "since": "2026-09-20"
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
                "reason": "Yellow Cards",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "J. Mojica",
                "photo": "https://media.api-sports.io/football/players/64268.png",
                "reason": "Yellow Cards",
                "since": "2026-11-01"
            },
            {
                "player": "D. Dakonam",
                "photo": "https://media.api-sports.io/football/players/47250.png",
                "reason": "Muscle Injury",
                "since": "2026-12-20"
            },
            {
                "player": "S. Boselli",
                "photo": "https://media.api-sports.io/football/players/316516.png",
                "reason": "Red Card",
                "since": "2026-12-13"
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
                "since": "2026-12-20"
            },
            {
                "player": "Davinchi",
                "photo": "https://media.api-sports.io/football/players/471478.png",
                "reason": "Red Card",
                "since": "2026-12-20"
            }
        ],
        "sevilla": [
            {
                "player": "A. Gonzalez",
                "photo": "https://media.api-sports.io/football/players/119213.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
            },
            {
                "player": "Marcao",
                "photo": "https://media.api-sports.io/football/players/433.png",
                "reason": "Thigh Injury",
                "since": "2027-01-03"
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
                "reason": "Coach's Decision",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "M. Bueno",
                "photo": "https://media.api-sports.io/football/players/331607.png",
                "reason": "Red Card",
                "since": "2026-11-06"
            },
            {
                "player": "P. Fernandez",
                "photo": "https://media.api-sports.io/football/players/162126.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
            },
            {
                "player": "J. Carmona",
                "photo": "https://media.api-sports.io/football/players/195923.png",
                "reason": "Broken Leg",
                "since": "2027-01-03"
            },
            {
                "player": "F. Cardoso",
                "photo": "https://media.api-sports.io/football/players/41208.png",
                "reason": "Coach's Decision",
                "since": "2027-01-03"
            },
            {
                "player": "L. Agoume",
                "photo": "https://media.api-sports.io/football/players/21004.png",
                "reason": "Yellow Cards",
                "since": "2027-01-03"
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
                "since": "2027-01-02"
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
                "since": "2027-01-02"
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
                "reason": "Illness",
                "since": "2027-01-02"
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
            },
            {
                "player": "S. Camello",
                "photo": "https://media.api-sports.io/football/players/52.png",
                "reason": "Yellow Cards",
                "since": "2026-12-05"
            },
            {
                "player": "U. Lopez",
                "photo": "https://media.api-sports.io/football/players/47285.png",
                "reason": "Yellow Cards",
                "since": "2026-12-12"
            },
            {
                "player": "P. Diaz",
                "photo": "https://media.api-sports.io/football/players/46887.png",
                "reason": "Red Card",
                "since": "2026-12-20"
            },
            {
                "player": "F. Lejeune",
                "photo": "https://media.api-sports.io/football/players/18895.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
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
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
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
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
            },
            {
                "player": "A. Mantilla",
                "photo": "https://media.api-sports.io/football/players/181685.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
            },
            {
                "player": "P. Garcia",
                "photo": "https://media.api-sports.io/football/players/443163.png",
                "reason": "Muscle Injury",
                "since": "2027-01-03"
            },
            {
                "player": "P. Ramon",
                "photo": "https://media.api-sports.io/football/players/46734.png",
                "reason": "Muscle Injury",
                "since": "2027-01-03"
            },
            {
                "player": "I. Vicente",
                "photo": "https://media.api-sports.io/football/players/47293.png",
                "reason": "Yellow Cards",
                "since": "2027-01-03"
            }
        ],
        "deportivo-la-coruna": [
            {
                "player": "N. Carrillo",
                "photo": "https://media.api-sports.io/football/players/628615.png",
                "reason": "Thigh Injury",
                "since": "2027-01-03"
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
                "reason": "Injury",
                "since": "2026-12-20"
            },
            {
                "player": "Z. Eddahchouri",
                "photo": "https://media.api-sports.io/football/players/37616.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "J. Gimenez",
                "photo": "https://media.api-sports.io/football/players/31.png",
                "reason": "Yellow Cards",
                "since": "2026-12-20"
            },
            {
                "player": "D. Mella",
                "photo": "https://media.api-sports.io/football/players/335720.png",
                "reason": "Leg Injury",
                "since": "2027-01-03"
            }
        ],
        "elche": [
            {
                "player": "A. Boayar",
                "photo": "https://media.api-sports.io/football/players/439293.png",
                "reason": "Injury",
                "since": "2026-12-11"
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
                "reason": "Knee Injury",
                "since": "2027-01-03"
            },
            {
                "player": "T. Lemar",
                "photo": "https://media.api-sports.io/football/players/45.png",
                "reason": "Muscle Injury",
                "since": "2027-01-03"
            },
            {
                "player": "F. Redondo Solari",
                "photo": "https://media.api-sports.io/football/players/311345.png",
                "reason": "Yellow Cards",
                "since": "2026-12-20"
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
                "since": "2026-12-11"
            },
            {
                "player": "F. Buonanotte",
                "photo": "https://media.api-sports.io/football/players/311334.png",
                "reason": "Suspended",
                "since": "2026-12-20"
            },
            {
                "player": "P. Bigas",
                "photo": "https://media.api-sports.io/football/players/47378.png",
                "reason": "Injury",
                "since": "2027-01-03"
            }
        ],
        "espanyol": [
            {
                "player": "K. Garcia",
                "photo": "https://media.api-sports.io/football/players/47396.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-19"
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
                "since": "2026-12-14"
            },
            {
                "player": "U. Gonzalez",
                "photo": "https://media.api-sports.io/football/players/183699.png",
                "reason": "Injury",
                "since": "2026-12-04"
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
                "reason": "Knee Injury - ACL",
                "since": "2027-01-02"
            },
            {
                "player": "E. Exposito",
                "photo": "https://media.api-sports.io/football/players/46799.png",
                "reason": "Shoulder Injury",
                "since": "2027-01-02"
            },
            {
                "player": "G. Moscardo",
                "photo": "https://media.api-sports.io/football/players/415089.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "J. Toljan",
                "photo": "https://media.api-sports.io/football/players/1118.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-20"
            },
            {
                "player": "O. Rey",
                "photo": "https://media.api-sports.io/football/players/106727.png",
                "reason": "Groin Injury",
                "since": "2026-12-20"
            },
            {
                "player": "D. Requena",
                "photo": "https://media.api-sports.io/football/players/391131.png",
                "reason": "Yellow Cards",
                "since": "2026-12-20"
            },
            {
                "player": "N. Perez",
                "photo": "https://media.api-sports.io/football/players/504605.png",
                "reason": "Red Card",
                "since": "2027-01-02"
            }
        ],
        "atletico-madrid": [
            {
                "player": "J. Alvarez",
                "photo": "https://media.api-sports.io/football/players/6009.png",
                "reason": "Foot Injury",
                "since": "2026-12-20"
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
                "since": "2026-12-20"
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
                "since": "2027-01-02"
            },
            {
                "player": "M. Pubill",
                "photo": "https://media.api-sports.io/football/players/295793.png",
                "reason": "Yellow Cards",
                "since": "2026-12-02"
            },
            {
                "player": "A. Baena",
                "photo": "https://media.api-sports.io/football/players/182219.png",
                "reason": "Groin Injury",
                "since": "2027-01-02"
            },
            {
                "player": "M. Hjulmand",
                "photo": "https://media.api-sports.io/football/players/7712.png",
                "reason": "Thigh Injury",
                "since": "2027-01-02"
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
                "reason": "Injury",
                "since": "2026-12-12"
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
                "since": "2027-01-03"
            },
            {
                "player": "J. Lobete",
                "photo": "https://media.api-sports.io/football/players/182602.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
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
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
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
                "reason": "Inactive",
                "since": "2027-01-03"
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
                "reason": "Broken Nose",
                "since": "2027-01-03"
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
                "player": "R. Garrido",
                "photo": "https://media.api-sports.io/football/players/551403.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
            },
            {
                "player": "Juani",
                "photo": "https://media.api-sports.io/football/players/670695.png",
                "reason": "Inactive",
                "since": "2026-11-28"
            },
            {
                "player": "D. Lorenzo",
                "photo": "https://media.api-sports.io/football/players/337523.png",
                "reason": "Calf Injury",
                "since": "2027-01-03"
            },
            {
                "player": "C. Puga",
                "photo": "https://media.api-sports.io/football/players/185096.png",
                "reason": "Yellow Cards",
                "since": "2026-12-20"
            },
            {
                "player": "R. Enriquez",
                "photo": "https://media.api-sports.io/football/players/129056.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
            }
        ],
        "athletic-club": [
            {
                "player": "U. Egiluz",
                "photo": "https://media.api-sports.io/football/players/332305.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
            },
            {
                "player": "B. Prados Diaz",
                "photo": "https://media.api-sports.io/football/players/182617.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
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
                "since": "2026-12-06"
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
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "A. Laporte",
                "photo": "https://media.api-sports.io/football/players/622.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
            },
            {
                "player": "M. Sannadi",
                "photo": "https://media.api-sports.io/football/players/287680.png",
                "reason": "Muscle Injury",
                "since": "2026-12-06"
            },
            {
                "player": "B. Gerenabarrena",
                "photo": "https://media.api-sports.io/football/players/332307.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
            },
            {
                "player": "Y. Alvarez",
                "photo": "https://media.api-sports.io/football/players/47271.png",
                "reason": "Calf Injury",
                "since": "2027-01-03"
            },
            {
                "player": "A. Berenguer",
                "photo": "https://media.api-sports.io/football/players/30510.png",
                "reason": "Calf Injury",
                "since": "2027-01-03"
            },
            {
                "player": "I. Williams",
                "photo": "https://media.api-sports.io/football/players/47294.png",
                "reason": "Red Card",
                "since": "2027-01-03"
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
                "since": "2026-12-21"
            },
            {
                "player": "J. Morante",
                "photo": "https://media.api-sports.io/football/players/544644.png",
                "reason": "Coach's Decision",
                "since": "2026-12-06"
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
                "reason": "Muscle Injury",
                "since": "2026-12-21"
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
                "reason": "Coach's Decision",
                "since": "2026-12-06"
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
            },
            {
                "player": "Antony",
                "photo": "https://media.api-sports.io/football/players/9971.png",
                "reason": "Muscle Injury",
                "since": "2026-12-21"
            },
            {
                "player": "P. Fornals",
                "photo": "https://media.api-sports.io/football/players/1697.png",
                "reason": "Muscle Injury",
                "since": "2026-12-21"
            },
            {
                "player": "Natan",
                "photo": "https://media.api-sports.io/football/players/195100.png",
                "reason": "Muscle Injury",
                "since": "2026-12-12"
            },
            {
                "player": "V. Gomez",
                "photo": "https://media.api-sports.io/football/players/355004.png",
                "reason": "Back Injury",
                "since": "2026-12-21"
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
                "reason": "Knee Injury - ACL",
                "since": "2027-01-02"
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
                "reason": "Yellow Cards",
                "since": "2026-12-13"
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
                "since": "2026-12-05"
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
                "since": "2027-01-02"
            },
            {
                "player": "T. Folgado",
                "photo": "https://media.api-sports.io/football/players/431160.png",
                "reason": "Inactive",
                "since": "2026-11-22"
            },
            {
                "player": "J. Ochieng",
                "photo": "https://media.api-sports.io/football/players/387139.png",
                "reason": "Ankle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "C. Soler",
                "photo": "https://media.api-sports.io/football/players/930.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
            }
        ],
        "real-madrid": [
            {
                "player": "R. Asencio",
                "photo": "https://media.api-sports.io/football/players/341640.png",
                "reason": "Broken Leg",
                "since": "2027-01-03"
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
                "reason": "Foot Injury",
                "since": "2027-01-03"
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
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
            },
            {
                "player": "A. Tchouameni",
                "photo": "https://media.api-sports.io/football/players/1271.png",
                "reason": "Red Card",
                "since": "2026-12-13"
            },
            {
                "player": "D. Huijsen",
                "photo": "https://media.api-sports.io/football/players/361497.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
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
                "reason": "Ankle Injury",
                "since": "2027-01-03"
            },
            {
                "player": "T. Alexander-Arnold",
                "photo": "https://media.api-sports.io/football/players/283.png",
                "reason": "Muscle Injury",
                "since": "2027-01-03"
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
                "reason": "Muscle Injury",
                "since": "2026-12-06"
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
                "reason": "Injury",
                "since": "2027-01-03"
            },
            {
                "player": "A. Febas",
                "photo": "https://media.api-sports.io/football/players/46711.png",
                "reason": "Red Card",
                "since": "2026-12-20"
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
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
            },
            {
                "player": "M. Roman",
                "photo": "https://media.api-sports.io/football/players/333502.png",
                "reason": "Knee Injury",
                "since": "2026-12-05"
            },
            {
                "player": "C. Starfelt",
                "photo": "https://media.api-sports.io/football/players/47988.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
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
                "reason": "Surgery",
                "since": "2026-12-20"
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
                "since": "2026-12-05"
            },
            {
                "player": "Y. Lago",
                "photo": "https://media.api-sports.io/football/players/329722.png",
                "reason": "Yellow Cards",
                "since": "2026-11-29"
            },
            {
                "player": "S. Caceres",
                "photo": "https://media.api-sports.io/football/players/51535.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
            }
        ],
        "villarreal": [
            {
                "player": "A. Diatta",
                "photo": "https://media.api-sports.io/football/players/463280.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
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
                "since": "2026-12-05"
            },
            {
                "player": "S. Comesana",
                "photo": "https://media.api-sports.io/football/players/47541.png",
                "reason": "Yellow Cards",
                "since": "2027-01-03"
            },
            {
                "player": "T. Buchanan",
                "photo": "https://media.api-sports.io/football/players/51016.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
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
                "since": "2026-12-05"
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
                "since": "2027-01-03"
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
            },
            {
                "player": "R. Veiga",
                "photo": "https://media.api-sports.io/football/players/336671.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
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
                "reason": "Muscle Injury",
                "since": "2026-12-13"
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
                "since": "2026-12-13"
            },
            {
                "player": "A. Fernandez",
                "photo": "https://media.api-sports.io/football/players/47448.png",
                "reason": "Calf Injury",
                "since": "2026-12-19"
            },
            {
                "player": "R. Yeboah",
                "photo": "https://media.api-sports.io/football/players/428586.png",
                "reason": "Knee Injury",
                "since": "2026-12-06"
            },
            {
                "player": "A. Catena",
                "photo": "https://media.api-sports.io/football/players/47533.png",
                "reason": "Red Card",
                "since": "2026-11-29"
            },
            {
                "player": "F. Boyomo",
                "photo": "https://media.api-sports.io/football/players/279822.png",
                "reason": "Red Card",
                "since": "2027-01-02"
            },
            {
                "player": "J. Moncayola",
                "photo": "https://media.api-sports.io/football/players/46662.png",
                "reason": "Yellow Cards",
                "since": "2027-01-02"
            }
        ],
        "barcelona": [
            {
                "player": "A. Balde",
                "photo": "https://media.api-sports.io/football/players/161928.png",
                "reason": "Ankle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "R. Bardghji",
                "photo": "https://media.api-sports.io/football/players/338958.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-02"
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
                "reason": "Calf Injury",
                "since": "2027-01-02"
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
                "reason": "Calf Injury",
                "since": "2027-01-02"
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
                "since": "2026-12-12"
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
                "since": "2026-12-05"
            },
            {
                "player": "F. Lopez",
                "photo": "https://media.api-sports.io/football/players/340626.png",
                "reason": "Red Card",
                "since": "2026-12-02"
            },
            {
                "player": "Lamine Yamal",
                "photo": "https://media.api-sports.io/football/players/386828.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-19"
            },
            {
                "player": "Pedri",
                "photo": "https://media.api-sports.io/football/players/133609.png",
                "reason": "Groin Injury",
                "since": "2026-12-12"
            },
            {
                "player": "G. Martin",
                "photo": "https://media.api-sports.io/football/players/181701.png",
                "reason": "Red Card",
                "since": "2027-01-02"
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
                "reason": "Thigh Injury",
                "since": "2026-12-20"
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
                "reason": "Calf Injury",
                "since": "2026-12-11"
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
                "since": "2026-12-11"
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
                "since": "2026-12-11"
            },
            {
                "player": "K. Davis",
                "photo": "https://media.api-sports.io/football/players/19185.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-03"
            },
            {
                "player": "E. Ebosse",
                "photo": "https://media.api-sports.io/football/players/20656.png",
                "reason": "Ankle Injury",
                "since": "2026-12-06"
            }
        ],
        "como": [
            {
                "player": "J. Addai",
                "photo": "https://media.api-sports.io/football/players/354533.png",
                "reason": "Muscle Injury",
                "since": "2027-01-03"
            },
            {
                "player": "M. Kean",
                "photo": "https://media.api-sports.io/football/players/877.png",
                "reason": "Leg Injury",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "L. Milla",
                "photo": "https://media.api-sports.io/football/players/47085.png",
                "reason": "Thigh Injury",
                "since": "2026-12-12"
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
                "since": "2026-12-18"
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
                "since": "2026-12-18"
            },
            {
                "player": "A. Bastoni",
                "photo": "https://media.api-sports.io/football/players/31009.png",
                "reason": "Muscle Injury",
                "since": "2026-12-13"
            },
            {
                "player": "Y. Bisseck",
                "photo": "https://media.api-sports.io/football/players/24953.png",
                "reason": "Disciplinary Reasons",
                "since": "2026-12-13"
            },
            {
                "player": "J. Martinez",
                "photo": "https://media.api-sports.io/football/players/46988.png",
                "reason": "Thigh Injury",
                "since": "2026-12-05"
            },
            {
                "player": "C. Augusto",
                "photo": "https://media.api-sports.io/football/players/10238.png",
                "reason": "Calf Injury",
                "since": "2026-12-18"
            },
            {
                "player": "A. Diouf",
                "photo": "https://media.api-sports.io/football/players/270509.png",
                "reason": "Muscle Injury",
                "since": "2026-12-18"
            },
            {
                "player": "F. Dimarco",
                "photo": "https://media.api-sports.io/football/players/31010.png",
                "reason": "Thigh Injury",
                "since": "2027-01-03"
            }
        ],
        "monza": [
            {
                "player": "E. Akinsanmiro",
                "photo": "https://media.api-sports.io/football/players/408635.png",
                "reason": "Leg Injury",
                "since": "2027-01-02"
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
                "reason": "Injury",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "L. Lucchesi",
                "photo": "https://media.api-sports.io/football/players/342018.png",
                "reason": "Knee Injury",
                "since": "2026-12-14"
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
            },
            {
                "player": "S. Birindelli",
                "photo": "https://media.api-sports.io/football/players/30708.png",
                "reason": "Broken Foot",
                "since": "2027-01-02"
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
                "since": "2026-12-20"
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
                "player": "M. Sverko",
                "photo": "https://media.api-sports.io/football/players/26095.png",
                "reason": "Hip Injury",
                "since": "2027-01-02"
            },
            {
                "player": "T. Correia",
                "photo": "https://media.api-sports.io/football/players/1482.png",
                "reason": "Thigh Injury",
                "since": "2026-11-27"
            },
            {
                "player": "Juan Jesus",
                "photo": "https://media.api-sports.io/football/players/774.png",
                "reason": "Yellow Cards",
                "since": "2027-01-02"
            },
            {
                "player": "S. Sohm",
                "photo": "https://media.api-sports.io/football/players/1014.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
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
                "since": "2027-01-03"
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
                "reason": "Back Injury",
                "since": "2027-01-03"
            },
            {
                "player": "T. Oliveira",
                "photo": "https://media.api-sports.io/football/players/455316.png",
                "reason": "Injury",
                "since": "2026-12-05"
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
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "K. Gaspar",
                "photo": "https://media.api-sports.io/football/players/291589.png",
                "reason": "Yellow Cards",
                "since": "2026-12-12"
            },
            {
                "player": "M. Kaba",
                "photo": "https://media.api-sports.io/football/players/197779.png",
                "reason": "Thigh Injury",
                "since": "2026-12-05"
            },
            {
                "player": "D. Veiga",
                "photo": "https://media.api-sports.io/football/players/161702.png",
                "reason": "Yellow Cards",
                "since": "2026-12-05"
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
                "reason": "Knee Injury - ACL",
                "since": "2027-01-02"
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
                "since": "2026-12-06"
            },
            {
                "player": "L. Ostigard",
                "photo": "https://media.api-sports.io/football/players/18967.png",
                "reason": "Illness",
                "since": "2026-12-14"
            },
            {
                "player": "J. Nuredini",
                "photo": "https://media.api-sports.io/football/players/592741.png",
                "reason": "Surgery",
                "since": "2027-01-02"
            },
            {
                "player": "Junior Messias",
                "photo": "https://media.api-sports.io/football/players/56396.png",
                "reason": "Calf Injury",
                "since": "2027-01-02"
            }
        ],
        "parma": [
            {
                "player": "S. Britschgi",
                "photo": "https://media.api-sports.io/football/players/499380.png",
                "reason": "Inactive",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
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
                "reason": "Thigh Injury",
                "since": "2027-01-03"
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
            },
            {
                "player": "Diego Carlos",
                "photo": "https://media.api-sports.io/football/players/21090.png",
                "reason": "Muscle Injury",
                "since": "2027-01-03"
            },
            {
                "player": "G. Fabbian",
                "photo": "https://media.api-sports.io/football/players/322630.png",
                "reason": "Red Card",
                "since": "2026-12-19"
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
                "player": "K. Carlos",
                "photo": "https://media.api-sports.io/football/players/188319.png",
                "reason": "Thigh Injury",
                "since": "2027-01-02"
            },
            {
                "player": "Y. Mina",
                "photo": "https://media.api-sports.io/football/players/2484.png",
                "reason": "Calf Injury",
                "since": "2027-01-02"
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
                "reason": "Inactive",
                "since": "2027-01-02"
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
                "reason": "Knee Injury - ACL",
                "since": "2027-01-02"
            },
            {
                "player": "H. Winks",
                "photo": "https://media.api-sports.io/football/players/182.png",
                "reason": "Back Injury",
                "since": "2026-11-21"
            },
            {
                "player": "J. Liteta",
                "photo": "https://media.api-sports.io/football/players/417892.png",
                "reason": "Knee Injury",
                "since": "2027-01-02"
            },
            {
                "player": "R. Kofler",
                "photo": "https://media.api-sports.io/football/players/377118.png",
                "reason": "Knee Injury",
                "since": "2027-01-02"
            },
            {
                "player": "A. Deiola",
                "photo": "https://media.api-sports.io/football/players/30561.png",
                "reason": "Yellow Cards",
                "since": "2026-12-12"
            },
            {
                "player": "P. Mendy",
                "photo": "https://media.api-sports.io/football/players/626704.png",
                "reason": "Red Card",
                "since": "2026-12-20"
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
                "since": "2027-01-02"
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
                "reason": "Inactive",
                "since": "2027-01-02"
            },
            {
                "player": "A. Cacciamani",
                "photo": "https://media.api-sports.io/football/players/471040.png",
                "reason": "Thigh Injury",
                "since": "2026-12-13"
            },
            {
                "player": "R. Mandragora",
                "photo": "https://media.api-sports.io/football/players/30810.png",
                "reason": "Thigh Injury",
                "since": "2027-01-02"
            },
            {
                "player": "R. Belghali",
                "photo": "https://media.api-sports.io/football/players/303362.png",
                "reason": "Shoulder Injury",
                "since": "2027-01-02"
            },
            {
                "player": "A. Ismajli",
                "photo": "https://media.api-sports.io/football/players/14329.png",
                "reason": "Thigh Injury",
                "since": "2027-01-02"
            },
            {
                "player": "P. Comuzzo",
                "photo": "https://media.api-sports.io/football/players/396637.png",
                "reason": "Red Card",
                "since": "2026-12-20"
            },
            {
                "player": "D. Zapata",
                "photo": "https://media.api-sports.io/football/players/2495.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "A. Saelemaekers",
                "photo": "https://media.api-sports.io/football/players/1417.png",
                "reason": "Ankle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "S. Chukwueze",
                "photo": "https://media.api-sports.io/football/players/1696.png",
                "reason": "Hip Injury",
                "since": "2027-01-02"
            },
            {
                "player": "M. Gila",
                "photo": "https://media.api-sports.io/football/players/162952.png",
                "reason": "Knee Injury",
                "since": "2027-01-02"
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
                "reason": "Thigh Injury",
                "since": "2027-01-02"
            },
            {
                "player": "R. Loftus-Cheek",
                "photo": "https://media.api-sports.io/football/players/2292.png",
                "reason": "Thigh Injury",
                "since": "2026-12-13"
            },
            {
                "player": "D. Bartesaghi",
                "photo": "https://media.api-sports.io/football/players/374359.png",
                "reason": "Leg Injury",
                "since": "2026-12-06"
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
                "since": "2027-01-02"
            },
            {
                "player": "P. Estupinan",
                "photo": "https://media.api-sports.io/football/players/46731.png",
                "reason": "Knee Injury",
                "since": "2026-12-19"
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
                "since": "2026-12-19"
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
                "since": "2026-12-19"
            },
            {
                "player": "M. Esteve",
                "photo": "https://media.api-sports.io/football/players/179400.png",
                "reason": "Face Injury",
                "since": "2026-12-12"
            },
            {
                "player": "C. Lukeba",
                "photo": "https://media.api-sports.io/football/players/162761.png",
                "reason": "Muscle Injury",
                "since": "2026-12-12"
            },
            {
                "player": "N. Seiwald",
                "photo": "https://media.api-sports.io/football/players/7328.png",
                "reason": "Calf Injury",
                "since": "2026-12-19"
            }
        ],
        "atalanta": [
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
                "since": "2027-01-03"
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
                "reason": "Muscle Injury",
                "since": "2026-12-20"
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
                "since": "2027-01-03"
            }
        ],
        "sassuolo": [
            {
                "player": "D. Berardi",
                "photo": "https://media.api-sports.io/football/players/30537.png",
                "reason": "Yellow Cards",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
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
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "S. Turati",
                "photo": "https://media.api-sports.io/football/players/30519.png",
                "reason": "Head Injury",
                "since": "2026-12-12"
            },
            {
                "player": "K. Bowie",
                "photo": "https://media.api-sports.io/football/players/126690.png",
                "reason": "Red Card",
                "since": "2026-12-12"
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
                "since": "2026-12-04"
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
                "reason": "Chest Injury",
                "since": "2026-12-20"
            },
            {
                "player": "A. Dovbyk",
                "photo": "https://media.api-sports.io/football/players/15811.png",
                "reason": "Muscle Injury",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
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
                "since": "2027-01-03"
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
            },
            {
                "player": "U. Happonen",
                "photo": "https://media.api-sports.io/football/players/416518.png",
                "reason": "Injury",
                "since": "2026-12-12"
            },
            {
                "player": "M. Vitik",
                "photo": "https://media.api-sports.io/football/players/287564.png",
                "reason": "Knee Injury",
                "since": "2026-12-12"
            },
            {
                "player": "R. Alhassane",
                "photo": "https://media.api-sports.io/football/players/295223.png",
                "reason": "Illness",
                "since": "2027-01-03"
            },
            {
                "player": "L. Ferguson",
                "photo": "https://media.api-sports.io/football/players/44814.png",
                "reason": "Thigh Injury",
                "since": "2027-01-03"
            },
            {
                "player": "T. Pobega",
                "photo": "https://media.api-sports.io/football/players/31273.png",
                "reason": "Yellow Cards",
                "since": "2026-12-20"
            },
            {
                "player": "T. Gillier",
                "photo": "https://media.api-sports.io/football/players/311291.png",
                "reason": "Upper-Body Injury",
                "since": "2027-01-03"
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
                "reason": "Muscle Injury",
                "since": "2027-01-02"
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
                "since": "2026-12-06"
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
                "since": "2027-01-02"
            },
            {
                "player": "F. Dele-Bashiru",
                "photo": "https://media.api-sports.io/football/players/144740.png",
                "reason": "Red Card",
                "since": "2026-12-13"
            },
            {
                "player": "D. Doekhi",
                "photo": "https://media.api-sports.io/football/players/37117.png",
                "reason": "Calf Injury",
                "since": "2027-01-02"
            },
            {
                "player": "M. Cancellieri",
                "photo": "https://media.api-sports.io/football/players/286474.png",
                "reason": "Leg Injury",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "N. Tavares",
                "photo": "https://media.api-sports.io/football/players/41577.png",
                "reason": "Muscle Injury",
                "since": "2026-12-06"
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
                "since": "2026-12-06"
            },
            {
                "player": "A. Pedraza",
                "photo": "https://media.api-sports.io/football/players/1702.png",
                "reason": "Muscle Injury",
                "since": "2026-12-18"
            },
            {
                "player": "A. Przyborek",
                "photo": "https://media.api-sports.io/football/players/405241.png",
                "reason": "Inactive",
                "since": "2027-01-02"
            }
        ],
        "as-roma": [
            {
                "player": "L. Pellegrini",
                "photo": "https://media.api-sports.io/football/players/782.png",
                "reason": "Thigh Injury",
                "since": "2026-12-19"
            },
            {
                "player": "D. Rensch",
                "photo": "https://media.api-sports.io/football/players/162452.png",
                "reason": "Muscle Injury",
                "since": "2026-12-13"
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
                "since": "2026-12-13"
            },
            {
                "player": "G. Mancini",
                "photo": "https://media.api-sports.io/football/players/30425.png",
                "reason": "Ankle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "Wesley Franca",
                "photo": "https://media.api-sports.io/football/players/349001.png",
                "reason": "Groin Injury",
                "since": "2026-12-19"
            },
            {
                "player": "N. Molina",
                "photo": "https://media.api-sports.io/football/players/6503.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "M. Hermoso",
                "photo": "https://media.api-sports.io/football/players/2669.png",
                "reason": "Leg Injury",
                "since": "2027-01-02"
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
                "since": "2026-12-11"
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
            },
            {
                "player": "G. Kvernadze",
                "photo": "https://media.api-sports.io/football/players/311251.png",
                "reason": "Calf Injury",
                "since": "2026-12-05"
            },
            {
                "player": "O. Fayed",
                "photo": "https://media.api-sports.io/football/players/381812.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "I. Monterisi",
                "photo": "https://media.api-sports.io/football/players/180586.png",
                "reason": "Back Injury",
                "since": "2027-01-02"
            },
            {
                "player": "A. Oyono",
                "photo": "https://media.api-sports.io/football/players/191417.png",
                "reason": "Ankle Injury",
                "since": "2027-01-02"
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
                "reason": "Thigh Injury",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "Alisson Santos",
                "photo": "https://media.api-sports.io/football/players/310943.png",
                "reason": "Muscle Injury",
                "since": "2026-12-05"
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
                "since": "2027-01-03"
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
                "reason": "Muscle Injury",
                "since": "2027-01-03"
            },
            {
                "player": "David Neres",
                "photo": "https://media.api-sports.io/football/players/552.png",
                "reason": "Muscle Injury",
                "since": "2026-12-13"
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
                "since": "2026-12-05"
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
                "reason": "Ankle Injury",
                "since": "2027-01-03"
            },
            {
                "player": "S. Beukema",
                "photo": "https://media.api-sports.io/football/players/37604.png",
                "reason": "Thigh Injury",
                "since": "2027-01-03"
            },
            {
                "player": "L. Lucca",
                "photo": "https://media.api-sports.io/football/players/199089.png",
                "reason": "Inactive",
                "since": "2026-12-20"
            },
            {
                "player": "A. Rrahmani",
                "photo": "https://media.api-sports.io/football/players/1314.png",
                "reason": "Inactive",
                "since": "2027-01-03"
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
                "reason": "Knee Injury - ACL",
                "since": "2027-01-02"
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
                "since": "2026-12-20"
            },
            {
                "player": "Viery",
                "photo": "https://media.api-sports.io/football/players/424277.png",
                "reason": "Thigh Injury",
                "since": "2026-12-07"
            },
            {
                "player": "V. Valdepenas",
                "photo": "https://media.api-sports.io/football/players/490779.png",
                "reason": "Thigh Injury",
                "since": "2027-01-02"
            },
            {
                "player": "A. Njie",
                "photo": "https://media.api-sports.io/football/players/383006.png",
                "reason": "Groin Injury",
                "since": "2026-12-20"
            },
            {
                "player": "C. Inao Oulai",
                "photo": "https://media.api-sports.io/football/players/474591.png",
                "reason": "Red Card",
                "since": "2027-01-02"
            },
            {
                "player": "P. Goncalves",
                "photo": "https://media.api-sports.io/football/players/18748.png",
                "reason": "Ankle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "Joao Mario",
                "photo": "https://media.api-sports.io/football/players/41734.png",
                "reason": "Injury",
                "since": "2027-01-02"
            }
        ],
        "1-fc-koln": [
            {
                "player": "T. Hubers",
                "photo": "https://media.api-sports.io/football/players/90641.png",
                "reason": "Knee Injury",
                "since": "2026-12-19"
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
                "since": "2026-12-19"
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
                "since": "2026-12-19"
            },
            {
                "player": "E. Skhiri",
                "photo": "https://media.api-sports.io/football/players/21587.png",
                "reason": "Ankle Injury",
                "since": "2026-12-19"
            },
            {
                "player": "R. van den Berg",
                "photo": "https://media.api-sports.io/football/players/287916.png",
                "reason": "Muscle Injury",
                "since": "2026-12-19"
            },
            {
                "player": "I. Rondic",
                "photo": "https://media.api-sports.io/football/players/80497.png",
                "reason": "Muscle Injury",
                "since": "2026-12-19"
            },
            {
                "player": "L. Lochoshvili",
                "photo": "https://media.api-sports.io/football/players/61224.png",
                "reason": "Head Injury",
                "since": "2026-11-28"
            },
            {
                "player": "J. Schmied",
                "photo": "https://media.api-sports.io/football/players/48765.png",
                "reason": "Muscle Injury",
                "since": "2026-12-19"
            },
            {
                "player": "M. Schwabe",
                "photo": "https://media.api-sports.io/football/players/15871.png",
                "reason": "Back Injury",
                "since": "2026-12-19"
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
                "reason": "Muscle Injury",
                "since": "2026-12-20"
            },
            {
                "player": "A. Hajdari",
                "photo": "https://media.api-sports.io/football/players/278453.png",
                "reason": "Foot Injury",
                "since": "2026-12-20"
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
                "since": "2026-12-20"
            },
            {
                "player": "V. Gendrey",
                "photo": "https://media.api-sports.io/football/players/127631.png",
                "reason": "Ankle Injury",
                "since": "2026-12-20"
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
                "since": "2026-12-05"
            },
            {
                "player": "W. Burger",
                "photo": "https://media.api-sports.io/football/players/37153.png",
                "reason": "Yellow Cards",
                "since": "2026-12-20"
            },
            {
                "player": "O. Kabak",
                "photo": "https://media.api-sports.io/football/players/26300.png",
                "reason": "Red Card",
                "since": "2026-12-20"
            },
            {
                "player": "M. Rots",
                "photo": "https://media.api-sports.io/football/players/408853.png",
                "reason": "Red Card",
                "since": "2026-12-05"
            },
            {
                "player": "A. Kramaric",
                "photo": "https://media.api-sports.io/football/players/726.png",
                "reason": "Injury",
                "since": "2026-12-13"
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
                "since": "2026-12-13"
            },
            {
                "player": "D. Kohr",
                "photo": "https://media.api-sports.io/football/players/979.png",
                "reason": "Illness",
                "since": "2026-12-19"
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
            },
            {
                "player": "K. Potulski",
                "photo": "https://media.api-sports.io/football/players/442546.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-19"
            },
            {
                "player": "A. Caci",
                "photo": "https://media.api-sports.io/football/players/22244.png",
                "reason": "Illness",
                "since": "2026-12-19"
            },
            {
                "player": "K. Sano",
                "photo": "https://media.api-sports.io/football/players/33889.png",
                "reason": "Eye Injury",
                "since": "2026-12-19"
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
                "since": "2026-12-12"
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
            },
            {
                "player": "L. Curda",
                "photo": "https://media.api-sports.io/football/players/163078.png",
                "reason": "Hip Injury",
                "since": "2026-12-19"
            },
            {
                "player": "M. Hansen",
                "photo": "https://media.api-sports.io/football/players/334331.png",
                "reason": "Concussion",
                "since": "2026-12-19"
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
                "reason": "Muscle Injury",
                "since": "2026-12-20"
            },
            {
                "player": "E. Leopold",
                "photo": "https://media.api-sports.io/football/players/178250.png",
                "reason": "Knee Injury - ACL",
                "since": "2026-12-20"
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
                "reason": "Injury",
                "since": "2026-12-05"
            },
            {
                "player": "J. Leszczynski",
                "photo": "https://media.api-sports.io/football/players/462217.png",
                "reason": "Knee Injury",
                "since": "2026-12-12"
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
                "since": "2026-12-20"
            },
            {
                "player": "R. Hack",
                "photo": "https://media.api-sports.io/football/players/725.png",
                "reason": "Muscle Injury",
                "since": "2026-12-05"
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
                "since": "2026-12-20"
            },
            {
                "player": "S. Nsoki",
                "photo": "https://media.api-sports.io/football/players/270.png",
                "reason": "Muscle Injury",
                "since": "2026-12-20"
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
                "since": "2026-12-20"
            },
            {
                "player": "R. Skov",
                "photo": "https://media.api-sports.io/football/players/1298.png",
                "reason": "Injury",
                "since": "2026-12-20"
            },
            {
                "player": "F. Uduokhai",
                "photo": "https://media.api-sports.io/football/players/25406.png",
                "reason": "Muscle Injury",
                "since": "2026-12-20"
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
                "since": "2026-12-20"
            },
            {
                "player": "Z. Van Den Bosch",
                "photo": "https://media.api-sports.io/football/players/303679.png",
                "reason": "Yellow Cards",
                "since": "2026-11-28"
            },
            {
                "player": "D. Kohn",
                "photo": "https://media.api-sports.io/football/players/128853.png",
                "reason": "Red Card",
                "since": "2026-12-20"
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
                "reason": "Ankle Injury",
                "since": "2026-12-05"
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
                "since": "2026-12-05"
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
            },
            {
                "player": "O. Hojlund",
                "photo": "https://media.api-sports.io/football/players/339874.png",
                "reason": "Knee Injury",
                "since": "2026-12-12"
            },
            {
                "player": "R. Koch",
                "photo": "https://media.api-sports.io/football/players/26238.png",
                "reason": "Muscle Injury",
                "since": "2026-12-19"
            },
            {
                "player": "N. Atubolu",
                "photo": "https://media.api-sports.io/football/players/178768.png",
                "reason": "Illness",
                "since": "2026-12-19"
            },
            {
                "player": "M. Gotze",
                "photo": "https://media.api-sports.io/football/players/16.png",
                "reason": "Illness",
                "since": "2026-12-19"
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
                "since": "2026-12-04"
            },
            {
                "player": "J. Musiala",
                "photo": "https://media.api-sports.io/football/players/181812.png",
                "reason": "Muscle Injury",
                "since": "2026-12-18"
            },
            {
                "player": "M. Neuer",
                "photo": "https://media.api-sports.io/football/players/497.png",
                "reason": "Foot Injury",
                "since": "2026-12-18"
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
                "reason": "Red Card",
                "since": "2026-12-18"
            },
            {
                "player": "A. Pavlovic",
                "photo": "https://media.api-sports.io/football/players/328033.png",
                "reason": "Injury",
                "since": "2026-12-18"
            },
            {
                "player": "A. Davies",
                "photo": "https://media.api-sports.io/football/players/509.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-04"
            },
            {
                "player": "I. Saibari",
                "photo": "https://media.api-sports.io/football/players/161897.png",
                "reason": "Ankle Injury",
                "since": "2026-12-18"
            },
            {
                "player": "H. Kane",
                "photo": "https://media.api-sports.io/football/players/184.png",
                "reason": "Ankle Injury",
                "since": "2026-12-18"
            },
            {
                "player": "M. Olise",
                "photo": "https://media.api-sports.io/football/players/19617.png",
                "reason": "Foot Injury",
                "since": "2026-12-13"
            },
            {
                "player": "K. Laimer",
                "photo": "https://media.api-sports.io/football/players/1157.png",
                "reason": "Ankle Injury",
                "since": "2026-12-18"
            },
            {
                "player": "J. Urbig",
                "photo": "https://media.api-sports.io/football/players/203376.png",
                "reason": "Head Injury",
                "since": "2026-12-13"
            },
            {
                "player": "D. Upamecano",
                "photo": "https://media.api-sports.io/football/players/1149.png",
                "reason": "Knee Injury",
                "since": "2026-12-04"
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
            },
            {
                "player": "J. Chabot",
                "photo": "https://media.api-sports.io/football/players/38112.png",
                "reason": "Thigh Injury",
                "since": "2026-12-20"
            },
            {
                "player": "Y. Spalt",
                "photo": "https://media.api-sports.io/football/players/535120.png",
                "reason": "Hip Injury",
                "since": "2026-12-20"
            },
            {
                "player": "F. Jeltsch",
                "photo": "https://media.api-sports.io/football/players/394734.png",
                "reason": "Muscle Injury",
                "since": "2026-12-06"
            },
            {
                "player": "R. Hendriks",
                "photo": "https://media.api-sports.io/football/players/135883.png",
                "reason": "Foot Injury",
                "since": "2026-12-20"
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
                "since": "2026-12-19"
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
                "since": "2026-12-06"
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
                "since": "2026-12-19"
            },
            {
                "player": "M. Terrier",
                "photo": "https://media.api-sports.io/football/players/663.png",
                "reason": "Muscle Injury",
                "since": "2026-12-13"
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
            },
            {
                "player": "R. Andrich",
                "photo": "https://media.api-sports.io/football/players/24903.png",
                "reason": "Calf Injury",
                "since": "2026-12-19"
            },
            {
                "player": "F. Medina",
                "photo": "https://media.api-sports.io/football/players/6231.png",
                "reason": "Red Card",
                "since": "2026-12-13"
            },
            {
                "player": "P. Schick",
                "photo": "https://media.api-sports.io/football/players/794.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-13"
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
            },
            {
                "player": "D. Scherhant",
                "photo": "https://media.api-sports.io/football/players/286710.png",
                "reason": "Toe Injury",
                "since": "2026-12-20"
            },
            {
                "player": "I. Matanovic",
                "photo": "https://media.api-sports.io/football/players/202696.png",
                "reason": "Foot Injury",
                "since": "2026-12-20"
            }
        ],
        "werder-bremen": [
            {
                "player": "F. Agu",
                "photo": "https://media.api-sports.io/football/players/26319.png",
                "reason": "Calf Injury",
                "since": "2026-12-13"
            },
            {
                "player": "K. Topp",
                "photo": "https://media.api-sports.io/football/players/334334.png",
                "reason": "Knee Injury - ACL",
                "since": "2026-12-18"
            },
            {
                "player": "M. Weiser",
                "photo": "https://media.api-sports.io/football/players/973.png",
                "reason": "Muscle Injury",
                "since": "2026-12-18"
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
                "since": "2026-12-05"
            },
            {
                "player": "J. Stage",
                "photo": "https://media.api-sports.io/football/players/15592.png",
                "reason": "Muscle Injury",
                "since": "2026-12-18"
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
                "since": "2026-12-18"
            },
            {
                "player": "S. Alvero",
                "photo": "https://media.api-sports.io/football/players/193720.png",
                "reason": "Illness",
                "since": "2026-12-18"
            },
            {
                "player": "S. Musah",
                "photo": "https://media.api-sports.io/football/players/432519.png",
                "reason": "Muscle Injury",
                "since": "2026-12-18"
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
                "reason": "Illness",
                "since": "2026-12-05"
            },
            {
                "player": "M. Grull",
                "photo": "https://media.api-sports.io/football/players/7073.png",
                "reason": "Calf Injury",
                "since": "2026-11-27"
            },
            {
                "player": "O. Deman",
                "photo": "https://media.api-sports.io/football/players/8673.png",
                "reason": "Foot Injury",
                "since": "2026-12-18"
            },
            {
                "player": "M. Friedl",
                "photo": "https://media.api-sports.io/football/players/25314.png",
                "reason": "Red Card",
                "since": "2026-12-18"
            },
            {
                "player": "K. Quetant",
                "photo": "https://media.api-sports.io/football/players/584356.png",
                "reason": "Illness",
                "since": "2026-12-18"
            },
            {
                "player": "Y. Regeer",
                "photo": "https://media.api-sports.io/football/players/161883.png",
                "reason": "Concussion",
                "since": "2026-12-18"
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
                "since": "2026-12-19"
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
                "since": "2026-12-19"
            },
            {
                "player": "G. Konstantelias",
                "photo": "https://media.api-sports.io/football/players/162410.png",
                "reason": "Knee Injury - ACL",
                "since": "2026-12-19"
            },
            {
                "player": "J. Lerma",
                "photo": "https://media.api-sports.io/football/players/465666.png",
                "reason": "Muscle Injury",
                "since": "2026-12-12"
            },
            {
                "player": "K. Karetsas",
                "photo": "https://media.api-sports.io/football/players/404891.png",
                "reason": "Ankle Injury",
                "since": "2026-12-12"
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
            },
            {
                "player": "W. Anton",
                "photo": "https://media.api-sports.io/football/players/25368.png",
                "reason": "Illness",
                "since": "2026-12-12"
            },
            {
                "player": "G. Kobel",
                "photo": "https://media.api-sports.io/football/players/25282.png",
                "reason": "Knee Injury",
                "since": "2026-12-19"
            },
            {
                "player": "L. Reggiani",
                "photo": "https://media.api-sports.io/football/players/568225.png",
                "reason": "Foot Injury",
                "since": "2026-12-19"
            },
            {
                "player": "M. Sabitzer",
                "photo": "https://media.api-sports.io/football/players/1159.png",
                "reason": "Calf Injury",
                "since": "2026-12-12"
            },
            {
                "player": "D. Svensson",
                "photo": "https://media.api-sports.io/football/players/198654.png",
                "reason": "Hip Injury",
                "since": "2026-12-19"
            },
            {
                "player": "E. dos Santos",
                "photo": "https://media.api-sports.io/football/players/494379.png",
                "reason": "Illness",
                "since": "2026-12-12"
            },
            {
                "player": "F. Nmecha",
                "photo": "https://media.api-sports.io/football/players/637.png",
                "reason": "Yellow Cards",
                "since": "2026-12-19"
            }
        ],
        "hamburger-sv": [
            {
                "player": "M. Muheim",
                "photo": "https://media.api-sports.io/football/players/48489.png",
                "reason": "Calf Injury",
                "since": "2026-12-19"
            },
            {
                "player": "W. Omari",
                "photo": "https://media.api-sports.io/football/players/162265.png",
                "reason": "Ankle Injury",
                "since": "2026-12-19"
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
                "reason": "Knee Injury - ACL",
                "since": "2026-12-19"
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
                "since": "2026-12-19"
            },
            {
                "player": "Y. Poulsen",
                "photo": "https://media.api-sports.io/football/players/1167.png",
                "reason": "Thigh Injury",
                "since": "2026-12-11"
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
            },
            {
                "player": "I. Pherai",
                "photo": "https://media.api-sports.io/football/players/161923.png",
                "reason": "Illness",
                "since": "2026-12-11"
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
                "since": "2026-12-19"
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
                "since": "2026-12-05"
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
                "reason": "Foot Injury",
                "since": "2026-12-12"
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
                "reason": "Tooth Injury",
                "since": "2026-12-19"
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
                "since": "2026-12-20"
            },
            {
                "player": "R. Schallenberg",
                "photo": "https://media.api-sports.io/football/players/88140.png",
                "reason": "Leg Injury",
                "since": "2026-12-11"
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
                "since": "2026-12-11"
            },
            {
                "player": "M. Wober",
                "photo": "https://media.api-sports.io/football/players/2048.png",
                "reason": "Muscle Injury",
                "since": "2026-12-20"
            },
            {
                "player": "T. Becker",
                "photo": "https://media.api-sports.io/football/players/90977.png",
                "reason": "Foot Injury",
                "since": "2026-12-06"
            },
            {
                "player": "J. Dina Ebimbe",
                "photo": "https://media.api-sports.io/football/players/90594.png",
                "reason": "Thigh Injury",
                "since": "2026-12-20"
            },
            {
                "player": "S. Tanaka",
                "photo": "https://media.api-sports.io/football/players/33142.png",
                "reason": "Illness",
                "since": "2026-12-11"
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
                "reason": "Illness",
                "since": "2026-12-05"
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
                "reason": "Personal Reasons",
                "since": "2026-12-12"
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
                "since": "2027-01-03"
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
                "reason": "Inactive",
                "since": "2027-01-03"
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
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
            },
            {
                "player": "A. Sima",
                "photo": "https://media.api-sports.io/football/players/277191.png",
                "reason": "Muscle Bruise",
                "since": "2026-11-08"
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
            },
            {
                "player": "J. Kadile",
                "photo": "https://media.api-sports.io/football/players/161620.png",
                "reason": "Inactive",
                "since": "2027-01-03"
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
                "since": "2027-01-02"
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
                "reason": "Red Card",
                "since": "2026-12-11"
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
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "L. Sy",
                "photo": "https://media.api-sports.io/football/players/193953.png",
                "reason": "Knee Injury",
                "since": "2027-01-02"
            },
            {
                "player": "K. Danois",
                "photo": "https://media.api-sports.io/football/players/323625.png",
                "reason": "Hip Injury",
                "since": "2027-01-02"
            },
            {
                "player": "R. Faivre",
                "photo": "https://media.api-sports.io/football/players/84082.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-11"
            },
            {
                "player": "S. Diomande",
                "photo": "https://media.api-sports.io/football/players/162466.png",
                "reason": "Hamstring Injury",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "Emerson",
                "photo": "https://media.api-sports.io/football/players/2284.png",
                "reason": "Knee Injury",
                "since": "2026-12-13"
            },
            {
                "player": "U. Garcia",
                "photo": "https://media.api-sports.io/football/players/943.png",
                "reason": "Groin Injury",
                "since": "2027-01-02"
            }
        ],
        "strasbourg": [
            {
                "player": "I. Doukoure",
                "photo": "https://media.api-sports.io/football/players/271542.png",
                "reason": "Ankle Injury",
                "since": "2027-01-03"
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
                "since": "2026-12-12"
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
                "since": "2026-12-12"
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
                "reason": "Knee Injury",
                "since": "2027-01-03"
            },
            {
                "player": "J. Mitchell",
                "photo": "https://media.api-sports.io/football/players/297583.png",
                "reason": "Injury",
                "since": "2026-12-05"
            },
            {
                "player": "G. Antwi",
                "photo": "https://media.api-sports.io/football/players/398000.png",
                "reason": "Muscle Injury",
                "since": "2027-01-03"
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
                "since": "2027-01-02"
            },
            {
                "player": "L. Abergel",
                "photo": "https://media.api-sports.io/football/players/20917.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-02"
            },
            {
                "player": "A. Mendy",
                "photo": "https://media.api-sports.io/football/players/313937.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-02"
            },
            {
                "player": "M. Abdelmonem",
                "photo": "https://media.api-sports.io/football/players/196343.png",
                "reason": "Muscle Injury",
                "since": "2026-11-21"
            },
            {
                "player": "S. Diop",
                "photo": "https://media.api-sports.io/football/players/107.png",
                "reason": "Ankle Injury",
                "since": "2026-12-12"
            }
        ],
        "lorient": [
            {
                "player": "M. Bamba",
                "photo": "https://media.api-sports.io/football/players/200873.png",
                "reason": "Injury",
                "since": "2026-12-05"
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
                "since": "2026-12-05"
            },
            {
                "player": "I. Balde",
                "photo": "https://media.api-sports.io/football/players/274278.png",
                "reason": "Heel Injury",
                "since": "2027-01-02"
            },
            {
                "player": "I. Toure",
                "photo": "https://media.api-sports.io/football/players/195893.png",
                "reason": "Groin Injury",
                "since": "2026-11-28"
            },
            {
                "player": "N. Adjei",
                "photo": "https://media.api-sports.io/football/players/214310.png",
                "reason": "Foot Injury",
                "since": "2026-12-13"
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
                "reason": "Knee Injury",
                "since": "2027-01-02"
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
                "since": "2026-12-04"
            },
            {
                "player": "G. Bakhouche Piernas",
                "photo": "https://media.api-sports.io/football/players/584362.png",
                "reason": "Inactive",
                "since": "2027-01-02"
            },
            {
                "player": "D. Odogu",
                "photo": "https://media.api-sports.io/football/players/394740.png",
                "reason": "Inactive",
                "since": "2027-01-02"
            },
            {
                "player": "S. Hidalgo",
                "photo": "https://media.api-sports.io/football/players/362741.png",
                "reason": "Injury",
                "since": "2027-01-02"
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
                "since": "2026-12-13"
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
                "reason": "Thigh Injury",
                "since": "2027-01-03"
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
                "player": "M. Ouedraogo",
                "photo": "https://media.api-sports.io/football/players/412049.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "L. Openda",
                "photo": "https://media.api-sports.io/football/players/86.png",
                "reason": "Leg Injury",
                "since": "2027-01-03"
            },
            {
                "player": "P. Sulc",
                "photo": "https://media.api-sports.io/football/players/66387.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
            },
            {
                "player": "C. Mata",
                "photo": "https://media.api-sports.io/football/players/68.png",
                "reason": "Muscle Injury",
                "since": "2027-01-03"
            },
            {
                "player": "M. Bidstrup",
                "photo": "https://media.api-sports.io/football/players/162189.png",
                "reason": "Foot Injury",
                "since": "2027-01-03"
            },
            {
                "player": "L. Diarra",
                "photo": "https://media.api-sports.io/football/players/392671.png",
                "reason": "Injury",
                "since": "2027-01-03"
            },
            {
                "player": "R. Descamps",
                "photo": "https://media.api-sports.io/football/players/20762.png",
                "reason": "Injury",
                "since": "2027-01-03"
            },
            {
                "player": "E. Nuamah",
                "photo": "https://media.api-sports.io/football/players/350856.png",
                "reason": "Ankle Injury",
                "since": "2027-01-03"
            }
        ],
        "estac-troyes": [
            {
                "player": "I. Boura",
                "photo": "https://media.api-sports.io/football/players/174596.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "P. Gozzi",
                "photo": "https://media.api-sports.io/football/players/859.png",
                "reason": "Hamstring Injury",
                "since": "2026-12-12"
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
                "reason": "Hip Injury",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "J. Le Douaron",
                "photo": "https://media.api-sports.io/football/players/85772.png",
                "reason": "Calf Injury",
                "since": "2027-01-02"
            },
            {
                "player": "R. Ripart",
                "photo": "https://media.api-sports.io/football/players/21451.png",
                "reason": "Injury",
                "since": "2026-12-12"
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
                "reason": "Shoulder Injury",
                "since": "2027-01-03"
            },
            {
                "player": "S. Chergui",
                "photo": "https://media.api-sports.io/football/players/20869.png",
                "reason": "Thigh Injury",
                "since": "2027-01-03"
            },
            {
                "player": "N. Sangui",
                "photo": "https://media.api-sports.io/football/players/389322.png",
                "reason": "Muscle Injury",
                "since": "2026-12-05"
            }
        ],
        "le-mans": [
            {
                "player": "H. Voyer",
                "photo": "https://media.api-sports.io/football/players/174605.png",
                "reason": "Foot Injury",
                "since": "2027-01-03"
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
                "reason": "Coach's Decision",
                "since": "2026-12-05"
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
                "reason": "Coach's Decision",
                "since": "2027-01-03"
            },
            {
                "player": "D. Sidibe",
                "photo": "https://media.api-sports.io/football/players/102.png",
                "reason": "Foot Injury",
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "B. Brahimi",
                "photo": "https://media.api-sports.io/football/players/19250.png",
                "reason": "Coach's Decision",
                "since": "2027-01-03"
            },
            {
                "player": "H. Diallo",
                "photo": "https://media.api-sports.io/football/players/20535.png",
                "reason": "Coach's Decision",
                "since": "2026-12-05"
            },
            {
                "player": "R. Torrente",
                "photo": "https://media.api-sports.io/football/players/290215.png",
                "reason": "Knee Injury",
                "since": "2027-01-03"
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
                "reason": "Muscle Injury",
                "since": "2027-01-02"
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
                "since": "2026-12-06"
            },
            {
                "player": "B. Chardonnet",
                "photo": "https://media.api-sports.io/football/players/20546.png",
                "reason": "Calf Injury",
                "since": "2026-11-27"
            },
            {
                "player": "P. Mboup",
                "photo": "https://media.api-sports.io/football/players/375990.png",
                "reason": "Red Card",
                "since": "2027-01-02"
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
                "reason": "Hip Injury",
                "since": "2027-01-02"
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
                "since": "2027-01-02"
            },
            {
                "player": "A. Bermont",
                "photo": "https://media.api-sports.io/football/players/402066.png",
                "reason": "Loan Agreement",
                "since": "2026-11-28"
            },
            {
                "player": "M. Gernigon",
                "photo": "https://media.api-sports.io/football/players/570586.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
            },
            {
                "player": "E. Biumla",
                "photo": "https://media.api-sports.io/football/players/385569.png",
                "reason": "Muscle Injury",
                "since": "2027-01-02"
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
                "since": "2027-01-03"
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
                "since": "2026-11-08"
            },
            {
                "player": "T. Santos",
                "photo": "https://media.api-sports.io/football/players/379329.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
            },
            {
                "player": "H. Igamane",
                "photo": "https://media.api-sports.io/football/players/306979.png",
                "reason": "Jumpers Knee",
                "since": "2027-05-29"
            },
            {
                "player": "N. Mukau",
                "photo": "https://media.api-sports.io/football/players/375598.png",
                "reason": "Red Card",
                "since": "2027-01-03"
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
                "reason": "Yellow Cards",
                "since": "2026-12-05"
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
                "since": "2027-01-03"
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
                "reason": "Groin Injury",
                "since": "2027-01-03"
            },
            {
                "player": "D. Mosengo",
                "photo": "https://media.api-sports.io/football/players/460805.png",
                "reason": "Ankle Injury",
                "since": "2026-12-12"
            },
            {
                "player": "E. Koffi",
                "photo": "https://media.api-sports.io/football/players/437349.png",
                "reason": "Red Card",
                "since": "2026-12-05"
            },
            {
                "player": "R. Fofana",
                "photo": "https://media.api-sports.io/football/players/443579.png",
                "reason": "Loan Agreement",
                "since": "2026-12-05"
            },
            {
                "player": "M. Samatta",
                "photo": "https://media.api-sports.io/football/players/1945.png",
                "reason": "Red Card",
                "since": "2026-12-12"
            },
            {
                "player": "S. Ebonog",
                "photo": "https://media.api-sports.io/football/players/364093.png",
                "reason": "Ankle Injury",
                "since": "2026-12-05"
            },
            {
                "player": "G. Gallon",
                "photo": "https://media.api-sports.io/football/players/20706.png",
                "reason": "Illness",
                "since": "2027-01-03"
            },
            {
                "player": "A. Touba",
                "photo": "https://media.api-sports.io/football/players/8777.png",
                "reason": "Abdominal Strain",
                "since": "2027-01-03"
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
                "since": "2026-12-05"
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
                "player": "S. Idumbo",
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
                "since": "2027-01-02"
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
                "since": "2026-12-13"
            },
            {
                "player": "P. Kohn",
                "photo": "https://media.api-sports.io/football/players/7313.png",
                "reason": "Muscle Injury",
                "since": "2026-11-29"
            },
            {
                "player": "Vanderson",
                "photo": "https://media.api-sports.io/football/players/291649.png",
                "reason": "Calf Injury",
                "since": "2026-12-13"
            }
        ],
        "rennes": [
            {
                "player": "M. Camara",
                "photo": "https://media.api-sports.io/football/players/24147.png",
                "reason": "Ankle Injury",
                "since": "2026-12-13"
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
                "reason": "Hip Injury",
                "since": "2027-01-02"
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
                "reason": "Groin Injury",
                "since": "2027-01-02"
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
            },
            {
                "player": "H. Do Marcolino",
                "photo": "https://media.api-sports.io/football/players/456765.png",
                "reason": "Ankle Injury",
                "since": "2027-01-02"
            }
        ],
        "paris-saint-germain": [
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
                "reason": "Red Card",
                "since": "2026-12-12"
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
                "since": "2027-01-03"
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
                "since": "2027-01-03"
            },
            {
                "player": "D. Doue",
                "photo": "https://media.api-sports.io/football/players/343027.png",
                "reason": "Knee Injury - ACL",
                "since": "2027-01-03"
            },
            {
                "player": "F. Ruiz",
                "photo": "https://media.api-sports.io/football/players/328.png",
                "reason": "Thigh Injury",
                "since": "2026-12-04"
            }
        ]
    },
    "history": {
        "2026-12-17": [
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-17",
                "time": "15:30",
                "home": "PSM Makassar",
                "away": "Garudayaksa",
                "stadium": "Stadion Mattoangin",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/2441.png",
                "awayLogo": "https://media.api-sports.io/football/teams/26645.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Double chance : PSM Makassar or draw",
                "comparison": {
                    "form": {
                        "home": 73,
                        "away": 27
                    },
                    "att": {
                        "home": 71,
                        "away": 29
                    },
                    "def": {
                        "home": 71,
                        "away": 29
                    },
                    "poisson": {
                        "home": 63,
                        "away": 37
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
                        "minute": "40",
                        "player": "L. Bulatovic",
                        "team": "home"
                    },
                    {
                        "minute": "51",
                        "player": "K. Tanaka",
                        "team": "home"
                    },
                    {
                        "minute": "79",
                        "player": "J. Jean",
                        "team": "away"
                    },
                    {
                        "minute": "87",
                        "player": "B. Rubio",
                        "team": "away"
                    },
                    {
                        "minute": "90+3",
                        "player": "C. Iury",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "59",
                        "player": "H. Hehanusa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "S. Aguero",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "P. Ricardo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "A. Busnic",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-12-18": [
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "Monaco",
                "away": "Lincoln Red Imps FC",
                "stadium": "Stade Louis II",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 6,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/91.png",
                "awayLogo": "https://media.api-sports.io/football/teams/667.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Winner : Monaco",
                "comparison": {
                    "form": {
                        "home": 81,
                        "away": 19
                    },
                    "att": {
                        "home": 75,
                        "away": 25
                    },
                    "def": {
                        "home": 71,
                        "away": 29
                    },
                    "poisson": {
                        "home": 85,
                        "away": 15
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
                        "player": "Edan Diop",
                        "team": "home"
                    },
                    {
                        "minute": "27",
                        "player": "Folarin Balogun",
                        "team": "home"
                    },
                    {
                        "minute": "35",
                        "player": "Matthis Abline",
                        "team": "home"
                    },
                    {
                        "minute": "41",
                        "player": "Mathys Detourbet",
                        "team": "home"
                    },
                    {
                        "minute": "45+2",
                        "player": "Jordan Teze",
                        "team": "home"
                    },
                    {
                        "minute": "86",
                        "player": "Stanis Idumbo",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "53",
                        "player": "José Manuel Martínez Oliver",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "61",
                        "player": "Mandi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "61",
                        "player": "Mathys Detourbet",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Christian Rutjens",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "Ajax",
                "away": "Getafe",
                "stadium": "Johan Cruijff Arena",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/194.png",
                "awayLogo": "https://media.api-sports.io/football/teams/546.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Ajax",
                "comparison": {
                    "form": {
                        "home": 69,
                        "away": 31
                    },
                    "att": {
                        "home": 65,
                        "away": 35
                    },
                    "def": {
                        "home": 64,
                        "away": 36
                    },
                    "poisson": {
                        "home": 85,
                        "away": 15
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 40,
                        "away": 60
                    }
                },
                "goals": [
                    {
                        "minute": "21",
                        "player": "A. Bouwman",
                        "team": "home"
                    },
                    {
                        "minute": "83",
                        "player": "A. Risco",
                        "team": "away"
                    },
                    {
                        "minute": "87",
                        "player": "Z. Romero",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "4",
                        "player": "Sebastián Boselli",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "5",
                        "player": "Tolu Arokodare",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "25",
                        "player": "Mario Martín",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "28",
                        "player": "Abdel Abqar",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Zaid Romero",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Lucas Rosa",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Enes Ünal",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "SC Braga",
                "away": "Egnatia Rrogozhinë",
                "stadium": "Estádio Municipal de Braga",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/217.png",
                "awayLogo": "https://media.api-sports.io/football/teams/3327.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : SC Braga or draw",
                "comparison": {
                    "form": {
                        "home": 47,
                        "away": 53
                    },
                    "att": {
                        "home": 46,
                        "away": 54
                    },
                    "def": {
                        "home": 60,
                        "away": 40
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
                        "minute": "9",
                        "player": "P. Victor",
                        "team": "home"
                    },
                    {
                        "minute": "32",
                        "player": "Travassos",
                        "team": "home"
                    },
                    {
                        "minute": "35",
                        "player": "D. Adjessa",
                        "team": "away"
                    },
                    {
                        "minute": "41",
                        "player": "I. Gruda",
                        "team": "away"
                    },
                    {
                        "minute": "54",
                        "player": "Gabriel Silva",
                        "team": "home"
                    },
                    {
                        "minute": "68",
                        "player": "R. Horta",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "27",
                        "player": "Gabriel Martínez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "42",
                        "player": "Diogo Travassos",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Fernando Medeiros",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Flinto Costa",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "FC Midtjylland",
                "away": "HNK Hajduk Split",
                "stadium": "MCH Arena",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/397.png",
                "awayLogo": "https://media.api-sports.io/football/teams/608.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : FC Midtjylland or draw",
                "comparison": {
                    "form": {
                        "home": 54,
                        "away": 46
                    },
                    "att": {
                        "home": 73,
                        "away": 27
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 22,
                        "away": 78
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
                        "minute": "11",
                        "player": "Friday Etim",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "12",
                        "player": "Dario Marešić",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "29",
                        "player": "Alberto del Moral",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Rasmus Kristensen",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "FC Nordsjaelland",
                "away": "KuPS",
                "stadium": "Right to Dream Park",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 5,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/398.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1165.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Winner : FC Nordsjaelland",
                "comparison": {
                    "form": {
                        "home": 89,
                        "away": 11
                    },
                    "att": {
                        "home": 83,
                        "away": 17
                    },
                    "def": {
                        "home": 61,
                        "away": 39
                    },
                    "poisson": {
                        "home": 96,
                        "away": 4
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
                        "minute": "37",
                        "player": "I. Adel",
                        "team": "home"
                    },
                    {
                        "minute": "44",
                        "player": "I. Adel",
                        "team": "home"
                    },
                    {
                        "minute": "55",
                        "player": "P. Amoako",
                        "team": "home"
                    },
                    {
                        "minute": "72",
                        "player": "H. Rasmussen",
                        "team": "home"
                    },
                    {
                        "minute": "76",
                        "player": "I. Adel",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "J. Luyeye-Lutumba",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "9",
                        "player": "Ibrahim Adel",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "32",
                        "player": "Kasim Adams",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "Twente",
                "away": "Kairat Almaty",
                "stadium": "De Grolsch Veste",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/415.png",
                "awayLogo": "https://media.api-sports.io/football/teams/664.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Double chance : Twente or draw",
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
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 79,
                        "away": 21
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
                        "minute": "12",
                        "player": "K. Kurowski",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "29",
                        "player": "Azamat Tuyakbayev",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "33",
                        "player": "Krzysztof Kurowski",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "39",
                        "player": "Aleksandr Mrynskiy",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "Ismail Bekbolat",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Younes Taha",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Robin Pröpper",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Edmilson",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "Atalanta",
                "away": "Mjallby AIF",
                "stadium": "New Balance Arena",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/499.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2240.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Atalanta or draw",
                "comparison": {
                    "form": {
                        "home": 59,
                        "away": 41
                    },
                    "att": {
                        "home": 72,
                        "away": 28
                    },
                    "def": {
                        "home": 30,
                        "away": 70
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
                        "minute": "7",
                        "player": "G. Scamacca",
                        "team": "home"
                    },
                    {
                        "minute": "24",
                        "player": "L. Samardzic",
                        "team": "home"
                    },
                    {
                        "minute": "43",
                        "player": "Ederson",
                        "team": "home"
                    },
                    {
                        "minute": "87",
                        "player": "G. Scamacca",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "35",
                        "player": "Jonathan Rowe",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Jesper Gustavsson",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "FK Crvena Zvezda",
                "away": "Trabzonspor",
                "stadium": "Rajko Mitić Stadion",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/598.png",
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
                        "home": 40,
                        "away": 60
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 36,
                        "away": 64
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
                        "minute": "43",
                        "player": "T. Jabol-Folcarelli",
                        "team": "away"
                    },
                    {
                        "minute": "64",
                        "player": "B. Dieng",
                        "team": "home"
                    },
                    {
                        "minute": "85",
                        "player": "T. Handel",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "26",
                        "player": "Wagner Pina",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "50",
                        "player": "Vladimir Lučić",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "FC Lugano",
                "away": "St. Truiden",
                "stadium": "AIL Arena",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/606.png",
                "awayLogo": "https://media.api-sports.io/football/teams/735.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or St. Truiden",
                "comparison": {
                    "form": {
                        "home": 43,
                        "away": 57
                    },
                    "att": {
                        "home": 60,
                        "away": 40
                    },
                    "def": {
                        "home": 13,
                        "away": 88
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
                        "minute": "23",
                        "player": "Antonios Papadopoulos",
                        "team": "home"
                    },
                    {
                        "minute": "28",
                        "player": "Leobrian Kokubo",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "50",
                        "player": "Robert-Jan Vanwesemael",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "51",
                        "player": "Mattia Zanotti",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Uran Bislimi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Lars Lukas Mai",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Nelson Ishiwatari",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Martim Marques",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "Renato Steffen",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "David von Ballmoos",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Joedrick Pupe",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "Panathinaikos",
                "away": "Brighton",
                "stadium": "Athens Olympic Stadium",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/617.png",
                "awayLogo": "https://media.api-sports.io/football/teams/51.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Brighton",
                "comparison": {
                    "form": {
                        "home": 45,
                        "away": 55
                    },
                    "att": {
                        "home": 52,
                        "away": 48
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
                        "minute": "32",
                        "player": "C. Kostoulas",
                        "team": "away"
                    },
                    {
                        "minute": "62",
                        "player": "F. Pellistri",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "55",
                        "player": "Imrân Louza",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Luka Vuskovic",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "72",
                        "player": "Giorgos Kyriakopoulos",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "Chema Andrés",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "Gent",
                "away": "Brann",
                "stadium": "Planet Group Arena",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/631.png",
                "awayLogo": "https://media.api-sports.io/football/teams/319.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Brann",
                "comparison": {
                    "form": {
                        "home": 44,
                        "away": 56
                    },
                    "att": {
                        "home": 36,
                        "away": 64
                    },
                    "def": {
                        "home": 58,
                        "away": 42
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
                        "player": "M. Sonko",
                        "team": "home"
                    },
                    {
                        "minute": "48",
                        "player": "I. Cisse",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "7",
                        "player": "Fredrik Knudsen",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+2",
                        "player": "Leo Cornic",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+6",
                        "player": "Mathias Delorge",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "50",
                        "player": "Aime Ntsama Omgba",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Noah Jean Holm",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "83",
                        "player": "Eggert Aron Gudmundsson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Tiago Araújo",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "Universitatea Craiova",
                "away": "FC Copenhagen",
                "stadium": "Stadionul Ion Oblemenco",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/632.png",
                "awayLogo": "https://media.api-sports.io/football/teams/400.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Universitatea Craiova or draw",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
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
                        "minute": "26",
                        "player": "T. Maseko",
                        "team": "away"
                    },
                    {
                        "minute": "50",
                        "player": "Robert",
                        "team": "away"
                    },
                    {
                        "minute": "71",
                        "player": "M. Elyounoussi",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "34",
                        "player": "Mohamed Elyounoussi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45",
                        "player": "Carlos Mora",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Thapelo Maseko",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Adrian Rus",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Tudor Băluță",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "CSKA Sofia",
                "away": "FC Thun",
                "stadium": "Balgarska Armiya Stadium",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/853.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1012.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : CSKA Sofia or draw",
                "comparison": {
                    "form": {
                        "home": 57,
                        "away": 43
                    },
                    "att": {
                        "home": 55,
                        "away": 45
                    },
                    "def": {
                        "home": 56,
                        "away": 44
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
                        "minute": "29",
                        "player": "D. Almeida",
                        "team": "home"
                    },
                    {
                        "minute": "54",
                        "player": "I. Pittas",
                        "team": "home"
                    },
                    {
                        "minute": "62",
                        "player": "T. Ouorou",
                        "team": "home"
                    },
                    {
                        "minute": "76",
                        "player": "D. Derbaci",
                        "team": "away"
                    },
                    {
                        "minute": "86",
                        "player": "J. Zwarts",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "5",
                        "player": "Stefano Sensi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "72",
                        "player": "Nicolas Bürgy",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Nassim Zoukit",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "FK Jablonec",
                "away": "FC Iberia 1999",
                "stadium": "Stadion Střelnice",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1122.png",
                "awayLogo": "https://media.api-sports.io/football/teams/3502.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : FK Jablonec or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
                    },
                    "att": {
                        "home": 63,
                        "away": 38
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
                        "minute": "81",
                        "player": "R. Sedlacek",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "15",
                        "player": "Amiran Dzagania",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "20",
                        "player": "Jemali Giorgi Jinjolava",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Garang Kuol",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "40",
                        "player": "Jemali Giorgi Jinjolava",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Jemali Giorgi Jinjolava",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "43",
                        "player": "Nelson Okeke",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Giorgi Makaridze",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Lucas Cafe",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Nikoloz Dadiani",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "Inter Club d'Escaldes",
                "away": "Aarhus",
                "stadium": "Estadi de la FAF",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/3342.png",
                "awayLogo": "https://media.api-sports.io/football/teams/406.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Aarhus",
                "comparison": {
                    "form": {
                        "home": 27,
                        "away": 73
                    },
                    "att": {
                        "home": 45,
                        "away": 55
                    },
                    "def": {
                        "home": 21,
                        "away": 79
                    },
                    "poisson": {
                        "home": 44,
                        "away": 56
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
                        "minute": "74",
                        "player": "Magnus Knudsen",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Kristian Arnstad",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "Borac Banja Luka",
                "away": "Riga",
                "stadium": "Gradski stadion Banja Luka",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 6,
                "homeLogo": "https://media.api-sports.io/football/teams/3364.png",
                "awayLogo": "https://media.api-sports.io/football/teams/10124.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Riga",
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
                        "home": 58,
                        "away": 42
                    },
                    "poisson": {
                        "home": 72,
                        "away": 28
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
                        "player": "O. Galo",
                        "team": "away"
                    },
                    {
                        "minute": "49",
                        "player": "M. Badamosi",
                        "team": "away"
                    },
                    {
                        "minute": "53",
                        "player": "Caio Ferreira",
                        "team": "away"
                    },
                    {
                        "minute": "60",
                        "player": "S. L. Robalo Pedro",
                        "team": "away"
                    },
                    {
                        "minute": "71",
                        "player": "M. Diop",
                        "team": "away"
                    },
                    {
                        "minute": "81",
                        "player": "A. Ankrah",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "4",
                        "player": "Andrés Salazar",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "10",
                        "player": "Branimir Cipetić",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "16",
                        "player": "Erik Riđan",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "38",
                        "player": "Samuel Pedro",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "Pafos",
                "away": "Heart Of Midlothian",
                "stadium": "Alphamega Stadium",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/3403.png",
                "awayLogo": "https://media.api-sports.io/football/teams/254.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 33,
                    "draw": 33,
                    "away": 33
                },
                "advice": "No predictions available",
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
                        "home": 50,
                        "away": 50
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
                        "minute": "7",
                        "player": "C. Braga",
                        "team": "away"
                    },
                    {
                        "minute": "86",
                        "player": "R. Mato",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "6",
                        "player": "Ken Sema",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "9",
                        "player": "Tomas Magnusson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "26",
                        "player": "Christian Borchgrevink",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "48",
                        "player": "Lelê",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "53",
                        "player": "João Correia",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "David Luiz",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Oisin McEntee",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "UEFA Europa Conference League",
                "date": "2026-12-18",
                "time": "03:00",
                "home": "Kauno Žalgiris",
                "away": "SC Freiburg",
                "stadium": "Darius and Girėnas Stadium",
                "round": "League Stage - 6",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/3872.png",
                "awayLogo": "https://media.api-sports.io/football/teams/160.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Double chance : draw or SC Freiburg",
                "comparison": {
                    "form": {
                        "home": 20,
                        "away": 80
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
                        "home": 37,
                        "away": 63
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
                        "player": "M. Ginter",
                        "team": "away"
                    },
                    {
                        "minute": "45",
                        "player": "V. Grifo",
                        "team": "away"
                    },
                    {
                        "minute": "90",
                        "player": "M. Rosenfelder",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "53",
                        "player": "Yuito Suzuki",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Renan Oliveira",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-18",
                "time": "15:30",
                "home": "PSS Sleman",
                "away": "Persijap",
                "stadium": "Maguwoharjo Stadium",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/3882.png",
                "awayLogo": "https://media.api-sports.io/football/teams/11132.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : PSS Sleman or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 100,
                        "away": 0
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 48,
                        "away": 52
                    },
                    "poisson": {
                        "home": 73,
                        "away": 27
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
                        "minute": "20",
                        "player": "Gustavo Tocantins",
                        "team": "home"
                    },
                    {
                        "minute": "47",
                        "player": "V. Kalezic",
                        "team": "away"
                    },
                    {
                        "minute": "56",
                        "player": "M. Bagayoko",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "39",
                        "player": "A. Umanailo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "41",
                        "player": "K. Gomes",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Cleberson",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "M. Drajad",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-18",
                "time": "15:30",
                "home": "Persik Kediri",
                "away": "Java United",
                "stadium": "Stadion Brawijaya",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/4241.png",
                "awayLogo": "https://media.api-sports.io/football/teams/22409.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Java United",
                "comparison": {
                    "form": {
                        "home": 47,
                        "away": 53
                    },
                    "att": {
                        "home": 65,
                        "away": 35
                    },
                    "def": {
                        "home": 29,
                        "away": 71
                    },
                    "poisson": {
                        "home": 45,
                        "away": 55
                    },
                    "h2h": {
                        "home": 36,
                        "away": 64
                    },
                    "goals": {
                        "home": 30,
                        "away": 70
                    }
                },
                "goals": [
                    {
                        "minute": "38",
                        "player": "S. Castel",
                        "team": "home"
                    },
                    {
                        "minute": "45+4",
                        "player": "E. Gomez",
                        "team": "home"
                    },
                    {
                        "minute": "75",
                        "player": "Ciro",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "11",
                        "player": "D. Pamungkas",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "26",
                        "player": "E. Barbosa",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "29",
                        "player": "Cleylton",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "55",
                        "player": "M. D. Asraf Huwaidi Syam",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "T. Setiawan",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Z. Fariz",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Y. Sayuri",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-18",
                "time": "19:00",
                "home": "Bali United",
                "away": "PSIM Yogyakarta",
                "stadium": "Kapten I Wayan Dipta Stadium",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/2448.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4235.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or PSIM Yogyakarta",
                "comparison": {
                    "form": {
                        "home": 29,
                        "away": 71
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
                        "home": 91,
                        "away": 9
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 40,
                        "away": 60
                    }
                },
                "goals": [
                    {
                        "minute": "6",
                        "player": "I. Jaya",
                        "team": "home"
                    },
                    {
                        "minute": "30",
                        "player": "R. Arjuna",
                        "team": "home"
                    },
                    {
                        "minute": "56",
                        "player": "T. Yachida",
                        "team": "home"
                    },
                    {
                        "minute": "72",
                        "player": "F. Ramos Mingo",
                        "team": "away"
                    },
                    {
                        "minute": "83",
                        "player": "A. Dalmau",
                        "team": "away"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-18",
                "time": "19:00",
                "home": "Persita",
                "away": "Persebaya Surabaya",
                "stadium": "Banten International Stadium",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/4244.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2446.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Persita or draw",
                "comparison": {
                    "form": {
                        "home": 91,
                        "away": 9
                    },
                    "att": {
                        "home": 85,
                        "away": 15
                    },
                    "def": {
                        "home": 56,
                        "away": 44
                    },
                    "poisson": {
                        "home": 71,
                        "away": 29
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
                        "minute": "45",
                        "player": "Luquinhas",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "15",
                        "player": "A. Nur Hardianto",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "62",
                        "player": "M. Jardel",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "K. Ari",
                        "team": "away",
                        "type": "red"
                    }
                ]
            }
        ],
        "2026-12-19": [
            {
                "league": "Super Lig",
                "date": "2026-12-19",
                "time": "00:00",
                "home": "Kasımpaşa",
                "away": "Fenerbahçe",
                "stadium": "Recep Tayyip Erdoğan Stadı",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1004.png",
                "awayLogo": "https://media.api-sports.io/football/teams/611.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Fenerbahçe",
                "comparison": {
                    "form": {
                        "home": 48,
                        "away": 52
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
                        "home": 38,
                        "away": 62
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 23,
                        "away": 77
                    }
                },
                "cards": [
                    {
                        "minute": "27",
                        "player": "Mason Greenwood",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "62",
                        "player": "Haris Hajradinović",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "68",
                        "player": "Adrian Benedyczak",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "72",
                        "player": "Thiemoko Diarra",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "88+2",
                        "player": "",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Ali Yavuz Kol",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Super Lig",
                "date": "2026-12-19",
                "time": "00:00",
                "home": "Amed",
                "away": "Göztepe",
                "stadium": "Diyarbakir Stadium",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/3579.png",
                "awayLogo": "https://media.api-sports.io/football/teams/994.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Amed or draw",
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
                        "home": 38,
                        "away": 62
                    },
                    "poisson": {
                        "home": 60,
                        "away": 40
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
                        "minute": "4",
                        "player": "G. Orban",
                        "team": "home"
                    },
                    {
                        "minute": "10",
                        "player": "D. Saba",
                        "team": "home"
                    },
                    {
                        "minute": "14",
                        "player": "G. Orban",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "65",
                        "player": "Richard Akonnor",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "72",
                        "player": "Alexis Antunes",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-12-19",
                "time": "00:30",
                "home": "Frosinone",
                "away": "Lazio",
                "stadium": "PSC Arena",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 6,
                "homeLogo": "https://media.api-sports.io/football/teams/512.png",
                "awayLogo": "https://media.api-sports.io/football/teams/487.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Lazio",
                "comparison": {
                    "form": {
                        "home": 39,
                        "away": 61
                    },
                    "att": {
                        "home": 52,
                        "away": 48
                    },
                    "def": {
                        "home": 29,
                        "away": 71
                    },
                    "poisson": {
                        "home": 36,
                        "away": 64
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 27,
                        "away": 73
                    }
                },
                "goals": [
                    {
                        "minute": "29",
                        "player": "F. Dele-Bashiru",
                        "team": "away"
                    },
                    {
                        "minute": "44",
                        "player": "G. Isaksen",
                        "team": "away"
                    },
                    {
                        "minute": "46",
                        "player": "N. Rovella",
                        "team": "away"
                    },
                    {
                        "minute": "55",
                        "player": "N. Rovella",
                        "team": "away"
                    },
                    {
                        "minute": "63",
                        "player": "M. Zaccagni",
                        "team": "away"
                    },
                    {
                        "minute": "64",
                        "player": "D. Frattesi",
                        "team": "away"
                    },
                    {
                        "minute": "82",
                        "player": "A. Raimondo",
                        "team": "home"
                    },
                    {
                        "minute": "86",
                        "player": "R. Schmid",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "8",
                        "player": "Tomas Bobcek",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "10",
                        "player": "Mattia Zaccagni",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "37",
                        "player": "Romano Floriani Mussolini",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "57",
                        "player": "Manuel Lazzari",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Giorgio Cittadini",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-12-19",
                "time": "02:00",
                "home": "Telstar",
                "away": "Willem II",
                "stadium": "Sportpark Schoonenberg",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/427.png",
                "awayLogo": "https://media.api-sports.io/football/teams/195.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Willem II",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 56,
                        "away": 44
                    },
                    "def": {
                        "home": 27,
                        "away": 73
                    },
                    "poisson": {
                        "home": 70,
                        "away": 30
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
                        "minute": "20",
                        "player": "Rui Mendes",
                        "team": "home"
                    },
                    {
                        "minute": "23",
                        "player": "Marvin Peersman",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "65",
                        "player": "Hidde ter Avest",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Calvin Twigt",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Bundesliga",
                "date": "2026-12-19",
                "time": "02:30",
                "home": "Bayern München",
                "away": "Werder Bremen",
                "stadium": "Allianz Arena",
                "round": "Pekan 14",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/157.png",
                "awayLogo": "https://media.api-sports.io/football/teams/162.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Bayern München or draw",
                "comparison": {
                    "form": {
                        "home": 67,
                        "away": 33
                    },
                    "att": {
                        "home": 38,
                        "away": 62
                    },
                    "def": {
                        "home": 64,
                        "away": 36
                    },
                    "poisson": {
                        "home": 82,
                        "away": 18
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 94,
                        "away": 6
                    }
                },
                "goals": [
                    {
                        "minute": "13",
                        "player": "Luis Díaz",
                        "team": "home"
                    },
                    {
                        "minute": "66",
                        "player": "Dayot Upamecano",
                        "team": "home"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-12-19",
                "time": "02:45",
                "home": "Lecce",
                "away": "Inter",
                "stadium": "Stadio Via del Mare",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 5,
                "homeLogo": "https://media.api-sports.io/football/teams/867.png",
                "awayLogo": "https://media.api-sports.io/football/teams/505.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Winner : Inter and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 31,
                        "away": 69
                    },
                    "att": {
                        "home": 15,
                        "away": 85
                    },
                    "def": {
                        "home": 61,
                        "away": 39
                    },
                    "poisson": {
                        "home": 21,
                        "away": 79
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 0,
                        "away": 100
                    }
                },
                "goals": [
                    {
                        "minute": "15",
                        "player": "F. Esposito",
                        "team": "away"
                    },
                    {
                        "minute": "17",
                        "player": "N. Barella",
                        "team": "away"
                    },
                    {
                        "minute": "43",
                        "player": "N. Barella",
                        "team": "away"
                    },
                    {
                        "minute": "55",
                        "player": "W. Geubbels",
                        "team": "home"
                    },
                    {
                        "minute": "64",
                        "player": "M. Thuram",
                        "team": "away"
                    },
                    {
                        "minute": "83",
                        "player": "A. Bonny",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "-5",
                        "player": "Cristian·Chivu",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-19",
                "time": "02:45",
                "home": "Antwerp",
                "away": "OH Leuven",
                "stadium": "Bosuilstadion",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/740.png",
                "awayLogo": "https://media.api-sports.io/football/teams/260.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or OH Leuven",
                "comparison": {
                    "form": {
                        "home": 23,
                        "away": 77
                    },
                    "att": {
                        "home": 47,
                        "away": 53
                    },
                    "def": {
                        "home": 31,
                        "away": 69
                    },
                    "poisson": {
                        "home": 52,
                        "away": 48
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
                        "minute": "39",
                        "player": "Luis Narh",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "18",
                        "player": "Roggerio Nyakossi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Semm Renders",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Luis Narh",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Jamie Lawrence",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Luca Schelfhout",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "90",
                        "player": "Arthur Vermeeren",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Noë Dussenne",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "MLS",
                "date": "2026-12-19",
                "time": "09:00",
                "home": "Vancouver Whitecaps",
                "away": "New England Revolution",
                "stadium": "BC Place",
                "round": "Final",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1603.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1609.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Vancouver Whitecaps or draw",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
                    },
                    "att": {
                        "home": 58,
                        "away": 42
                    },
                    "def": {
                        "home": 60,
                        "away": 40
                    },
                    "poisson": {
                        "home": 72,
                        "away": 28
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
                        "minute": "62",
                        "player": "Mathías Laborda",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "60",
                        "player": "Andrés Cubas",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Brooklyn Raines",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Super Lig",
                "date": "2026-12-19",
                "time": "17:30",
                "home": "Konyaspor",
                "away": "Eyüpspor",
                "stadium": "Konya Büyükşehir Belediye Stadyumu",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/607.png",
                "awayLogo": "https://media.api-sports.io/football/teams/3588.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Konyaspor or draw",
                "comparison": {
                    "form": {
                        "home": 86,
                        "away": 14
                    },
                    "att": {
                        "home": 88,
                        "away": 13
                    },
                    "def": {
                        "home": 57,
                        "away": 43
                    },
                    "poisson": {
                        "home": 92,
                        "away": 8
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
                        "minute": "41",
                        "player": "Melih Ibrahimoglu",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "38",
                        "player": "Enis Destan",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Yhoan Andzouana",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-19",
                "time": "19:30",
                "home": "Brentford",
                "away": "Newcastle",
                "stadium": "Gtech Community Stadium",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 4,
                "homeLogo": "https://media.api-sports.io/football/teams/55.png",
                "awayLogo": "https://media.api-sports.io/football/teams/34.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Brentford or draw",
                "comparison": {
                    "form": {
                        "home": 52,
                        "away": 48
                    },
                    "att": {
                        "home": 60,
                        "away": 40
                    },
                    "def": {
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 68,
                        "away": 32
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
                        "minute": "4",
                        "player": "Dango Ouattara",
                        "team": "home"
                    },
                    {
                        "minute": "34",
                        "player": "Harvey Barnes",
                        "team": "away"
                    },
                    {
                        "minute": "47",
                        "player": "Joelinton",
                        "team": "away"
                    },
                    {
                        "minute": "51",
                        "player": "Harvey Barnes",
                        "team": "away"
                    },
                    {
                        "minute": "57",
                        "player": "Matias Fernandez-Pardo",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "31",
                        "player": "Caoimhin Kelleher",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "42",
                        "player": "Joelinton",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "47",
                        "player": "Jacob Ramsey",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "62",
                        "player": "Nico González",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "Yoane Wissa",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-12-19",
                "time": "20:00",
                "home": "Sevilla",
                "away": "Racing Santander",
                "stadium": "Estadio Ramón Sánchez-Pizjuán",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/536.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4665.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Sevilla or draw",
                "comparison": {
                    "form": {
                        "home": 47,
                        "away": 53
                    },
                    "att": {
                        "home": 52,
                        "away": 48
                    },
                    "def": {
                        "home": 64,
                        "away": 36
                    },
                    "poisson": {
                        "home": 74,
                        "away": 26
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
                        "player": "Robbie Ure",
                        "team": "home"
                    },
                    {
                        "minute": "34",
                        "player": "Rubén Vargas",
                        "team": "home"
                    },
                    {
                        "minute": "83",
                        "player": "Giorgi Kochorashvili",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "Marc Scuri Martí",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "40",
                        "player": "Facundo González",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "47",
                        "player": "Pedro Felipe",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "61",
                        "player": "Iñigo Vicente",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "72",
                        "player": "Lucien Agoumé",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Isaac Romero",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Super Lig",
                "date": "2026-12-19",
                "time": "20:00",
                "home": "Başakşehir",
                "away": "Erzurumspor FK",
                "stadium": "Başakşehir Fatih Terim Stadyumu",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/564.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1009.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Başakşehir",
                "comparison": {
                    "form": {
                        "home": 91,
                        "away": 9
                    },
                    "att": {
                        "home": 81,
                        "away": 19
                    },
                    "def": {
                        "home": 53,
                        "away": 47
                    },
                    "poisson": {
                        "home": 81,
                        "away": 19
                    },
                    "h2h": {
                        "home": 91,
                        "away": 9
                    },
                    "goals": {
                        "home": 71,
                        "away": 29
                    }
                },
                "goals": [
                    {
                        "minute": "2",
                        "player": "Miguel Cardoso",
                        "team": "away"
                    },
                    {
                        "minute": "35",
                        "player": "Umut Güneş",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "4",
                        "player": "Ömer Ali Şahiner",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "5",
                        "player": "Umut Güneş",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "8",
                        "player": "Miguel Cardoso",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "48",
                        "player": "Eren Tozlu",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Umut Bozok",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-12-19",
                "time": "21:00",
                "home": "Sassuolo",
                "away": "Parma",
                "stadium": "Mapei Stadium – Città del Tricolore",
                "round": "Pekan 16",
                "statusCode": "2H",
                "minuteDisplay": "59'",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/488.png",
                "awayLogo": "https://media.api-sports.io/football/teams/523.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Parma",
                "comparison": {
                    "form": {
                        "home": 57,
                        "away": 43
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 61,
                        "away": 39
                    },
                    "poisson": {
                        "home": 58,
                        "away": 42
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
                        "minute": "40",
                        "player": "Emanuele Valeri",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "29",
                        "player": "Pontus Almqvist",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "51",
                        "player": "Domenico Berardi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "Mandela Keita",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Bundesliga",
                "date": "2026-12-19",
                "time": "21:30",
                "home": "FSV Mainz 05",
                "away": "1. FC Köln",
                "stadium": "MEWA Arena",
                "round": "Pekan 14",
                "statusCode": "1H",
                "minuteDisplay": "45+2'",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/164.png",
                "awayLogo": "https://media.api-sports.io/football/teams/192.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or 1. FC Köln",
                "comparison": {
                    "form": {
                        "home": 46,
                        "away": 54
                    },
                    "att": {
                        "home": 42,
                        "away": 58
                    },
                    "def": {
                        "home": 35,
                        "away": 65
                    },
                    "poisson": {
                        "home": 52,
                        "away": 48
                    },
                    "h2h": {
                        "home": 25,
                        "away": 75
                    },
                    "goals": {
                        "home": 38,
                        "away": 63
                    }
                },
                "goals": [
                    {
                        "minute": "4",
                        "player": "Phillip Tietz",
                        "team": "home"
                    },
                    {
                        "minute": "11",
                        "player": "Stefan Posch",
                        "team": "home"
                    },
                    {
                        "minute": "21",
                        "player": "Said El Mala",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "37",
                        "player": "Fabio Gruber",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Bundesliga",
                "date": "2026-12-19",
                "time": "21:30",
                "home": "Bayer Leverkusen",
                "away": "Eintracht Frankfurt",
                "stadium": "BayArena",
                "round": "Pekan 14",
                "statusCode": "1H",
                "minuteDisplay": "45+1'",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/168.png",
                "awayLogo": "https://media.api-sports.io/football/teams/169.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Winner : Bayer Leverkusen",
                "comparison": {
                    "form": {
                        "home": 63,
                        "away": 38
                    },
                    "att": {
                        "home": 61,
                        "away": 39
                    },
                    "def": {
                        "home": 70,
                        "away": 30
                    },
                    "poisson": {
                        "home": 73,
                        "away": 27
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 77,
                        "away": 23
                    }
                },
                "goals": [
                    {
                        "minute": "11",
                        "player": "Afonso Moreira",
                        "team": "home"
                    }
                ]
            },
            {
                "league": "Bundesliga",
                "date": "2026-12-19",
                "time": "21:30",
                "home": "FC Augsburg",
                "away": "SC Paderborn 07",
                "stadium": "WWK Arena",
                "round": "Pekan 14",
                "statusCode": "1H",
                "minuteDisplay": "45+2'",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/170.png",
                "awayLogo": "https://media.api-sports.io/football/teams/185.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : FC Augsburg or draw",
                "comparison": {
                    "form": {
                        "home": 69,
                        "away": 31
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
                        "home": 86,
                        "away": 14
                    },
                    "h2h": {
                        "home": 64,
                        "away": 36
                    },
                    "goals": {
                        "home": 71,
                        "away": 29
                    }
                },
                "goals": [
                    {
                        "minute": "20",
                        "player": "Steffen Tigges",
                        "team": "away"
                    }
                ]
            },
            {
                "league": "Bundesliga",
                "date": "2026-12-19",
                "time": "21:30",
                "home": "SV Elversberg",
                "away": "Hamburger SV",
                "stadium": "Ursapharm-Arena an der Kaiserlinde",
                "round": "Pekan 14",
                "statusCode": "1H",
                "minuteDisplay": "45+1'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1660.png",
                "awayLogo": "https://media.api-sports.io/football/teams/175.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : SV Elversberg or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 46,
                        "away": 54
                    },
                    "att": {
                        "home": 63,
                        "away": 38
                    },
                    "def": {
                        "home": 45,
                        "away": 55
                    },
                    "poisson": {
                        "home": 76,
                        "away": 24
                    },
                    "h2h": {
                        "home": 64,
                        "away": 36
                    },
                    "goals": {
                        "home": 60,
                        "away": 40
                    }
                },
                "cards": [
                    {
                        "minute": "40",
                        "player": "Alexander Rossing-Lelesiit",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-19",
                "time": "22:00",
                "home": "Bournemouth",
                "away": "Coventry",
                "stadium": "Vitality Stadium",
                "round": "Pekan 16",
                "statusCode": "1H",
                "minuteDisplay": "16'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/35.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1346.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Bournemouth or draw",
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
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 83,
                        "away": 17
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 67,
                        "away": 33
                    }
                }
            },
            {
                "league": "Premier League",
                "date": "2026-12-19",
                "time": "22:00",
                "home": "Manchester City",
                "away": "Hull City",
                "stadium": "Etihad Stadium",
                "round": "Pekan 16",
                "statusCode": "1H",
                "minuteDisplay": "15'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/50.png",
                "awayLogo": "https://media.api-sports.io/football/teams/64.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Manchester City or draw",
                "comparison": {
                    "form": {
                        "home": 35,
                        "away": 65
                    },
                    "att": {
                        "home": 47,
                        "away": 53
                    },
                    "def": {
                        "home": 30,
                        "away": 70
                    },
                    "poisson": {
                        "home": 52,
                        "away": 48
                    },
                    "h2h": {
                        "home": 93,
                        "away": 7
                    },
                    "goals": {
                        "home": 75,
                        "away": 25
                    }
                }
            },
            {
                "league": "Premier League",
                "date": "2026-12-19",
                "time": "22:00",
                "home": "Leeds",
                "away": "Fulham",
                "stadium": "Elland Road",
                "round": "Pekan 16",
                "statusCode": "1H",
                "minuteDisplay": "16'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/63.png",
                "awayLogo": "https://media.api-sports.io/football/teams/36.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Leeds or draw",
                "comparison": {
                    "form": {
                        "home": 77,
                        "away": 23
                    },
                    "att": {
                        "home": 64,
                        "away": 36
                    },
                    "def": {
                        "home": 67,
                        "away": 33
                    },
                    "poisson": {
                        "home": 73,
                        "away": 27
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
                "cards": [
                    {
                        "minute": "9",
                        "player": "Nico Elvedi",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-19",
                "time": "22:00",
                "home": "SK Beveren",
                "away": "KV Mechelen",
                "stadium": "Freethiel Stadion",
                "round": "Pekan 15",
                "statusCode": "1H",
                "minuteDisplay": "16'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/738.png",
                "awayLogo": "https://media.api-sports.io/football/teams/266.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : SK Beveren or draw",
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
                        "home": 75,
                        "away": 25
                    },
                    "poisson": {
                        "home": 78,
                        "away": 22
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 29,
                        "away": 71
                    }
                }
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-19",
                "time": "22:00",
                "home": "Hibernian",
                "away": "ST Johnstone",
                "stadium": "Easter Road",
                "round": "Pekan 19",
                "statusCode": "1H",
                "minuteDisplay": "14'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/249.png",
                "awayLogo": "https://media.api-sports.io/football/teams/258.png",
                "prediction": "2 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Combo Double chance : Hibernian or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 29,
                        "away": 71
                    },
                    "def": {
                        "home": 56,
                        "away": 44
                    },
                    "poisson": {
                        "home": 38,
                        "away": 62
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 71,
                        "away": 29
                    }
                }
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-19",
                "time": "22:00",
                "home": "ST Mirren",
                "away": "Falkirk",
                "stadium": "The SMiSA Stadium",
                "round": "Pekan 19",
                "statusCode": "1H",
                "minuteDisplay": "17'",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/251.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1389.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : ST Mirren or draw",
                "comparison": {
                    "form": {
                        "home": 55,
                        "away": 45
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 26,
                        "away": 74
                    },
                    "poisson": {
                        "home": 26,
                        "away": 74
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
                        "minute": "13",
                        "player": "Fraser Taylor",
                        "team": "home"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-19",
                "time": "22:00",
                "home": "Motherwell",
                "away": "Dundee",
                "stadium": "Fir Park",
                "round": "Pekan 19",
                "statusCode": "1H",
                "minuteDisplay": "15'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/256.png",
                "awayLogo": "https://media.api-sports.io/football/teams/253.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Motherwell or draw",
                "comparison": {
                    "form": {
                        "home": 57,
                        "away": 43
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
                        "home": 55,
                        "away": 45
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                }
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-19",
                "time": "22:00",
                "home": "Dundee Utd",
                "away": "Kilmarnock",
                "stadium": "CalForth Construction Arena",
                "round": "Pekan 19",
                "statusCode": "1H",
                "minuteDisplay": "15'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1386.png",
                "awayLogo": "https://media.api-sports.io/football/teams/250.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Kilmarnock",
                "comparison": {
                    "form": {
                        "home": 40,
                        "away": 60
                    },
                    "att": {
                        "home": 42,
                        "away": 58
                    },
                    "def": {
                        "home": 38,
                        "away": 62
                    },
                    "poisson": {
                        "home": 44,
                        "away": 56
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 46,
                        "away": 54
                    }
                }
            }
        ],
        "2026-12-20": [
            {
                "league": "Serie A",
                "date": "2026-12-20",
                "time": "00:00",
                "home": "AC Milan",
                "away": "Como",
                "stadium": "San Siro/Giuseppe Meazza",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/489.png",
                "awayLogo": "https://media.api-sports.io/football/teams/895.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Double chance : AC Milan or draw",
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
                        "home": 63,
                        "away": 38
                    },
                    "poisson": {
                        "home": 63,
                        "away": 37
                    },
                    "h2h": {
                        "home": 91,
                        "away": 9
                    },
                    "goals": {
                        "home": 67,
                        "away": 33
                    }
                },
                "goals": [
                    {
                        "minute": "40",
                        "player": "Christian Pulisic",
                        "team": "home"
                    },
                    {
                        "minute": "62",
                        "player": "Nico Paz",
                        "team": "away"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-20",
                "time": "00:15",
                "home": "Cercle Brugge",
                "away": "Zulte Waregem",
                "stadium": "Jan Breydel Stadium",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/741.png",
                "awayLogo": "https://media.api-sports.io/football/teams/600.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Zulte Waregem",
                "comparison": {
                    "form": {
                        "home": 63,
                        "away": 37
                    },
                    "att": {
                        "home": 41,
                        "away": 59
                    },
                    "def": {
                        "home": 71,
                        "away": 29
                    },
                    "poisson": {
                        "home": 58,
                        "away": 42
                    },
                    "h2h": {
                        "home": 25,
                        "away": 75
                    },
                    "goals": {
                        "home": 38,
                        "away": 63
                    }
                },
                "goals": [
                    {
                        "minute": "32",
                        "player": "Abdoul Kader Ouattara",
                        "team": "home"
                    },
                    {
                        "minute": "45",
                        "player": "Marley Aké",
                        "team": "away"
                    },
                    {
                        "minute": "48",
                        "player": "Babatunde Jimoh Akinsola",
                        "team": "home"
                    },
                    {
                        "minute": "54",
                        "player": "Tobias Hedl",
                        "team": "away"
                    },
                    {
                        "minute": "56",
                        "player": "Tobias Hedl",
                        "team": "away"
                    },
                    {
                        "minute": "90+3",
                        "player": "Emmanuel Kakou",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "14",
                        "player": "Yannick Cappelle",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "21",
                        "player": "Dirk Junior Asare",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Gary Magnee",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+6",
                        "player": "Serxho Ujka",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-20",
                "time": "00:30",
                "home": "Liverpool",
                "away": "Tottenham",
                "stadium": "Anfield",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/40.png",
                "awayLogo": "https://media.api-sports.io/football/teams/47.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Liverpool or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 54,
                        "away": 46
                    },
                    "def": {
                        "home": 44,
                        "away": 56
                    },
                    "poisson": {
                        "home": 62,
                        "away": 38
                    },
                    "h2h": {
                        "home": 93,
                        "away": 7
                    },
                    "goals": {
                        "home": 79,
                        "away": 21
                    }
                },
                "goals": [
                    {
                        "minute": "37",
                        "player": "Cody Gakpo",
                        "team": "home"
                    },
                    {
                        "minute": "55",
                        "player": "James Maddison",
                        "team": "away"
                    },
                    {
                        "minute": "83",
                        "player": "Cody Gakpo",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "35",
                        "player": "Milos Kerkez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "48",
                        "player": "Jérémy Jacquet",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "59",
                        "player": "Mohammed Kudus",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "61",
                        "player": "Mateus Fernandes",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "70",
                        "player": "Mathys Tel",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "Alisson Becker",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "Ronald Araujo",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-12-20",
                "time": "00:30",
                "home": "Osasuna",
                "away": "Villarreal",
                "stadium": "Estadio El Sadar",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/727.png",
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
                        "home": 40,
                        "away": 60
                    },
                    "att": {
                        "home": 31,
                        "away": 69
                    },
                    "def": {
                        "home": 42,
                        "away": 58
                    },
                    "poisson": {
                        "home": 62,
                        "away": 38
                    },
                    "h2h": {
                        "home": 25,
                        "away": 75
                    },
                    "goals": {
                        "home": 42,
                        "away": 58
                    }
                },
                "goals": [
                    {
                        "minute": "5",
                        "player": "Aimar Oroz",
                        "team": "home"
                    },
                    {
                        "minute": "8",
                        "player": "Carlos Romero",
                        "team": "away"
                    },
                    {
                        "minute": "31",
                        "player": "Georges Mikautadze",
                        "team": "away"
                    },
                    {
                        "minute": "35",
                        "player": "Georges Mikautadze",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "-5",
                        "player": "Jagoba Arrasate Elustondo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "18",
                        "player": "Ante Budimir",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "20",
                        "player": "Santi Comesaña",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "30",
                        "player": "Logan Costa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45",
                        "player": "Aimar Oroz",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+5",
                        "player": "Enzo Boyomo",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "45+8",
                        "player": "Nicolas Pépé",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+8",
                        "player": "Jon Moncayola",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Alex Freeman",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Diego Rico",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Bundesliga",
                "date": "2026-12-20",
                "time": "00:30",
                "home": "RB Leipzig",
                "away": "Borussia Dortmund",
                "stadium": "Leipzig Red Bull Arena",
                "round": "Pekan 14",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/173.png",
                "awayLogo": "https://media.api-sports.io/football/teams/165.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : RB Leipzig or draw",
                "comparison": {
                    "form": {
                        "home": 37,
                        "away": 63
                    },
                    "att": {
                        "home": 61,
                        "away": 39
                    },
                    "def": {
                        "home": 29,
                        "away": 71
                    },
                    "poisson": {
                        "home": 62,
                        "away": 38
                    },
                    "h2h": {
                        "home": 62,
                        "away": 38
                    },
                    "goals": {
                        "home": 63,
                        "away": 38
                    }
                },
                "goals": [
                    {
                        "minute": "10",
                        "player": "Christopher Nkunku",
                        "team": "home"
                    },
                    {
                        "minute": "81",
                        "player": "Christopher Nkunku",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "36",
                        "player": "Waldemar Anton",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "43",
                        "player": "Ezechiel Banzuzi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Julian Ryerson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "David Raum",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "79",
                        "player": "Julian Ryerson",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-12-20",
                "time": "00:45",
                "home": "Fortuna Sittard",
                "away": "Sparta Rotterdam",
                "stadium": "Fortuna Sittard Stadion",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/205.png",
                "awayLogo": "https://media.api-sports.io/football/teams/426.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Sparta Rotterdam",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
                    },
                    "att": {
                        "home": 36,
                        "away": 64
                    },
                    "def": {
                        "home": 75,
                        "away": 25
                    },
                    "poisson": {
                        "home": 47,
                        "away": 53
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
                        "minute": "36",
                        "player": "Syb Van Ottele",
                        "team": "home"
                    },
                    {
                        "minute": "64",
                        "player": "Milan Zonneveld",
                        "team": "away"
                    },
                    {
                        "minute": "78",
                        "player": "Shunsuke Mito",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "9",
                        "player": "Daley Sinkgraven",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Mohammed Ihattaren",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Milan Zonneveld",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-20",
                "time": "01:00",
                "home": "Alverca",
                "away": "GIL Vicente",
                "stadium": "Complexo Desportivo FC Alverca",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/4724.png",
                "awayLogo": "https://media.api-sports.io/football/teams/762.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or GIL Vicente",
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
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 53,
                        "away": 47
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 25,
                        "away": 75
                    }
                },
                "goals": [
                    {
                        "minute": "90+2",
                        "player": "Andreas Lausen",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "45+1",
                        "player": "Davy Gui",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "62",
                        "player": "David Moreira",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Yaya Bojang",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-12-20",
                "time": "02:45",
                "home": "AS Roma",
                "away": "Juventus",
                "stadium": "Stadio Olimpico",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/497.png",
                "awayLogo": "https://media.api-sports.io/football/teams/496.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : AS Roma or draw",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
                    },
                    "att": {
                        "home": 54,
                        "away": 46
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
                        "home": 36,
                        "away": 64
                    },
                    "goals": {
                        "home": 46,
                        "away": 54
                    }
                },
                "goals": [
                    {
                        "minute": "18",
                        "player": "Randal Kolo Muani",
                        "team": "away"
                    },
                    {
                        "minute": "42",
                        "player": "Nick Woltemade",
                        "team": "away"
                    },
                    {
                        "minute": "79",
                        "player": "Francisco Conceicao",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "39",
                        "player": "Matias Soule",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "44",
                        "player": "Marten de Roon",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "63",
                        "player": "Evan Ndicka",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Teun Koopmeiners",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-20",
                "time": "02:45",
                "home": "Lommel United",
                "away": "RAAL La Louvière",
                "stadium": "Soeverein Stadion",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/259.png",
                "awayLogo": "https://media.api-sports.io/football/teams/5902.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Lommel United or draw",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 65,
                        "away": 35
                    },
                    "poisson": {
                        "home": 79,
                        "away": 21
                    },
                    "h2h": {
                        "home": 33,
                        "away": 67
                    },
                    "goals": {
                        "home": 36,
                        "away": 64
                    }
                },
                "goals": [
                    {
                        "minute": "39",
                        "player": "Don-Angelo Konadu",
                        "team": "home"
                    },
                    {
                        "minute": "45+1",
                        "player": "Zsombor Gruber",
                        "team": "away"
                    },
                    {
                        "minute": "48",
                        "player": "Lucas Schoofs",
                        "team": "home"
                    },
                    {
                        "minute": "80",
                        "player": "Elias Filet",
                        "team": "away"
                    },
                    {
                        "minute": "88",
                        "player": "Elias Filet",
                        "team": "away"
                    },
                    {
                        "minute": "90+6",
                        "player": "Ralf Seuntjens",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "29",
                        "player": "Nolan Gillot",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "72",
                        "player": "Don-Angelo Konadu",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-20",
                "time": "02:45",
                "home": "Charleroi",
                "away": "Genk",
                "stadium": "Stade du Pays de Charleroi",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/736.png",
                "awayLogo": "https://media.api-sports.io/football/teams/742.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Charleroi or draw",
                "comparison": {
                    "form": {
                        "home": 67,
                        "away": 33
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 47,
                        "away": 53
                    },
                    "poisson": {
                        "home": 69,
                        "away": 31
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
                        "minute": "34",
                        "player": "Kevin Amaro",
                        "team": "away"
                    },
                    {
                        "minute": "41",
                        "player": "Jakob Napoleon Romsaas",
                        "team": "home"
                    },
                    {
                        "minute": "47",
                        "player": "Bryan Heynen",
                        "team": "away"
                    },
                    {
                        "minute": "56",
                        "player": "Aaron Bibout",
                        "team": "away"
                    },
                    {
                        "minute": "90",
                        "player": "Adama Bojang",
                        "team": "home"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-12-20",
                "time": "03:00",
                "home": "Barcelona",
                "away": "Real Sociedad",
                "stadium": "Spotify Camp Nou",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/529.png",
                "awayLogo": "https://media.api-sports.io/football/teams/548.png",
                "prediction": "3 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Combo Winner : Barcelona and +2.5 goals",
                "comparison": {
                    "form": {
                        "home": 83,
                        "away": 17
                    },
                    "att": {
                        "home": 74,
                        "away": 26
                    },
                    "def": {
                        "home": 74,
                        "away": 26
                    },
                    "poisson": {
                        "home": 76,
                        "away": 24
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 69,
                        "away": 31
                    }
                },
                "goals": [
                    {
                        "minute": "1",
                        "player": "Raphael Dias Belloli",
                        "team": "home"
                    },
                    {
                        "minute": "5",
                        "player": "Raphael Dias Belloli",
                        "team": "home"
                    },
                    {
                        "minute": "51",
                        "player": "João Cancelo",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "38",
                        "player": "Gerard Martín",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "67",
                        "player": "Jon Martin",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-12-20",
                "time": "03:00",
                "home": "Utrecht",
                "away": "Heerenveen",
                "stadium": "Stadion Galgenwaard",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/207.png",
                "awayLogo": "https://media.api-sports.io/football/teams/210.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Winner : Heerenveen and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 29,
                        "away": 71
                    },
                    "att": {
                        "home": 38,
                        "away": 63
                    },
                    "def": {
                        "home": 32,
                        "away": 68
                    },
                    "poisson": {
                        "home": 31,
                        "away": 69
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
                "cards": [
                    {
                        "minute": "86",
                        "player": "Kevin Paredes",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-20",
                "time": "03:30",
                "home": "Arouca",
                "away": "Casa Pia",
                "stadium": "Estádio Municipal de Arouca",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/240.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4716.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Combo Double chance : Arouca or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 63,
                        "away": 38
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 58,
                        "away": 42
                    },
                    "poisson": {
                        "home": 75,
                        "away": 25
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
                        "minute": "4",
                        "player": "Jérémy Livolant",
                        "team": "away"
                    },
                    {
                        "minute": "14",
                        "player": "Iván Barbero",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "28",
                        "player": "Andre Geraldes",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "63",
                        "player": "David Sousa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Aymen Zouin",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-20",
                "time": "15:30",
                "home": "Arema FC",
                "away": "Persib Bandung",
                "stadium": "Kanjuruhan",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 6,
                "homeLogo": "https://media.api-sports.io/football/teams/2438.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2445.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Persib Bandung",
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
                        "home": 53,
                        "away": 47
                    },
                    "poisson": {
                        "home": 51,
                        "away": 49
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 30,
                        "away": 70
                    }
                },
                "goals": [
                    {
                        "minute": "4",
                        "player": "Matheus Blade",
                        "team": "home"
                    },
                    {
                        "minute": "16",
                        "player": "L. Menalo",
                        "team": "away"
                    },
                    {
                        "minute": "21",
                        "player": "Careca",
                        "team": "home"
                    },
                    {
                        "minute": "44",
                        "player": "M. Peralta",
                        "team": "away"
                    },
                    {
                        "minute": "72",
                        "player": "Careca",
                        "team": "home"
                    },
                    {
                        "minute": "82",
                        "player": "A. Alis",
                        "team": "away"
                    },
                    {
                        "minute": "86",
                        "player": "B. Sekulic",
                        "team": "away"
                    },
                    {
                        "minute": "89",
                        "player": "Berguinho",
                        "team": "away"
                    },
                    {
                        "minute": "90+3",
                        "player": "B. Sekulic",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "21",
                        "player": "T. Paku Alam",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "29",
                        "player": "Julio Cesar",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "31",
                        "player": "P. Matricardi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "38",
                        "player": "S. Walsh",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "79",
                        "player": "S. Tuharea",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "B. Sekulic",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-20",
                "time": "15:30",
                "home": "Bhayangkara FC",
                "away": "Pusamania Borneo",
                "stadium": "Stadion Sumpah Pemuda",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2443.png",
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
                        "home": 44,
                        "away": 56
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 78,
                        "away": 22
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 29,
                        "away": 71
                    }
                },
                "goals": [
                    {
                        "minute": "63",
                        "player": "M. Sidibe",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "17",
                        "player": "J. Villa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "M. Astina",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "M. Ocampo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "A. Warman",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "F. Murari",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Super Lig",
                "date": "2026-12-20",
                "time": "17:30",
                "home": "Gençlerbirliği S.K.",
                "away": "Çorum FK",
                "stadium": "Eryaman Stadyumu",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/997.png",
                "awayLogo": "https://media.api-sports.io/football/teams/6343.png",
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
                        "home": 60,
                        "away": 40
                    },
                    "def": {
                        "home": 68,
                        "away": 32
                    },
                    "poisson": {
                        "home": 61,
                        "away": 39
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
                        "minute": "19",
                        "player": "Sekou Koita",
                        "team": "home"
                    },
                    {
                        "minute": "22",
                        "player": "Alexandros Kyziridis",
                        "team": "away"
                    },
                    {
                        "minute": "54",
                        "player": "Salih Uçan",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "15",
                        "player": "Thalisson Kelven",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "27",
                        "player": "Gökhan Sazdağı",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "31",
                        "player": "Mohammed Diomande",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "Adama Traore",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "48",
                        "player": "Franco Tongya",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "68",
                        "player": "Göktan Gürpüz",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Sekou Koita",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Huseyin Bulut",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-12-20",
                "time": "18:15",
                "home": "NEC Nijmegen",
                "away": "ADO Den Haag",
                "stadium": "Stadion de Goffert",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/413.png",
                "awayLogo": "https://media.api-sports.io/football/teams/198.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : NEC Nijmegen or draw",
                "comparison": {
                    "form": {
                        "home": 69,
                        "away": 31
                    },
                    "att": {
                        "home": 57,
                        "away": 43
                    },
                    "def": {
                        "home": 56,
                        "away": 44
                    },
                    "poisson": {
                        "home": 65,
                        "away": 35
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 70,
                        "away": 30
                    }
                },
                "goals": [
                    {
                        "minute": "18",
                        "player": "Dušan Tadić",
                        "team": "home"
                    },
                    {
                        "minute": "73",
                        "player": "Jamiro Monteiro",
                        "team": "home"
                    },
                    {
                        "minute": "76",
                        "player": "Bryan Linssen",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "21",
                        "player": "Milan Hokke",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "32",
                        "player": "Mitchel Bakker",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "Juho Kilo",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-12-20",
                "time": "18:30",
                "home": "Fiorentina",
                "away": "Bologna",
                "stadium": "Stadio Artemio Franchi",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/502.png",
                "awayLogo": "https://media.api-sports.io/football/teams/500.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Bologna",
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
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 31,
                        "away": 69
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
                        "minute": "12",
                        "player": "Mateo Pellegrino",
                        "team": "home"
                    },
                    {
                        "minute": "51",
                        "player": "Matteo Darmian",
                        "team": "away"
                    },
                    {
                        "minute": "66",
                        "player": "Roberto Piccoli",
                        "team": "away"
                    },
                    {
                        "minute": "87",
                        "player": "Jens Odgaard",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "19",
                        "player": "Radu Drăguşin",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "34",
                        "player": "Oussama El Azzouzi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "37",
                        "player": "Viery",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "41",
                        "player": "Nadir Zortea",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "45",
                        "player": "Christ Inao Oulaï",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "Christ Inao Oulaï",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "59",
                        "player": "Matteo Darmian",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "79",
                        "player": "Juan Miranda",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-20",
                "time": "19:00",
                "home": "Aberdeen",
                "away": "Celtic",
                "stadium": "Pittodrie Stadium",
                "round": "Pekan 19",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/252.png",
                "awayLogo": "https://media.api-sports.io/football/teams/247.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Winner : Celtic",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 30,
                        "away": 70
                    },
                    "def": {
                        "home": 40,
                        "away": 60
                    },
                    "poisson": {
                        "home": 29,
                        "away": 71
                    },
                    "h2h": {
                        "home": 7,
                        "away": 93
                    },
                    "goals": {
                        "home": 21,
                        "away": 79
                    }
                },
                "goals": [
                    {
                        "minute": "29",
                        "player": "Camilo Duran",
                        "team": "away"
                    },
                    {
                        "minute": "35",
                        "player": "Joel van den Berg",
                        "team": "away"
                    },
                    {
                        "minute": "81",
                        "player": "Luke McCowan",
                        "team": "away"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-20",
                "time": "19:30",
                "home": "Standard Liege",
                "away": "Anderlecht",
                "stadium": "Stade Maurice Dufrasne",
                "round": "Pekan 15",
                "statusCode": "2H",
                "minuteDisplay": "65'",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/733.png",
                "awayLogo": "https://media.api-sports.io/football/teams/554.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Anderlecht",
                "comparison": {
                    "form": {
                        "home": 43,
                        "away": 57
                    },
                    "att": {
                        "home": 52,
                        "away": 48
                    },
                    "def": {
                        "home": 22,
                        "away": 78
                    },
                    "poisson": {
                        "home": 78,
                        "away": 22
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
                        "minute": "31",
                        "player": "Marten Winkler",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "21",
                        "player": "Mihajlo Cvetkovic",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "27",
                        "player": "Adriano Bertaccini",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "35",
                        "player": "Marten Winkler",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "48",
                        "player": "Giulian Biancone",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "62",
                        "player": "Ibrahim Karamoko",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-12-20",
                "time": "20:00",
                "home": "Rayo Vallecano",
                "away": "Malaga",
                "stadium": "Estadio de Vallecas",
                "round": "Pekan 17",
                "statusCode": "HT",
                "minuteDisplay": "HT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/728.png",
                "awayLogo": "https://media.api-sports.io/football/teams/535.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Rayo Vallecano or draw",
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
                        "home": 68,
                        "away": 32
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
                        "home": 60,
                        "away": 40
                    }
                },
                "goals": [
                    {
                        "minute": "3",
                        "player": "Adrián Niño",
                        "team": "away"
                    },
                    {
                        "minute": "23",
                        "player": "Alfonso Herrero",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "25",
                        "player": "Oscar Gonzalez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "29",
                        "player": "Andrei Rațiu",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "32",
                        "player": "Mujaid Sadick",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "38",
                        "player": "Rafael Rodríguez Ruiz",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Super Lig",
                "date": "2026-12-20",
                "time": "20:00",
                "home": "Samsunspor",
                "away": "Gaziantep FK",
                "stadium": "Samsun 19 Mayıs Stadyumu",
                "round": "Pekan 16",
                "statusCode": "HT",
                "minuteDisplay": "HT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/3603.png",
                "awayLogo": "https://media.api-sports.io/football/teams/3573.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Samsunspor or draw",
                "comparison": {
                    "form": {
                        "home": 100,
                        "away": 0
                    },
                    "att": {
                        "home": 82,
                        "away": 18
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 45,
                        "away": 55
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
                        "minute": "29",
                        "player": "Afonso Sousa",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "13",
                        "player": "Efe Sarikaya",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-12-20",
                "time": "20:30",
                "home": "Feyenoord",
                "away": "Twente",
                "stadium": "Stadion Feijenoord",
                "round": "Pekan 17",
                "statusCode": "1H",
                "minuteDisplay": "26'",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/209.png",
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
                        "home": 9,
                        "away": 91
                    },
                    "att": {
                        "home": 41,
                        "away": 59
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
                        "home": 62,
                        "away": 38
                    },
                    "goals": {
                        "home": 60,
                        "away": 40
                    }
                },
                "goals": [
                    {
                        "minute": "9",
                        "player": "Gjivai Zechiel",
                        "team": "home"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-12-20",
                "time": "20:30",
                "home": "Cambuur",
                "away": "Groningen",
                "stadium": "Kooi Stadion",
                "round": "Pekan 17",
                "statusCode": "1H",
                "minuteDisplay": "26'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/420.png",
                "awayLogo": "https://media.api-sports.io/football/teams/202.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Groningen and +2.5 goals",
                "comparison": {
                    "form": {
                        "home": 44,
                        "away": 56
                    },
                    "att": {
                        "home": 43,
                        "away": 57
                    },
                    "def": {
                        "home": 52,
                        "away": 48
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
                        "home": 40,
                        "away": 60
                    }
                }
            }
        ],
        "2026-12-21": [
            {
                "league": "Serie A",
                "date": "2026-12-21",
                "time": "00:00",
                "home": "Genoa",
                "away": "Udinese",
                "stadium": "Luigi Ferraris",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/495.png",
                "awayLogo": "https://media.api-sports.io/football/teams/494.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Genoa or draw",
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
                        "home": 48,
                        "away": 52
                    },
                    "poisson": {
                        "home": 56,
                        "away": 44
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
                        "minute": "68",
                        "player": "Oier Zarraga",
                        "team": "away"
                    },
                    {
                        "minute": "77",
                        "player": "Idrissa Gueye",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "-5",
                        "player": "Daniele De Rossi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "83",
                        "player": "Oier Zarraga",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Enzo Ebosse",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Vítor Manuel Carvalho Oliveira",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-12-21",
                "time": "00:30",
                "home": "Alaves",
                "away": "Elche",
                "stadium": "Estadio de Mendizorroza",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/542.png",
                "awayLogo": "https://media.api-sports.io/football/teams/797.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Alaves or draw",
                "comparison": {
                    "form": {
                        "home": 82,
                        "away": 18
                    },
                    "att": {
                        "home": 77,
                        "away": 23
                    },
                    "def": {
                        "home": 53,
                        "away": 47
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
                        "minute": "59",
                        "player": "Toni Martínez",
                        "team": "home"
                    },
                    {
                        "minute": "71",
                        "player": "Lucas Boyé",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "44",
                        "player": "Angel Pérez Hidalgo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Nahuel Tenaglia",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Toni Martínez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "69",
                        "player": "Abderrahmane Rebbach",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Ezequiel Ponce",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-12-21",
                "time": "00:30",
                "home": "Getafe",
                "away": "Levante",
                "stadium": "Coliseum Alfonso Pérez",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/546.png",
                "awayLogo": "https://media.api-sports.io/football/teams/539.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Levante",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 0,
                        "away": 100
                    },
                    "def": {
                        "home": 47,
                        "away": 53
                    },
                    "poisson": {
                        "home": 66,
                        "away": 34
                    },
                    "h2h": {
                        "home": 25,
                        "away": 75
                    },
                    "goals": {
                        "home": 38,
                        "away": 63
                    }
                },
                "goals": [
                    {
                        "minute": "90+1",
                        "player": "Enes Ünal",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "2",
                        "player": "Johan Mojica",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "26",
                        "player": "Daniel Carvajal",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Nacho Pérez Gómez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Andrés García",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "59",
                        "player": "Iván Romero",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Nacho Pérez Gómez",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "90+6",
                        "player": "Yanis Musuayi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+7",
                        "player": "Ramón Terrats",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-21",
                "time": "00:30",
                "home": "Union St. Gilloise",
                "away": "Club Brugge KV",
                "stadium": "Stade Joseph Marien",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/1393.png",
                "awayLogo": "https://media.api-sports.io/football/teams/569.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Union St. Gilloise or draw",
                "comparison": {
                    "form": {
                        "home": 60,
                        "away": 40
                    },
                    "att": {
                        "home": 46,
                        "away": 54
                    },
                    "def": {
                        "home": 80,
                        "away": 20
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
                        "home": 33,
                        "away": 67
                    }
                },
                "goals": [
                    {
                        "minute": "4",
                        "player": "Kamiel Van De Perre",
                        "team": "home"
                    },
                    {
                        "minute": "28",
                        "player": "Massire Sylla",
                        "team": "home"
                    },
                    {
                        "minute": "32",
                        "player": "Kevin Rodriguez",
                        "team": "home"
                    },
                    {
                        "minute": "73",
                        "player": "Nicolo Tresoldi",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "-5",
                        "player": "David Hubert",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Félix Lemaréchal",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Guilherme Smith",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Brandon Mechele",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-21",
                "time": "01:00",
                "home": "Estrela",
                "away": "Maritimo",
                "stadium": "Estadio Jose Gomes",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/15130.png",
                "awayLogo": "https://media.api-sports.io/football/teams/214.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Estrela or draw",
                "comparison": {
                    "form": {
                        "home": 100,
                        "away": 0
                    },
                    "att": {
                        "home": 64,
                        "away": 36
                    },
                    "def": {
                        "home": 61,
                        "away": 39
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
                        "minute": "29",
                        "player": "Simo Bouzaidi",
                        "team": "away"
                    },
                    {
                        "minute": "47",
                        "player": "Leandro Antonetti",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "17",
                        "player": "Martín Tejón",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Eddy Doué",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Simo Bouzaidi",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-21",
                "time": "01:15",
                "home": "KVC Westerlo",
                "away": "Gent",
                "stadium": "Het Kuipje",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/261.png",
                "awayLogo": "https://media.api-sports.io/football/teams/631.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Gent",
                "comparison": {
                    "form": {
                        "home": 0,
                        "away": 100
                    },
                    "att": {
                        "home": 43,
                        "away": 57
                    },
                    "def": {
                        "home": 36,
                        "away": 64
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
                        "minute": "13",
                        "player": "Isa Sakamoto",
                        "team": "home"
                    },
                    {
                        "minute": "29",
                        "player": "Norman Bassette",
                        "team": "home"
                    },
                    {
                        "minute": "71",
                        "player": "Shunsuke Saito",
                        "team": "home"
                    },
                    {
                        "minute": "87",
                        "player": "Josue Vergara",
                        "team": "away"
                    },
                    {
                        "minute": "90+2",
                        "player": "Josue Vergara",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "18",
                        "player": "Norman Bassette",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "28",
                        "player": "Mamadou Diallo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "63",
                        "player": "Tiago Araújo",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Bundesliga",
                "date": "2026-12-21",
                "time": "01:30",
                "home": "FC Schalke 04",
                "away": "Borussia Mönchengladbach",
                "stadium": "VELTINS-Arena",
                "round": "Pekan 14",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/174.png",
                "awayLogo": "https://media.api-sports.io/football/teams/163.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Borussia Mönchengladbach",
                "comparison": {
                    "form": {
                        "home": 67,
                        "away": 33
                    },
                    "att": {
                        "home": 42,
                        "away": 58
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 0,
                        "away": 100
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 36,
                        "away": 64
                    }
                },
                "goals": [
                    {
                        "minute": "30",
                        "player": "Hwang Hee-Chan",
                        "team": "home"
                    },
                    {
                        "minute": "50",
                        "player": "Tim Kleindienst",
                        "team": "away"
                    },
                    {
                        "minute": "90+4",
                        "player": "Mertcan Ayhan",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "17",
                        "player": "Florian Neuhaus",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "33",
                        "player": "Adrian Tobias Gantenbein",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Zento Uno",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Mertcan Ayhan",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Eredivisie",
                "date": "2026-12-21",
                "time": "02:00",
                "home": "PSV Eindhoven",
                "away": "PEC Zwolle",
                "stadium": "Philips Stadion",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/197.png",
                "awayLogo": "https://media.api-sports.io/football/teams/193.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : PSV Eindhoven",
                "comparison": {
                    "form": {
                        "home": 71,
                        "away": 29
                    },
                    "att": {
                        "home": 79,
                        "away": 21
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 85,
                        "away": 15
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 83,
                        "away": 17
                    }
                },
                "goals": [
                    {
                        "minute": "52",
                        "player": "Ricardo Pepi",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "50",
                        "player": "Sherel Floranus",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Younes Namli",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Kodai Sano",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Serie A",
                "date": "2026-12-21",
                "time": "02:45",
                "home": "Atalanta",
                "away": "Napoli",
                "stadium": "New Balance Arena",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/499.png",
                "awayLogo": "https://media.api-sports.io/football/teams/492.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Atalanta or draw",
                "comparison": {
                    "form": {
                        "home": 65,
                        "away": 35
                    },
                    "att": {
                        "home": 80,
                        "away": 20
                    },
                    "def": {
                        "home": 30,
                        "away": 70
                    },
                    "poisson": {
                        "home": 48,
                        "away": 52
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 61,
                        "away": 39
                    }
                },
                "goals": [
                    {
                        "minute": "15",
                        "player": "Rasmus Hojlund",
                        "team": "away"
                    },
                    {
                        "minute": "40",
                        "player": "Franck Kessié",
                        "team": "home"
                    },
                    {
                        "minute": "45+1",
                        "player": "Scott McTominay",
                        "team": "away"
                    },
                    {
                        "minute": "65",
                        "player": "Nikola Krstović",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "55",
                        "player": "Franck Kessié",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-12-21",
                "time": "03:00",
                "home": "Deportivo La Coruna",
                "away": "Real Madrid",
                "stadium": "Estadio de Riazor",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/544.png",
                "awayLogo": "https://media.api-sports.io/football/teams/541.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Winner : Real Madrid",
                "comparison": {
                    "form": {
                        "home": 33,
                        "away": 67
                    },
                    "att": {
                        "home": 28,
                        "away": 72
                    },
                    "def": {
                        "home": 29,
                        "away": 71
                    },
                    "poisson": {
                        "home": 24,
                        "away": 76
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
                        "minute": "20",
                        "player": "Kylian Mbappé",
                        "team": "away"
                    },
                    {
                        "minute": "65",
                        "player": "Kylian Mbappé",
                        "team": "away"
                    },
                    {
                        "minute": "78",
                        "player": "Jude Bellingham",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "13",
                        "player": "Eduardo Camavinga",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Miguel Loureiro",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Kylian Mbappé",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Marc Casadó",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Adria Altimira",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-21",
                "time": "03:30",
                "home": "Santa Clara",
                "away": "Vitória SC",
                "stadium": "Estádio de São Miguel",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/227.png",
                "awayLogo": "https://media.api-sports.io/football/teams/224.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Santa Clara or draw",
                "comparison": {
                    "form": {
                        "home": 54,
                        "away": 46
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
                        "home": 79,
                        "away": 21
                    },
                    "h2h": {
                        "home": 40,
                        "away": 60
                    },
                    "goals": {
                        "home": 42,
                        "away": 58
                    }
                },
                "goals": [
                    {
                        "minute": "63",
                        "player": "Gustavo Silva",
                        "team": "away"
                    },
                    {
                        "minute": "90+6",
                        "player": "Luis Fernando Santos Oliveira",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "28",
                        "player": "Lohann Doucet",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "41",
                        "player": "Fábio Samuel Amorim Silva",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "Henrique Silva",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "Toni Borevković",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+9",
                        "player": "Luis Fernando Santos Oliveira",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-12-22": [
            {
                "league": "Super Lig",
                "date": "2026-12-22",
                "time": "00:00",
                "home": "Trabzonspor",
                "away": "Kocaelispor",
                "stadium": "Papara Park",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/998.png",
                "awayLogo": "https://media.api-sports.io/football/teams/7411.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Trabzonspor or draw",
                "comparison": {
                    "form": {
                        "home": 52,
                        "away": 48
                    },
                    "att": {
                        "home": 47,
                        "away": 53
                    },
                    "def": {
                        "home": 63,
                        "away": 38
                    },
                    "poisson": {
                        "home": 93,
                        "away": 7
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 75,
                        "away": 25
                    }
                },
                "goals": [
                    {
                        "minute": "90+5",
                        "player": "Tobias Gulliksen",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "36",
                        "player": "Sidny Lopes Cabral",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Tayfur Bingöl",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "Gonçalo Sousa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "Ruslan Malinovskyi",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-22",
                "time": "01:45",
                "home": "Rio Ave",
                "away": "Benfica",
                "stadium": "Estádio dos Arcos",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 5,
                "homeLogo": "https://media.api-sports.io/football/teams/226.png",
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
                        "home": 25,
                        "away": 75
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
                        "home": 10,
                        "away": 90
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 25,
                        "away": 75
                    }
                },
                "goals": [
                    {
                        "minute": "11",
                        "player": "Tamble Ulisses Folgado Monteiro",
                        "team": "home"
                    },
                    {
                        "minute": "19",
                        "player": "Alexander Bah",
                        "team": "away"
                    },
                    {
                        "minute": "32",
                        "player": "Vangelis Pavlidis",
                        "team": "away"
                    },
                    {
                        "minute": "58",
                        "player": "Vangelis Pavlidis",
                        "team": "away"
                    },
                    {
                        "minute": "65",
                        "player": "Claudio Echeverri",
                        "team": "away"
                    },
                    {
                        "minute": "84",
                        "player": "Malik Sellouki",
                        "team": "home"
                    },
                    {
                        "minute": "86",
                        "player": "Heorhii Sudakov",
                        "team": "away"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-22",
                "time": "03:00",
                "home": "Chelsea",
                "away": "Aston Villa",
                "stadium": "Stamford Bridge",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/49.png",
                "awayLogo": "https://media.api-sports.io/football/teams/66.png",
                "prediction": "2 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Combo Double chance : Chelsea or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 44,
                        "away": 56
                    },
                    "att": {
                        "home": 46,
                        "away": 54
                    },
                    "def": {
                        "home": 35,
                        "away": 65
                    },
                    "poisson": {
                        "home": 46,
                        "away": 54
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 61,
                        "away": 39
                    }
                },
                "goals": [
                    {
                        "minute": "9",
                        "player": "Alysson",
                        "team": "away"
                    },
                    {
                        "minute": "37",
                        "player": "Alysson",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "21",
                        "player": "John McGinn",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "Zion Suzuki",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "36",
                        "player": "Levi Colwill",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "42",
                        "player": "João Gomes",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "55",
                        "player": "João Gomes",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "68",
                        "player": " Alysson Edward Franco da Rocha",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+7",
                        "player": "Valentin Barco",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "LaLiga",
                "date": "2026-12-22",
                "time": "03:00",
                "home": "Athletic Club",
                "away": "Real Betis",
                "stadium": "San Mamés Stadium",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/531.png",
                "awayLogo": "https://media.api-sports.io/football/teams/543.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Athletic Club or draw",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 52,
                        "away": 48
                    },
                    "def": {
                        "home": 57,
                        "away": 43
                    },
                    "poisson": {
                        "home": 57,
                        "away": 43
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
                        "minute": "10",
                        "player": "N. Deossa",
                        "team": "away"
                    },
                    {
                        "minute": "49",
                        "player": "R. Navarro",
                        "team": "home"
                    },
                    {
                        "minute": "66",
                        "player": "N. Williams",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "44",
                        "player": "Iñaki Williams",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "45+4",
                        "player": "Aymeric Laporte",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "51",
                        "player": "Junior Firpo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+7",
                        "player": "Nelson Deossa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+7",
                        "player": "Natan",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-22",
                "time": "03:45",
                "home": "Famalicao",
                "away": "FC Porto",
                "stadium": "Estadio Municipal 22 de Junho",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 4,
                "homeLogo": "https://media.api-sports.io/football/teams/242.png",
                "awayLogo": "https://media.api-sports.io/football/teams/212.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Winner : FC Porto",
                "comparison": {
                    "form": {
                        "home": 35,
                        "away": 65
                    },
                    "att": {
                        "home": 32,
                        "away": 68
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 22,
                        "away": 78
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 33,
                        "away": 67
                    }
                },
                "goals": [
                    {
                        "minute": "15",
                        "player": "Samuel Aghehowa",
                        "team": "away"
                    },
                    {
                        "minute": "26",
                        "player": "Óscar Aranda Subiela",
                        "team": "home"
                    },
                    {
                        "minute": "30",
                        "player": "Samuel Aghehowa",
                        "team": "away"
                    },
                    {
                        "minute": "45+2",
                        "player": "Borja Sainz",
                        "team": "away"
                    },
                    {
                        "minute": "50",
                        "player": "Óscar Aranda Subiela",
                        "team": "home"
                    },
                    {
                        "minute": "60",
                        "player": "Óscar Aranda Subiela",
                        "team": "home"
                    },
                    {
                        "minute": "66",
                        "player": "Pablo Rosario",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "19",
                        "player": "Eduardo Gabriel Aquino Cossa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "21",
                        "player": "Tom Van De Looi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "34",
                        "player": "Jakub Kiwior",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "39",
                        "player": "Victor Froholdt",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Alberto Costa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Pedro Santos",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Pedro Bondo Francisco",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "William Gomes",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Jan Bednarek",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Tamás Szűcs",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-22",
                "time": "15:30",
                "home": "PSIM Yogyakarta",
                "away": "Garudayaksa",
                "stadium": "Stadion Sultan Agung",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/4235.png",
                "awayLogo": "https://media.api-sports.io/football/teams/26645.png",
                "prediction": "3 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Double chance : PSIM Yogyakarta or draw",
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
                        "home": 74,
                        "away": 26
                    },
                    "poisson": {
                        "home": 59,
                        "away": 41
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
                        "player": "E. Vidal",
                        "team": "home"
                    },
                    {
                        "minute": "24",
                        "player": "C. Iury",
                        "team": "away"
                    },
                    {
                        "minute": "58",
                        "player": "E. Vidal",
                        "team": "home"
                    },
                    {
                        "minute": "83",
                        "player": "R. Abiyoso",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "36",
                        "player": "C. Iury",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "57",
                        "player": "H. Hehanusa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "W. Prasetyo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "B. Rubio",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-22",
                "time": "15:30",
                "home": "Dewa United",
                "away": "Bali United",
                "stadium": "Indomilk Arena",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/17902.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2448.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Dewa United or draw",
                "comparison": {
                    "form": {
                        "home": 65,
                        "away": 35
                    },
                    "att": {
                        "home": 65,
                        "away": 35
                    },
                    "def": {
                        "home": 80,
                        "away": 20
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
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "64",
                        "player": "I. Jaya",
                        "team": "away"
                    },
                    {
                        "minute": "88",
                        "player": "N. Sadaoui",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "38",
                        "player": "T. Geypens",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "57",
                        "player": "Jean Mangabeira",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "70",
                        "player": "J. van der Sande",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "A. Setiawan",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "B. Fatari",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-22",
                "time": "15:30",
                "home": "Java United",
                "away": "PSS Sleman",
                "stadium": "Gelora Kie Raha Stadium",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/22409.png",
                "awayLogo": "https://media.api-sports.io/football/teams/3882.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Java United or draw",
                "comparison": {
                    "form": {
                        "home": 54,
                        "away": 46
                    },
                    "att": {
                        "home": 41,
                        "away": 59
                    },
                    "def": {
                        "home": 72,
                        "away": 28
                    },
                    "poisson": {
                        "home": 72,
                        "away": 28
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 100,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "1",
                        "player": "F. Injai",
                        "team": "away"
                    },
                    {
                        "minute": "31",
                        "player": "Ciro",
                        "team": "home"
                    },
                    {
                        "minute": "79",
                        "player": "Gustavo",
                        "team": "home"
                    },
                    {
                        "minute": "85",
                        "player": "A. Alfareza",
                        "team": "away"
                    },
                    {
                        "minute": "88",
                        "player": "D. da Silva",
                        "team": "home"
                    },
                    {
                        "minute": "90+1",
                        "player": "Gustavo Tocantins",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "30",
                        "player": "F. Injai",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "M. Bagayoko",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "D. Dion",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "D. da Silva",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Y. Sayuri",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-22",
                "time": "19:00",
                "home": "Persebaya Surabaya",
                "away": "Persik Kediri",
                "stadium": "Gelora Bung Tomo Stadium",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/2446.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4241.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Persebaya Surabaya or draw",
                "comparison": {
                    "form": {
                        "home": 0,
                        "away": 100
                    },
                    "att": {
                        "home": 7,
                        "away": 93
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 51,
                        "away": 49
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
                        "minute": "35",
                        "player": "S. Castel",
                        "team": "away"
                    },
                    {
                        "minute": "72",
                        "player": "Jose Enrique",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "27",
                        "player": "M. D. Asraf Huwaidi Syam",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "32",
                        "player": "T. Firmansyah",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "J. Park",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "62",
                        "player": "A. Catur",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "I. Garcia",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "83",
                        "player": "E. Barbosa",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-22",
                "time": "19:00",
                "home": "Persijap",
                "away": "Persija",
                "stadium": "Gelora Bumi Kartini Stadium",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 4,
                "homeLogo": "https://media.api-sports.io/football/teams/11132.png",
                "awayLogo": "https://media.api-sports.io/football/teams/10134.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Double chance : draw or Persija",
                "comparison": {
                    "form": {
                        "home": 0,
                        "away": 100
                    },
                    "att": {
                        "home": 36,
                        "away": 64
                    },
                    "def": {
                        "home": 12,
                        "away": 88
                    },
                    "poisson": {
                        "home": 17,
                        "away": 83
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 0,
                        "away": 100
                    }
                },
                "goals": [
                    {
                        "minute": "3",
                        "player": "Kwon Chang-Hoon",
                        "team": "away"
                    },
                    {
                        "minute": "45+2",
                        "player": "A. Jeremejeff",
                        "team": "away"
                    },
                    {
                        "minute": "63",
                        "player": "A. Fadlillah",
                        "team": "home"
                    },
                    {
                        "minute": "70",
                        "player": "D. Kolinger",
                        "team": "away"
                    },
                    {
                        "minute": "90+1",
                        "player": "I. Mamut",
                        "team": "away"
                    }
                ]
            }
        ],
        "2026-12-23": [
            {
                "league": "Primeira Liga",
                "date": "2026-12-23",
                "time": "01:45",
                "home": "SC Braga",
                "away": "Academico Viseu",
                "stadium": "Estádio Municipal de Braga",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/217.png",
                "awayLogo": "https://media.api-sports.io/football/teams/238.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : SC Braga or draw",
                "comparison": {
                    "form": {
                        "home": 71,
                        "away": 29
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 57,
                        "away": 43
                    },
                    "poisson": {
                        "home": 57,
                        "away": 43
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
                        "player": "Gabriel Silva",
                        "team": "home"
                    },
                    {
                        "minute": "69",
                        "player": "Nils Mortimer",
                        "team": "away"
                    },
                    {
                        "minute": "76",
                        "player": "Pau Victor",
                        "team": "home"
                    },
                    {
                        "minute": "90",
                        "player": "André Clóvis",
                        "team": "away"
                    },
                    {
                        "minute": "90+4",
                        "player": "Ricardo Horta",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "51",
                        "player": "Pau Victor",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Ewerton Ferreira da Silva",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Bruno Miguel Nogueira Pinheiro",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-23",
                "time": "03:45",
                "home": "Sporting CP",
                "away": "Estoril",
                "stadium": "Estádio José Alvalade",
                "round": "Pekan 15",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/228.png",
                "awayLogo": "https://media.api-sports.io/football/teams/230.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Winner : Sporting CP",
                "comparison": {
                    "form": {
                        "home": 75,
                        "away": 25
                    },
                    "att": {
                        "home": 71,
                        "away": 29
                    },
                    "def": {
                        "home": 73,
                        "away": 27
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
                        "home": 92,
                        "away": 8
                    }
                },
                "goals": [
                    {
                        "minute": "36",
                        "player": "Yanis Begraoui",
                        "team": "away"
                    },
                    {
                        "minute": "49",
                        "player": "Rodrigo Zalazar",
                        "team": "home"
                    },
                    {
                        "minute": "62",
                        "player": "Luís Guilherme",
                        "team": "home"
                    },
                    {
                        "minute": "75",
                        "player": "Fotis Ioannidis",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "10",
                        "player": "Antef Tsoungui",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "12",
                        "player": "Francisco Reis Ferreira",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "35",
                        "player": "Paulo Alexandre Rodrigues Fonseca",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+1",
                        "player": "Silas Andersen",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+2",
                        "player": "Ricard Sanchez Sendra",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "Axel Camblan",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Flávio Gonçalves",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Jordan Holsgrove",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-23",
                "time": "15:30",
                "home": "Persepam Madura Utd",
                "away": "Persita",
                "stadium": "Gelora Ratu Pamelingan",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/2444.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4244.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Persita",
                "comparison": {
                    "form": {
                        "home": 33,
                        "away": 67
                    },
                    "att": {
                        "home": 36,
                        "away": 64
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 46,
                        "away": 54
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
                        "minute": "15",
                        "player": "P. Ganet",
                        "team": "away"
                    },
                    {
                        "minute": "56",
                        "player": "P. Monteiro",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "61",
                        "player": "T. Hidayat",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Mendonca",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "J. Guseynov",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-23",
                "time": "19:00",
                "home": "Persib Bandung",
                "away": "Bhayangkara FC",
                "stadium": "Gelora Bandung Lautan Api Stadium",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2445.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2443.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Persib Bandung",
                "comparison": {
                    "form": {
                        "home": 60,
                        "away": 40
                    },
                    "att": {
                        "home": 80,
                        "away": 20
                    },
                    "def": {
                        "home": 36,
                        "away": 64
                    },
                    "poisson": {
                        "home": 77,
                        "away": 23
                    },
                    "h2h": {
                        "home": 93,
                        "away": 7
                    },
                    "goals": {
                        "home": 71,
                        "away": 29
                    }
                },
                "cards": [
                    {
                        "minute": "76",
                        "player": "K. Sibille",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "P. Matricardi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "L. Guaycochea",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "M. Klok",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-12-24": [
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-24",
                "time": "15:30",
                "home": "Pusamania Borneo",
                "away": "Arema FC",
                "stadium": "Stadion Segiri",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2442.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2438.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Pusamania Borneo or draw",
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
                        "home": 68,
                        "away": 32
                    },
                    "poisson": {
                        "home": 51,
                        "away": 49
                    },
                    "h2h": {
                        "home": 93,
                        "away": 7
                    },
                    "goals": {
                        "home": 75,
                        "away": 25
                    }
                },
                "goals": [
                    {
                        "minute": "60",
                        "player": "Rodrigo Varanda",
                        "team": "home"
                    },
                    {
                        "minute": "66",
                        "player": "M. Astina",
                        "team": "home"
                    },
                    {
                        "minute": "73",
                        "player": "Rodrigo Varanda",
                        "team": "home"
                    },
                    {
                        "minute": "88",
                        "player": "H. Samir",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "38",
                        "player": "A. Warman",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-12-26": [
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-26",
                "time": "15:30",
                "home": "Bali United",
                "away": "Persebaya Surabaya",
                "stadium": "Kapten I Wayan Dipta Stadium",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 4,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2448.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2446.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Bali United or draw",
                "comparison": {
                    "form": {
                        "home": 100,
                        "away": 0
                    },
                    "att": {
                        "home": 83,
                        "away": 17
                    },
                    "def": {
                        "home": 53,
                        "away": 47
                    },
                    "poisson": {
                        "home": 91,
                        "away": 9
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 53,
                        "away": 47
                    }
                },
                "goals": [
                    {
                        "minute": "19",
                        "player": "R. Fajrin",
                        "team": "home"
                    },
                    {
                        "minute": "45+5",
                        "player": "I. Jaya",
                        "team": "home"
                    },
                    {
                        "minute": "61",
                        "player": "R. Balk",
                        "team": "home"
                    },
                    {
                        "minute": "90+4",
                        "player": "T. Made",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "13",
                        "player": "T. Goppel",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "38",
                        "player": "Jefferson",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "58",
                        "player": "T. Yachida",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "S. Putra",
                        "team": "away",
                        "type": "red"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-26",
                "time": "15:30",
                "home": "Java United",
                "away": "Dewa United",
                "stadium": "Gelora Kie Raha Stadium",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 5,
                "homeLogo": "https://media.api-sports.io/football/teams/22409.png",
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
                        "home": 39,
                        "away": 61
                    },
                    "att": {
                        "home": 38,
                        "away": 62
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 32,
                        "away": 68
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
                        "minute": "14",
                        "player": "Deni Junior",
                        "team": "away"
                    },
                    {
                        "minute": "49",
                        "player": "Deni Junior",
                        "team": "away"
                    },
                    {
                        "minute": "51",
                        "player": "T. Marukawa",
                        "team": "away"
                    },
                    {
                        "minute": "63",
                        "player": "E. Vikri",
                        "team": "away"
                    },
                    {
                        "minute": "87",
                        "player": "Deni Junior",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "10",
                        "player": "A. Ballah",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "25",
                        "player": "D. da Silva",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-26",
                "time": "19:00",
                "home": "PSS Sleman",
                "away": "Persija",
                "stadium": "Maguwoharjo Stadium",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/3882.png",
                "awayLogo": "https://media.api-sports.io/football/teams/10134.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Persija",
                "comparison": {
                    "form": {
                        "home": 41,
                        "away": 59
                    },
                    "att": {
                        "home": 58,
                        "away": 42
                    },
                    "def": {
                        "home": 14,
                        "away": 86
                    },
                    "poisson": {
                        "home": 30,
                        "away": 70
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
                        "player": "Kwon Chang-Hoon",
                        "team": "away"
                    },
                    {
                        "minute": "67",
                        "player": "Gustavo Tocantins",
                        "team": "home"
                    },
                    {
                        "minute": "86",
                        "player": "M. Drajad",
                        "team": "home"
                    },
                    {
                        "minute": "90+4",
                        "player": "I. Mamut",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "45+2",
                        "player": "C. Nduwarugira",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "72",
                        "player": "D. Dion",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "Witan",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-26",
                "time": "19:00",
                "home": "Persijap",
                "away": "PSM Makassar",
                "stadium": "Gelora Bumi Kartini Stadium",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/11132.png",
                "awayLogo": "https://media.api-sports.io/football/teams/2441.png",
                "prediction": "1 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or PSM Makassar",
                "comparison": {
                    "form": {
                        "home": 0,
                        "away": 100
                    },
                    "att": {
                        "home": 38,
                        "away": 62
                    },
                    "def": {
                        "home": 29,
                        "away": 71
                    },
                    "poisson": {
                        "home": 26,
                        "away": 74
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
                        "minute": "36",
                        "player": "F. Aditia",
                        "team": "away"
                    },
                    {
                        "minute": "40",
                        "player": "S. Aguero",
                        "team": "away"
                    },
                    {
                        "minute": "78",
                        "player": "N. Lalic",
                        "team": "away"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-26",
                "time": "19:00",
                "home": "Garudayaksa",
                "away": "Isenmulang Kalteng",
                "stadium": "Pakansari Stadium",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/26645.png",
                "awayLogo": "https://media.api-sports.io/football/teams/24993.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Isenmulang Kalteng",
                "comparison": {
                    "form": {
                        "home": 30,
                        "away": 70
                    },
                    "att": {
                        "home": 36,
                        "away": 64
                    },
                    "def": {
                        "home": 35,
                        "away": 65
                    },
                    "poisson": {
                        "home": 55,
                        "away": 45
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
                        "minute": "67",
                        "player": "R. Ariyanto",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "51",
                        "player": "T. Numberi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "70",
                        "player": "J. Jean",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "M. Manneh",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-26",
                "time": "19:30",
                "home": "Aston Villa",
                "away": "Leeds",
                "stadium": "Villa Park",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/66.png",
                "awayLogo": "https://media.api-sports.io/football/teams/63.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Aston Villa or draw",
                "comparison": {
                    "form": {
                        "home": 52,
                        "away": 48
                    },
                    "att": {
                        "home": 65,
                        "away": 35
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 47,
                        "away": 53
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
                        "minute": "16",
                        "player": "Nicolas Jackson",
                        "team": "home"
                    },
                    {
                        "minute": "28",
                        "player": "Ilia Gruev",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "23",
                        "player": "Melvin Bard",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "31",
                        "player": "Matty Cash",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "59",
                        "player": "Boubacar Kamara",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "75",
                        "player": "Ross Barkley",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Noah Okafor",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-26",
                "time": "19:30",
                "home": "Club Brugge KV",
                "away": "Charleroi",
                "stadium": "Jan Breydel Stadium",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/569.png",
                "awayLogo": "https://media.api-sports.io/football/teams/736.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Club Brugge KV or draw",
                "comparison": {
                    "form": {
                        "home": 62,
                        "away": 38
                    },
                    "att": {
                        "home": 55,
                        "away": 45
                    },
                    "def": {
                        "home": 53,
                        "away": 47
                    },
                    "poisson": {
                        "home": 64,
                        "away": 36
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
                        "minute": "41",
                        "player": "Nicolo Tresoldi",
                        "team": "home"
                    },
                    {
                        "minute": "51",
                        "player": "Joaquin Seys",
                        "team": "home"
                    },
                    {
                        "minute": "66",
                        "player": "Aurelien Scheidler",
                        "team": "away"
                    },
                    {
                        "minute": "86",
                        "player": "Freddy Mbemba",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "15",
                        "player": "Cheveyo Tsawa",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "20",
                        "player": "Freddie Potts",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "41",
                        "player": "Aurelien Scheidler",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "44",
                        "player": "Amine Boukamir",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Nicolo Tresoldi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+4",
                        "player": "Joaquin Seys",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-26",
                "time": "22:00",
                "home": "Fulham",
                "away": "Brighton",
                "stadium": "Craven Cottage",
                "round": "Pekan 17",
                "statusCode": "1H",
                "minuteDisplay": "26'",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/36.png",
                "awayLogo": "https://media.api-sports.io/football/teams/51.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Brighton",
                "comparison": {
                    "form": {
                        "home": 20,
                        "away": 80
                    },
                    "att": {
                        "home": 40,
                        "away": 60
                    },
                    "def": {
                        "home": 17,
                        "away": 83
                    },
                    "poisson": {
                        "home": 28,
                        "away": 72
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
                        "minute": "6",
                        "player": "Jack Hinshelwood",
                        "team": "away"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-26",
                "time": "22:00",
                "home": "Everton",
                "away": "Sunderland",
                "stadium": "Hill Dickinson Stadium",
                "round": "Pekan 17",
                "statusCode": "1H",
                "minuteDisplay": "26'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/45.png",
                "awayLogo": "https://media.api-sports.io/football/teams/746.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Everton or draw",
                "comparison": {
                    "form": {
                        "home": 29,
                        "away": 71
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
                        "home": 67,
                        "away": 33
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 57,
                        "away": 43
                    }
                }
            },
            {
                "league": "Premier League",
                "date": "2026-12-26",
                "time": "22:00",
                "home": "Tottenham",
                "away": "Bournemouth",
                "stadium": "Tottenham Hotspur Stadium",
                "round": "Pekan 17",
                "statusCode": "1H",
                "minuteDisplay": "25'",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/47.png",
                "awayLogo": "https://media.api-sports.io/football/teams/35.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Bournemouth",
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
                        "home": 57,
                        "away": 43
                    },
                    "poisson": {
                        "home": 58,
                        "away": 42
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 47,
                        "away": 53
                    }
                },
                "goals": [
                    {
                        "minute": "12",
                        "player": "James Maddison",
                        "team": "home"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-26",
                "time": "22:00",
                "home": "Ipswich",
                "away": "Brentford",
                "stadium": "Portman Road Stadium",
                "round": "Pekan 17",
                "statusCode": "1H",
                "minuteDisplay": "26'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/57.png",
                "awayLogo": "https://media.api-sports.io/football/teams/55.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Winner : Brentford",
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
                        "home": 32,
                        "away": 68
                    },
                    "poisson": {
                        "home": 26,
                        "away": 74
                    },
                    "h2h": {
                        "home": 7,
                        "away": 93
                    },
                    "goals": {
                        "home": 31,
                        "away": 69
                    }
                },
                "cards": [
                    {
                        "minute": "3",
                        "player": "Leif Davis",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-26",
                "time": "22:00",
                "home": "Kortrijk",
                "away": "Cercle Brugge",
                "stadium": "Guldensporen Stadion",
                "round": "Pekan 16",
                "statusCode": "1H",
                "minuteDisplay": "23'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/734.png",
                "awayLogo": "https://media.api-sports.io/football/teams/741.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Cercle Brugge",
                "comparison": {
                    "form": {
                        "home": 17,
                        "away": 83
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 41,
                        "away": 59
                    },
                    "poisson": {
                        "home": 30,
                        "away": 70
                    },
                    "h2h": {
                        "home": 62,
                        "away": 38
                    },
                    "goals": {
                        "home": 58,
                        "away": 42
                    }
                },
                "cards": [
                    {
                        "minute": "20",
                        "player": "Geoffrey Kondo",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-26",
                "time": "22:00",
                "home": "Celtic",
                "away": "Motherwell",
                "stadium": "Celtic Park",
                "round": "Pekan 20",
                "statusCode": "1H",
                "minuteDisplay": "27'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/247.png",
                "awayLogo": "https://media.api-sports.io/football/teams/256.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : Celtic",
                "comparison": {
                    "form": {
                        "home": 63,
                        "away": 37
                    },
                    "att": {
                        "home": 73,
                        "away": 27
                    },
                    "def": {
                        "home": 45,
                        "away": 55
                    },
                    "poisson": {
                        "home": 83,
                        "away": 17
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 61,
                        "away": 39
                    }
                }
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-26",
                "time": "22:00",
                "home": "Dundee",
                "away": "ST Mirren",
                "stadium": "Dens Park",
                "round": "Pekan 20",
                "statusCode": "1H",
                "minuteDisplay": "24'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/253.png",
                "awayLogo": "https://media.api-sports.io/football/teams/251.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or ST Mirren",
                "comparison": {
                    "form": {
                        "home": 30,
                        "away": 70
                    },
                    "att": {
                        "home": 25,
                        "away": 75
                    },
                    "def": {
                        "home": 55,
                        "away": 45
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
                        "home": 56,
                        "away": 44
                    }
                }
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-26",
                "time": "22:00",
                "home": "ST Johnstone",
                "away": "Aberdeen",
                "stadium": "McDiarmid Park",
                "round": "Pekan 20",
                "statusCode": "1H",
                "minuteDisplay": "24'",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/258.png",
                "awayLogo": "https://media.api-sports.io/football/teams/252.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Aberdeen and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 50,
                        "away": 50
                    },
                    "att": {
                        "home": 75,
                        "away": 25
                    },
                    "def": {
                        "home": 38,
                        "away": 63
                    },
                    "poisson": {
                        "home": 54,
                        "away": 46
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
                        "minute": "6",
                        "player": "Kevin Nisbet",
                        "team": "away"
                    },
                    {
                        "minute": "10",
                        "player": "Mats Knoester",
                        "team": "away"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-26",
                "time": "22:00",
                "home": "Falkirk",
                "away": "Dundee Utd",
                "stadium": "Falkirk Stadium",
                "round": "Pekan 20",
                "statusCode": "1H",
                "minuteDisplay": "25'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/1389.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1386.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Falkirk or draw",
                "comparison": {
                    "form": {
                        "home": 33,
                        "away": 67
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 68,
                        "away": 32
                    },
                    "poisson": {
                        "home": 54,
                        "away": 46
                    },
                    "h2h": {
                        "home": 62,
                        "away": 38
                    },
                    "goals": {
                        "home": 59,
                        "away": 41
                    }
                }
            }
        ],
        "2026-12-27": [
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-27",
                "time": "00:15",
                "home": "OH Leuven",
                "away": "KVC Westerlo",
                "stadium": "Den Dreef Stadium",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/260.png",
                "awayLogo": "https://media.api-sports.io/football/teams/261.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : OH Leuven or draw",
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
                        "home": 75,
                        "away": 25
                    },
                    "poisson": {
                        "home": 52,
                        "away": 48
                    },
                    "h2h": {
                        "home": 7,
                        "away": 93
                    },
                    "goals": {
                        "home": 23,
                        "away": 77
                    }
                },
                "cards": [
                    {
                        "minute": "25",
                        "player": "Birger Verstraete",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Davis Opoku",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Botond Balogh",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Oscar Gil Regaño",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-27",
                "time": "00:30",
                "home": "Hull City",
                "away": "Liverpool",
                "stadium": "MKM Stadium",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/64.png",
                "awayLogo": "https://media.api-sports.io/football/teams/40.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Hull City or draw",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
                    },
                    "att": {
                        "home": 64,
                        "away": 36
                    },
                    "def": {
                        "home": 55,
                        "away": 45
                    },
                    "poisson": {
                        "home": 54,
                        "away": 46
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
                        "minute": "45+1",
                        "player": "Alexis Mac Allister",
                        "team": "away"
                    },
                    {
                        "minute": "60",
                        "player": "John Egan",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "38",
                        "player": "Brooke Norton-Cuffy",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "77",
                        "player": "Regan Slater",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "Milos Kerkez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Lucas Gourna-Douath",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-27",
                "time": "00:45",
                "home": "Kilmarnock",
                "away": "Rangers",
                "stadium": "The BBSP Stadium Rugby Park",
                "round": "Pekan 20",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 4,
                "homeLogo": "https://media.api-sports.io/football/teams/250.png",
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
                        "home": 38,
                        "away": 63
                    },
                    "att": {
                        "home": 39,
                        "away": 61
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 24,
                        "away": 76
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 22,
                        "away": 78
                    }
                },
                "goals": [
                    {
                        "minute": "6",
                        "player": "Emmanuel Fernandez",
                        "team": "away"
                    },
                    {
                        "minute": "32",
                        "player": "Ryan Naderi",
                        "team": "away"
                    },
                    {
                        "minute": "56",
                        "player": "Cathal McCarthy",
                        "team": "home"
                    },
                    {
                        "minute": "70",
                        "player": "Min-su Kim",
                        "team": "away"
                    },
                    {
                        "minute": "75",
                        "player": "Greg Kiltie",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "40",
                        "player": "Jamie Brandon",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "81",
                        "player": "Robbie Deas",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-27",
                "time": "02:45",
                "home": "Standard Liege",
                "away": "Union St. Gilloise",
                "stadium": "Stade Maurice Dufrasne",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/733.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1393.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Union St. Gilloise",
                "comparison": {
                    "form": {
                        "home": 41,
                        "away": 59
                    },
                    "att": {
                        "home": 48,
                        "away": 52
                    },
                    "def": {
                        "home": 27,
                        "away": 73
                    },
                    "poisson": {
                        "home": 21,
                        "away": 79
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 18,
                        "away": 82
                    }
                },
                "goals": [
                    {
                        "minute": "79",
                        "player": "Massire Sylla",
                        "team": "away"
                    },
                    {
                        "minute": "89",
                        "player": "Ilan Hurtevent",
                        "team": "away"
                    },
                    {
                        "minute": "90+2",
                        "player": "Dylan Aquino",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "65",
                        "player": "Rayan Touzghar",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Relebohile Mofokeng",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-27",
                "time": "02:45",
                "home": "RAAL La Louvière",
                "away": "SK Beveren",
                "stadium": "Easi Arena",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/5902.png",
                "awayLogo": "https://media.api-sports.io/football/teams/738.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : RAAL La Louvière or draw",
                "comparison": {
                    "form": {
                        "home": 38,
                        "away": 62
                    },
                    "att": {
                        "home": 58,
                        "away": 42
                    },
                    "def": {
                        "home": 31,
                        "away": 69
                    },
                    "poisson": {
                        "home": 75,
                        "away": 25
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 100,
                        "away": 0
                    }
                },
                "goals": [
                    {
                        "minute": "66",
                        "player": "Jearl Margaritha",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "21",
                        "player": "Chris Lokesa",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "74",
                        "player": "Nolan Gillot",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Djibril Lamego",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-27",
                "time": "03:00",
                "home": "Newcastle",
                "away": "Manchester City",
                "stadium": "St James' Park",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/34.png",
                "awayLogo": "https://media.api-sports.io/football/teams/50.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Manchester City",
                "comparison": {
                    "form": {
                        "home": 57,
                        "away": 43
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
                        "home": 33,
                        "away": 67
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
                        "minute": "17",
                        "player": "Erling Haaland",
                        "team": "away"
                    },
                    {
                        "minute": "41",
                        "player": "Jacob Murphy",
                        "team": "home"
                    },
                    {
                        "minute": "44",
                        "player": "Jeremy Doku",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "90+8",
                        "player": "Rayan Cherki",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-27",
                "time": "15:30",
                "home": "Bhayangkara FC",
                "away": "Persik Kediri",
                "stadium": "Stadion Sumpah Pemuda",
                "round": "Pekan 17",
                "statusCode": "2H",
                "minuteDisplay": "77'",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2443.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4241.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : Bhayangkara FC or draw and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 43,
                        "away": 57
                    },
                    "att": {
                        "home": 24,
                        "away": 76
                    },
                    "def": {
                        "home": 86,
                        "away": 14
                    },
                    "poisson": {
                        "home": 89,
                        "away": 11
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 64,
                        "away": 36
                    }
                },
                "goals": [
                    {
                        "minute": "10",
                        "player": "J. Brenes",
                        "team": "home"
                    },
                    {
                        "minute": "71",
                        "player": "J. Brenes",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "9",
                        "player": "H. Al Malik",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "12",
                        "player": "F. Andika",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "17",
                        "player": "F. Murari",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "29",
                        "player": "M. Sidibe",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "D. Pamungkas",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "51",
                        "player": "W. Subo",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-12-28": [
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-28",
                "time": "00:30",
                "home": "Gent",
                "away": "Antwerp",
                "stadium": "Planet Group Arena",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/631.png",
                "awayLogo": "https://media.api-sports.io/football/teams/740.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Gent or draw",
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
                        "home": 44,
                        "away": 56
                    },
                    "poisson": {
                        "home": 80,
                        "away": 20
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 40,
                        "away": 60
                    }
                },
                "goals": [
                    {
                        "minute": "9",
                        "player": "J. Vergara",
                        "team": "home"
                    },
                    {
                        "minute": "70",
                        "player": "T. Araujo",
                        "team": "home"
                    },
                    {
                        "minute": "87",
                        "player": "M. Volckaert",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "59",
                        "player": "Carlos Mejia",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "82",
                        "player": "Leonardo Lopes",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Jupiler Pro League",
                "date": "2026-12-28",
                "time": "01:15",
                "home": "KV Mechelen",
                "away": "Zulte Waregem",
                "stadium": "Achter de Kazerne",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/266.png",
                "awayLogo": "https://media.api-sports.io/football/teams/600.png",
                "prediction": "1 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Winner : Zulte Waregem and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 11,
                        "away": 89
                    },
                    "att": {
                        "home": 21,
                        "away": 79
                    },
                    "def": {
                        "home": 42,
                        "away": 58
                    },
                    "poisson": {
                        "home": 37,
                        "away": 63
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 55,
                        "away": 45
                    }
                },
                "goals": [
                    {
                        "minute": "51",
                        "player": "Simion Michez",
                        "team": "home"
                    },
                    {
                        "minute": "75",
                        "player": "Malcolm Bendele Lohunanu-Mbasi",
                        "team": "home"
                    },
                    {
                        "minute": "89",
                        "player": "Hemsley Akpa-Chukwu",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "20",
                        "player": "Laurent Lemoine",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Youssoupha Mbodji",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "Enrique Lofolomo",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-28",
                "time": "02:00",
                "home": "Crystal Palace",
                "away": "Arsenal",
                "stadium": "Selhurst Park",
                "round": "Pekan 17",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/52.png",
                "awayLogo": "https://media.api-sports.io/football/teams/42.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Arsenal",
                "comparison": {
                    "form": {
                        "home": 36,
                        "away": 64
                    },
                    "att": {
                        "home": 48,
                        "away": 52
                    },
                    "def": {
                        "home": 39,
                        "away": 61
                    },
                    "poisson": {
                        "home": 29,
                        "away": 71
                    },
                    "h2h": {
                        "home": 7,
                        "away": 93
                    },
                    "goals": {
                        "home": 29,
                        "away": 71
                    }
                },
                "goals": [
                    {
                        "minute": "71",
                        "player": "K. Havertz",
                        "team": "away"
                    },
                    {
                        "minute": "80",
                        "player": "A. Disasi",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "9",
                        "player": "Chris Richards",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "48",
                        "player": "Dario Osorio",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "48",
                        "player": "Ben White",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "50",
                        "player": "Riccardo Calafiori",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "54",
                        "player": "Max Dowman",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Liga 1 (Indonesia)",
                "date": "2026-12-28",
                "time": "15:30",
                "home": "Arema FC",
                "away": "Persita",
                "stadium": "Kanjuruhan",
                "round": "Pekan 17",
                "statusCode": "1H",
                "minuteDisplay": "34'",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/2438.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4244.png",
                "prediction": "1 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Persita and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 27,
                        "away": 73
                    },
                    "att": {
                        "home": 47,
                        "away": 53
                    },
                    "def": {
                        "home": 23,
                        "away": 77
                    },
                    "poisson": {
                        "home": 31,
                        "away": 69
                    },
                    "h2h": {
                        "home": 40,
                        "away": 60
                    },
                    "goals": {
                        "home": 53,
                        "away": 47
                    }
                },
                "cards": [
                    {
                        "minute": "27",
                        "player": "A. Fikri",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-12-29": [
            {
                "league": "Primeira Liga",
                "date": "2026-12-29",
                "time": "01:00",
                "home": "Maritimo",
                "away": "SC Braga",
                "stadium": "Estádio do Marítimo",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/214.png",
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
                        "home": 9,
                        "away": 91
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 44,
                        "away": 56
                    },
                    "poisson": {
                        "home": 34,
                        "away": 66
                    },
                    "h2h": {
                        "home": 40,
                        "away": 60
                    },
                    "goals": {
                        "home": 25,
                        "away": 75
                    }
                },
                "goals": [
                    {
                        "minute": "53",
                        "player": "Gabriel Silva",
                        "team": "away"
                    },
                    {
                        "minute": "58",
                        "player": "Gabriel Silva",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "52",
                        "player": "Maxime Dominguez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Raphael Guzzo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "68",
                        "player": "Demir Ege Tıknaz",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Romain Correia",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Vladan Danilović",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-29",
                "time": "01:45",
                "home": "GIL Vicente",
                "away": "Arouca",
                "stadium": "Estadio Cidade de Barcelos",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/762.png",
                "awayLogo": "https://media.api-sports.io/football/teams/240.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : GIL Vicente or draw",
                "comparison": {
                    "form": {
                        "home": 75,
                        "away": 25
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
                        "home": 56,
                        "away": 44
                    },
                    "h2h": {
                        "home": 36,
                        "away": 64
                    },
                    "goals": {
                        "home": 44,
                        "away": 56
                    }
                },
                "goals": [
                    {
                        "minute": "13",
                        "player": "Alfonso Trezza",
                        "team": "away"
                    },
                    {
                        "minute": "29",
                        "player": "Andreas Lausen",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "39",
                        "player": "Luís Miguel Correia Pinto",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "48",
                        "player": "Walace França",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "55",
                        "player": "Lee Hyun-ju ",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "65",
                        "player": "Pablo Gozálbez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "78",
                        "player": "Leo Shahar",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-29",
                "time": "03:45",
                "home": "FC Porto",
                "away": "Nacional",
                "stadium": "Estádio do Dragão",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/212.png",
                "awayLogo": "https://media.api-sports.io/football/teams/225.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Winner : FC Porto",
                "comparison": {
                    "form": {
                        "home": 57,
                        "away": 43
                    },
                    "att": {
                        "home": 72,
                        "away": 28
                    },
                    "def": {
                        "home": 43,
                        "away": 57
                    },
                    "poisson": {
                        "home": 87,
                        "away": 13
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
                        "minute": "12",
                        "player": "Samuel Aghehowa",
                        "team": "home"
                    },
                    {
                        "minute": "20",
                        "player": "Njoya Abdel",
                        "team": "away"
                    },
                    {
                        "minute": "33",
                        "player": "Borja Sainz",
                        "team": "home"
                    },
                    {
                        "minute": "49",
                        "player": "Jan Bednarek",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "70",
                        "player": "Song Min-kyu",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-12-30": [
            {
                "league": "Primeira Liga",
                "date": "2026-12-30",
                "time": "01:45",
                "home": "Casa Pia",
                "away": "Famalicao",
                "stadium": "Estadio Municipal de Rio Maior",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/4716.png",
                "awayLogo": "https://media.api-sports.io/football/teams/242.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Famalicao",
                "comparison": {
                    "form": {
                        "home": 36,
                        "away": 64
                    },
                    "att": {
                        "home": 36,
                        "away": 64
                    },
                    "def": {
                        "home": 65,
                        "away": 35
                    },
                    "poisson": {
                        "home": 11,
                        "away": 89
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 27,
                        "away": 73
                    }
                },
                "goals": [
                    {
                        "minute": "4",
                        "player": "Óscar Aranda Subiela",
                        "team": "away"
                    },
                    {
                        "minute": "27",
                        "player": "Mohamed Salah El Boukammiri",
                        "team": "home"
                    },
                    {
                        "minute": "53",
                        "player": "Georgios Koutsias",
                        "team": "away"
                    },
                    {
                        "minute": "90+5",
                        "player": "Benjamin Pauwels",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "86",
                        "player": "Umar Abubakar",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+1",
                        "player": "Pedro Bondo Francisco",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-30",
                "time": "02:30",
                "home": "Tottenham",
                "away": "Brighton",
                "stadium": "Tottenham Hotspur Stadium",
                "round": "Pekan 18",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/47.png",
                "awayLogo": "https://media.api-sports.io/football/teams/51.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Brighton",
                "comparison": {
                    "form": {
                        "home": 31,
                        "away": 69
                    },
                    "att": {
                        "home": 29,
                        "away": 71
                    },
                    "def": {
                        "home": 14,
                        "away": 86
                    },
                    "poisson": {
                        "home": 39,
                        "away": 61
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
                        "minute": "4",
                        "player": "Omar Marmoush",
                        "team": "home"
                    },
                    {
                        "minute": "33",
                        "player": "Charalampos Kostoulas",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "21",
                        "player": "Conor Gallagher",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "38",
                        "player": "Omar Marmoush",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "38",
                        "player": "Ferdi Kadıoğlu",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "40",
                        "player": "Charalampos Kostoulas",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "52",
                        "player": "Diego Gómez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "80",
                        "player": "James Maddison",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Pedro Porro",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+2",
                        "player": "Mats Wieffer",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-30",
                "time": "02:30",
                "home": "Hull City",
                "away": "Leeds",
                "stadium": "MKM Stadium",
                "round": "Pekan 18",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 5,
                "homeLogo": "https://media.api-sports.io/football/teams/64.png",
                "awayLogo": "https://media.api-sports.io/football/teams/63.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Leeds and -3.5 goals",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 58,
                        "away": 42
                    },
                    "def": {
                        "home": 56,
                        "away": 44
                    },
                    "poisson": {
                        "home": 68,
                        "away": 32
                    },
                    "h2h": {
                        "home": 25,
                        "away": 75
                    },
                    "goals": {
                        "home": 36,
                        "away": 64
                    }
                },
                "goals": [
                    {
                        "minute": "5",
                        "player": "Dominic Calvert-Lewin",
                        "team": "away"
                    },
                    {
                        "minute": "37",
                        "player": "James Justin",
                        "team": "away"
                    },
                    {
                        "minute": "40",
                        "player": "Nico Elvedi",
                        "team": "away"
                    },
                    {
                        "minute": "80",
                        "player": "Anton Stach",
                        "team": "away"
                    },
                    {
                        "minute": "87",
                        "player": "Anton Stach",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "25",
                        "player": "Sorba Thomas",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "50",
                        "player": "Semi Ajayi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "73",
                        "player": "Matt Crooks",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-30",
                "time": "03:15",
                "home": "Everton",
                "away": "Manchester City",
                "stadium": "Hill Dickinson Stadium",
                "round": "Pekan 18",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/45.png",
                "awayLogo": "https://media.api-sports.io/football/teams/50.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Double chance : draw or Manchester City",
                "comparison": {
                    "form": {
                        "home": 8,
                        "away": 92
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 38,
                        "away": 63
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
                        "home": 29,
                        "away": 71
                    }
                },
                "cards": [
                    {
                        "minute": "23",
                        "player": "Jérémy Doku",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "84",
                        "player": "Enzo Fernández",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-30",
                "time": "03:45",
                "home": "Benfica",
                "away": "Sporting CP",
                "stadium": "Estádio da Luz",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/211.png",
                "awayLogo": "https://media.api-sports.io/football/teams/228.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Benfica or draw",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
                    },
                    "att": {
                        "home": 63,
                        "away": 37
                    },
                    "def": {
                        "home": 45,
                        "away": 55
                    },
                    "poisson": {
                        "home": 52,
                        "away": 48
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
                        "minute": "5",
                        "player": "Rodrigo Zalazar",
                        "team": "away"
                    },
                    {
                        "minute": "25",
                        "player": "Vangelis Pavlidis",
                        "team": "home"
                    },
                    {
                        "minute": "34",
                        "player": "Gianluca Prestianni",
                        "team": "home"
                    },
                    {
                        "minute": "90+1",
                        "player": "Gonçalo Inácio",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "13",
                        "player": "Luis Suárez",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "23",
                        "player": "Rodrigo Zalazar",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "28",
                        "player": "Enzo Barrenechea",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45",
                        "player": "Gianluca Prestianni",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "Sergi Altimira",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "72",
                        "player": "Pedro Lima Barros",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Maximiliano Araujo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "João Palhinha",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            }
        ],
        "2026-12-31": [
            {
                "league": "Premier League",
                "date": "2026-12-31",
                "time": "02:30",
                "home": "Manchester United",
                "away": "Sunderland",
                "stadium": "Old Trafford",
                "round": "Pekan 18",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/33.png",
                "awayLogo": "https://media.api-sports.io/football/teams/746.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Manchester United or draw",
                "comparison": {
                    "form": {
                        "home": 43,
                        "away": 57
                    },
                    "att": {
                        "home": 53,
                        "away": 47
                    },
                    "def": {
                        "home": 43,
                        "away": 57
                    },
                    "poisson": {
                        "home": 54,
                        "away": 46
                    },
                    "h2h": {
                        "home": 71,
                        "away": 29
                    },
                    "goals": {
                        "home": 75,
                        "away": 25
                    }
                },
                "goals": [
                    {
                        "minute": "2",
                        "player": "M. Rashford",
                        "team": "home"
                    },
                    {
                        "minute": "67",
                        "player": "B. Fernandes",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "26",
                        "player": "Bryan Mbeumo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "32",
                        "player": "Jocelin Ta Bi",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "34",
                        "player": "Luke Shaw",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "58",
                        "player": "Andrey Santos",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Luke O'Nien",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "67",
                        "player": "Amad Diallo",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "83",
                        "player": "Patrick Dorgu",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-31",
                "time": "02:30",
                "home": "Newcastle",
                "away": "Nottingham Forest",
                "stadium": "St James' Park",
                "round": "Pekan 18",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/34.png",
                "awayLogo": "https://media.api-sports.io/football/teams/65.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Newcastle or draw",
                "comparison": {
                    "form": {
                        "home": 60,
                        "away": 40
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 55,
                        "away": 45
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
                        "home": 65,
                        "away": 35
                    }
                },
                "goals": [
                    {
                        "minute": "10",
                        "player": "H. Barnes",
                        "team": "home"
                    },
                    {
                        "minute": "20",
                        "player": "H. Barnes",
                        "team": "home"
                    },
                    {
                        "minute": "49",
                        "player": "L. Delap",
                        "team": "away"
                    },
                    {
                        "minute": "62",
                        "player": "M. Gibbs-White",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "23",
                        "player": "Liam Delap",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "39",
                        "player": "Malick Thiaw",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "72",
                        "player": "Nikola Milenković",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Dan Burn",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "90+3",
                        "player": "Joelinton",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-31",
                "time": "02:30",
                "home": "Fulham",
                "away": "Arsenal",
                "stadium": "Craven Cottage",
                "round": "Pekan 18",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/36.png",
                "awayLogo": "https://media.api-sports.io/football/teams/42.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Double chance : draw or Arsenal",
                "comparison": {
                    "form": {
                        "home": 18,
                        "away": 82
                    },
                    "att": {
                        "home": 23,
                        "away": 77
                    },
                    "def": {
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 25,
                        "away": 75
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
                        "minute": "12",
                        "player": "C. Bassey",
                        "team": "home"
                    },
                    {
                        "minute": "20",
                        "player": "P. Hincapie",
                        "team": "away"
                    },
                    {
                        "minute": "41",
                        "player": "C. Tzolis",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "83",
                        "player": "Antonee Robinson",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Jurriën Timber",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-31",
                "time": "02:30",
                "home": "Crystal Palace",
                "away": "Bournemouth",
                "stadium": "Selhurst Park",
                "round": "Pekan 18",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/52.png",
                "awayLogo": "https://media.api-sports.io/football/teams/35.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 35,
                    "draw": 35,
                    "away": 30
                },
                "advice": "Double chance : Crystal Palace or draw",
                "comparison": {
                    "form": {
                        "home": 75,
                        "away": 25
                    },
                    "att": {
                        "home": 82,
                        "away": 18
                    },
                    "def": {
                        "home": 47,
                        "away": 53
                    },
                    "poisson": {
                        "home": 43,
                        "away": 57
                    },
                    "h2h": {
                        "home": 25,
                        "away": 75
                    },
                    "goals": {
                        "home": 30,
                        "away": 70
                    }
                },
                "goals": [
                    {
                        "minute": "72",
                        "player": "D. Brooks",
                        "team": "away"
                    },
                    {
                        "minute": "90",
                        "player": "J. Kluivert",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "5",
                        "player": "James Hill",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "13",
                        "player": "Axel Disasi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "26",
                        "player": "Daichi Kamada",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "45+4",
                        "player": "Ryan Christie",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+3",
                        "player": "Dean Henderson",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90+5",
                        "player": "Chris Richards",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-31",
                "time": "02:30",
                "home": "Coventry",
                "away": "Brentford",
                "stadium": "Coventry Building Society Arena",
                "round": "Pekan 18",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 3,
                "homeLogo": "https://media.api-sports.io/football/teams/1346.png",
                "awayLogo": "https://media.api-sports.io/football/teams/55.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Brentford",
                "comparison": {
                    "form": {
                        "home": 40,
                        "away": 60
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
                        "minute": "5",
                        "player": "J. Anthony",
                        "team": "away"
                    },
                    {
                        "minute": "27",
                        "player": "J. Rudoni",
                        "team": "home"
                    },
                    {
                        "minute": "45",
                        "player": "I. Thiago",
                        "team": "away"
                    },
                    {
                        "minute": "87",
                        "player": "F. Carvalho",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "10",
                        "player": "Frank Onyeka",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Frank Onyeka",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "66",
                        "player": "Frank Onyeka",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "76",
                        "player": "Stephen Mfuni",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "83",
                        "player": "Michael Kayode",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-31",
                "time": "02:45",
                "home": "Hibernian",
                "away": "ST Mirren",
                "stadium": "Easter Road",
                "round": "Pekan 21",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/249.png",
                "awayLogo": "https://media.api-sports.io/football/teams/251.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or ST Mirren",
                "comparison": {
                    "form": {
                        "home": 36,
                        "away": 64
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
                        "home": 41,
                        "away": 59
                    },
                    "h2h": {
                        "home": 75,
                        "away": 25
                    },
                    "goals": {
                        "home": 69,
                        "away": 31
                    }
                },
                "goals": [
                    {
                        "minute": "10",
                        "player": "T. Klidje",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "79",
                        "player": "Henry Fieldson",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "88",
                        "player": "Alexander Gogić",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-31",
                "time": "02:45",
                "home": "Kilmarnock",
                "away": "Falkirk",
                "stadium": "The BBSP Stadium Rugby Park",
                "round": "Pekan 21",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/250.png",
                "awayLogo": "https://media.api-sports.io/football/teams/1389.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Falkirk",
                "comparison": {
                    "form": {
                        "home": 67,
                        "away": 33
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
                        "home": 32,
                        "away": 68
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 32,
                        "away": 68
                    }
                },
                "goals": [
                    {
                        "minute": "22",
                        "player": "J. Hugill",
                        "team": "home"
                    },
                    {
                        "minute": "45",
                        "player": "J. Hugill",
                        "team": "home"
                    },
                    {
                        "minute": "83",
                        "player": "B. Parkinson",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "27",
                        "player": "Tom Lowery",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Cathal McCarthy",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Jacob Murrell",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "76",
                        "player": "Rory McKenzie",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "Mark O'Hara",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-31",
                "time": "02:45",
                "home": "Aberdeen",
                "away": "Motherwell",
                "stadium": "Pittodrie Stadium",
                "round": "Pekan 21",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/252.png",
                "awayLogo": "https://media.api-sports.io/football/teams/256.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Motherwell",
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
                        "home": 35,
                        "away": 65
                    },
                    "poisson": {
                        "home": 44,
                        "away": 56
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
                        "minute": "8",
                        "player": "L. Fadinger",
                        "team": "away"
                    },
                    {
                        "minute": "21",
                        "player": "K. Nisbet",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "20",
                        "player": "Lukas Fadinger",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "39",
                        "player": "Jack Milne",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "43",
                        "player": "Regan Charles-Cook",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-31",
                "time": "02:45",
                "home": "Rangers",
                "away": "Dundee",
                "stadium": "Ibrox Stadium",
                "round": "Pekan 21",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 3,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/257.png",
                "awayLogo": "https://media.api-sports.io/football/teams/253.png",
                "prediction": "3 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Winner : Rangers",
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
                        "home": 71,
                        "away": 29
                    },
                    "poisson": {
                        "home": 86,
                        "away": 14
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
                        "player": "M. Kim",
                        "team": "home"
                    },
                    {
                        "minute": "28",
                        "player": "M. Kim",
                        "team": "home"
                    },
                    {
                        "minute": "71",
                        "player": "J. Penrice",
                        "team": "home"
                    }
                ],
                "cards": [
                    {
                        "minute": "11",
                        "player": "Owen Goodman",
                        "team": "away",
                        "type": "red"
                    },
                    {
                        "minute": "22",
                        "player": "Emmanuel Fernandez",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "62",
                        "player": "James Penrice",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "64",
                        "player": "Joe Wright",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "89",
                        "player": "Drey Wright",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-31",
                "time": "02:45",
                "home": "ST Johnstone",
                "away": "Heart Of Midlothian",
                "stadium": "McDiarmid Park",
                "round": "Pekan 21",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 0,
                "homeLogo": "https://media.api-sports.io/football/teams/258.png",
                "awayLogo": "https://media.api-sports.io/football/teams/254.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Heart Of Midlothian and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 25,
                        "away": 75
                    },
                    "att": {
                        "home": 48,
                        "away": 52
                    },
                    "def": {
                        "home": 24,
                        "away": 76
                    },
                    "poisson": {
                        "home": 40,
                        "away": 60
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
                "cards": [
                    {
                        "minute": "5",
                        "player": "Cheick Diabate",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "59",
                        "player": "Pierre Landry Kabore",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "60",
                        "player": "Josh Fowler",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Scottish Premiership",
                "date": "2026-12-31",
                "time": "02:45",
                "home": "Dundee Utd",
                "away": "Celtic",
                "stadium": "CalForth Construction Arena",
                "round": "Pekan 21",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 2,
                "homeLogo": "https://media.api-sports.io/football/teams/1386.png",
                "awayLogo": "https://media.api-sports.io/football/teams/247.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Celtic",
                "comparison": {
                    "form": {
                        "home": 47,
                        "away": 53
                    },
                    "att": {
                        "home": 24,
                        "away": 76
                    },
                    "def": {
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 23,
                        "away": 77
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 35,
                        "away": 65
                    }
                },
                "goals": [
                    {
                        "minute": "19",
                        "player": "C. Duran",
                        "team": "away"
                    },
                    {
                        "minute": "42",
                        "player": "B. Esselink",
                        "team": "home"
                    },
                    {
                        "minute": "61",
                        "player": "C. Duran",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "62",
                        "player": "Dylan Tait",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "86",
                        "player": "Luke McCowan",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "87",
                        "player": "Joel van den Berg",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-31",
                "time": "03:15",
                "home": "Ipswich",
                "away": "Chelsea",
                "stadium": "Portman Road Stadium",
                "round": "Pekan 18",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 0,
                "awayScore": 4,
                "homeLogo": "https://media.api-sports.io/football/teams/57.png",
                "awayLogo": "https://media.api-sports.io/football/teams/49.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Chelsea",
                "comparison": {
                    "form": {
                        "home": 9,
                        "away": 91
                    },
                    "att": {
                        "home": 8,
                        "away": 92
                    },
                    "def": {
                        "home": 39,
                        "away": 61
                    },
                    "poisson": {
                        "home": 37,
                        "away": 63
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
                        "minute": "37",
                        "player": "M. Caicedo",
                        "team": "away"
                    },
                    {
                        "minute": "50",
                        "player": "M. Caicedo",
                        "team": "away"
                    },
                    {
                        "minute": "78",
                        "player": "M. Rogers",
                        "team": "away"
                    },
                    {
                        "minute": "83",
                        "player": "Joao Pedro",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "31",
                        "player": "Pep Chavarria",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "53",
                        "player": "Moises Caicedo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "82",
                        "player": "Abdul Fatawu Issahaku",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "90",
                        "player": "Marcelino Núñez",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Premier League",
                "date": "2026-12-31",
                "time": "03:15",
                "home": "Aston Villa",
                "away": "Liverpool",
                "stadium": "Villa Park",
                "round": "Pekan 18",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 2,
                "awayScore": 5,
                "homeLogo": "https://media.api-sports.io/football/teams/66.png",
                "awayLogo": "https://media.api-sports.io/football/teams/40.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Aston Villa or draw",
                "comparison": {
                    "form": {
                        "home": 62,
                        "away": 38
                    },
                    "att": {
                        "home": 75,
                        "away": 25
                    },
                    "def": {
                        "home": 60,
                        "away": 40
                    },
                    "poisson": {
                        "home": 42,
                        "away": 58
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
                        "minute": "21",
                        "player": "P. Torres",
                        "team": "home"
                    },
                    {
                        "minute": "26",
                        "player": "J. McGinn",
                        "team": "home"
                    },
                    {
                        "minute": "45",
                        "player": "T. Nyoni",
                        "team": "away"
                    },
                    {
                        "minute": "62",
                        "player": "A. Mac Allister",
                        "team": "away"
                    },
                    {
                        "minute": "71",
                        "player": "F. Chiesa",
                        "team": "away"
                    },
                    {
                        "minute": "87",
                        "player": "L. Koumas",
                        "team": "away"
                    },
                    {
                        "minute": "89",
                        "player": "F. Wirtz",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "40",
                        "player": "Tyrone Mings",
                        "team": "home",
                        "type": "red"
                    },
                    {
                        "minute": "45+5",
                        "player": "Johan Manzambi",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "56",
                        "player": "Ronald Araújo",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "71",
                        "player": "Alexis Mac Allister",
                        "team": "away",
                        "type": "yellow"
                    },
                    {
                        "minute": "85",
                        "player": "Taylor Harwood-Bellis",
                        "team": "home",
                        "type": "yellow"
                    }
                ]
            },
            {
                "league": "Primeira Liga",
                "date": "2026-12-31",
                "time": "03:15",
                "home": "Estoril",
                "away": "Alverca",
                "stadium": "Estádio António Coimbra da Mota",
                "round": "Pekan 16",
                "statusCode": "FT",
                "minuteDisplay": "FT",
                "homeScore": 1,
                "awayScore": 1,
                "homeLogo": "https://media.api-sports.io/football/teams/230.png",
                "awayLogo": "https://media.api-sports.io/football/teams/4724.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Alverca",
                "comparison": {
                    "form": {
                        "home": 36,
                        "away": 64
                    },
                    "att": {
                        "home": 33,
                        "away": 67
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
                        "home": 36,
                        "away": 64
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                },
                "goals": [
                    {
                        "minute": "3",
                        "player": "Y. Begraoui",
                        "team": "home"
                    },
                    {
                        "minute": "60",
                        "player": "S. Baseya",
                        "team": "away"
                    }
                ],
                "cards": [
                    {
                        "minute": "10",
                        "player": "Antef Tsoungui",
                        "team": "home",
                        "type": "yellow"
                    },
                    {
                        "minute": "25",
                        "player": "Ian Luccas",
                        "team": "away",
                        "type": "yellow"
                    }
                ]
            }
        ]
    },
    "upcoming": {
        "2027-01-03": [
            {
                "league": "Serie A",
                "date": "2027-01-03",
                "time": "00:00",
                "home": "AS Roma",
                "away": "Frosinone",
                "stadium": "Stadio Olimpico",
                "round": "Pekan 17",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/497.png",
                "awayLogo": "https://media.api-sports.io/football/teams/512.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Double chance : AS Roma or draw and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 46,
                        "away": 54
                    },
                    "att": {
                        "home": 43,
                        "away": 57
                    },
                    "def": {
                        "home": 71,
                        "away": 29
                    },
                    "poisson": {
                        "home": 75,
                        "away": 25
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 83,
                        "away": 17
                    }
                }
            },
            {
                "league": "Premier League",
                "date": "2027-01-03",
                "time": "00:30",
                "home": "Bournemouth",
                "away": "Aston Villa",
                "stadium": "Vitality Stadium",
                "round": "Pekan 19",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/35.png",
                "awayLogo": "https://media.api-sports.io/football/teams/66.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Aston Villa",
                "comparison": {
                    "form": {
                        "home": 29,
                        "away": 71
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
                        "home": 45,
                        "away": 55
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
            },
            {
                "league": "LaLiga",
                "date": "2027-01-03",
                "time": "00:30",
                "home": "Real Sociedad",
                "away": "Osasuna",
                "stadium": "Anoeta Stadium",
                "round": "Pekan 18",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/548.png",
                "awayLogo": "https://media.api-sports.io/football/teams/727.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Real Sociedad or draw",
                "comparison": {
                    "form": {
                        "home": 30,
                        "away": 70
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 39,
                        "away": 61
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
                        "home": 76,
                        "away": 24
                    }
                }
            },
            {
                "league": "Serie A",
                "date": "2027-01-03",
                "time": "02:45",
                "home": "Monza",
                "away": "AC Milan",
                "stadium": "Stadio Brianteo",
                "round": "Pekan 17",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/1579.png",
                "awayLogo": "https://media.api-sports.io/football/teams/489.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or AC Milan",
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
                        "home": 33,
                        "away": 67
                    },
                    "poisson": {
                        "home": 44,
                        "away": 56
                    },
                    "h2h": {
                        "home": 20,
                        "away": 80
                    },
                    "goals": {
                        "home": 31,
                        "away": 69
                    }
                }
            },
            {
                "league": "LaLiga",
                "date": "2027-01-03",
                "time": "03:00",
                "home": "Espanyol",
                "away": "Barcelona",
                "stadium": "RCDE Stadium",
                "round": "Pekan 18",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/540.png",
                "awayLogo": "https://media.api-sports.io/football/teams/529.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Winner : Barcelona",
                "comparison": {
                    "form": {
                        "home": 38,
                        "away": 63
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
                        "home": 13,
                        "away": 87
                    },
                    "h2h": {
                        "home": 0,
                        "away": 100
                    },
                    "goals": {
                        "home": 21,
                        "away": 79
                    }
                }
            },
            {
                "league": "Ligue 1",
                "date": "2027-01-03",
                "time": "03:00",
                "home": "Monaco",
                "away": "Nice",
                "stadium": "Stade Louis II",
                "round": "Pekan 15",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/91.png",
                "awayLogo": "https://media.api-sports.io/football/teams/84.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Monaco or draw",
                "comparison": {
                    "form": {
                        "home": 57,
                        "away": 43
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
                        "home": 69,
                        "away": 31
                    },
                    "h2h": {
                        "home": 62,
                        "away": 38
                    },
                    "goals": {
                        "home": 53,
                        "away": 47
                    }
                }
            },
            {
                "league": "Ligue 1",
                "date": "2027-01-03",
                "time": "03:00",
                "home": "Toulouse",
                "away": "Angers",
                "stadium": "Stadium Municipal",
                "round": "Pekan 15",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/96.png",
                "awayLogo": "https://media.api-sports.io/football/teams/77.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Toulouse or draw",
                "comparison": {
                    "form": {
                        "home": 73,
                        "away": 27
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 65,
                        "away": 35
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
                        "home": 64,
                        "away": 36
                    }
                }
            },
            {
                "league": "Ligue 1",
                "date": "2027-01-03",
                "time": "03:00",
                "home": "Lorient",
                "away": "Auxerre",
                "stadium": "Stade du Moustoir",
                "round": "Pekan 15",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/97.png",
                "awayLogo": "https://media.api-sports.io/football/teams/108.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Lorient or draw",
                "comparison": {
                    "form": {
                        "home": 77,
                        "away": 23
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
                        "home": 66,
                        "away": 34
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 50,
                        "away": 50
                    }
                }
            },
            {
                "league": "Ligue 1",
                "date": "2027-01-03",
                "time": "03:00",
                "home": "Estac Troyes",
                "away": "Rennes",
                "stadium": "Stade de l'Aube",
                "round": "Pekan 15",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/110.png",
                "awayLogo": "https://media.api-sports.io/football/teams/94.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Combo Double chance : draw or Rennes and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 46,
                        "away": 54
                    },
                    "att": {
                        "home": 33,
                        "away": 67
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
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 31,
                        "away": 69
                    }
                }
            },
            {
                "league": "Primeira Liga",
                "date": "2027-01-03",
                "time": "03:30",
                "home": "Sporting CP",
                "away": "Santa Clara",
                "stadium": "Estádio José Alvalade",
                "round": "Pekan 17",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/228.png",
                "awayLogo": "https://media.api-sports.io/football/teams/227.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Sporting CP or draw",
                "comparison": {
                    "form": {
                        "home": 53,
                        "away": 47
                    },
                    "att": {
                        "home": 55,
                        "away": 45
                    },
                    "def": {
                        "home": 38,
                        "away": 62
                    },
                    "poisson": {
                        "home": 44,
                        "away": 56
                    },
                    "h2h": {
                        "home": 100,
                        "away": 0
                    },
                    "goals": {
                        "home": 67,
                        "away": 33
                    }
                }
            },
            {
                "league": "Serie A",
                "date": "2027-01-03",
                "time": "18:30",
                "home": "Inter",
                "away": "Sassuolo",
                "stadium": "San Siro/Giuseppe Meazza",
                "round": "Pekan 17",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/505.png",
                "awayLogo": "https://media.api-sports.io/football/teams/488.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Combo Winner : Inter and +1.5 goals",
                "comparison": {
                    "form": {
                        "home": 56,
                        "away": 44
                    },
                    "att": {
                        "home": 77,
                        "away": 23
                    },
                    "def": {
                        "home": 29,
                        "away": 71
                    },
                    "poisson": {
                        "home": 83,
                        "away": 17
                    },
                    "h2h": {
                        "home": 60,
                        "away": 40
                    },
                    "goals": {
                        "home": 67,
                        "away": 33
                    }
                }
            },
            {
                "league": "Scottish Premiership",
                "date": "2027-01-03",
                "time": "19:00",
                "home": "Rangers",
                "away": "Celtic",
                "stadium": "Ibrox Stadium",
                "round": "Pekan 22",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/257.png",
                "awayLogo": "https://media.api-sports.io/football/teams/247.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Rangers or draw",
                "comparison": {
                    "form": {
                        "home": 54,
                        "away": 46
                    },
                    "att": {
                        "home": 53,
                        "away": 47
                    },
                    "def": {
                        "home": 57,
                        "away": 43
                    },
                    "poisson": {
                        "home": 63,
                        "away": 37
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
                "league": "LaLiga",
                "date": "2027-01-03",
                "time": "20:00",
                "home": "Villarreal",
                "away": "Sevilla",
                "stadium": "Estadio de la Cerámica",
                "round": "Pekan 18",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/533.png",
                "awayLogo": "https://media.api-sports.io/football/teams/536.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Villarreal or draw",
                "comparison": {
                    "form": {
                        "home": 52,
                        "away": 48
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 40,
                        "away": 60
                    },
                    "poisson": {
                        "home": 59,
                        "away": 41
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 59,
                        "away": 41
                    }
                }
            },
            {
                "league": "Premier League",
                "date": "2027-01-03",
                "time": "21:00",
                "home": "Chelsea",
                "away": "Newcastle",
                "stadium": "Stamford Bridge",
                "round": "Pekan 19",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/49.png",
                "awayLogo": "https://media.api-sports.io/football/teams/34.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Newcastle",
                "comparison": {
                    "form": {
                        "home": 59,
                        "away": 41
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
                        "home": 42,
                        "away": 58
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 33,
                        "away": 67
                    }
                }
            },
            {
                "league": "Serie A",
                "date": "2027-01-03",
                "time": "21:00",
                "home": "Udinese",
                "away": "Atalanta",
                "stadium": "Bluenergy Stadium",
                "round": "Pekan 17",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/494.png",
                "awayLogo": "https://media.api-sports.io/football/teams/499.png",
                "prediction": "2 - 3",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Atalanta",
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
                        "home": 30,
                        "away": 70
                    },
                    "h2h": {
                        "home": 38,
                        "away": 62
                    },
                    "goals": {
                        "home": 40,
                        "away": 60
                    }
                }
            },
            {
                "league": "Serie A",
                "date": "2027-01-03",
                "time": "21:00",
                "home": "Como",
                "away": "Lecce",
                "stadium": "Stadio Giuseppe Sinigaglia",
                "round": "Pekan 17",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/895.png",
                "awayLogo": "https://media.api-sports.io/football/teams/867.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 50,
                    "draw": 50,
                    "away": 33
                },
                "advice": "Double chance : Como or draw",
                "comparison": {
                    "form": {
                        "home": 77,
                        "away": 23
                    },
                    "att": {
                        "home": 73,
                        "away": 27
                    },
                    "def": {
                        "home": 73,
                        "away": 27
                    },
                    "poisson": {
                        "home": 89,
                        "away": 11
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 85,
                        "away": 15
                    }
                }
            },
            {
                "league": "Ligue 1",
                "date": "2027-01-03",
                "time": "21:00",
                "home": "Le Mans",
                "away": "Lyon",
                "stadium": "MMArena",
                "round": "Pekan 15",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/1298.png",
                "awayLogo": "https://media.api-sports.io/football/teams/80.png",
                "prediction": "1 - 1",
                "odds": {
                    "home": 33,
                    "draw": 33,
                    "away": 33
                },
                "advice": "No predictions available",
                "comparison": {
                    "form": {
                        "home": 57,
                        "away": 43
                    },
                    "att": {
                        "home": 55,
                        "away": 45
                    },
                    "def": {
                        "home": 57,
                        "away": 43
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
                }
            },
            {
                "league": "Scottish Premiership",
                "date": "2027-01-03",
                "time": "21:30",
                "home": "ST Mirren",
                "away": "Aberdeen",
                "stadium": "The SMiSA Stadium",
                "round": "Pekan 22",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/251.png",
                "awayLogo": "https://media.api-sports.io/football/teams/252.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Aberdeen",
                "comparison": {
                    "form": {
                        "home": 44,
                        "away": 56
                    },
                    "att": {
                        "home": 55,
                        "away": 45
                    },
                    "def": {
                        "home": 42,
                        "away": 58
                    },
                    "poisson": {
                        "home": 36,
                        "away": 64
                    },
                    "h2h": {
                        "home": 50,
                        "away": 50
                    },
                    "goals": {
                        "home": 53,
                        "away": 47
                    }
                }
            },
            {
                "league": "LaLiga",
                "date": "2027-01-03",
                "time": "22:15",
                "home": "Real Madrid",
                "away": "Getafe",
                "stadium": "Santiago Bernabéu Stadium",
                "round": "Pekan 18",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/541.png",
                "awayLogo": "https://media.api-sports.io/football/teams/546.png",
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
                        "home": 93,
                        "away": 7
                    },
                    "def": {
                        "home": 73,
                        "away": 27
                    },
                    "poisson": {
                        "home": 100,
                        "away": 0
                    },
                    "h2h": {
                        "home": 80,
                        "away": 20
                    },
                    "goals": {
                        "home": 86,
                        "away": 14
                    }
                }
            },
            {
                "league": "Primeira Liga",
                "date": "2027-01-03",
                "time": "22:30",
                "home": "Moreirense",
                "away": "Academico Viseu",
                "stadium": "Parque Joaquim Almeida Freitas",
                "round": "Pekan 16",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/215.png",
                "awayLogo": "https://media.api-sports.io/football/teams/238.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Moreirense or draw",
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
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 41,
                        "away": 59
                    },
                    "h2h": {
                        "home": 88,
                        "away": 13
                    },
                    "goals": {
                        "home": 80,
                        "away": 20
                    }
                }
            },
            {
                "league": "Ligue 1",
                "date": "2027-01-03",
                "time": "23:15",
                "home": "Lille",
                "away": "Strasbourg",
                "stadium": "Stade Pierre-Mauroy",
                "round": "Pekan 15",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/79.png",
                "awayLogo": "https://media.api-sports.io/football/teams/95.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Strasbourg",
                "comparison": {
                    "form": {
                        "home": 57,
                        "away": 43
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 53,
                        "away": 47
                    },
                    "poisson": {
                        "home": 67,
                        "away": 33
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 35,
                        "away": 65
                    }
                }
            },
            {
                "league": "Ligue 1",
                "date": "2027-01-03",
                "time": "23:15",
                "home": "Paris FC",
                "away": "Le Havre",
                "stadium": "Stade Jean-Bouin",
                "round": "Pekan 15",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/114.png",
                "awayLogo": "https://media.api-sports.io/football/teams/111.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Paris FC or draw",
                "comparison": {
                    "form": {
                        "home": 54,
                        "away": 46
                    },
                    "att": {
                        "home": 50,
                        "away": 50
                    },
                    "def": {
                        "home": 73,
                        "away": 27
                    },
                    "poisson": {
                        "home": 80,
                        "away": 20
                    },
                    "h2h": {
                        "home": 64,
                        "away": 36
                    },
                    "goals": {
                        "home": 57,
                        "away": 43
                    }
                }
            },
            {
                "league": "Premier League",
                "date": "2027-01-03",
                "time": "23:30",
                "home": "Manchester City",
                "away": "Tottenham",
                "stadium": "Etihad Stadium",
                "round": "Pekan 19",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/50.png",
                "awayLogo": "https://media.api-sports.io/football/teams/47.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Manchester City or draw",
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
                        "home": 50,
                        "away": 50
                    },
                    "poisson": {
                        "home": 67,
                        "away": 33
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 29,
                        "away": 71
                    }
                }
            }
        ],
        "2027-01-04": [
            {
                "league": "Serie A",
                "date": "2027-01-04",
                "time": "00:00",
                "home": "Parma",
                "away": "Napoli",
                "stadium": "Ennio Tardini",
                "round": "Pekan 17",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/523.png",
                "awayLogo": "https://media.api-sports.io/football/teams/492.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Napoli",
                "comparison": {
                    "form": {
                        "home": 33,
                        "away": 67
                    },
                    "att": {
                        "home": 43,
                        "away": 57
                    },
                    "def": {
                        "home": 24,
                        "away": 76
                    },
                    "poisson": {
                        "home": 27,
                        "away": 73
                    },
                    "h2h": {
                        "home": 25,
                        "away": 75
                    },
                    "goals": {
                        "home": 29,
                        "away": 71
                    }
                }
            },
            {
                "league": "LaLiga",
                "date": "2027-01-04",
                "time": "00:30",
                "home": "Malaga",
                "away": "Elche",
                "stadium": "La Rosaleda",
                "round": "Pekan 18",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/535.png",
                "awayLogo": "https://media.api-sports.io/football/teams/797.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Elche",
                "comparison": {
                    "form": {
                        "home": 0,
                        "away": 100
                    },
                    "att": {
                        "home": 67,
                        "away": 33
                    },
                    "def": {
                        "home": 29,
                        "away": 71
                    },
                    "poisson": {
                        "home": 26,
                        "away": 74
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 38,
                        "away": 63
                    }
                }
            },
            {
                "league": "LaLiga",
                "date": "2027-01-04",
                "time": "00:30",
                "home": "Racing Santander",
                "away": "Athletic Club",
                "stadium": "El Sardinero",
                "round": "Pekan 18",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/4665.png",
                "awayLogo": "https://media.api-sports.io/football/teams/531.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 34,
                    "draw": 50,
                    "away": 50
                },
                "advice": "Double chance : draw or Athletic Club",
                "comparison": {
                    "form": {
                        "home": 39,
                        "away": 61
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
                        "home": 39,
                        "away": 61
                    },
                    "h2h": {
                        "home": 15,
                        "away": 85
                    },
                    "goals": {
                        "home": 22,
                        "away": 78
                    }
                }
            },
            {
                "league": "Serie A",
                "date": "2027-01-04",
                "time": "02:45",
                "home": "Bologna",
                "away": "Juventus",
                "stadium": "Stadio Renato Dall'Ara",
                "round": "Pekan 17",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/500.png",
                "awayLogo": "https://media.api-sports.io/football/teams/496.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Juventus",
                "comparison": {
                    "form": {
                        "home": 47,
                        "away": 53
                    },
                    "att": {
                        "home": 33,
                        "away": 67
                    },
                    "def": {
                        "home": 56,
                        "away": 44
                    },
                    "poisson": {
                        "home": 44,
                        "away": 56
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
                "league": "Ligue 1",
                "date": "2027-01-04",
                "time": "02:45",
                "home": "Lens",
                "away": "Paris Saint Germain",
                "stadium": "Stade Bollaert-Delelis",
                "round": "Pekan 15",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/116.png",
                "awayLogo": "https://media.api-sports.io/football/teams/85.png",
                "prediction": "1 - 2",
                "odds": {
                    "home": 10,
                    "draw": 45,
                    "away": 45
                },
                "advice": "Double chance : draw or Paris Saint Germain",
                "comparison": {
                    "form": {
                        "home": 32,
                        "away": 68
                    },
                    "att": {
                        "home": 47,
                        "away": 53
                    },
                    "def": {
                        "home": 22,
                        "away": 78
                    },
                    "poisson": {
                        "home": 32,
                        "away": 68
                    },
                    "h2h": {
                        "home": 29,
                        "away": 71
                    },
                    "goals": {
                        "home": 30,
                        "away": 70
                    }
                }
            },
            {
                "league": "LaLiga",
                "date": "2027-01-04",
                "time": "03:00",
                "home": "Celta Vigo",
                "away": "Deportivo La Coruna",
                "stadium": "Municipal de Balaídos",
                "round": "Pekan 18",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/538.png",
                "awayLogo": "https://media.api-sports.io/football/teams/544.png",
                "prediction": "3 - 2",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Celta Vigo or draw",
                "comparison": {
                    "form": {
                        "home": 20,
                        "away": 80
                    },
                    "att": {
                        "home": 44,
                        "away": 56
                    },
                    "def": {
                        "home": 54,
                        "away": 46
                    },
                    "poisson": {
                        "home": 51,
                        "away": 49
                    },
                    "h2h": {
                        "home": 85,
                        "away": 15
                    },
                    "goals": {
                        "home": 71,
                        "away": 29
                    }
                }
            },
            {
                "league": "Primeira Liga",
                "date": "2027-01-04",
                "time": "03:30",
                "home": "Vitória SC",
                "away": "Rio Ave",
                "stadium": "Estádio D. Afonso Henriques",
                "round": "Pekan 16",
                "statusCode": "NS",
                "homeLogo": "https://media.api-sports.io/football/teams/224.png",
                "awayLogo": "https://media.api-sports.io/football/teams/226.png",
                "prediction": "2 - 1",
                "odds": {
                    "home": 45,
                    "draw": 45,
                    "away": 10
                },
                "advice": "Double chance : Vitória SC or draw",
                "comparison": {
                    "form": {
                        "home": 55,
                        "away": 45
                    },
                    "att": {
                        "home": 45,
                        "away": 55
                    },
                    "def": {
                        "home": 64,
                        "away": 36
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
                        "home": 80,
                        "away": 20
                    }
                }
            }
        ]
    },
    "predictionStats": {
        "thisMonth": 14,
        "correctScore": 182,
        "correctWinner": 995,
        "winnerAccuracy": 44,
        "ouAccuracy": 56,
        "month": "2027-01",
        "totalEvaluated": 2248,
        "ouEvaluated": 2248,
        "ouCorrect": 1252
    },
    "recentPredictions": [
        {
            "key": "Estoril|Alverca|03:15",
            "match": "Estoril vs Alverca",
            "predicted": "1 - 2",
            "result": "1 - 1",
            "correct": false
        },
        {
            "key": "Aston Villa|Liverpool|03:15",
            "match": "Aston Villa vs Liverpool",
            "predicted": "2 - 1",
            "result": "2 - 5",
            "correct": false
        },
        {
            "key": "Ipswich|Chelsea|03:15",
            "match": "Ipswich vs Chelsea",
            "predicted": "1 - 2",
            "result": "0 - 4",
            "correct": true
        },
        {
            "key": "Dundee Utd|Celtic|02:45",
            "match": "Dundee Utd vs Celtic",
            "predicted": "1 - 2",
            "result": "1 - 2",
            "correct": true
        },
        {
            "key": "ST Johnstone|Heart Of Midlothian|02:45",
            "match": "ST Johnstone vs Heart Of Midlothian",
            "predicted": "2 - 3",
            "result": "0 - 0",
            "correct": false
        },
        {
            "key": "Rangers|Dundee|02:45",
            "match": "Rangers vs Dundee",
            "predicted": "3 - 1",
            "result": "3 - 0",
            "correct": true
        },
        {
            "key": "Aberdeen|Motherwell|02:45",
            "match": "Aberdeen vs Motherwell",
            "predicted": "1 - 2",
            "result": "1 - 1",
            "correct": false
        },
        {
            "key": "Kilmarnock|Falkirk|02:45",
            "match": "Kilmarnock vs Falkirk",
            "predicted": "1 - 2",
            "result": "2 - 1",
            "correct": false
        },
        {
            "key": "Hibernian|ST Mirren|02:45",
            "match": "Hibernian vs ST Mirren",
            "predicted": "2 - 3",
            "result": "1 - 0",
            "correct": false
        },
        {
            "key": "Coventry|Brentford|02:30",
            "match": "Coventry vs Brentford",
            "predicted": "1 - 2",
            "result": "1 - 3",
            "correct": true
        },
        {
            "key": "Crystal Palace|Bournemouth|02:30",
            "match": "Crystal Palace vs Bournemouth",
            "predicted": "2 - 1",
            "result": "0 - 2",
            "correct": false
        },
        {
            "key": "Fulham|Arsenal|02:30",
            "match": "Fulham vs Arsenal",
            "predicted": "1 - 2",
            "result": "1 - 2",
            "correct": true
        },
        {
            "key": "Newcastle|Nottingham Forest|02:30",
            "match": "Newcastle vs Nottingham Forest",
            "predicted": "2 - 1",
            "result": "2 - 2",
            "correct": false
        },
        {
            "key": "Manchester United|Sunderland|02:30",
            "match": "Manchester United vs Sunderland",
            "predicted": "3 - 2",
            "result": "2 - 0",
            "correct": true
        },
        {
            "key": "Benfica|Sporting CP|03:45",
            "match": "Benfica vs Sporting CP",
            "predicted": "3 - 2",
            "result": "3 - 1",
            "correct": true
        },
        {
            "key": "Everton|Manchester City|03:15",
            "match": "Everton vs Manchester City",
            "predicted": "1 - 2",
            "result": "0 - 0",
            "correct": false
        },
        {
            "key": "Hull City|Leeds|02:30",
            "match": "Hull City vs Leeds",
            "predicted": "1 - 2",
            "result": "0 - 5",
            "correct": true
        },
        {
            "key": "Tottenham|Brighton|02:30",
            "match": "Tottenham vs Brighton",
            "predicted": "1 - 2",
            "result": "1 - 1",
            "correct": false
        },
        {
            "key": "Casa Pia|Famalicao|01:45",
            "match": "Casa Pia vs Famalicao",
            "predicted": "2 - 3",
            "result": "2 - 2",
            "correct": false
        },
        {
            "key": "FC Porto|Nacional|03:45",
            "match": "FC Porto vs Nacional",
            "predicted": "2 - 1",
            "result": "3 - 1",
            "correct": true
        }
    ]
};
