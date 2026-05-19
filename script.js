// Initialize Supabase Client
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// =========================================
// TRANSLATIONS (i18n)
// =========================================
const translations = {
    'pt': {
        'login_desc': 'Insira suas credenciais de explorador',
        'login_btn': 'Entrar',
        'register_btn': 'Registrar',
        'home_title': 'Arquivo Tripper',
        'welcome': 'Bem-vindo de volta,',
        'logout_btn': 'Sair',
        'back_btn': '← Voltar',
        'est_total': 'Total Est.:',
        'new_expedition': 'Nova Expedição',
        'edit_journal': 'Editar Diário',
        'lbl_trip_title': 'Título da Viagem',
        'lbl_dates': 'Datas',
        'lbl_summary': 'Resumo',
        'btn_cancel': 'Cancelar',
        'btn_save_journal': 'Salvar Diário',
        'edit_activity': 'Editar Atividade',
        'lbl_type': 'Tipo',
        'lbl_cost': 'Custo ($)',
        'lbl_place_name': 'Nome do Local',
        'lbl_desc': 'Descrição (Suporta Markdown)',
        'lbl_location': 'Localização',
        'btn_search': 'Buscar',
        'or': 'OU',
        'btn_pin': 'Marcar no Mapa',
        'no_location': 'Nenhuma localização definida',
        'btn_save_item': 'Salvar Item',
        'instruction_pin': 'Clique em qualquer lugar do mapa para soltar um pino.',
        
        // JS Dynamic Strings
        'checking_creds': 'Verificando credenciais...',
        'pass_length': 'A senha deve ter mais de 6 caracteres',
        'creating_acc': 'Criando conta de explorador...',
        'success_login': 'Sucesso! Entrando...',
        'checking_session': 'Verificando sessão salva...',
        'fetching_data': 'Buscando seus diários na nuvem...',
        'btn_edit': 'Editar',
        'btn_del': 'Excluir',
        'new_journal': 'Novo Diário',
        'start_adventure': 'Comece uma nova aventura',
        'confirm_del_trip': 'Tem certeza que deseja apagar esta viagem para sempre?',
        'remove_day': 'Remover Dia',
        'add_act': '+ Adicionar Atividade',
        'add_day': '+ Adicionar Novo Dia',
        'confirm_del_day': 'Excluir este dia inteiro e todas as suas atividades?',
        'confirm_del_act': 'Remover este local?',
        'alert_location': 'Por favor, defina uma localização no mapa primeiro!',
        'search_prompt': 'Por favor, insira um local para buscar.',
        'searching_coords': 'Buscando coordenadas globais...',
        'found': 'Encontrado:',
        'not_found': 'Local não encontrado. Tente marcá-lo manualmente com o Pino.',
        'error_map': 'Erro ao conectar com o servidor de mapas.',
        'saved': 'Salvo:',
        'selected': 'Selecionado:'
    },
    'en': {
        'login_desc': 'Enter your explorer credentials',
        'login_btn': 'Login',
        'register_btn': 'Register',
        'home_title': 'Tripper Archive',
        'welcome': 'Welcome back,',
        'logout_btn': 'Log Out',
        'back_btn': '← Back',
        'est_total': 'Est. Total:',
        'new_expedition': 'New Expedition',
        'edit_journal': 'Edit Journal',
        'lbl_trip_title': 'Trip Title',
        'lbl_dates': 'Dates',
        'lbl_summary': 'Summary',
        'btn_cancel': 'Cancel',
        'btn_save_journal': 'Save Journal',
        'edit_activity': 'Edit Activity',
        'lbl_type': 'Type',
        'lbl_cost': 'Cost ($)',
        'lbl_place_name': 'Place Name',
        'lbl_desc': 'Description (Markdown Supported)',
        'lbl_location': 'Location',
        'btn_search': 'Search',
        'or': 'OR',
        'btn_pin': 'Map Pin',
        'no_location': 'No location set',
        'btn_save_item': 'Save Item',
        'instruction_pin': 'Click anywhere on the map to drop a pin.',
        
        // JS Dynamic Strings
        'checking_creds': 'Checking credentials...',
        'pass_length': 'Password must be 6+ chars',
        'creating_acc': 'Creating explorer account...',
        'success_login': 'Success! Logging you in...',
        'checking_session': 'Checking saved session...',
        'fetching_data': 'Fetching your journals from the cloud...',
        'btn_edit': 'Edit',
        'btn_del': 'Del',
        'new_journal': 'New Journal',
        'start_adventure': 'Start a new adventure',
        'confirm_del_trip': 'Are you sure you want to delete this trip forever?',
        'remove_day': 'Remove Day',
        'add_act': '+ Add Activity',
        'add_day': '+ Add New Day',
        'confirm_del_day': 'Delete this entire day and all its activities?',
        'confirm_del_act': 'Remove this place?',
        'alert_location': 'Please set a location on the map first!',
        'search_prompt': 'Please enter a location to search.',
        'searching_coords': 'Searching global coordinates...',
        'found': 'Found:',
        'not_found': 'Location not found. Try mapping it manually with the Pin.',
        'error_map': 'Error connecting to map server.',
        'saved': 'Saved:',
        'selected': 'Selected:'
    }
};

