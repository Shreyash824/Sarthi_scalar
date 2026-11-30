const LANGUAGES = {
  'en-IN': {
    ready: 'Allow location access, then find nearby transit.', locating: 'Waiting for a fresh GPS fix…', searching: 'Searching within 500 metres…',
    nearest: (count, name, distance) => `${count} transit locations found. Nearest: ${name}, ${distance} metres away.`,
    none: 'No mapped bus, metro or railway stops were found within 500 metres.', route: name => `Finding a walking route to ${name}…`,
    walk: (name, distance, minutes) => `The walk to ${name} is ${distance} metres, about ${minutes} minutes.`,
    micReady: 'Listening… Say “nearby bus stop” or ask for nearby transit.', micUnsupported: 'Voice input is not supported by this browser. Use the location button instead.',
    micDenied: 'Microphone access was denied. Allow microphone access in browser settings and try again.',
    micNoSpeech: 'No speech was heard. Check microphone permission and speak after tapping the button.',
    micNetwork: 'Browser voice recognition could not connect. Check internet access, or use Find nearby transit.',
    micOther: 'Voice recognition stopped. Check microphone permission, then try again.',
    gpsDenied: 'Location access was denied. Allow location access in browser settings.',
    gpsUnavailable: 'The device could not determine your location. Turn on device location and retry.',
    gpsTimeout: 'GPS took too long. Move near a window or outdoors, then retry.',
    gpsUnsupported: 'This browser does not support GPS location.', gpsAccuracy: accuracy => `GPS accuracy is about ±${accuracy} m.`,
    poorAccuracy: accuracy => `GPS fix is imprecise (±${accuracy} m). Move outdoors, retry, or pin your position on the map.`,
    apiError: detail => `Nearby transit data could not be loaded: ${detail}`, routeError: 'Walking directions are temporarily unavailable. Check your connection or follow local signs.',
    pinPrompt: 'Tap the map to set your location manually.',
  },
  'hi-IN': {
    ready: 'स्थान की अनुमति दें, फिर पास के परिवहन खोजें।', locating: 'नया GPS स्थान प्राप्त किया जा रहा है…', searching: '500 मीटर के भीतर खोज रहे हैं…',
    nearest: (count, name, distance) => `${count} परिवहन स्थान मिले। सबसे नज़दीक ${name}, ${distance} मीटर दूर है।`,
    none: '500 मीटर के भीतर कोई बस, मेट्रो या रेलवे स्टेशन नहीं मिला।', route: name => `${name} तक पैदल रास्ता खोज रहे हैं…`,
    walk: (name, distance, minutes) => `${name} तक ${distance} मीटर पैदल दूरी है, लगभग ${minutes} मिनट।`,
    micReady: 'सुन रहा हूँ… पास के परिवहन के बारे में बोलें।', micUnsupported: 'इस ब्राउज़र में आवाज़ इनपुट उपलब्ध नहीं है। स्थान बटन का उपयोग करें।',
    micDenied: 'माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति दें।', micNoSpeech: 'आवाज़ नहीं सुनाई दी। माइक्रोफ़ोन जाँचें और फिर बोलें।',
    micNetwork: 'आवाज़ पहचान सेवा से संपर्क नहीं हो सका। इंटरनेट जाँचें या स्थान बटन उपयोग करें।', micOther: 'आवाज़ पहचान रुक गई। माइक्रोफ़ोन अनुमति जाँचें।',
    gpsDenied: 'स्थान अनुमति नहीं मिली। ब्राउज़र सेटिंग में स्थान की अनुमति दें।', gpsUnavailable: 'डिवाइस स्थान निर्धारित नहीं कर सका। लोकेशन चालू करके फिर कोशिश करें।',
    gpsTimeout: 'GPS में समय लग रहा है। खुली जगह पर जाकर फिर कोशिश करें।', gpsUnsupported: 'इस ब्राउज़र में GPS उपलब्ध नहीं है।',
    gpsAccuracy: accuracy => `GPS सटीकता लगभग ±${accuracy} मीटर।`, poorAccuracy: accuracy => `GPS सटीकता कम है (±${accuracy} मीटर)। बाहर जाकर फिर कोशिश करें या नक्शे पर स्थान चुनें।`,
    apiError: detail => `पास के परिवहन का डेटा नहीं मिला: ${detail}`, routeError: 'पैदल दिशा अभी उपलब्ध नहीं है। इंटरनेट जाँचें या स्थानीय संकेत देखें।', pinPrompt: 'अपना स्थान चुनने के लिए नक्शे पर टैप करें।',
  },
  'mr-IN': {
    ready: 'स्थानाची परवानगी द्या आणि जवळची वाहतूक शोधा.', locating: 'नवीन GPS स्थान मिळवत आहे…', searching: '५०० मीटरच्या आत शोधत आहे…',
    nearest: (count, name, distance) => `${count} वाहतूक ठिकाणे सापडली. जवळचे ${name}, ${distance} मीटरवर आहे.`,
    none: '५०० मीटरच्या आत बस, मेट्रो किंवा रेल्वे स्थानक सापडले नाही.', route: name => `${name} पर्यंत चालण्याचा मार्ग शोधत आहे…`,
    walk: (name, distance, minutes) => `${name} पर्यंत ${distance} मीटर चालावे लागेल, अंदाजे ${minutes} मिनिटे.`,
    micReady: 'ऐकत आहे… जवळच्या वाहतुकीबद्दल बोला.', micUnsupported: 'या ब्राउझरमध्ये आवाज इनपुट नाही. स्थान बटण वापरा.',
    micDenied: 'मायक्रोफोनची परवानगी नाकारली. ब्राउझर सेटिंगमध्ये परवानगी द्या.', micNoSpeech: 'आवाज ऐकू आला नाही. मायक्रोफोन तपासा आणि पुन्हा बोला.',
    micNetwork: 'आवाज ओळख सेवा जोडली गेली नाही. इंटरनेट तपासा किंवा स्थान बटण वापरा.', micOther: 'आवाज ओळख थांबली. मायक्रोफोन परवानगी तपासा.',
    gpsDenied: 'स्थान परवानगी नाकारली. ब्राउझर सेटिंगमध्ये परवानगी द्या.', gpsUnavailable: 'डिव्हाइसला स्थान मिळाले नाही. लोकेशन सुरू करून पुन्हा प्रयत्न करा.',
    gpsTimeout: 'GPS ला वेळ लागत आहे. मोकळ्या जागेत जाऊन पुन्हा प्रय���्न करा.', gpsUnsupported: 'या ब्राउझरमध्ये GPS उपलब्ध नाही.',
    gpsAccuracy: accuracy => `GPS अचूकता अंदाजे ±${accuracy} मीटर.`, poorAccuracy: accuracy => `GPS अचूकता कमी आहे (±${accuracy} मीटर). बाहेर जाऊन पुन्हा प्रयत्न करा किंवा नकाशावर स्थान निवडा.`,
    apiError: detail => `जवळच्या वाहतुकीची माहिती मिळाली नाही: ${detail}`, routeError: 'चालण्याचा मार्ग सध्या उपलब्ध नाही. इंटरनेट तपासा किंवा स्थानिक चिन्हे पाहा.', pinPrompt: 'स्थान निवडण्यासाठी नकाशावर टॅप करा.',
  },
  'bn-IN': {
    ready: 'অবস্থানের অনুমতি দিন, তারপর কাছের পরিবহন খুঁজুন।', locating: 'নতুন GPS অবস্থান নেওয়া হচ্ছে…', searching: '৫০০ মিটারের মধ্যে খোঁজা হচ্ছে…',
    nearest: (count, name, distance) => `${count}টি পরিবহন স্থান পাওয়া গেছে। সবচেয়ে কাছে ${name}, ${distance} মিটার দূরে।`,
    none: '৫০০ মিটারের মধ্যে বাস, মেট্রো বা রেল স্টেশন পাওয়া যায়নি।', route: name => `${name} পর্যন্ত হাঁটার পথ খোঁজা হচ্ছে…`,
    walk: (name, distance, minutes) => `${name} পর্যন্ত ${distance} মিটার হাঁটা, প্রায় ${minutes} মিনিট।`,
    micReady: 'শুনছি… কাছের পরিবহন সম্পর্কে বলুন।', micUnsupported: 'এই ব্রাউজারে ভয়েস ইনপুট নেই। অবস্থান বোতাম ব্যবহার করুন।',
    micDenied: 'মাইক্রোফোনের অনুমতি নেই। ব্রাউজার সেটিংসে অনুমতি দিন।', micNoSpeech: 'কোনো কথা শোনা যায়নি। মাইক্রোফোন পরীক্ষা করে আবার বলুন।',
    micNetwork: 'ভয়েস পরিষেবার সাথে সংযোগ হয়নি। ইন্টারনেট পরীক্ষা করুন বা অবস্থান বোতাম ব্যবহার করুন।', micOther: 'ভয়েস শনাক্তকরণ বন্ধ হয়েছে। মাইক্রোফোনের অনুমতি পরীক্ষা করুন।',
    gpsDenied: 'অবস্থানের অনুমতি নেই। ব্রাউজার সেটিংসে অনুমতি দিন।', gpsUnavailable: 'ডিভাইস অবস্থান নির্ণয় করতে পারেনি। লোকেশন চালু করে আবার চেষ্টা করুন।',
    gpsTimeout: 'GPS-এ সময় লাগছে। খোলা জায়গায় গিয়ে আবার চেষ্টা করুন।', gpsUnsupported: 'এই ব্রাউজারে GPS নেই।',
    gpsAccuracy: accuracy => `GPS নির্ভুলতা প্রায় ±${accuracy} মিটার।`, poorAccuracy: accuracy => `GPS নির্ভুলতা কম (±${accuracy} মিটার)। বাইরে গিয়ে আবার চেষ্টা করুন অথবা মানচিত্রে অবস্থান বাছুন।`,
    apiError: detail => `কাছের পরিবহনের তথ্য লোড হয়নি: ${detail}`, routeError: 'হাঁটার পথ এখন পাওয়া যাচ্ছে না। ইন্টারনেট পরীক্ষা করুন বা স্থানীয় চিহ্ন দেখুন।', pinPrompt: 'আপনার অবস্থান বাছতে মানচিত্রে ট্যাপ করুন।',
  },
  'ta-IN': {
    ready: 'இருப்பிட அனுமதியை வழங்கி அருகிலுள்ள போக்குவரத்தைத் தேடுங்கள்.', locating: 'புதிய GPS இருப்பிடம் பெறப்படுகிறது…', searching: '500 மீட்டருக்குள் தேடப்படுகிறது…',
    nearest: (count, name, distance) => `${count} போக்குவரத்து இடங்கள் உள்ளன. அருகிலுள்ளது ${name}, ${distance} மீட்டர் தொலைவில்.`,
    none: '500 மீட்டருக்குள் பேருந்து, மெட்ரோ அல்லது ரயில் நிலையம் இல்லை.', route: name => `${name} செல்லும் நடைபாதை தேடப்படுகி��து…`,
    walk: (name, distance, minutes) => `${name} செல்ல ${distance} மீட்டர், சுமார் ${minutes} நிமிடங்கள் நடக்க வேண்டும்.`,
    micReady: 'கேட்கிறது… அருகிலுள்ள போக்குவரத்தைப் பற்றி பேசுங்கள்.', micUnsupported: 'இந்த உலாவியில் குரல் உள்ளீடு இல்லை. இருப்பிட பொத்தானைப் பயன்படுத்தவும்.',
    micDenied: 'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் அனுமதிக்கவும்.', micNoSpeech: 'குரல் கேட்கவில்லை. மைக்ரோஃபோனைச் சரிபார்த்து மீண்டும் பேசுங்கள்.',
    micNetwork: 'குரல் சேவையை அணுக முடியவில்லை. இணையத்தைச் சரிபார்க்கவும் அல்லது இருப்பிட பொத்தானைப் பயன்படுத்தவும்.', micOther: 'குரல் அடையாளம் நிறுத்தப்பட்டது. மைக்ரோஃபோன் அனுமதியைச் சரிபார்க்கவும்.',
    gpsDenied: 'இருப்பிட அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் அனுமதிக்கவும்.', gpsUnavailable: 'சாதனத்தால் இருப்பிடத்தைக் கண்டறிய முடியவில்லை. இருப்பிடத்தை இயக்கி மீண்டும் முயற்சிக்கவும்.',
    gpsTimeout: 'GPS நேரம் எடுத்துக்கொள்கிறது. திறந்த இடத்திற்குச் சென்று மீண்டும் முயற்சிக்கவும்.', gpsUnsupported: 'இந்த உலாவியில் GPS இல்லை.',
    gpsAccuracy: accuracy => `GPS துல்லியம் சுமார் ±${accuracy} மீட்டர்.`, poorAccuracy: accuracy => `GPS துல்லியம் குறைவு (±${accuracy} மீட்டர்). வெளியில் முயற்சிக்கவும் அல்லது வரைபடத்தில் இடத்தைத் தேர்ந்தெடுக்கவும்.`,
    apiError: detail => `அருகிலுள்ள போக்குவரத்துத் தகவலை ஏற்ற முடியவில்லை: ${detail}`, routeError: 'நடைபாதை இப்போது கிடைக்கவில்லை. இணையத்தைச் சரிபார்க்கவும் அல்லது உள்ளூர் பலகைகளைப் பின்பற்றவும்.', pinPrompt: 'உங்கள் இடத்தை அமைக்க வரைபடத்தைத் தட்டவும்.',
  },
  'te-IN': {
    ready: 'లొకేషన్ అనుమతించి, దగ్గరలోని రవాణాను వెతకండి.', locating: 'కొత్త GPS లొకేషన్ పొందుతోంది…', searching: '500 మీటర్లలోపు వెతుకుతోంది…',
    nearest: (count, name, distance) => `${count} రవాణా ప్రదేశాలు ఉన్నాయి. దగ్గరలోనిది ${name}, ${distance} మీటర్ల దూరంలో ఉంది.`,
    none: '500 మీటర్లలోపు బస్, మెట్రో లేదా రైల్వే స్టేషన్ కనబడలేదు.', route: name => `${name}కు నడక మార్గం వెతుకుతోంది…`,
    walk: (name, distance, minutes) => `${name}కు ${distance} మీటర్ల నడక, సుమారు ${minutes} నిమిషాలు పడుతుంది.`,
    micReady: 'వింటోంది… దగ్గరలోని రవాణా గురించి మాట్లాడండి.', micUnsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ లేదు. లొకేషన్ బటన్ ఉపయోగించండి.',
    micDenied: 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతించండి.', micNoSpeech: 'మాట వినబడలేదు. మైక్రోఫోన్ తనిఖీ చేసి మళ్లీ మాట్లాడండి.',
    micNetwork: 'వాయిస్ సేవకు కనెక్ట్ కాలేదు. ఇంటర్నెట్ తనిఖీ చేయండి లేదా లొకేషన్ బటన్ వాడండి.', micOther: 'వాయిస్ గుర్తింపు ఆగింది. మైక్రోఫోన్ అనుమతి తనిఖీ చేయండి.',
    gpsDenied: 'లొకేషన్ అనుమతి నిరాకరించబడింది. బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతించండి.', gpsUnavailable: 'పరికరం లొకేషన్ కనుగొనలేకపోయింది. లొకేషన్ ఆన్ చేసి మళ్లీ ప్రయత్నించండి.',
    gpsTimeout: 'GPSకు ఎక్కువ సమయం పడుతోంది. బయటకు వెళ్లి మళ్లీ ప్రయత్నించండి.', gpsUnsupported: 'ఈ బ్రౌజర్ GPSకు మద్దతు ఇవ్వదు.',
    gpsAccuracy: accuracy => `GPS ఖచ్చితత్వం సుమారు ±${accuracy} మీటర్లు.`, poorAccuracy: accuracy => `GPS ఖచ్చితత్వం తక్కువ (±${accuracy} మీటర్లు). బయట ప్రయత్నించండి లేదా మ్యాప్‌లో మీ స్థానాన్ని ఎంచుకోండి.`,
    apiError: detail => `దగ్గరలోని రవాణా సమాచారం లోడ్ కాలేదు: ${detail}`, routeError: 'నడక దారి తాత్కాలికంగా అందుబాటులో లేదు. ఇంటర్నెట్ తనిఖీ చేయండి లేదా స్థానిక సూచనలు అనుసరించండి.', pinPrompt: 'మీ స్థానాన్ని ఎంచుకోవడానికి మ్యాప్‌ను తాకండి.',
  },
};

