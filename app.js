const destinations = [
  {
    id: 1,
    name: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200',
    description: 'The City of Light enchants with its iconic Eiffel Tower, world-class museums, and romantic Seine River.',
    weather: {
      temp: 18,
      condition: 'Partly Cloudy',
      humidity: 65,
      wind: 12
    },
    bestTime: 'April to June, September to October',
    activities: [
      'Visit Louvre Museum',
      'Climb Eiffel Tower',
      'Seine River Cruise',
      'Explore Montmartre'
    ],
    rating: 4.8,
    reviews: 15420
  },
  {
    id: 2,
    name: 'Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200',
    description: 'A dazzling blend of ancient temples and neon-lit skyscrapers, offering unique cultural experiences.',
    weather: {
      temp: 22,
      condition: 'Sunny',
      humidity: 58,
      wind: 8
    },
    bestTime: 'March to May, September to November',
    activities: [
      'Visit Senso-ji Temple',
      'Shibuya Crossing',
      'Tokyo Skytree',
      'Tsukiji Market'
    ],
    rating: 4.9,
    reviews: 18950
  },
  {
    id: 3,
    name: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200',
    description: 'Tropical paradise with stunning beaches, lush rice terraces, and vibrant Hindu culture.',
    weather: {
      temp: 28,
      condition: 'Sunny',
      humidity: 75,
      wind: 15
    },
    bestTime: 'April to October',
    activities: [
      'Ubud Rice Terraces',
      'Temple Tours',
      'Beach Surfing',
      'Traditional Dance'
    ],
    rating: 4.7,
    reviews: 12340
  },
  {
    id: 4,
    name: 'New York, USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200',
    description: 'The city that never sleeps, featuring iconic landmarks, Broadway shows, and diverse neighborhoods.',
    weather: {
      temp: 15,
      condition: 'Cloudy',
      humidity: 60,
      wind: 18
    },
    bestTime: 'April to June, September to November',
    activities: [
      'Central Park',
      'Statue of Liberty',
      'Times Square',
      'Brooklyn Bridge'
    ],
    rating: 4.6,
    reviews: 21500
  },
  {
    id: 5,
    name: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200',
    description: 'Stunning island with white-washed buildings, blue-domed churches, and breathtaking sunsets.',
    weather: {
      temp: 24,
      condition: 'Sunny',
      humidity: 55,
      wind: 20
    },
    bestTime: 'April to November',
    activities: [
      'Oia Sunset',
      'Red Beach',
      'Wine Tasting',
      'Volcanic Tour'
    ],
    rating: 4.9,
    reviews: 9870
  },
  {
    id: 6,
    name: 'Dubai, UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200',
    description: 'Futuristic city with towering skyscrapers, luxury shopping, and desert adventures.',
    weather: {
      temp: 32,
      condition: 'Sunny',
      humidity: 45,
      wind: 10
    },
    bestTime: 'November to March',
    activities: [
      'Burj Khalifa',
      'Desert Safari',
      'Dubai Mall',
      'Palm Jumeirah'
    ],
    rating: 4.7,
    reviews: 14230
  },
  {
    id: 7,
    name: 'Jaipur, India',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200',
    description: 'The Pink City showcases magnificent palaces, vibrant bazaars, and rich Rajasthani heritage.',
    weather: {
      temp: 30,
      condition: 'Sunny',
      humidity: 40,
      wind: 12
    },
    bestTime: 'October to March',
    activities: [
      'Amber Fort',
      'City Palace',
      'Hawa Mahal',
      'Local Markets'
    ],
    rating: 4.6,
    reviews: 8920
  },
  {
    id: 8,
    name: 'Seoul, South Korea',
    image: 'https://plus.unsplash.com/premium_photo-1661948404806-391a240d6d40?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c291dGglMjBrb3JlYXxlbnwwfHwwfHx8MA%3D%3D',
    description: 'Modern metropolis blending K-pop culture, traditional palaces, and incredible street food.',
    weather: {
      temp: 16,
      condition: 'Partly Cloudy',
      humidity: 62,
      wind: 14
    },
    bestTime: 'March to May, September to November',
    activities: [
      'Gyeongbokgung Palace',
      'Myeongdong Shopping',
      'N Seoul Tower',
      'Bukchon Village'
    ],
    rating: 4.8,
    reviews: 13450
  },
  {
    id: 9,
    name: 'Berlin, Germany',
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=1200',
    description: 'Historic capital with powerful monuments, vibrant art scene, and dynamic nightlife.',
    weather: {
      temp: 14,
      condition: 'Cloudy',
      humidity: 68,
      wind: 16
    },
    bestTime: 'May to September',
    activities: [
      'Brandenburg Gate',
      'Berlin Wall',
      'Museum Island',
      'Reichstag Building'
    ],
    rating: 4.7,
    reviews: 11230
  },
  {
    id: 10,
    name: 'Taipei, Taiwan',
    image: 'https://plus.unsplash.com/premium_photo-1661963920742-f5b23a6a1b44?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dGFpcGVpfGVufDB8fDB8fHww',
    description: 'Vibrant city known for night markets, Taipei 101, and stunning mountain landscapes.',
    weather: {
      temp: 25,
      condition: 'Partly Cloudy',
      humidity: 70,
      wind: 11
    },
    bestTime: 'October to December',
    activities: [
      'Taipei 101',
      'Night Markets',
      'Jiufen Village',
      'Hot Springs'
    ],
    rating: 4.7,
    reviews: 9540
  },
  {
    id: 11,
    name: 'Sydney, Australia',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1200',
    description: 'Stunning harbor city with iconic Opera House, beautiful beaches, and outdoor lifestyle.',
    weather: {
      temp: 21,
      condition: 'Sunny',
      humidity: 58,
      wind: 19
    },
    bestTime: 'September to November, March to May',
    activities: [
      'Opera House',
      'Harbour Bridge',
      'Bondi Beach',
      'Blue Mountains'
    ],
    rating: 4.8,
    reviews: 16780
  },
  {
    id: 12,
    name: 'Cape Town, South Africa',
    image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=1200',
    description: 'Breathtaking coastal city with Table Mountain, diverse wildlife, and rich cultural heritage.',
    weather: {
      temp: 19,
      condition: 'Sunny',
      humidity: 65,
      wind: 22
    },
    bestTime: 'October to April',
    activities: [
      'Table Mountain',
      'Cape Point',
      'Wine Tours',
      'Robben Island'
    ],
    rating: 4.8,
    reviews: 10340
  },
  {
    id: 13,
    name: 'London, England',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200',
    description: 'Historic capital featuring royal palaces, world-class museums, and iconic landmarks.',
    weather: {
      temp: 13,
      condition: 'Cloudy',
      humidity: 72,
      wind: 15
    },
    bestTime: 'March to May, September to November',
    activities: [
      'Big Ben',
      'Tower of London',
      'British Museum',
      'London Eye'
    ],
    rating: 4.7,
    reviews: 19870
  },
  {
    id: 14,
    name: 'Barcelona, Spain',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=1200',
    description: 'Artistic city with Gaudí masterpieces, Mediterranean beaches, and vibrant culture.',
    weather: {
      temp: 20,
      condition: 'Sunny',
      humidity: 60,
      wind: 13
    },
    bestTime: 'April to June, September to October',
    activities: [
      'Sagrada Familia',
      'Park Güell',
      'Gothic Quarter',
      'La Rambla'
    ],
    rating: 4.8,
    reviews: 14560
  },
  {
    id: 15,
    name: 'Istanbul, Turkey',
    image: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=1200',
    description: 'Transcontinental city bridging Europe and Asia with rich Byzantine and Ottoman heritage.',
    weather: {
      temp: 17,
      condition: 'Partly Cloudy',
      humidity: 66,
      wind: 14
    },
    bestTime: 'April to May, September to November',
    activities: [
      'Hagia Sophia',
      'Blue Mosque',
      'Grand Bazaar',
      'Bosphorus Cruise'
    ],
    rating: 4.7,
    reviews: 12890
  }
];

