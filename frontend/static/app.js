const LANGUAGES = {
  'en-IN': {
    ready: 'Allow location access, then find nearby transit.',
    locating: 'Getting your current location.',
    searching: 'Searching for transit within 500 metres.',
    nearest: (count, name, distance) => `I found ${count} public transport locations within 500 metres. The nearest is ${name}, ${distance} metres away.`,
    none: 'No mapped bus, metro or railway stops were found within 500 metres.',
    route: (name) => `Finding a walking route to ${name}.`,
    walk: (name, distance, minutes, traffic) => `The walk to ${name} is ${distance} metres, about ${minutes} minutes. ${traffic}.`,
    unavailable: 'The service is temporarily unavailable. Please try again.',
    locationError: (message) => `Location unavailable: ${message}`,
    ask: 'Ask for nearby transit',
    radius: 'Find transit within 500 metres',
    noLocation: 'Your browser does not support GPS location.',
    routeError: 'A walking route could not be found. Follow local signs and use pedestrian paths.',
  },
  'hi-IN': {
    ready: 'स्थान की अनुमति दें, फिर पास के परिवहन खोजें।',
    locating: 'आपकी वर्तमान स्थिति प्राप्त की जा रही है।',
    searching: '500 मीटर के भीतर परिवहन खोजा जा रहा है।',
    nearest: (count, name, distance) => `500 मीटर के भीतर ${count} सार्वजनिक परिवहन स्थान मिले। सबसे नज़दीक ${name}, ${distance} मीटर दूर है।`,
    none: '500 मीटर के भीतर कोई बस, मेट्रो या रेलवे स्टेशन नहीं मिला।',
    route: (name) => `${name} तक पैदल रास्ता खोजा जा रहा है।`,
    walk: (name, distance, minutes, traffic) => `${name} तक पैदल दूरी ${distance} मीटर है और लगभग ${minutes} मिनट लगेंगे। ${traffic}।`,
    unavailable: 'सेवा अभी उपलब्ध नहीं है। कृपया फिर कोशिश करें।',
    locationError: (message) => `स्थान उपलब्ध नहीं है: ${message}`,
    ask: 'पास के परिवहन के बारे में पूछें',
    radius: '500 मीटर में खोजें',
    noLocation: 'आपका ब्राउज़र GPS स्थान का समर्थन नहीं करता।',
    routeError: 'पैदल रास्ता नहीं मिला। स्थानीय संकेतों और पैदल पथों का उपयोग करें।',
  },
  'mr-IN': {
    ready: 'स्थानाची परवानगी द्या आणि जवळची वाहतूक शोधा.',
    locating: 'तुमचे सध्याचे स्थान मिळवत आहे.',
    searching: '५०० मीटरच्या आत वाहतूक शोधत आहे.',
    nearest: (count, name, distance) => `५०० मीटरच्या आत ${count} सार्वजनिक वाहतूक ठिकाणे सापडली. सर्वात जवळचे ${name}, ${distance} मीटरवर आहे.`,
    none: '५०० मीटरच्या आत बस, मेट्रो किंवा रेल्वे स्थानक सापडले नाही.',
    route: (name) => `${name} पर्यंत चालण्याचा मार्ग शोधत आहे.`,
    walk: (name, distance, minutes, traffic) => `${name} पर्यंतचे चालण्याचे अंतर ${distance} मीटर असून अंदाजे ${minutes} मिनिटे लागतील. ${traffic}.`,
    unavailable: 'सेवा तात्पुरती उपलब्ध नाही. पुन्हा प्रयत्न करा.',
    locationError: (message) => `स्थान उपलब्ध नाही: ${message}`,
    ask: 'जवळच्या वाहतुकीब��्दल विचारा',
    radius: '५०० मीटरमध्ये शोधा',
    noLocation: 'तुमचा ब्राउझर GPS स्थानाला समर्थन देत नाही.',
    routeError: 'चालण्याचा मार्ग सापडला नाही. स्थानिक चिन्हे आणि पादचारी मार्ग वापरा.',
  },
  'bn-IN': {
    ready: 'অবস্থানের অনুমতি দিন, তারপর কাছের পরিবহন খুঁজুন।',
    locating: 'আপনার বর্তমান অবস্থান নেওয়া হচ্ছে।',
    searching: '৫০০ মিটারের মধ্যে পরিবহন খোঁজা হচ্ছে।',
    nearest: (count, name, distance) => `৫০০ মিটারের মধ্যে ${count}টি পরিবহন স্থান পাওয়া গেছে। সবচেয়ে কাছে ${name}, ${distance} মিটার দূরে।`,
    none: '৫০০ মিটারের মধ্যে বাস, মেট্রো বা রেল স্টেশন পাওয়া যায়নি।',
    route: (name) => `${name} পর্যন্ত হাঁটার পথ খোঁজা হচ্ছে।`,
    walk: (name, distance, minutes, traffic) => `${name} পর্যন্ত হাঁটার দূরত্ব ${distance} মিটার, প্রায় ${minutes} মিনিট লাগবে। ${traffic}।`,
    unavailable: 'পরিষেবাটি সাময়িকভাবে অনুপলব্ধ। আবার চেষ্টা করুন।',
    locationError: (message) => `অবস্থান পাওয়া যায়নি: ${message}`,
    ask: 'কাছের পরিবহন সম্পর্কে জিজ্ঞাসা করুন',
    radius: '৫০০ মিটারের মধ্যে খুঁজুন',
    noLocation: 'আপনার ব্রাউজার GPS অবস্থান সমর্থন করে না।',
    routeError: 'হাঁটার পথ পাওয়া যায়নি। স্থানীয় চিহ্ন এবং ফুটপাত অনুসরণ করুন।',
  },
  'ta-IN': {
    ready: 'இருப்பிட அனுமதியை வழங்கி அருகிலுள்ள போக்குவரத்தைத் தேடுங்கள்.',
    locating: 'உங்கள் தற்போ��ைய இருப்பிடம் பெறப்படுகிறது.',
    searching: '500 மீட்டருக்குள் போக்குவரத்து தேடப்படுகிறது.',
    nearest: (count, name, distance) => `500 மீட்டருக்குள் ${count} போக்குவரத்து இடங்கள் உள்ளன. அருகிலுள்ளது ${name}, ${distance} மீட்டர் தொலைவில்.`,
    none: '500 மீட்டருக்குள் பேருந்து, மெட்ரோ அல்லது ரயில் நிலையம் இல்லை.',
    route: (name) => `${name} செல்லும் நடைபாதை தேடப்படுகிறது.`,
    walk: (name, distance, minutes, traffic) => `${name} செல்ல ${distance} மீட்டர், சுமார் ${minutes} நிமிடங்கள் நடக்க வேண்டும். ${traffic}.`,
    unavailable: 'சேவை தற்காலிகமாக கிடைக்கவில்லை. மீண்டும் முயற்சிக்கவும்.',
    locationError: (message) => `இருப்பிடம் கிடைக்கவில்லை: ${message}`,
    ask: 'அருகிலுள்ள போக்குவரத்தை கேளுங்கள்',
    radius: '500 மீட்டருக்குள் தேடு',
    noLocation: 'உங்கள் உலாவி GPS இருப்பிடத்தை ஆதரிக்கவில்லை.',
    routeError: 'நடைபாதை கிடைக்கவில்லை. உள்ளூர் வழிகாட்டிப் பலகைகள் மற்றும் நடைபாதைகளைப் பயன்படுத்தவும்.',
  },
  'te-IN': {
    ready: 'లొకేషన్ అనుమతించి, దగ్గరలోని రవాణాను వెతకండి.',
    locating: 'మీ ప్రస్తుత లొకేషన్ పొందుతోంది.',
    searching: '500 మీటర్లలోపు రవాణా కోసం వెతుకుతోంది.',
    nearest: (count, name, distance) => `500 మీటర్లలోపు ${count} ప్రజా రవాణా ప్రదేశాలు ఉన్నాయి. దగ్గరలోనిది ${name}, ${distance} మీటర్ల దూరంలో ఉంది.`,
    none: '500 మీటర్లలోపు బస్, మెట్రో లేదా రైల్వే స్టేషన్ కనబడలేదు.',
    route: (name) => `${name}కు నడక మార్గం వెతుకుతోంది.`,
    walk: (name, distance, minutes, traffic) => `${name}కు ${distance} మీటర్ల నడక, సుమారు ${minutes} నిమిషాలు పడుతుంది. ${traffic}.`,
    unavailable: 'సేవ తాత్కాలికంగా అందుబాటులో లేదు. మళ్లీ ప్రయత్నించండి.',
    locationError: (message) => `లొకేషన్ అందుబాటులో లేదు: ${message}`,
    ask: 'దగ్గరలోని రవాణా గురించి అడగండి',
    radius: '500 మీటర్లలోపు వెతకండి',
    noLocation: 'మీ బ్రౌజర్ GPS లొకేషన్‌కు మద్దతు ఇవ్వదు.',
    routeError: 'నడక మార్గం కనబడలేదు. స్థానిక సూచనలు, పాదచారుల మార్గాలను అనుసరించండి.',
  },
};