let map;
let userLocation;
let markers = [];
let currentPlaces = [];
let selectingMapLocation = false;
let searchSequence = 0;
const statusNode = document.getElementById('status');
const placesNode = document.getElementById('places');
const languageNode = document.getElementById('language');
const accuracyNode = document.getElementById('accuracy');
const pinButton = document.getElementById('pinLocation');

function language() { return LANGUAGES[languageNode.value] || LANGUAGES['en-IN']; }
function setStatus(text, shouldSpeak = false) {
  statusNode.textContent = text;
  if (shouldSpeak && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = languageNode.value;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
}
function escapeHtml(value) {
  const node = document.createElement('span');
  node.textContent = value == null ? '' : String(value);
  return node.innerHTML;
}

function initializeMap(lat, lon) {
  if (!window.L) {
    setStatus('Map library did not load. Check internet access; location search can still work.');
    return false;
  }
  if (!map) {
    map = L.map('map').setView([lat, lon], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);
    map.on('click', event => {
      if (!selectingMapLocation) return;
      selectingMapLocation = false;
      setLocation(event.latlng.lat, event.latlng.lng, 0, 'map');
      searchNearby();
    });
  } else {
    map.setView([lat, lon], 16);
  }
  markers.forEach(marker => marker.remove());
  markers = [L.circle([lat, lon], { radius: 500, color: '#186a46', fillOpacity: 0.06 }).addTo(map)];
  markers.push(L.marker([lat, lon]).bindPopup('Your selected location').addTo(map));
  return true;
}

function setLocation(lat, lon, accuracy, source) {
  userLocation = { lat, lon, accuracy, source };
  if (accuracyNode) accuracyNode.textContent = source === 'map'
    ? 'Using your manually selected map location.'
    : language().gpsAccuracy(Math.round(accuracy));
  initializeMap(lat, lon);
}

function locationErrorMessage(error) {
  if (error.code === 1) return language().gpsDenied;
  if (error.code === 2) return language().gpsUnavailable;
  if (error.code === 3) return language().gpsTimeout;
  return language().gpsUnavailable;
}

function acquireFreshLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) { reject({ code: 2 }); return; }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 30_000,
      maximumAge: 0,
    });
  });
}