const educationDestinations = [
  {
    id: 101,
    name: 'Boston, USA',
    country: 'United States',
    image: 'https://images.unsplash.com/photo-1556079337-a837a2d11f04?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Ym9zdG9ufGVufDB8fDB8fHww',
    description: 'Home to Harvard and MIT, offering world-class education in a historic American setting.',
    weather: { temp: 12, condition: 'Cloudy', humidity: 65, wind: 16 },
    topUniversities: ['Harvard University', 'MIT', 'Boston University', 'Northeastern University'],
    programs: ['Engineering', 'Business', 'Medicine', 'Computer Science'],
    avgTuition: '$50,000 - $70,000/year',
    livingCost: '$15,000 - $20,000/year',
    visaType: 'F-1 Student Visa',
    languageReq: 'TOEFL/IELTS',
    bestIntake: 'Fall (September), Spring (January)',
    rating: 4.9,
    reviews: 8540
  },
  {
    id: 102,
    name: 'London, England',
    country: 'United Kingdom',
    image: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1200',
    description: 'Historic academic excellence with prestigious universities and diverse international community.',
    weather: { temp: 13, condition: 'Cloudy', humidity: 72, wind: 15 },
    topUniversities: ['Imperial College', 'UCL', 'Kings College', 'LSE'],
    programs: ['Business', 'Law', 'Arts', 'Engineering'],
    avgTuition: '£15,000 - £30,000/year',
    livingCost: '£12,000 - £15,000/year',
    visaType: 'Student Visa (Tier 4)',
    languageReq: 'IELTS/TOEFL',
    bestIntake: 'September, January',
    rating: 4.8,
    reviews: 9230
  },
  {
    id: 103,
    name: 'Toronto, Canada',
    country: 'Canada',
    image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=1200',
    description: 'Multicultural hub with excellent universities, post-study work opportunities, and high quality of life.',
    weather: { temp: 10, condition: 'Partly Cloudy', humidity: 68, wind: 14 },
    topUniversities: ['University of Toronto', 'York University', 'Ryerson University'],
    programs: ['Computer Science', 'Business', 'Health Sciences', 'Engineering'],
    avgTuition: 'CAD 25,000 - 40,000/year',
    livingCost: 'CAD 15,000 - 18,000/year',
    visaType: 'Study Permit',
    languageReq: 'IELTS/TOEFL',
    bestIntake: 'September, January, May',
    rating: 4.8,
    reviews: 7650
  },
  {
    id: 104,
    name: 'Melbourne, Australia',
    country: 'Australia',
    image: 'https://images.unsplash.com/photo-1514395462725-fb4566210144?w=1200',
    description: 'Vibrant student city with world-class universities and excellent post-study work rights.',
    weather: { temp: 20, condition: 'Sunny', humidity: 62, wind: 18 },
    topUniversities: ['University of Melbourne', 'Monash University', 'RMIT'],
    programs: ['Engineering', 'Medicine', 'Business', 'IT'],
    avgTuition: 'AUD 30,000 - 45,000/year',
    livingCost: 'AUD 20,000 - 25,000/year',
    visaType: 'Student Visa (Subclass 500)',
    languageReq: 'IELTS/PTE',
    bestIntake: 'February, July',
    rating: 4.7,
    reviews: 6890
  },
  {
    id: 105,
    name: 'Berlin, Germany',
    country: 'Germany',
    image: 'https://images.unsplash.com/photo-1599946347371-68eb71b16afc?w=1200',
    description: 'Affordable education with many tuition-free programs and strong research opportunities.',
    weather: { temp: 14, condition: 'Cloudy', humidity: 68, wind: 16 },
    topUniversities: ['TU Berlin', 'Humboldt University', 'Free University Berlin'],
    programs: ['Engineering', 'Natural Sciences', 'Social Sciences', 'Arts'],
    avgTuition: '€0 - €3,000/year (Public Unis)',
    livingCost: '€800 - €1,200/month',
    visaType: 'Student Visa',
    languageReq: 'German (TestDaF) or English programs',
    bestIntake: 'October (Winter), April (Summer)',
    rating: 4.7,
    reviews: 5670
  },
  {
    id: 106,
    name: 'Singapore',
    country: 'Singapore',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1200',
    description: 'Asian education hub with top-ranked universities and strong tech industry connections.',
    weather: { temp: 28, condition: 'Partly Cloudy', humidity: 75, wind: 12 },
    topUniversities: ['NUS', 'NTU', 'SMU', 'SUTD'],
    programs: ['Engineering', 'Business', 'Computer Science', 'Biotechnology'],
    avgTuition: 'SGD 25,000 - 40,000/year',
    livingCost: 'SGD 10,000 - 15,000/year',
    visaType: 'Student Pass',
    languageReq: 'IELTS/TOEFL',
    bestIntake: 'August',
    rating: 4.8,
    reviews: 6230
  },
  {
    id: 107,
    name: 'Dublin, Ireland',
    country: 'Ireland',
    image: 'https://images.unsplash.com/photo-1549918864-48ac978761a4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHVibGlufGVufDB8fDB8fHww',
    description: 'English-speaking EU country with tech industry presence and friendly student environment.',
    weather: { temp: 11, condition: 'Cloudy', humidity: 78, wind: 17 },
    topUniversities: ['Trinity College Dublin', 'UCD', 'DCU'],
    programs: ['Technology', 'Business', 'Pharmacy', 'Engineering'],
    avgTuition: '€10,000 - €25,000/year',
    livingCost: '€10,000 - €12,000/year',
    visaType: 'Study Visa (D)',
    languageReq: 'IELTS/TOEFL',
    bestIntake: 'September',
    rating: 4.6,
    reviews: 4890
  },
  {
    id: 108,
    name: 'Seoul, South Korea',
    country: 'South Korea',
    image: 'https://images.unsplash.com/photo-1597552661064-af143a5f3bee?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNlb3VsfGVufDB8fDB8fHww',
    description: 'Rapidly growing education destination with advanced technology programs and rich culture.',
    weather: { temp: 16, condition: 'Partly Cloudy', humidity: 62, wind: 14 },
    topUniversities: ['Seoul National University', 'KAIST', 'Yonsei', 'Korea University'],
    programs: ['Engineering', 'Business', 'Korean Studies', 'Technology'],
    avgTuition: '$3,000 - $10,000/year',
    livingCost: '$800 - $1,200/month',
    visaType: 'D-2 Student Visa',
    languageReq: 'TOPIK (Korean) or English programs',
    bestIntake: 'March, September',
    rating: 4.7,
    reviews: 5340
  },
  {
    id: 109,
    name: 'Amsterdam, Netherlands',
    country: 'Netherlands',
    image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=1200',
    description: 'Progressive education system with many English-taught programs and bike-friendly student life.',
    weather: { temp: 12, condition: 'Cloudy', humidity: 70, wind: 18 },
    topUniversities: ['University of Amsterdam', 'VU Amsterdam', 'TU Delft'],
    programs: ['International Business', 'Engineering', 'Social Sciences', 'Arts'],
    avgTuition: '€8,000 - €20,000/year',
    livingCost: '€900 - €1,300/month',
    visaType: 'Student Visa (MVV)',
    languageReq: 'IELTS/TOEFL',
    bestIntake: 'September',
    rating: 4.7,
    reviews: 5120
  },
  {
    id: 110,
    name: 'New Delhi, India',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200',
    description: 'Affordable quality education with prestigious institutions and diverse cultural experiences.',
    weather: { temp: 28, condition: 'Sunny', humidity: 55, wind: 10 },
    topUniversities: ['IIT Delhi', 'Delhi University', 'JNU', 'AIIMS'],
    programs: ['Engineering', 'Medicine', 'Management', 'Sciences'],
    avgTuition: '$2,000 - $8,000/year',
    livingCost: '$300 - $600/month',
    visaType: 'Student Visa',
    languageReq: 'English proficiency',
    bestIntake: 'July, January',
    rating: 4.5,
    reviews: 6780
  },
  {
    id: 104,
    name: 'Toronto, Canada',
    country: 'Canada',
    image: 'https://plus.unsplash.com/premium_photo-1694475481348-7cbe417be129?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dG9yb250b3xlbnwwfHwwfHx8MA%3D%3D',
    description: 'Toronto is Canada’s largest city, known for its diversity, safety, and top-ranked universities.',
    weather: { temp: 7, condition: 'Snowy', humidity: 70, wind: 15 },
    topUniversities: ['University of Toronto', 'York University', 'Ryerson University'],
    programs: ['Engineering', 'Data Science', 'Medicine', 'Arts'],
    avgTuition: 'CAD $20,000 - $45,000/year',
    livingCost: 'CAD $15,000 - $22,000/year',
    visaType: 'Study Permit',
    languageReq: 'IELTS/TOEFL',
    bestIntake: 'Fall (September), Winter (January)',
    rating: 4.8,
    reviews: 7420
  },
  {
    id: 105,
    name: 'Sydney, Australia',
    country: 'Australia',
    image: 'https://plus.unsplash.com/premium_photo-1697730221799-f2aa87ab2c5d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c3lkbmV5fGVufDB8fDB8fHww',
    description: 'A sunny city with stunning beaches and excellent universities, Sydney is a top choice for international students.',
    weather: { temp: 22, condition: 'Sunny', humidity: 55, wind: 9 },
    topUniversities: ['University of Sydney', 'UNSW Sydney', 'Macquarie University'],
    programs: ['Marine Biology', 'Business', 'Engineering', 'Medicine'],
    avgTuition: 'AUD $25,000 - $45,000/year',
    livingCost: 'AUD $20,000 - $27,000/year',
    visaType: 'Subclass 500 Student Visa',
    languageReq: 'IELTS/TOEFL',
    bestIntake: 'Spring (February), Fall (July)',
    rating: 4.9,
    reviews: 6895
  }
];

