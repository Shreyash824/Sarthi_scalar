let map;
let userLocation;
let markers = [];

const statusNode = document.getElementById('status');
const placesNode = document.getElementById('places');
const languageNode = document.getElementById('language');

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languageNode.value;
  utterance.rate = 0.92;
  speechSynthesis.speak(utterance);
}

function setStatus(text, shouldSpeak = true) {
  statusNode.textContent = text;
  if (shouldSpeak) speak(text);
}

function initMap(lat, lon) {
  if (!map) {
    map = L.map('map').setView([lat, lon], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
  } else {
    map.setView([lat, lon], 16);
  }
  markers.forEach(marker => marker.remove());
  markers = [];
  markers.push(L.circle([lat, lon], {radius:500, color:'#186a46', fillOpacity:.06}).addTo(map));
  markers.push(L.marker([lat, lon]).bindPopup('You are here').addTo(map));
}

async function locateAndSearch() {
  if (!navigator.geolocation) {
    setStatus('GPS location is not supported by this browser.');
    return;
  }
  setStatus('Getting your current location.', false);
  navigator.geolocation.getCurrentPosition(async position => {
    userLocation = {lat: position.coords.latitude, lon: position.coords.longitude};
    initMap(userLocation.lat, userLocation.lon);
    setStatus('Searching for public transport within 500 metres.', false);

    const response = await fetch(`/api/nearby?lat=${userLocation.lat}&lon=${userLocation.lon}&radius=500`);
    if (!response.ok) throw new Error('Nearby search failed');
    const data = await response.json();

    if (!data.places.length) {
      placesNode.innerHTML = '<p>No mapped transit stops were found within 500 metres.</p>';
      setStatus('No bus, metro or railway stops were found within 500 metres.');
      return;
    }

    placesNode.innerHTML = '';
    data.places.forEach(place => {
      const button = document.createElement('button');
      button.className = 'place';
      button.innerHTML = `<strong>${escapeHtml(place.name)}</strong><span class="distance">${place.category} · ${place.distanceMeters} metres away</span>`;
      button.onclick = () => choosePlace(place);
      placesNode.appendChild(button);
      markers.push(L.marker([place.latitude, place.longitude]).bindPopup(`${place.name}<br>${place.category}`).addTo(map));
    });

    const summary = `I found ${data.places.length} public transport locations within 500 metres. The nearest is ${data.places[0].name}, ${data.places[0].distanceMeters} metres away.`;
    setStatus(summary);
  }, error => setStatus(`Location unavailable: ${error.message}`), {enableHighAccuracy:true, timeout:10000});
}

async function choosePlace(place) {
  setStatus(`Finding a walkable street route to ${place.name}.`, false);
  const response = await fetch(`/api/route?startLat=${userLocation.lat}&startLon=${userLocation.lon}&endLat=${place.latitude}&endLon=${place.longitude}`);
  if (!response.ok) throw new Error('No walking route was found');
  const route = await response.json();

  if (window.sarthiRoute) window.sarthiRoute.remove();
  window.sarthiRoute = L.geoJSON(route.geometry, {style:{color:'#186a46', weight:6}}).addTo(map);
  map.fitBounds(window.sarthiRoute.getBounds(), {padding:[30,30]});

  const directions = route.instructions.slice(0, 5).map(step => `${step.instruction} ${step.road}, ${step.distanceMeters} metres`).join('. ');
  const advice = route.streetAdvice;
  document.getElementById('routeAdvice').innerHTML = `
    <div class="route-advice"><strong>${route.distanceMeters} metres · ${route.durationMinutes} minute walk</strong>
    <p><strong>Walkable street:</strong> ${advice.preferred}</p>
    <p><strong>Rush-area caution:</strong> ${advice.trafficStatus}. ${advice.caution}</p>
    <p>${advice.note}</p>
    <p><strong>Directions:</strong> ${escapeHtml(directions)}</p></div>`;

  setStatus(`The walk to ${place.name} is ${route.distanceMeters} metres, about ${route.durationMinutes} minutes. ${advice.trafficStatus}. ${directions}`);
}

function escapeHtml(text) {
  const node = document.createElement('span');
  node.textContent = text ?? '';
  return node.innerHTML;
}

function setupVoice() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    setStatus('Voice recognition is not supported by this browser. Use the location button.', false);
    return;
  }
  const recognition = new Recognition();
  recognition.lang = languageNode.value;
  recognition.interimResults = false;
  recognition.onresult = event => {
    const phrase = event.results[0][0].transcript.toLower
Case();
    if (phrase.includes('nearest') || phrase.includes('near') || phrase.includes('पास') || phrase.includes('जवळ')) locateAndSearch();
    else setStatus(`You said: ${event.results[0][0].transcript}. I am searching nearby public transport.`, false), locateAndSearch();
  };
  recognition.onerror = event => setStatus(`Voice recognition error: ${event.error}`);
  document.getElementById('speak').onclick = () => { recognition.lang = languageNode.value; recognition.start(); };
}

document.getElementById('locate').onclick = locateAndSearch;
languageNode.onchange = () => setStatus(`Language changed to ${languageNode.options[languageNode.selectedIndex].text}.`, false);
setupVoice();
