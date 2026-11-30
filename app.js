const COPY = {
  'en-IN': {
    ready: 'Search a place, or say “where is my location”. Then tap Walk, Train, or Parking.',
    locating: 'Getting your current location.',
    youAre: (address) => `You are here: ${address}.`,
    walkLoading: 'Drawing walkable roads in red within 500 metres.',
    walkDone: (count) => count
      ? `Walkable roads within 500 metres are shown in red. A person can walk these streets. ${count} road sections are on the map.`
      : 'No walkable roads were found within 500 metres of this point.',
    trainLoading: 'Looking for train and metro stations.',
    trainDone: (count, name) => count
      ? `I found ${count} train or metro points. The nearest is ${name}. Tap a train icon to identify it.`
      : 'No train or metro station was found near this point.',
    parkLoading: 'Looking for places to park a vehicle.',
    parkDone: (count, name) => count
      ? `I found ${count} parking points. The nearest is ${name}.`
      : 'No parking point was found near this point.',
    searching: (q) => `Searching for ${q}.`,
    foundPlace: (name) => `Showing ${name}. The walking person is on that place.`,
    notFound: 'That place was not found. Try a fuller name, such as the city as well.',
    unavailable: 'The map service is temporarily unavailable. Please try again.',
    locationError: (message) => `Location unavailable: ${message}`,
    noLocation: 'This browser cannot read GPS. Search a place instead.',
    heard: (text) => `I heard: ${text}`,
    listening: 'Listening… say “where is my location” or “walk”.',
    voiceMissing: 'Voice input is not supported in this browser. Use the buttons.',
    ask: 'Say “where is my location” or “walk”',
  },
  'hi-IN': {
    ready: 'कोई जगह खोजें, या बोलें “मेरी लोकेशन कहाँ है”. फिर Walk, Train या Parking चुनें।',
    locating: 'आपकी वर्तमान लोकेशन ली जा रही है।',
    youAre: (address) => `आप यहाँ हैं: ${address}.`,
    walkLoading: '500 मीटर के अंदर पैदल सड़कें लाल रंग में दिख रही हैं।',
    walkDone: (count) => count
      ? `500 मीटर के अंदर चलने लायक सड़कें लाल रंग में हैं। ${count} सड़क खंड नक्शे पर हैं।`
      : 'इस जगह के 500 मीटर में चलने लायक सड़क नहीं मिली।',
    trainLoading: 'ट्रेन और मेट्रो स्टेशन खोजे जा रहे हैं।',
    trainDone: (count, name) => count
      ? `${count} ट्रेन या मेट्रो बिंदु मिले। सबसे पास ${name} है। आइकन पर टैप करें।`
      : 'पास में ट्रेन या मेट्रो स्टेशन नहीं मिला।',
    parkLoading: 'वाहन पार्किंग खोजी जा रही है।',
    parkDone: (count, name) => count
      ? `${count} पार्किंग बिंदु मिले। सबसे पास ${name} है।`
      : 'पास में पार्किंग नहीं मिली।',
    searching: (q) => `${q} खोजा जा रहा है।`,
    foundPlace: (name) => `${name} दिखाया जा रहा है। चलने वाला व्यक्ति उसी जगह पर है।`,
    notFound: 'यह जगह नहीं मिली। शहर का नाम जोड़कर फिर खोजें।',
    unavailable: 'मैप सेवा अभी उपलब्ध नहीं है। फिर कोशिश करें।',
    locationError: (message) => `लोकेशन उपलब्ध नहीं: ${message}`,
    noLocation: 'यह ब्राउज़र GPS नहीं पढ़ सकता। जगह खोजें।',
    heard: (text) => `मैंने सुना: ${text}`,
    listening: 'सुन रहा हूँ… “मेरी लोकेशन” या “walk” बोलें।',
    voiceMissing: 'इस ब्राउज़र में आवाज़ नहीं चलती। बटन इस्तेमाल करें।',
    ask: 'बोलें “मेरी लोकेशन” या “walk”',
  },
  'mr-IN': {
    ready: 'जागा शोधा, किंवा बोला “माझे लोकेशन कुठे आहे”. नंतर Walk, Train किंवा Parking निवडा.',
    locating: 'तुमचे सध्याचे स्थान मिळवत आहे.',
    youAre: (address) => `तुम्ही येथे आहात: ${address}.`,
    walkLoading: '५०० मीटरमधील चालण्यायोग्य रस्ते लाल रंगात दाखवत आहे.',
    walkDone: (count) => count
      ? `५०० मीटरमधील चालण्यायोग्य रस्ते लाल रंगात आहेत. नकाशावर ${count} रस्ते आहेत.`
      : 'या ठिकाणाच्या ५०० मीटरमध्ये चालण्यायोग्य रस्ता सापडला नाही.',
    trainLoading: 'ट्रेन आणि मेट्रो स्थानके शोधत आहे.',
    trainDone: (count, name) => count
      ? `${count} ट्रेन किंवा मेट्रो ठिकाणे सापडली. सर्वात जवळ ${name}. आयकॉनवर टॅप करा.`
      : 'जवळ ट्रेन किंवा मेट्रो स्थानक सापडले नाही.',
    parkLoading: 'वाहन पार्किंग शोधत आहे.',
    parkDone: (count, name) => count
      ? `${count} पार्किंग ठिकाणे सापडली. सर्वात जवळ ${name}.`
      : 'जवळ पार्किंग सापडली नाही.',
    searching: (q) => `${q} शोधत आहे.`,
    foundPlace: (name) => `${name} दाखवत आहे. चालणारी व्यक्ती त्या ठिकाणी आहे.`,
    notFound: 'ती जागा सापडली नाही. शहराचे नाव घालून पुन्हा शोधा.',
    unavailable: 'नकाशा सेवा सध्या उपलब्ध नाही. पुन्हा प्रयत्न करा.',
    locationError: (message) => `स्थान उपलब्ध नाही: ${message}`,
    noLocation: 'हा ब्राउझर GPS वाचू शकत नाही. जागा शोधा.',
    heard: (text) => `मी ऐकले: ${text}`,
    listening: 'ऐकत आहे… “माझे लोकेशन” किंवा “walk” बोला.',
    voiceMissing: 'या ब्राउझरमध्ये आवाज चालत नाही. बटणे वापरा.',
    ask: 'बोला “माझे लोकेशन” किंवा “walk”',
  },
};