// DOM Elements
const cardsGrid = document.getElementById('cardsGrid');
const searchInput = document.getElementById('searchInput');
const tabTravel = document.getElementById('tab-travel');
const tabEducation = document.getElementById('tab-education');
const savedNumber = document.getElementById('savedNumber');

const modalBackdrop = document.getElementById('modalBackdrop');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

let activeTab = 'travel';
let favorites = JSON.parse(localStorage.getItem('travelExplorerFavorites') || '[]');

// Utility: get weather icon SVG (simple)
function getWeatherSVG(condition) {
  if (/sunny|clear/i.test(condition)) {
    return '☀️';
  } else if (/partly/i.test(condition)) {
    return '⛅';
  } else if (/cloud/i.test(condition)) {
    return '☁️';
  } else if (/rain/i.test(condition)) {
    return '🌧️';
  }
  return '🌤️';
}

function saveFavorites() {
  localStorage.setItem('travelExplorerFavorites', JSON.stringify(favorites));
  savedNumber.textContent = favorites.length;
}

// Render a card (for travel or education)
function createCard(item, isEducation = false) {
  const card = document.createElement('div');
  card.className = 'card';
  card.tabIndex = 0;
  card.innerHTML = `
    <div class="img-wrap">
      <img src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" />
      ${isEducation ? `<div class="study-badge">Study Abroad</div>` : ''}
      <button class="heart-btn ${favorites.includes(item.id) ? 'filled' : ''}" data-id="${item.id}" aria-label="toggle favorite">
        ${favorites.includes(item.id) ? '❤️' : '🤍'}
      </button>
    </div>
    <div class="p">
      <h3>${escapeHtml(item.name)}</h3>
      ${isEducation ? `<p class="muted">${escapeHtml(item.country || '')}</p>` : ''}
      <p>${escapeHtml(item.description)}</p>
      <div class="row">
        <div class="icon-row">
          <span class="star">★</span>
          <strong>${item.rating}</strong>
          <span class="muted">(${item.reviews})</span>
        </div>
        <div class="icon-row">
          <span title="temp">${getWeatherSVG(item.weather.condition)}</span>
          <small>${item.weather.temp}°C</small>
        </div>
      </div>
    </div>
  `;
  // click card to open modal
  card.addEventListener('click', (e) => {
    // avoid toggling when clicking heart button
    if (e.target.closest('.heart-btn')) return;
    openModal(item, isEducation);
  });

  // heart button
  const heart = card.querySelector('.heart-btn');
  heart.addEventListener('click', (e) => {
    e.stopPropagation();
    const id = Number(heart.dataset.id);
    toggleFavorite(id, heart);
  });

  return card;
}

