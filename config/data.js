const CONFIG = {
  "name": "Miskolczi Levente",
  "title": "Software Development & Testing Technician",
  "bio": "Szenvedélyes szoftverfejlesztő, aki szeret modern technológiákkal dolgozni és folyamatosan tanulni.",
  "email": "mlevente05@gmail.com",
  "location": "Budapest, Magyarország",
  "avatar": "",
  "socialLinks": {
    "linkedin": "https://www.linkedin.com/in/miskolczi-levente-99b60440b/"
  },
  "education": [
    {
      "institution": "Neumann János Egyetem",
      "degree": "Mérnökinformatikus BSc",
      "year": "2026 - ",
      "description": "Szoftvertechnológia specializáció\nLevelező szakon"
    },
    {
      "institution": "Ceglédi SZC Közgazdasági és Informatikai Technikum",
      "degree": "Szoftverfejlesztő és -tesztelő",
      "year": "2021 - 2026",
      "description": "C# Application (WPF, NUnit)\nBackend (Node.js, Sequelize, jest, supertest)\nFrontend (React Framework, Shadcn, zod, Axios)\nHTML, CSS, Javascript\nDatabase (MySQL)\nPython"
    }
  ],
  "skills": [
    {
      "category": "Frontend",
      "items": [
        { "name": "HTML / CSS", "level": 90 },
        { "name": "JavaScript", "level": 85 },
        { "name": "React", "level": 75 },
        { "name": "TypeScript", "level": 70 }
      ]
    },
    {
      "category": "Backend",
      "items": [
        { "name": "Node.js", "level": 80 },
        { "name": "Python", "level": 70 },
        { "name": "Express", "level": 75 }
      ]
    },
    {
      "category": "DevOps & Egyéb",
      "items": [
        { "name": "Git", "level": 85 },
        { "name": "Docker", "level": 60 },
        { "name": "Linux", "level": 60 }
      ]
    }
  ],
  "repos": [
    {
      "name": "GPASS app",
      "description": "Egy modern GPS alapú navigációs alkalmazás",
      "url": "https://github.com/MiskolcziLevente05/GPS_APP_SzKM",
      "language": "TypeScript",
    },
    {
      "name": "MSH",
      "description": "3D asset manager",
      "url": "https://github.com/MiskolcziLevente05/MSH",
      "language": "TypeScript",
    },
    {
      "name": "Vinted Price Monitor",
      "description": "Automated real-time price monitoring and scraping script",
      "url": "https://github.com/MiskolcziLevente05/vinted-price-monitor",
      "language": "Python",
    },
  ]
};

CONFIG.socialLinks.github = 'https://github.com/MiskolcziLevente05'
CONFIG.huTitle = 'Szoftverfejlesztő és -tesztelő technikus'
CONFIG.en = {
  bio: 'I enjoy building software with modern tools and learning new techniques along the way.',
  location: 'Budapest, Hungary',
  education: [
    ['John von Neumann University','BSc in Computer Science Engineering','Software Technology specialization · Part-time'],
    ['Cegléd Vocational Training Centre – Technical School of Economics and IT','Software Development and Testing', CONFIG.education[1].description]
  ]
}
Object.assign(CONFIG.repos[0], {
  tags: ['Leaflet','OSRM','Socket.IO'],
  en: 'A web-based GPS navigation prototype',
  details: ['Háromfős vizsgacsapatunkban olyan prototípust készítettünk, amely alternatív útvonalakat javasol, és a barátok helyzetét is megmutatja a térképen. Oktatási célra készült.',
  'Our team of three built this prototype for our final exam. It suggests alternative routes and shows friends on the map in real time. Designed for educational use.']
})
Object.assign(CONFIG.repos[1], {
  tags: ['Angular','NestJS'],
  en: 'A manager for 3D assets',
  description: '3D modellek és erőforrások kezelése',
  details: ['A projektben az Angular felület és a NestJS szerver külön modulban kapott helyet. Mindkét oldalon TypeScriptet használok.',
  'The project separates the Angular interface from the NestJS server. Both parts use TypeScript.']
})
Object.assign(CONFIG.repos[2], {
  tags: ['Selenium','Discord'],
  en: CONFIG.repos[2].description,
  description: 'Automatikus, valós idejű árfigyelő a Vintedhez',
  details: ['A szkript a megadott keresések találatait helyi adatbázissal veti össze, így csak új hirdetésről küld értesítést Discordon.',
  'The script checks saved searches against a local database so that only new listings trigger Discord alerts.']
})

CONFIG.avatar = 'portrait.jpg'