let currentLang = localStorage.getItem('tripper_lang') || 'pt';

// Translation Helper Function
function t(key) {
    return translations[currentLang][key] || key;
}

// Update the DOM texts
function updateUI() {
    // Update static HTML elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.innerText = translations[currentLang][key];
        }
    });

    // Update Placeholders
    document.getElementById('auth-username').placeholder = currentLang === 'pt' ? 'Usuário' : 'Username';
    document.getElementById('auth-password').placeholder = currentLang === 'pt' ? 'Senha' : 'Password';
    document.getElementById('input-title').placeholder = currentLang === 'pt' ? 'ex. Expedição: Cairo' : 'e.g. Expedition: Cairo';
    document.getElementById('input-dates').placeholder = currentLang === 'pt' ? 'ex. Nov 12 - Nov 20' : 'e.g. Nov 12 - Nov 20';
    document.getElementById('input-summary').placeholder = currentLang === 'pt' ? 'Breve descrição da jornada...' : 'Brief description of the journey...';
    document.getElementById('act-desc').placeholder = currentLang === 'pt' ? 'Use **negrito** ou - listas...' : 'Use **bold** or - lists...';
    document.getElementById('act-address-search').placeholder = currentLang === 'pt' ? 'Cidade, País ou Ponto Turístico...' : 'City, Country or Landmark...';

    // Update Toggle Button Text
    document.getElementById('lang-toggle').innerText = currentLang === 'pt' ? '🇺🇸 EN' : '🇧🇷 PT';
}

window.toggleLanguage = function() {
    currentLang = currentLang === 'pt' ? 'en' : 'pt';
    localStorage.setItem('tripper_lang', currentLang);
    updateUI();
    
    // If logged in, re-render dynamically generated content
    if (currentUser) {
        renderHome();
        if (activeTrip) renderItinerary(activeTrip.itinerary);
    }
}

// Run translation on load
updateUI();

// =========================================
// DOM ELEMENTS
// =========================================

const loginScreen = document.getElementById('login-screen');
const homeScreen = document.getElementById('home-screen');
const appScreen = document.getElementById('app-screen');
const authForm = document.getElementById('auth-form');
const authMsg = document.getElementById('auth-msg');
const userDisplay = document.getElementById('user-display');
const btnRegister = document.getElementById('btn-register');
const tripGrid = document.getElementById('trip-grid');
const backBtn = document.getElementById('back-btn');
const container = document.getElementById('itinerary-container');
const totalCostEl = document.getElementById('total-cost');
const titleEl = document.getElementById('trip-title');
const dateEl = document.getElementById('trip-dates');
const tripModal = document.getElementById('trip-modal');
const tripForm = document.getElementById('trip-form');
const actModal = document.getElementById('activity-modal');
const actForm = document.getElementById('activity-form');
const pickerInstruction = document.getElementById('picker-instruction');
const locStatus = document.getElementById('location-status');