function toggleFavorite(id, el) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(x => x !== id);
  } else {
    favorites.push(id);
  }
  saveFavorites();
  // update all buttons with same id
  document.querySelectorAll(`.heart-btn[data-id="${id}"]`).forEach(btn => {
    btn.classList.toggle('filled', favorites.includes(id));
    btn.textContent = favorites.includes(id) ? '❤️' : '🤍';
  });
}

// Show lists according to active tab and search
function render() {
  const q = (searchInput.value || '').toLowerCase().trim();
  cardsGrid.innerHTML = '';
  let items = activeTab === 'travel'
    ? destinations.filter(d => filterMatch(d, q))
    : educationDestinations.filter(d => filterMatch(d, q, true));

  if (items.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'card';
    empty.innerHTML = `<div class="p"><h3>No results</h3><p>Try a different search or clear the filter.</p></div>`;
    cardsGrid.appendChild(empty);
    return;
  }

  for (const it of items) {
    const node = createCard(it, activeTab !== 'travel');
    cardsGrid.appendChild(node);
  }
}

function filterMatch(d, q, isEducation = false) {
  if (!q) return true;
  if ((d.name || '').toLowerCase().includes(q)) return true;
  if ((d.description || '').toLowerCase().includes(q)) return true;
  if (isEducation && (d.country || '').toLowerCase().includes(q)) return true;
  return false;
}