async function getNearby(lat, lon) {
  const response = await fetch(`/api/nearby?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&radius=500`);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.detail || `Transit lookup failed (HTTP ${response.status}).`);
  return payload;
}

async function searchNearby() {
  if (!userLocation) return;
  const sequence = ++searchSequence;
  setStatus(language().searching, false);
  try {
    const data = await getNearby(userLocation.lat, userLocation.lon);
    if (sequence !== searchSequence) return;
    if (!data.places.length) {
      currentPlaces = [];
      placesNode.innerHTML = `<p>${escapeHtml(language().none)}</p>`;
      setStatus(language().none, true);
      return;
    }
    renderPlaces(data.places);
    const nearest = data.places[0];
    setStatus(language().nearest(data.places.length, nearest.name, nearest.distanceMeters), true);
  } catch (error) {
    if (sequence !== searchSequence) return;
    placesNode.innerHTML = `<p>${escapeHtml(error.message || language().unavailable)}</p>`;
    setStatus(language().apiError(error.message || 'Check your internet connection.'), false);
  }
}

async function locateAndSearch() {
  if (!navigator.geolocation) { setStatus(language().gpsUnsupported); return; }
  setStatus(language().locating, false);
  try {
    const position = await acquireFreshLocation();
    const { latitude, longitude, accuracy } = position.coords;
    setLocation(latitude, longitude, accuracy, 'gps');
    if (accuracy > 250) {
      setStatus(language().poorAccuracy(Math.round(accuracy)), false);
      return;
    }
    await searchNearby();
  } catch (error) {
    setStatus(locationErrorMessage(error), false);
  }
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
    if (map) markers.push(L.marker([place.latitude, place.longitude])
      .bindPopup(`${escapeHtml(place.name)}<br>${escapeHtml(place.category)}`).addTo(map));
  });
}