// =========================================
// STATE MANAGEMENT
// =========================================

let currentUser = null;     
let allTrips = [];          
let activeTrip = null;      
let editingTripId = null;   
let editingDayIndex = null; 
let editingActIndex = null;
let map;
let currentLayerGroup = L.layerGroup();
let tempPickerMarker = null;

// =========================================
// AUTHENTICATION LOGIC
// =========================================

const getEmail = (username) => `${username}@tripper.local`;

authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('auth-username').value.trim();
    const password = document.getElementById('auth-password').value;

    authMsg.innerText = t('checking_creds');
    
    const { data, error } = await sb.auth.signInWithPassword({
        email: getEmail(username),
        password: password
    });

    if (error) {
        authMsg.innerText = "Error: " + error.message;
    } else {
        enterApp(username);
    }
});

btnRegister.addEventListener('click', async (e) => {
    e.preventDefault(); 
    const username = document.getElementById('auth-username').value.trim();
    const password = document.getElementById('auth-password').value;

    if(password.length < 6) {
        authMsg.innerText = t('pass_length');
        return;
    }

    authMsg.innerText = t('creating_acc');

    const { data, error } = await sb.auth.signUp({
        email: getEmail(username),
        password: password
    });

    if (error) {
        authMsg.innerText = "Error: " + error.message;
    } else {
        authMsg.innerText = t('success_login');
        enterApp(username);
    }
});

window.logout = async function() {
    await sb.auth.signOut();
    location.reload(); 
}

function enterApp(username) {
    currentUser = username;
    userDisplay.innerText = username;
    loginScreen.classList.add('hidden');
    homeScreen.classList.remove('hidden');
    loadRemoteData();
}

async function checkCurrentSession() {
    authMsg.innerText = t('checking_session');
    const { data: { session }, error } = await sb.auth.getSession();
    
    if (session && session.user) {
        const savedEmail = session.user.email;
        const savedUsername = savedEmail.split('@')[0];
        enterApp(savedUsername); 
    } else {
        authMsg.innerText = ""; 
    }
}

checkCurrentSession();

// =========================================
// DATA PERSISTENCE (Cloud Storage)
// =========================================

const getFileName = () => `${currentUser}/trips.json`;

async function loadRemoteData() {
    tripGrid.innerHTML = `<p style="text-align:center;">${t('fetching_data')}</p>`;

    const { data, error } = await sb
        .storage
        .from('tripper-data')
        .download(getFileName());

    if (error) {
        allTrips = [];
        saveRemoteData(); 
    } else {
        const text = await data.text();
        allTrips = JSON.parse(text);
    }
    renderHome();
}

async function saveRemoteData() {
    const fileName = getFileName();
    const fileBody = JSON.stringify(allTrips);
    const fileBlob = new Blob([fileBody], { type: 'application/json' });

    const { data, error } = await sb
        .storage
        .from('tripper-data')
        .upload(fileName, fileBlob, {
            upsert: true,
            contentType: 'application/json'
        });

    if (error) console.error("Save failed:", error);
    
    renderHome();
    if(activeTrip) {
        activeTrip = allTrips.find(t => t.id === activeTrip.id);
    }
}

// =========================================
// HOME SCREEN LOGIC
// =========================================

function renderHome() {
    tripGrid.innerHTML = '';

    allTrips.forEach(trip => {
        const card = document.createElement('div');
        card.className = 'trip-selector-card';
        card.innerHTML = `
            <div class="card-actions">
                <button class="action-btn" onclick="event.stopPropagation(); openEditTripModal('${trip.id}')">${t('btn_edit')}</button>
                <button class="action-btn btn-delete" onclick="event.stopPropagation(); deleteTrip('${trip.id}')">${t('btn_del')}</button>
            </div>
            <h2>${trip.meta.title}</h2>
            <p>${trip.meta.dates}</p>
            <hr style="width:50%; border:1px dashed #ccc; margin: 20px auto;">
            <span style="font-size:0.9rem">${trip.meta.summary}</span>
        `;
        card.addEventListener('click', () => openTrip(trip));
        tripGrid.appendChild(card);
    });

    const addCard = document.createElement('div');
    addCard.className = 'trip-selector-card add-card';
    addCard.innerHTML = `
        <div class="add-icon">+</div>
        <h2>${t('new_journal')}</h2>
        <p>${t('start_adventure')}</p>
    `;
    addCard.addEventListener('click', () => openAddTripModal());
    tripGrid.appendChild(addCard);
}