// Modal
function openModal(item, isEducation) {
  modalContent.innerHTML = '';
  modalBackdrop.classList.remove('hidden');

  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <img src="${item.image}" alt="${escapeHtml(item.name)}" />
    <div class="modal-body">
      <h2>${escapeHtml(item.name)}</h2>
      ${isEducation ? `<p class="muted">${escapeHtml(item.country || '')}</p>` : ''}
      <p>${escapeHtml(item.description)}</p>

      <div class="meta">
        <div class="meta-item"><strong>${item.rating}</strong> ★ <span class="muted">(${item.reviews} reviews)</span></div>
        <div class="meta-item">Best time: <span class="small-pill">${escapeHtml(item.bestTime || 'Varies')}</span></div>
        <div class="meta-item">Weather: <span class="small-pill">${getWeatherSVG(item.weather.condition)} ${item.weather.temp}°C • ${escapeHtml(item.weather.condition)}</span></div>
      </div>

      ${!isEducation ? `<div class="kv"><div class="key">Activities:</div></div>` : ''}

      ${!isEducation ? `<div class="activities">${(item.activities || []).map(a => `<div class="activity">${escapeHtml(a)}</div>`).join('')}</div>` : ''}

      ${isEducation ? renderEducationBlock(item) : ''}

      <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
        <button id="modalSave" class="tab">${favorites.includes(item.id) ? 'Saved ❤️' : 'Save'}</button>
        <a class="tab" href="#" id="modalPlan">Plan Trip</a>
      </div>
    </div>
  `;
  modalContent.appendChild(wrapper);

  // modal save button
  document.getElementById('modalSave').addEventListener('click', (e) => {
    toggleFavorite(item.id);
    e.currentTarget.textContent = favorites.includes(item.id) ? 'Saved ❤️' : 'Save';
  });

  // Plan Trip simple behavior -> scroll to top or open new tab (demo)
  document.getElementById('modalPlan').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Planning helper not implemented in demo. You can integrate booking APIs here.');
  });
}

function renderEducationBlock(item) {
  return `
    <div class="kv">
      <div class="key">Top universities:</div>
      <div>${(item.topUniversities || []).map(u => `<div class="activity">${escapeHtml(u)}</div>`).join('')}</div>
    </div>
    <div class="kv">
      <div class="key">Programs:</div>
      <div>${(item.programs || []).join(', ')}</div>
    </div>
    <div class="kv">
      <div class="key">Tuition:</div>
      <div>${escapeHtml(item.avgTuition || '')}</div>
    </div>
    <div class="kv">
      <div class="key">Living cost:</div>
      <div>${escapeHtml(item.livingCost || '')}</div>
    </div>
    <div class="kv">
      <div class="key">Visa type:</div>
      <div>${escapeHtml(item.visaType || '')}</div>
    </div>
  `;
}

// Escape to avoid XSS if content is ever dynamic
function escapeHtml(s) {
  if (!s && s !== 0) return '';
  return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

// Event wiring
searchInput.addEventListener('input', () => {
  render();
});

tabTravel.addEventListener('click', () => {
  activeTab = 'travel';
  tabTravel.classList.add('active');
  tabEducation.classList.remove('active');
  searchInput.placeholder = 'Search destinations...';
  render();
});
tabEducation.addEventListener('click', () => {
  activeTab = 'education';
  tabEducation.classList.add('active');
  tabTravel.classList.remove('active');
  searchInput.placeholder = 'Search universities and countries...';
  render();
});

// close modal
modalClose.addEventListener('click', () => modalBackdrop.classList.add('hidden'));
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) modalBackdrop.classList.add('hidden');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') modalBackdrop.classList.add('hidden');
});

// startup
function init() {
  savedNumber.textContent = favorites.length;
  render();
}

init();