async function getRoute(place) {
  const params = new URLSearchParams({
    startLat: userLocation.lat, startLon: userLocation.lon,
    endLat: place.latitude, endLon: place.longitude,
  });
  const response = await fetch(`/api/route?${params}`);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.detail || 'Walking directions are temporarily unavailable.');
  return payload;
}

function renderRoute(route) {
  if (!map || !window.L) return '';
  if (window.sarthiRoute) window.sarthiRoute.remove();
  window.sarthiRoute = L.geoJSON(route.geometry, { style: { color: '#186a46', weight: 6 } }).addTo(map);
  map.fitBounds(window.sarthiRoute.getBounds(), { padding: [30, 30] });
  const directions = route.instructions.slice(0, 5)
    .map(step => `${step.instruction} ${step.road}, ${step.distanceMeters} metres`).join('. ');
  const advice = route.streetAdvice;
  document.getElementById('routeAdvice').innerHTML = `
    <div class="route-advice"><strong>${route.distanceMeters} metres · ${route.durationMinutes} minute walk</strong>
      <p><strong>Walkable street:</strong> ${escapeHtml(advice.preferred)}</p>
      <p><strong>Rush-hour street advice:</strong> ${escapeHtml(advice.trafficStatus)}. ${escapeHtml(advice.caution)}</p>
      <p>${escapeHtml(advice.note)}</p><p><strong>Directions:</strong> ${escapeHtml(directions)}</p>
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
    setStatus(`${language().walk(place.name, route.distanceMeters, route.durationMinutes)} ${directions}`, true);
  } catch (error) {
    setStatus(error.message || language().routeError, false);
  }
}

function handleRecognitionError(event) {
  const messages = {
    'not-allowed': language().micDenied,
    'service-not-allowed': language().micDenied,
    'audio-capture': language().micDenied,
    'no-speech': language().micNoSpeech,
    network: language().micNetwork,
    aborted: language().micOther,
  };
  setStatus(messages[event.error] || language().micOther, false);
}

function setupVoice() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const button = document.getElementById('speak');
  if (!Recognition) {
    button.addEventListener('click', () => setStatus(language().micUnsupported, false));
    return;
  }
  const recognition = new Recognition();
  recognition.interimResults = false;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => setStatus(language().micReady, false);
  recognition.onresult = event => {
    const transcript = event.results?.[0]?.[0]?.transcript?.trim();
    if (transcript) setStatus(`Heard: “${transcript}”. Finding nearby transit…`, false);
    locateAndSearch();
  };
  recognition.onerror = handleRecognitionError;
  recognition.onend = () => button.classList.remove('listening');
  button.addEventListener('click', () => {
    recognition.lang = languageNode.value;
    button.classList.add('listening');
    try { recognition.start(); } catch (error) {
      button.classList.remove('listening');
      setStatus(language().micOther, false);
    }
  });
}

document.getElementById('locate').addEventListener('click', locateAndSearch);
pinButton.addEventListener('click', () => {
  if (!map) {
    setStatus('Get a GPS fix first, then use Select on map to correct the pin.', false);
    return;
  }
  selectingMapLocation = true;
  setStatus(language().pinPrompt, false);
});
languageNode.addEventListener('change', () => {
  document.getElementById('speakLabel').textContent = language().ask || 'Ask for nearby transit';
  document.getElementById('locate').textContent = `📍 ${language().radius || 'Find transit within 500 metres'}`;
  setStatus(language().ready, false);
});
setStatus(language().ready, false);
setupVoice();