['bn-IN', 'ta-IN', 'te-IN'].forEach((code) => { COPY[code] = COPY['en-IN']; });

const WALK_RADIUS = 500;
const TRAIN_RADIUS = 2000;
const PARK_RADIUS = 1000;

let map;
let userLocation;
let personMarker;
let radiusCircle;
let roadLayer;
let poiLayer;
let activeMode = '';
let places = [];

const statusNode = document.getElementById('status');
const placesNode = document.getElementById('places');
const languageNode = document.getElementById('language');
const speakButton = document.getElementById('speak');
const speakLabel = document.getElementById('speakLabel');

function t() {
  return COPY[languageNode.value] || COPY['en-IN'];
}

function speak(text) {
  if (!('speechSynthesis' in window) || !text) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languageNode.value;
  utterance.rate = 0.95;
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

function emojiIcon(emoji, kind) {
  return L.divIcon({
    className: 'map-pin',
    html: `<div class="pin ${kind}">${emoji}</div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 36],
    popupAnchor: [0, -30],
  });
}

function ensureMap(lat, lon) {
  if (!map) {
    map = L.map('map', { zoomControl: true }).setView([lat, lon], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap',
    }).addTo(map);
    roadLayer = L.layerGroup().addTo(map);
    poiLayer = L.layerGroup().addTo(map);
    setTimeout(() => map.invalidateSize(), 200);
  } else {
    map.invalidateSize();
  }
}

function setPerson(lat, lon, popupText) {
  ensureMap(lat, lon);
  if (personMarker) personMarker.remove();
  personMarker = L.marker([lat, lon], { icon: emojiIcon('🚶', 'person'), zIndexOffset: 1000 })
    .bindPopup(popupText || 'You are here')
    .addTo(map);
  map.setView([lat, lon], Math.max(map.getZoom(), 16));
}

function setRadius(lat, lon, meters, color) {
  if (radiusCircle) radiusCircle.remove();
  radiusCircle = L.circle([lat, lon], {
    radius: meters,
    color,
    weight: 1,
    dashArray: '6 6',
    fillColor: color,
    fillOpacity: 0.05,
  }).addTo(map);
}

function clearModeLayers() {
  if (roadLayer) roadLayer.clearLayers();
  if (poiLayer) poiLayer.clearLayers();
  if (window.sarthiRoute) {
    window.sarthiRoute.remove();
    window.sarthiRoute = null;
  }
}

function setActive(mode) {
  activeMode = mode;
  document.getElementById('modeWalk').classList.toggle('active', mode === 'walk');
  document.getElementById('modeTrain').classList.toggle('active', mode === 'train');
  document.getElementById('modePark').classList.toggle('active', mode === 'park');
}

function renderList(title, hint, items, onClick) {
  document.getElementById('listTitle').textContent = title;
  document.getElementById('listHint').textContent = hint;
  places = items;
  placesNode.replaceChildren();
  if (!items.length) {
    placesNode.innerHTML = '<p>Nothing mapped here.</p>';
    return;
  }
  items.forEach((item, index) => {
    const button = document.createElement('button');
    button.className = 'place';
    button.type = 'button';
    button.innerHTML = `<strong>${escapeHtml(item.name)}</strong><span class="distance">${escapeHtml(item.category || item.detail || '')}${item.distanceMeters != null ? ` · ${item.distanceMeters} m` : ''}</span>`;
    button.addEventListener('click', () => onClick(index, button));
    placesNode.appendChild(button);
  });
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('request');
  return response.json();
}

function getBestPosition({ goodEnough = 40, maxWait = 12000 } = {}) {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error(t().noLocation));
      return;
    }
    let best = null;
    let finished = false;
    let watchId;
    const finish = (position, error) => {
      if (finished) return;
      finished = true;
      if (watchId != null) navigator.geolocation.clearWatch(watchId);
      clearTimeout(timer);
      if (position) resolve(position);
      else reject(error);
    };
    const timer = setTimeout(() => {
      finish(best, { message: 'Could not get a GPS fix. Search a place, or try again outdoors.' });
    }, maxWait);
    watchId = navigator.geolocation.watchPosition((position) => {
      if (!best || position.coords.accuracy < best.coords.accuracy) best = position;
      setStatus(`${t().locating} (±${Math.round(position.coords.accuracy)} m)`, false);
      if (position.coords.accuracy <= goodEnough) finish(position);
    }, (error) => {
      if (error.code === 1) {
        finish(null, { message: 'Location permission is blocked. Allow Location in the browser, or search a place.' });
      } else if (best) finish(best);
    }, { enableHighAccuracy: true, timeout: maxWait, maximumAge: 0 });
  });
}

async function readGps() {
  const position = await getBestPosition();
  userLocation = {
    lat: position.coords.latitude,
    lon: position.coords.longitude,
    accuracy: Math.round(position.coords.accuracy),
    label: 'You are here',
  };
  return userLocation;
}

async function ensureLocation() {
  if (userLocation) return userLocation;
  return readGps();
}

async function showMyLocation() {
  if (!window.isSecureContext) {
    setStatus('Phone GPS needs a secure page. On this Wi-Fi link, search a place first — Walk, Train and Parking still work from that pin.');
    return;
  }
  setStatus(t().locating, false);
  try {
    const here = await readGps();
    let address = `${here.lat.toFixed(5)}, ${here.lon.toFixed(5)}`;
    try {
      const data = await fetchJson(`/api/reverse?lat=${here.lat}&lon=${here.lon}`);
      address = data.address || address;
    } catch (error) { /* coordinates are enough if reverse geocoding fails */ }
    userLocation.label = address;
    clearModeLayers();
    setActive('');
    setPerson(here.lat, here.lon, address);
    setRadius(here.lat, here.lon, WALK_RADIUS, '#186a46');
    renderList('Your location', 'This is the current GPS point. Tap Walk to draw roads in red.', [{
      name: address,
      category: here.accuracy ? `GPS accuracy about ${here.accuracy} m` : 'Current location',
      latitude: here.lat,
      longitude: here.lon,
    }], () => personMarker.openPopup());
    setStatus(t().youAre(address));
  } catch (error) {
    setStatus(t().locationError(error.message || 'permission denied'));
  }
}

async function showWalkable() {
  setActive('walk');
  setStatus(t().walkLoading, false);
  let here;
  try {
    here = await ensureLocation();
  } catch (error) {
    setStatus(t().locationError(error.message || 'permission denied'));
    return;
  }
  setPerson(here.lat, here.lon, here.label || 'You are here');
  setRadius(here.lat, here.lon, WALK_RADIUS, '#d3122a');
  clearModeLayers();
  try {
    const data = await fetchJson(`/api/walkable?lat=${here.lat}&lon=${here.lon}&radius=${WALK_RADIUS}`);
    const layer = L.geoJSON(data.geojson, {
      style: { color: '#d3122a', weight: 5, opacity: 0.92, lineCap: 'round', lineJoin: 'round' },
      onEachFeature: (feature, line) => {
        const name = feature.properties.name || 'Walkable street';
        line.bindPopup(`<strong>${escapeHtml(name)}</strong><br>Walkable road`);
      },
    });
    layer.addTo(roadLayer);
    if (data.streetCount) map.fitBounds(layer.getBounds().pad(0.15));
    const names = [];
    const seen = new Set();
    (data.geojson.features || []).forEach((feature) => {
      const name = feature.properties.name;
      if (name && name !== 'Walkable street' && !seen.has(name)) {
        seen.add(name);
        names.push({ name, category: feature.properties.highway || 'road' });
      }
    });
    renderList(
      'Walkable roads',
      'Red lines are streets a person can walk within 500 metres.',
      names.slice(0, 30),
      (index) => {
        const feature = (data.geojson.features || []).find((item) => item.properties.name === names[index].name);
        if (!feature) return;
        const line = L.geoJSON(feature);
        map.fitBounds(line.getBounds().pad(0.4));
      },
    );
    document.getElementById('mapHint').textContent = 'Red lines = roads you can walk within 500 metres.';
    setStatus(t().walkDone(data.streetCount));
  } catch (error) {
    setStatus(t().unavailable);
  }
}

function focusPlace(index) {
  const place = places[index];
  if (!place || place.latitude == null) return;
  const marker = place.marker;
  map.setView([place.latitude, place.longitude], 17);
  if (marker) marker.openPopup();
  placesNode.querySelectorAll('.place').forEach((node, i) => node.classList.toggle('active', i === index));
}

async function showTrains() {
  setActive('train');
  setStatus(t().trainLoading, false);
  let here;
  try {
    here = await ensureLocation();
  } catch (error) {
    setStatus(t().locationError(error.message || 'permission denied'));
    return;
  }
  setPerson(here.lat, here.lon, here.label || 'You are here');
  setRadius(here.lat, here.lon, TRAIN_RADIUS, '#1d4e89');
  clearModeLayers();
  try {
    const data = await fetchJson(`/api/trains?lat=${here.lat}&lon=${here.lon}&radius=${TRAIN_RADIUS}`);
    data.places.forEach((place) => {
      const metro = place.kind === 'metro';
      const marker = L.marker([place.latitude, place.longitude], {
        icon: emojiIcon(metro ? '🚇' : '🚆', metro ? 'metro' : 'train'),
      }).bindPopup(
        `<strong>${escapeHtml(place.name)}</strong><br>${escapeHtml(place.category)}<br>${place.distanceMeters} m away`,
      );
      marker.on('click', () => {
        placesNode.querySelectorAll('.place').forEach((node, i) => node.classList.toggle('active', places[i] === place));
      });
      marker.addTo(poiLayer);
      place.marker = marker;
    });
    renderList(
      'Train & metro',
      'Tap a train or metro icon on the map to see which station it is.',
      data.places,
      focusPlace,
    );
    document.getElementById('mapHint').textContent = 'Train and metro icons identify stations. Tap one.';
    const nearest = data.places[0];
    setStatus(t().trainDone(data.places.length, nearest ? nearest.name : ''));
    if (data.places.length) map.fitBounds(L.latLngBounds(data.places.map((p) => [p.latitude, p.longitude])).pad(0.2));
  } catch (error) {
    setStatus(t().unavailable);
  }
}

async function showParking() {
  setActive('park');
  setStatus(t().parkLoading, false);
  let here;
  try {
    here = await ensureLocation();
  } catch (error) {
    setStatus(t().locationError(error.message || 'permission denied'));
    return;
  }
  setPerson(here.lat, here.lon, here.label || 'You are here');
  setRadius(here.lat, here.lon, PARK_RADIUS, '#b45309');
  clearModeLayers();
  try {
    const data = await fetchJson(`/api/parking?lat=${here.lat}&lon=${here.lon}&radius=${PARK_RADIUS}`);
    data.places.forEach((place) => {
      const marker = L.marker([place.latitude, place.longitude], {
        icon: emojiIcon('🅿️', 'parking'),
      }).bindPopup(
        `<strong>${escapeHtml(place.name)}</strong><br>${escapeHtml(place.category)}<br>${escapeHtml(place.detail || '')}<br>${place.distanceMeters} m away`,
      );
      marker.on('click', () => {
        placesNode.querySelectorAll('.place').forEach((node, i) => node.classList.toggle('active', places[i] === place));
      });
      marker.addTo(poiLayer);
      place.marker = marker;
    });
    renderList(
      'Vehicle parking',
      'Parking points show where a vehicle can be parked.',
      data.places,
      focusPlace,
    );
    document.getElementById('mapHint').textContent = 'Parking icons are places a vehicle can park.';
    const nearest = data.places[0];
    setStatus(t().parkDone(data.places.length, nearest ? nearest.name : ''));
    if (data.places.length) map.fitBounds(L.latLngBounds(data.places.map((p) => [p.latitude, p.longitude])).pad(0.2));
  } catch (error) {
    setStatus(t().unavailable);
  }
}

async function searchPlace(query) {
  const q = query.trim();
  if (q.length < 2) return;
  setStatus(t().searching(q), false);
  try {
    const data = await fetchJson(`/api/search?q=${encodeURIComponent(q)}`);
    if (!data.results.length) {
      setStatus(t().notFound);
      return;
    }
    const hit = data.results[0];
    userLocation = { lat: hit.latitude, lon: hit.longitude, accuracy: null, label: hit.shortName || hit.name };
    clearModeLayers();
    setActive('');
    setPerson(hit.latitude, hit.longitude, hit.name);
    if (radiusCircle) {
      radiusCircle.remove();
      radiusCircle = null;
    }
    renderList('Search results', 'Tap a result to move the walking person there, then choose Walk, Train, or Parking.', data.results.map((item) => ({
      name: item.shortName,
      category: item.name,
      latitude: item.latitude,
      longitude: item.longitude,
    })), (index) => {
      const item = data.results[index];
      userLocation = { lat: item.latitude, lon: item.longitude, accuracy: null, label: item.shortName };
      setPerson(item.latitude, item.longitude, item.name);
      setStatus(t().foundPlace(item.shortName), false);
    });
    map.setView([hit.latitude, hit.longitude], 16);
    setStatus(t().foundPlace(hit.shortName || hit.name));
  } catch (error) {
    setStatus(t().unavailable);
  }
}

function handleCommand(raw) {
  const text = raw.trim();
  const lower = text.toLowerCase().replace(/[?.!,।]/g, ' ').replace(/\s+/g, ' ').trim();
  setStatus(t().heard(text), false);

  const mine = /where is my location|where am i|my location|current location|मेरी लोकेशन|मेरा स्थान|मैं कहाँ|माझे स्थान|माझे लोकेशन|माझं लोकेशन|कुठे आहे|लोकेशन कुठे|location kahan|location kuthe/.test(lower);
  const walk = /walkable|\bwalk\b|walking|पैदल|चाल|वॉक|red road|रस्ता|सड़क/.test(lower);
  const train = /metro|train|railway|tram|मेट्रो|ट्रेन|रेल|स्टेशन|स्थानक/.test(lower);
  const park = /parking|पार्किंग|park vehicle|vehicle park|गाडी/.test(lower);
  const where = lower.match(/(?:where is|find|search|शोधा|खोजो)\s+(.+)/i);

  if (mine) {
    showMyLocation();
    return;
  }
  if (where) {
    searchPlace(where[1]);
    return;
  }
  if (walk && !train) {
    showWalkable();
    return;
  }
  if (train && !walk) {
    showTrains();
    return;
  }
  if (park) {
    showParking();
    return;
  }
  if (walk) {
    showWalkable();
    return;
  }
  searchPlace(text);
}

function setupVoice() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    speakButton.addEventListener('click', () => setStatus(t().voiceMissing));
    return;
  }
  const recognition = new Recognition();
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => {
    speakButton.classList.add('listening');
    speakLabel.textContent = t().listening;
  };
  recognition.onend = () => {
    speakButton.classList.remove('listening');
    speakLabel.textContent = t().ask;
  };
  recognition.onresult = (event) => {
    const said = event.results[0][0].transcript;
    handleCommand(said);
  };
  recognition.onerror = (event) => {
    speakButton.classList.remove('listening');
    speakLabel.textContent = t().ask;
    if (event.error === 'not-allowed') {
      setStatus('Allow the microphone in the browser, then tap the mic again.');
    } else if (event.error === 'no-speech') {
      setStatus('No speech heard. Tap the mic and say “where is my location”.');
    } else if (!window.isSecureContext) {
      setStatus('The mic needs the secure phone link from start.bat (https). On this laptop, open https://localhost:8443.');
    } else {
      setStatus(t().voiceMissing, false);
    }
  };
  speakButton.addEventListener('click', () => {
    recognition.lang = languageNode.value;
    try { recognition.start(); } catch (error) { setStatus(t().unavailable, false); }
  });
}

async function showPhoneLink() {
  const node = document.getElementById('phoneLink');
  try {
    const data = await fetchJson('/api/access');
    if (!data.ips || !data.ips.length) return;
    const port = location.port ? `:${location.port}` : '';
    const links = data.ips.map((ip) => {
      const url = `${location.protocol}//${ip}${port}`;
      return `<a href="${url}">${url}</a>`;
    }).join(' · ');
    node.hidden = false;
    node.innerHTML = `On a phone (same Wi-Fi), open ${links}. If the browser warns about the certificate, choose Advanced, then Continue. Then allow Location and Microphone.`;
  } catch (error) { /* optional hint */ }
}

document.getElementById('searchForm').addEventListener('submit', (event) => {
  event.preventDefault();
  searchPlace(document.getElementById('searchInput').value);
});
document.getElementById('locate').addEventListener('click', showMyLocation);
document.getElementById('modeWalk').addEventListener('click', showWalkable);
document.getElementById('modeTrain').addEventListener('click', showTrains);
document.getElementById('modePark').addEventListener('click', showParking);
languageNode.addEventListener('change', () => {
  speakLabel.textContent = t().ask;
  setStatus(t().ready, false);
});

setStatus(t().ready, false);
setupVoice();
showPhoneLink();
window.addEventListener('resize', () => { if (map) map.invalidateSize(); });
