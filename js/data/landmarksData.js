/**
 * heritageX - Historical & Cultural Landmark Data
 * Predefined heritage locations positioned chronologically across the spiral timeline.
 * Strictly configured for the 5 specified heritage sites and their assigned YouTube videos.
 */

export const ERA_DEFINITIONS = [
  { id: 'ancient', name: 'Ancient India', period: '2500 BCE - 550 CE', color: '#D4AF37', startTile: 0, endTile: 12 },
  { id: 'medieval', name: 'Medieval Dynasties', period: '600 CE - 1600 CE', color: '#E65100', startTile: 13, endTile: 24 },
  { id: 'cultural', name: 'Sacred & Cultural Heritage', period: '1600 CE - 1850 CE', color: '#9C27B0', startTile: 25, endTile: 36 },
  { id: 'freedom', name: 'Freedom Movement', period: '1857 CE - 1947 CE', color: '#2E7D32', startTile: 37, endTile: 45 },
  { id: 'modern', name: 'Modern India', period: '1947 CE - Present', color: '#0288D1', startTile: 46, endTile: 49 }
];

export const LANDMARKS_DATA = [
  {
    id: 'ajanta_ellora',
    spaceIndex: 8,
    name: 'Ajanta and Ellora Caves — Maharashtra',
    era: 'Ancient India',
    eraColor: '#D4AF37',
    modelType: 'ajanta_caves',
    description: 'World-famous rock-cut cave monuments and ancient wall paintings dating back to the 2nd century BCE.',
    youtubeId: 'caYN9mlFBU0',
    topics: {
      Culture: {
        title: 'Ancient Art & Frescoes',
        youtubeId: 'caYN9mlFBU0',
        summary: 'The Ajanta and Ellora Caves in Maharashtra showcase masterworks of ancient Indian rock-cut architecture, sculpture, and Buddhist frescoes.',
        question: 'The Ajanta and Ellora caves are best known for what?',
        options: ['Rock-cut caves and ancient art', 'Mughal gardens', 'Ancient shipbuilding', 'Colonial architecture'],
        correctIndex: 0
      },
      Traditions: {
        title: 'Rock-Cut Architecture',
        youtubeId: 'caYN9mlFBU0',
        summary: 'Carved directly out of basalt cliff faces, these monolithic caves represent centuries of devotional sculpture and artistic heritage.',
        question: 'The Ajanta and Ellora caves are best known for what?',
        options: ['Rock-cut caves and ancient art', 'Mughal gardens', 'Ancient shipbuilding', 'Colonial architecture'],
        correctIndex: 0
      },
      Events: {
        title: 'UNESCO World Heritage Discovery',
        youtubeId: 'caYN9mlFBU0',
        summary: 'Discovered in 1819 by John Smith, Ajanta and Ellora stand as landmark UNESCO World Heritage achievements of ancient Indian craftsmanship.',
        question: 'The Ajanta and Ellora caves are best known for what?',
        options: ['Rock-cut caves and ancient art', 'Mughal gardens', 'Ancient shipbuilding', 'Colonial architecture'],
        correctIndex: 0
      },
      Monuments: {
        title: 'Kailasa Temple at Ellora',
        youtubeId: 'caYN9mlFBU0',
        summary: 'Cave 16 at Ellora houses the magnificent Kailasa temple, the world\'s largest single monolithic rock excavation.',
        question: 'The Ajanta and Ellora caves are best known for what?',
        options: ['Rock-cut caves and ancient art', 'Mughal gardens', 'Ancient shipbuilding', 'Colonial architecture'],
        correctIndex: 0
      }
    }
  },
  {
    id: 'konark_temple',
    spaceIndex: 18,
    name: 'Sun Temple at Konark',
    era: 'Medieval Dynasties',
    eraColor: '#E65100',
    modelType: 'konark_temple',
    description: '13th-century Sun Temple built by King Narasimhadeva I of the Eastern Ganga Dynasty in Odisha.',
    youtubeId: '58gLxcERMbs',
    topics: {
      Culture: {
        title: 'Chariot of the Sun God',
        youtubeId: '58gLxcERMbs',
        summary: 'Designed in the shape of a colossal stone chariot with 24 carved wheels pulled by seven horses, dedicated to Surya, the Sun God.',
        question: 'The Konark Sun Temple is dedicated to which deity?',
        options: ['Shiva', 'Vishnu', 'Surya', 'Ganesha'],
        correctIndex: 2
      },
      Traditions: {
        title: 'Intricate Stone Carvings',
        youtubeId: '58gLxcERMbs',
        summary: 'The stone wheels function as sundials capable of calculating exact time to the minute through shadow movement.',
        question: 'The Konark Sun Temple is dedicated to which deity?',
        options: ['Shiva', 'Vishnu', 'Surya', 'Ganesha'],
        correctIndex: 2
      },
      Events: {
        title: 'Kalinga Architecture Masterpiece',
        youtubeId: '58gLxcERMbs',
        summary: 'Constructed around 1250 CE, Konark remains the pinnacle of classical Kalinga temple architecture.',
        question: 'The Konark Sun Temple is dedicated to which deity?',
        options: ['Shiva', 'Vishnu', 'Surya', 'Ganesha'],
        correctIndex: 2
      },
      Monuments: {
        title: 'The Great Sundial Wheels',
        youtubeId: '58gLxcERMbs',
        summary: 'Each 12-foot stone wheel features intricate motif reliefs depicting the daily rhythm and astronomical wisdom of ancient India.',
        question: 'The Konark Sun Temple is dedicated to which deity?',
        options: ['Shiva', 'Vishnu', 'Surya', 'Ganesha'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'hampi_monuments',
    spaceIndex: 27,
    name: 'Group of Monuments at Hampi',
    era: 'Sacred & Cultural Heritage',
    eraColor: '#9C27B0',
    modelType: 'hampi_monuments',
    description: 'The imperial capital city of the Vijayanagara Empire situated along the Tungabhadra River in Karnataka.',
    youtubeId: 'q1ppnZfkD60',
    topics: {
      Culture: {
        title: 'Vijayanagara Glory',
        youtubeId: 'q1ppnZfkD60',
        summary: 'Hampi was a prosperous international metropolis and the grand capital of the Vijayanagara Empire in South India.',
        question: 'Hampi was the capital of which famous South Indian empire?',
        options: ['Maurya Empire', 'Gupta Empire', 'Vijayanagara Empire', 'Mughal Empire'],
        correctIndex: 2
      },
      Traditions: {
        title: 'Stone Chariot & Musical Pillars',
        youtubeId: 'q1ppnZfkD60',
        summary: 'The Vittala Temple complex features the famous monolithic Stone Chariot and pillars that emit musical tones when struck.',
        question: 'Hampi was the capital of which famous South Indian empire?',
        options: ['Maurya Empire', 'Gupta Empire', 'Vijayanagara Empire', 'Mughal Empire'],
        correctIndex: 2
      },
      Events: {
        title: 'Reign of Emperor Krishnadevaraya',
        youtubeId: 'q1ppnZfkD60',
        summary: 'During the 16th century reign of Krishnadevaraya, Hampi became one of the wealthiest cities in the ancient world.',
        question: 'Hampi was the capital of which famous South Indian empire?',
        options: ['Maurya Empire', 'Gupta Empire', 'Vijayanagara Empire', 'Mughal Empire'],
        correctIndex: 2
      },
      Monuments: {
        title: 'Virupaksha & Lotus Mahal',
        youtubeId: 'q1ppnZfkD60',
        summary: 'The landscape features boulder hills, royal enclosures, aqueducts, and the towering gopuram of Virupaksha Temple.',
        question: 'Hampi was the capital of which famous South Indian empire?',
        options: ['Maurya Empire', 'Gupta Empire', 'Vijayanagara Empire', 'Mughal Empire'],
        correctIndex: 2
      }
    }
  },
  {
    id: 'taj_mahal',
    spaceIndex: 36,
    name: 'Taj Mahal',
    era: 'Sacred & Cultural Heritage',
    eraColor: '#9C27B0',
    modelType: 'taj_mahal',
    description: 'An ivory-white marble mausoleum on the south bank of the Yamuna River in Agra, commissioned in 1631.',
    youtubeId: 'Ephz18BZD6w',
    topics: {
      Culture: {
        title: 'Mughal Architecture Wonder',
        youtubeId: 'Ephz18BZD6w',
        summary: 'The Taj Mahal is an acclaimed masterpiece of world heritage commissioned by Emperor Shah Jahan in memory of Mumtaz Mahal.',
        question: 'The Taj Mahal was commissioned by which Mughal emperor?',
        options: ['Akbar', 'Shah Jahan', 'Aurangzeb', 'Humayun'],
        correctIndex: 1
      },
      Traditions: {
        title: 'Pietra Dura Inlay Art',
        youtubeId: 'Ephz18BZD6w',
        summary: 'The translucent white marble surfaces are decorated with floral motifs crafted from semiprecious stone inlays (Pietra Dura).',
        question: 'The Taj Mahal was commissioned by which Mughal emperor?',
        options: ['Akbar', 'Shah Jahan', 'Aurangzeb', 'Humayun'],
        correctIndex: 1
      },
      Events: {
        title: 'New 7 Wonders of the World',
        youtubeId: 'Ephz18BZD6w',
        summary: 'Built between 1631 and 1648 by over 20,000 artisans, the Taj Mahal is recognized worldwide as a New 7 Wonder of the World.',
        question: 'The Taj Mahal was commissioned by which Mughal emperor?',
        options: ['Akbar', 'Shah Jahan', 'Aurangzeb', 'Humayun'],
        correctIndex: 1
      },
      Monuments: {
        title: 'Charbagh Gardens & Minarets',
        youtubeId: 'Ephz18BZD6w',
        summary: 'Framed by four 40-meter minarets and a central onion dome, the mausoleum reflects symmetrically in the garden pools.',
        question: 'The Taj Mahal was commissioned by which Mughal emperor?',
        options: ['Akbar', 'Shah Jahan', 'Aurangzeb', 'Humayun'],
        correctIndex: 1
      }
    }
  },
  {
    id: 'western_ghats',
    spaceIndex: 44,
    name: 'Western Ghats',
    era: 'Modern India',
    eraColor: '#0288D1',
    modelType: 'western_ghats',
    description: 'An ancient mountain range running parallel to India\'s western coast, recognized as a global biodiversity hotspot.',
    youtubeId: 'P2EJp0uiFAs',
    topics: {
      Culture: {
        title: 'Global Biodiversity Hotspot',
        youtubeId: 'P2EJp0uiFAs',
        summary: 'Older than the Himalayas, the Western Ghats mountain chain influences the Indian monsoon weather pattern and shelters thousands of endemic species.',
        question: 'The Western Ghats are especially famous for their:',
        options: ['Biodiversity', 'Desert landscape', 'Glaciers', 'Coral reefs'],
        correctIndex: 0
      },
      Traditions: {
        title: 'Sacred Groves & Native Ecology',
        youtubeId: 'P2EJp0uiFAs',
        summary: 'Indigenous communities across the Ghats have preserved sacred forest groves (Devarakadu) protecting rare medicinal plants.',
        question: 'The Western Ghats are especially famous for their:',
        options: ['Biodiversity', 'Desert landscape', 'Glaciers', 'Coral reefs'],
        correctIndex: 0
      },
      Events: {
        title: 'UNESCO World Heritage Natural Site',
        youtubeId: 'P2EJp0uiFAs',
        summary: 'In 2012, 39 individual sites across the Western Ghats were declared UNESCO World Heritage natural treasures.',
        question: 'The Western Ghats are especially famous for their:',
        options: ['Biodiversity', 'Desert landscape', 'Glaciers', 'Coral reefs'],
        correctIndex: 0
      },
      Monuments: {
        title: 'Shola Forests & Peaks',
        youtubeId: 'P2EJp0uiFAs',
        summary: 'Featuring high-altitude Shola grasslands, waterfalls, and Anamudi peak, the Ghats form the water tower of Peninsular India.',
        question: 'The Western Ghats are especially famous for their:',
        options: ['Biodiversity', 'Desert landscape', 'Glaciers', 'Coral reefs'],
        correctIndex: 0
      }
    }
  }
];

export const AVATAR_DEFINITIONS = [
  { id: 'gandhi', name: 'Mahatma Gandhi', title: 'Father of Nation', image: 'assets/gandhi.jpg', color: '#D4AF37' },
  { id: 'maurya', name: 'Chandragupta Maurya', title: 'Mauryan Emperor', image: 'assets/maurya.jpg', color: '#E65100' },
  { id: 'lakshmibai', name: 'Rani Lakshmibai', title: 'Queen of Jhansi', image: 'assets/lakshmibai.jpg', color: '#C2185B' },
  { id: 'marathas', name: 'Marathas', title: 'Chhatrapati Shivaji', image: 'assets/maratha.jpg', color: '#FF6F00' },
  { id: 'sikhs', name: 'Sikhs', title: 'Maharaja Ranjit Singh', image: 'assets/sikh.jpg', color: '#1976D2' },
  { id: 'ashoka', name: 'Ashoka', title: 'Emperor Ashoka', image: 'assets/ashoka.svg', color: '#388E3C' }
];