function deleteTrip(id) {
    if(confirm(t('confirm_del_trip'))) {
        allTrips = allTrips.filter(t => t.id !== id);
        saveRemoteData();
    }
}

function openAddTripModal() {
    editingTripId = null;
    document.getElementById('modal-title').innerText = t('new_expedition');
    tripForm.reset();
    tripModal.classList.remove('hidden');
}

window.openEditTripModal = function(id) {
    editingTripId = id;
    const trip = allTrips.find(t => t.id === id);
    if (!trip) return;

    document.getElementById('modal-title').innerText = t('edit_journal');
    document.getElementById('input-title').value = trip.meta.title;
    document.getElementById('input-dates').value = trip.meta.dates;
    document.getElementById('input-summary').value = trip.meta.summary;

    tripModal.classList.remove('hidden');
}

window.closeModal = function() {
    tripModal.classList.add('hidden');
}

tripForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('input-title').value;
    const dates = document.getElementById('input-dates').value;
    const summary = document.getElementById('input-summary').value;
    
    if (editingTripId) {
        const trip = allTrips.find(t => t.id === editingTripId);
        trip.meta = { ...trip.meta, title, dates, summary};
    } else {
        const newTrip = {
            id: Date.now().toString(),
            meta: { title, dates, summary, startLat: 20, startLng: 0, zoom: 2 },
            itinerary: [{ day: "Day 1", activities: [] }] 
        };
        allTrips.push(newTrip);
    }
    saveRemoteData();
    closeModal();
});

// =========================================
// APP VIEW LOGIC
// =========================================

function openTrip(trip) {
    activeTrip = trip;
    homeScreen.classList.add('hidden');
    appScreen.classList.remove('hidden');

    if (!map) {
        map = L.map('map', { zoomControl: false });
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Esri'
        }).addTo(map);
        L.control.zoom({ position: 'topright' }).addTo(map);
        currentLayerGroup.addTo(map);
    }

    setTimeout(() => map.invalidateSize(), 100);
    map.setView([trip.meta.startLat, trip.meta.startLng], trip.meta.zoom || 10);
    titleEl.innerText = trip.meta.title;
    dateEl.innerText = trip.meta.dates;

    renderItinerary(trip.itinerary);
}