let map;
let userLocation;
let markers = [];
let currentPlaces = [];
const statusNode = document.getElementById('status');
const placesNode = document.getElementById('places');
const languageNode = document.getElementById('language');

function language() {
  return LANGUAGES[languageNode.value] || LANGUAGES['en-IN'];
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languageNode.value;
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

function setStatus(text, shouldSpeak = true) {
  statusNode.textContent = text;
  if (shouldSpeak) speak(text);
}

function escapeHtml(value) {
  const node = document.createElement('span');
  node.textContent = value == null ? '' : String(value);
  return node.innerHTML;
}

function showMap(lat, lon) {
  if (!map) {
    map = L.map('map').setView([lat, lon], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);
  } else {
    map.setView([lat, lon], 16);
  }
  markers.forEach((marker) => marker.remove());
  markers = [L.circle([lat, lon], { radius: 500, color: '#186a46', fillOpacity: 0.06 }).addTo(map)];
  markers.push(L.marker([lat, lon]).bindPopup('You are here').addTo(map));
}

function renderPlaces(places) {
  currentPlaces = places;
  placesNode.replaceChildren();
  places.forEach((place, index) => {
    const button = document.createElement('button');
    button.className = 'place';
    button.type = 'button';
    button.innerHTML = `<strong>${escapeHtml(place.name)}</strong><span class="distance">${escapeHtml(place.category)} · ${place.distanceMeters} m</span>`;
    button.addEventListener('click', () => choosePlace(index));
    placesNode.appendChild(button);
    markers.push(L.marker([place.latitude, place.longitude])
      .bindPopup(`${escapeHtml(place.name)}<br>${escapeHtml(place.category)}`).addTo(map));
  });
}

async function getNearby(lat, lon) {
  const response = await fetch(`/api/nearby?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&radius=500`);
  if (!response.ok) throw new Error('nearby');
  return response.json();
}

function locateAndSearch() {
  if (!navigator.geolocation) {
    setStatus(language().noLocation);
    return;
  }
  setStatus(language().locating, false);
  navigator.geolocation.getCurrentPosition(async (position) => {
    userLocation = { lat: position.coords.latitude, lon: position.coords.longitude };
    showMap(userLocation.lat, userLocation.lon);
    setStatus(language().searching, false);
    try {
      const data = await getNearby(userLocation.lat, userLocation.lon);
      if (!data.places.length) {
        currentPlaces = [];
        placesNode.innerHTML = `<p>${escapeHtml(language().none)}</p>`;
        setStatus(language().none);
        return;
      }
      renderPlaces(data.places);
      const nearest = data.places[0];
      setStatus(language().nearest(data.places.length, nearest.name, nearest.distanceMeters));
    } catch (error) {
      placesNode.innerHTML = `<p>${escapeHtml(language().unavailable)}</p>`;
      setStatus(language().unavailable);
    }
  }, (error) => {
    setStatus(language().locationError(error.message));
  }, { enableHighAccuracy: true, timeout: 12_000, maximumAge: 30_000 });
}

async function getRoute(place) {
  const params = new URLSearchParams({
    startLat: userLocation.lat,
    startLon: userLocation.lon,
    endLat: place.latitude,
    endLon: place.longitude,
  });
  const response = await fetch(`/api/route?${params}`);
  if (!response.ok) throw new Error('route');
  return response.json();
}

function renderRoute(route) {
  if (window.sarthiRoute) window.sarthiRoute.remove();
  window.sarthiRoute = L.geoJSON(route.geometry, { style: { color: '#186a46', weight: 6 } }).addTo(map);
  map.fitBounds(window.sarthiRoute.getBounds(), { padding: [30, 30] });
  const directions = route.instructions.slice(0, 5)
    .map((step) => `${step.instruction} ${step.road}, ${step.distanceMeters} metres`).join('. ');
  const advice = route.streetAdvice;
  document.getElementById('routeAdvice').innerHTML = `
    <div class="route-advice">
      <strong>${route.distanceMeters} metres · ${route.durationMinutes} minute walk</strong>
      <p><strong>Walkable street:</strong> ${escapeHtml(advice.preferred)}</p>
      <p><strong>Rush-area street advice:</strong> ${escapeHtml(advice.trafficStatus)}. ${escapeHtml(advice.caution)}</p>
      <p>${escapeHtml(advice.note)}</p>
      <p><strong>Directions:</strong> ${escapeHtml(directions)}</p>
    </div>`;
  return directions;
}

async function choosePlace(index) {
  const place = currentPlaces[index];
  if (!place || !userLocation) return;
  setStatus(language().route(place.name), false);
  try {
    const route = await getRoute(place);
    const directions = renderRoute(route);
    setStatus(`${language().walk(place.name, route.distanceMeters, route.durationMinutes, route.streetAdvice.trafficStatus)} ${directions}`);
  } catch (error) {
    setStatus(language().routeError);
  }
}

function setupVoice() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const button = document.getElementById('speak');
  if (!Recognition) {
    button.addEventListener('click', () => setStatus('Voice input is not supported in this browser. Use Find nearby transit.'));
    return;
  }
  const recognition = new Recognition();
  recognition.interimResults = false;
  recognition.onresult = () => locateAndSearch();
  recognition.onerror = () => setStatus(language().unavailable);
  button.addEventListener('click', () => {
    recognition.lang = languageNode.value;
    try { recognition.start(); } catch (error) { setStatus(language().unavailable); }
  });
}

document.getElementById('locate').addEventListener('click', locateAndSearch);
languageNode.addEventListener('change', () => {
  document.getElementById('speakLabel').textContent = language().ask;
  document.getElementById('locate').textContent = `📍 ${language().radius}`;
  setStatus(language().ready, false);
});
setStatus(language().ready, false);
setupVoice();