function renderItinerary(itinerary) {
    container.innerHTML = '';
    currentLayerGroup.clearLayers();
    
    let totalBudget = 0;
    let routePoints = [];

    const createIcon = (type) => {
        const color = type === 'Stay' ? '#2b2520' : '#b94e48';
        return L.divIcon({
            className: 'custom-pin',
            html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid #fff; box-shadow: 2px 2px 4px rgba(0,0,0,0.3);"></div>`,
            iconSize: [12, 12],
            iconAnchor: [6, 6]
        });
    };

    itinerary.forEach((day, dayIndex) => {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'day-section';
        const dayCost = day.activities ? day.activities.reduce((sum, act) => sum + act.cost, 0) : 0;

        dayDiv.innerHTML = `
            <div class="day-header">
                <div>
                    <span contenteditable="true" onblur="updateDayTitle(${dayIndex}, this.innerText)">${day.day}</span>
                    <button class="btn-delete-day" onclick="deleteDay(${dayIndex})">${t('remove_day')}</button>
                </div>
                <span>$${dayCost}</span>
            </div>
        `;

        if (day.activities) {
            day.activities.forEach((act, actIndex) => {
                totalBudget += act.cost;
                routePoints.push([act.lat, act.lng]);
                const renderedDesc = marked.parse(act.desc || "");

                const card = document.createElement('div');
                card.className = 'item-card';
                card.innerHTML = `
                    <div class="item-actions">
                        <button class="mini-btn" onclick="event.stopPropagation(); openActivityModal(${dayIndex}, ${actIndex})">${t('btn_edit')}</button>
                        <button class="mini-btn del" onclick="event.stopPropagation(); deleteActivity(${dayIndex}, ${actIndex})">X</button>
                    </div>
                    <span class="item-type">${act.type}</span>
                    <h4 class="item-title">${act.name}</h4>
                    <div class="item-details">
                        <div class="markdown-content">${renderedDesc}</div>
                    </div>
                    <div style="text-align:right; margin-top:5px;">
                        <span class="cost-badge">$${act.cost}</span>
                    </div>
                `;

                const marker = L.marker([act.lat, act.lng], { icon: createIcon(act.type) })
                    .bindPopup(`<b>${act.name}</b>`);
                currentLayerGroup.addLayer(marker);

                card.addEventListener('click', () => {
                    map.flyTo([act.lat, act.lng], 15, { animate: true, duration: 1.5 });
                    marker.openPopup();
                });

                dayDiv.appendChild(card);
            });
        }

        const addBtn = document.createElement('button');
        addBtn.className = 'btn-add-activity';
        addBtn.innerText = t('add_act');
        addBtn.onclick = () => openActivityModal(dayIndex, null);
        dayDiv.appendChild(addBtn);

        container.appendChild(dayDiv);
    });

    const addDayBtn = document.createElement('button');
    addDayBtn.className = 'btn-add-day';
    addDayBtn.innerText = t('add_day');
    addDayBtn.onclick = () => addNewDay();
    container.appendChild(addDayBtn);

    totalCostEl.innerText = `$${totalBudget}`;

    if (routePoints.length > 0) {
        const polyline = L.polyline(routePoints, {
            color: '#b94e48', weight: 3, opacity: 0.8,
            dashArray: '10, 10', lineCap: 'round'
        });
        currentLayerGroup.addLayer(polyline);
        map.fitBounds(polyline.getBounds(), { padding: [50, 50] });
    }
}

backBtn.addEventListener('click', () => {
    appScreen.classList.add('hidden');
    homeScreen.classList.remove('hidden');
    activeTrip = null;
    renderHome(); 
});

// =========================================
// ACTIVITY & DAY MANAGEMENT
// =========================================

window.addNewDay = function() {
    const nextDayNum = activeTrip.itinerary.length + 1;
    // We intentionally don't translate 'Day' here so it matches user's manual edits easily
    activeTrip.itinerary.push({ day: currentLang === 'pt' ? `Dia ${nextDayNum}` : `Day ${nextDayNum}`, activities: [] });
    saveRemoteData();
    renderItinerary(activeTrip.itinerary); 
}

window.deleteDay = function(index) {
    if(confirm(t('confirm_del_day'))) {
        activeTrip.itinerary.splice(index, 1);
        saveRemoteData();
        renderItinerary(activeTrip.itinerary);
    }
}

window.updateDayTitle = function(dayIndex, newTitle) {
    activeTrip.itinerary[dayIndex].day = newTitle;
    saveRemoteData();
}

window.deleteActivity = function(dayIndex, actIndex) {
    if(confirm(t('confirm_del_act'))) {
        activeTrip.itinerary[dayIndex].activities.splice(actIndex, 1);
        saveRemoteData();
        renderItinerary(activeTrip.itinerary);
    }
}

window.openActivityModal = function(dayIndex, actIndex) {
    editingDayIndex = dayIndex;
    editingActIndex = actIndex;

    actForm.querySelectorAll('input').forEach(i => i.style.borderColor = '#ccc');
    document.getElementById('act-address-search').value = "";

    if (actIndex !== null) {
        const act = activeTrip.itinerary[dayIndex].activities[actIndex];
        document.getElementById('act-type').value = act.type;
        document.getElementById('act-cost').value = act.cost;
        document.getElementById('act-name').value = act.name;
        document.getElementById('act-desc').value = act.desc;
        document.getElementById('act-lat').value = act.lat;
        document.getElementById('act-lng').value = act.lng;
        
        locStatus.innerText = `${t('saved')} ${act.lat.toFixed(4)}, ${act.lng.toFixed(4)}`;
        locStatus.style.color = 'var(--ink)';
    } else {
        actForm.reset();
        document.getElementById('act-lat').value = "";
        document.getElementById('act-lng').value = "";
        locStatus.innerText = t('no_location');
        locStatus.style.color = '#b94e48';
    }

    actModal.classList.remove('hidden');
}

window.closeActivityModal = function() {
    actModal.classList.add('hidden');
    if (tempPickerMarker) {
        map.removeLayer(tempPickerMarker);
        tempPickerMarker = null;
    }
}

// -- Location Picker & Geocoding --

window.searchLocation = async function() {
    const query = document.getElementById('act-address-search').value.trim();
    
    if (!query) {
        alert(t('search_prompt'));
        return;
    }

    locStatus.innerText = t('searching_coords');
    locStatus.style.color = '#666';

    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`);
        const data = await response.json();

        if (data && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lng = parseFloat(data[0].lon);
            const displayName = data[0].display_name;

            document.getElementById('act-lat').value = lat;
            document.getElementById('act-lng').value = lng;
            
            const shortName = displayName.length > 50 ? displayName.substring(0, 50) + '...' : displayName;
            locStatus.innerText = `${t('found')} ${shortName}`;
            locStatus.style.color = 'green';

            if (tempPickerMarker) map.removeLayer(tempPickerMarker);
            tempPickerMarker = L.marker([lat, lng], { opacity: 0.6 }).addTo(map);
            map.setView([lat, lng], 14);

        } else {
            locStatus.innerText = t('not_found');
            locStatus.style.color = '#b94e48';
        }
    } catch (error) {
        locStatus.innerText = t('error_map');
        locStatus.style.color = '#b94e48';
    }
}

window.startLocationPicker = function() {
    actModal.classList.add('hidden');
    pickerInstruction.classList.remove('hidden');
    document.body.classList.add('crosshair-cursor');
    document.getElementById('map').classList.add('crosshair-cursor');
    map.on('click', onMapClickPick);
}

function onMapClickPick(e) {
    const lat = e.latlng.lat;
    const lng = e.latlng.lng;

    document.getElementById('act-lat').value = lat;
    document.getElementById('act-lng').value = lng;
    locStatus.innerText = `${t('selected')} ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    locStatus.style.color = 'green';

    if (tempPickerMarker) map.removeLayer(tempPickerMarker);
    tempPickerMarker = L.marker([lat, lng], { opacity: 0.6 }).addTo(map);

    stopPicker();
    actModal.classList.remove('hidden');
}

window.cancelLocationPicker = function() {
    stopPicker();
    actModal.classList.remove('hidden');
}

function stopPicker() {
    map.off('click', onMapClickPick);
    pickerInstruction.classList.add('hidden');
    document.body.classList.remove('crosshair-cursor');
    document.getElementById('map').classList.remove('crosshair-cursor');
}

actForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const latVal = document.getElementById('act-lat').value;
    const lngVal = document.getElementById('act-lng').value;

    if (!latVal || !lngVal) {
        alert(t('alert_location'));
        return;
    }

    const type = document.getElementById('act-type').value;
    const cost = parseFloat(document.getElementById('act-cost').value) || 0;
    const name = document.getElementById('act-name').value;
    const desc = document.getElementById('act-desc').value;
    const lat = parseFloat(latVal);
    const lng = parseFloat(lngVal);

    const newActivity = { type, name, desc, cost, lat, lng };

    if (editingActIndex !== null) {
        activeTrip.itinerary[editingDayIndex].activities[editingActIndex] = newActivity;
    } else {
        activeTrip.itinerary[editingDayIndex].activities.push(newActivity);
    }

    saveRemoteData();
    renderItinerary(activeTrip.itinerary);
    closeActivityModal();
});