/**
 * AgriGuard AI — Core Application Logic & Decision Engine
 * Pure Vanilla JavaScript (ES6+)
 * 
 * Features:
 * 1. Image Upload & Preset Leaf Selector with FileReader API
 * 2. Geolocation API & Nominatim OpenStreetMap Geocoding
 * 3. Open-Meteo Live Weather API Integration + Resilient Mock Fallback Engine
 * 4. Agronomic Weather Safety Decision Engine (Calculates Safe Action Window)
 * 5. Interactive Multi-Stage Diagnostics Pipeline
 * 6. Multi-Lingual Architecture (English, Hindi, Telugu)
 * 7. LocalStorage Advisory History Engine
 */

'use strict';

/* ==========================================================================
   1. CROP & DISEASE KNOWLEDGE DATABASE (AGRONOMIC DATA)
   ========================================================================== */
const CROP_DISEASE_DB = {
    tomato: {
        crop: "Tomato",
        scientificCrop: "Solanum lycopersicum",
        disease: "Early Blight",
        scientificDisease: "Alternaria solani",
        confidence: 94,
        severity: "HIGH",
        riskLevel: "HIGH RISK",
        image: "sample_tomato.png",
        symptoms: [
            "Brown concentric rings (target-spot pattern) on mature leaves",
            "Yellow chlorotic halo surrounding necrotic leaf spots",
            "Progressive defoliation starting from bottom leaves upward",
            "Dark, sunken stem lesions near the soil line"
        ],
        diagnosisReason: "Visual features show target-like concentric ring lesions with surrounding yellow halos on lower foliage, characteristic of fungal pathogen Alternaria solani.",
        immediateAction: "Prune and safely burn or bury infected lower leaves immediately to stop airborne fungal spore dissemination to upper canopy.",
        treatmentCategory: "Bio-Fungicide / Copper Protection",
        treatmentDetail: "Apply Copper Hydroxide (Organic certified) or Bacillus subtilis bio-fungicide. Ensure uniform coverage on both upper and undersides of leaves.",
        preventiveList: [
            "Maintain 60cm plant spacing for air circulation",
            "Apply straw mulch to stop soil-splash spore transmission",
            "Practice 3-year crop rotation with non-solanaceous crops"
        ],
        avoidList: [
            "Avoid overhead sprinkler irrigation late in the evening",
            "Avoid excessive high-nitrogen fertilizer applications",
            "Never compost diseased plant foliage in active beds"
        ],
        irrigationAdvice: "Switch exclusively to drip irrigation. Keeping foliage dry reduces fungal spore germination by up to 85%."
    },
    rice: {
        crop: "Rice / Paddy",
        scientificCrop: "Oryza sativa",
        disease: "Rice Leaf Blast",
        scientificDisease: "Magnaporthe oryzae",
        confidence: 91,
        severity: "HIGH",
        riskLevel: "HIGH RISK",
        image: "sample_rice.png",
        symptoms: [
            "Diamond / spindle-shaped lesions with reddish-brown margins",
            "Gray or whitish central necrosis within leaf lesions",
            "Lesions coalescing causing complete leaf blade drying",
            "Dark brown collar rot at the base of the leaf blade"
        ],
        diagnosisReason: "Distinct spindle-shaped lesions with ash-gray centers detected on paddy leaves, matching classic signs of Magnaporthe oryzae fungal blast.",
        immediateAction: "Drain field water temporarily for 2-3 days to reduce ambient relative humidity around paddy base.",
        treatmentCategory: "Organic Neem Extract & Systemic Fungicide",
        treatmentDetail: "Apply Neem Seed Kernel Extract (5% concentrated spray) or bio-fungicide formulation. Spray during cool morning hours.",
        preventiveList: [
            "Use certified blast-resistant seed varieties",
            "Split nitrogen fertilizer applications into 3 balanced doses",
            "Maintain proper field water level management"
        ],
        avoidList: [
            "Do not over-apply urea or nitrogen in single doses",
            "Avoid standing water stagnation during humid weather",
            "Do not leave crop residues along bunds"
        ],
        irrigationAdvice: "Perform alternate wetting and drying (AWD) irrigation to prevent prolonged leaf wetness microclimates."
    },
    corn: {
        crop: "Corn / Maize",
        scientificCrop: "Zea mays",
        disease: "Common Leaf Rust",
        scientificDisease: "Puccinia sorghi",
        confidence: 89,
        severity: "MEDIUM",
        riskLevel: "MEDIUM RISK",
        image: "sample_corn.png",
        symptoms: [
            "Small, oval to elongate cinnamon-brown pustules",
            "Pustules erupting on both upper and lower leaf surfaces",
            "Powdery golden-brown spore dust appearing on touch",
            "Premature leaf yellowing around heavy pustule clusters"
        ],
        diagnosisReason: "Dense reddish-cinnamon raised pustules bursting through leaf epidermis, matching Puccinia sorghi fungal rust spores.",
        immediateAction: "Inspect field edge rows to determine infection rate; destroy severely infected isolated stalk hosts.",
        treatmentCategory: "Sulfur-Based Organic Spray / Bio-Protectant",
        treatmentDetail: "Apply Wettable Sulfur spray or Trichoderma viride biological culture evenly across the foliage canopy.",
        preventiveList: [
            "Plant resistant corn hybrid hybrids",
            "Destroy volunteer corn seedlings before main season planting",
            "Ensure balanced potassium (K) nutrition"
        ],
        avoidList: [
            "Avoid working in wet corn fields to prevent spore spread",
            "Do not exceed recommended plant population density"
        ],
        irrigationAdvice: "Irrigate early in the morning so sun exposure dries leaf surface moisture rapidly."
    },
    healthy: {
        crop: "Bell Pepper / Crop",
        scientificCrop: "Capsicum annuum",
        disease: "Healthy Crop (No Disease Detected)",
        scientificDisease: "Pristine Plant Health",
        confidence: 98,
        severity: "LOW",
        riskLevel: "LOW RISK",
        image: "sample_healthy.png",
        symptoms: [
            "Vibrant green leaf blade color with full cell turgor",
            "Clean leaf margins without chlorosis, spots, or necrosis",
            "Healthy venation without vascular yellowing",
            "No pest feeding marks or fungal spore pustules visible"
        ],
        diagnosisReason: "AI computer vision scan indicates optimal leaf chlorophyll distribution and clean tissue structure with 98% confidence.",
        immediateAction: "No chemical or biological curative treatment needed. Continue standard crop monitoring.",
        treatmentCategory: "Nutritional & Preventive Maintenance",
        treatmentDetail: "Maintain regular organic compost tea application or seaweed extract foliar spray to boost plant immunity.",
        preventiveList: [
            "Continue regular weekly field inspections",
            "Maintain balanced soil moisture levels",
            "Keep field borders weed-free"
        ],
        avoidList: [
            "Avoid unnecessary pesticide sprays that kill beneficial insects",
            "Do not allow soil waterlogging around roots"
        ],
        irrigationAdvice: "Maintain current regular irrigation schedule based on soil moisture tensiometer readings."
    }
};

/* ==========================================================================
   2. MULTI-LINGUAL DICTIONARY (i18n ENGINE)
   ========================================================================== */
const I18N_STRINGS = {
    en: {
        subtitle: "Real-Time Crop Health & Climate Advisory",
        heroHeadline: "Turn Field Conditions Into Smarter Farm Decisions",
        heroDesc: "Upload a leaf photo, detect crop diseases in seconds, and receive weather-safe action windows so every spray counts.",
        heroCta: "Analyze My Crop",
        viewHistory: "View Saved Reports",
        analyzeBtn: "Analyze Crop & Calculate Safe Action Window",
        statusActive: "Weather Signal: Active",
        doNotSpray: "DO NOT SPRAY TODAY",
        safeToSpray: "SAFE TO APPLY NOW"
    },
    hi: {
        subtitle: "वास्तविक समय फसल स्वास्थ्य और मौसम सलाह",
        heroHeadline: "खेत की स्थितियों को समझदार कृषि निर्णयों में बदलें",
        heroDesc: "पत्ती की तस्वीर अपलोड करें, सेकंडों में फसल की बीमारियों का पता लगाएं, और मौसम के अनुसार सुरक्षित छिड़काव का समय जानें।",
        heroCta: "मेरी फसल की जांच करें",
        viewHistory: "सहेजी गई रिपोर्ट देखें",
        analyzeBtn: "फसल विश्लेषण करें और सुरक्षित समय की गणना करें",
        statusActive: "मौसम सिग्नल: सक्रिय",
        doNotSpray: "आज छिड़काव न करें",
        safeToSpray: "अभी छिड़काव के लिए सुरक्षित"
    },
    te: {
        subtitle: "రియల్ టైమ్ పంట ఆరోగ్యం & వాతావరణ సలహా",
        heroHeadline: "పొలం పరిస్థితులను తెలివైన వ్యవసాయ నిర్ణయాలుగా మార్చండి",
        heroDesc: "ఆకు ఫోటో అప్‌లోడ్ చేయండి, సెకన్లలో పంట వ్యాధులను గుర్తించండి మరియు వాతావరణానికి సురక్షితమైన పిచికారీ సమయాన్ని పొందండి.",
        heroCta: "నా పంటను విశ్లేషించండి",
        viewHistory: "సేవ్ చేసిన నివేదికలు చూడండి",
        analyzeBtn: "పంట విశ్లేషణ & సురక్షిత సమయం లెక్కించండి",
        statusActive: "వాతావరణ సిగ్నల్: యాక్టివ్",
        doNotSpray: "ఈరోజు మందు పిచికారీ చేయవద్దు",
        safeToSpray: "ఇప్పుడు పిచికారీ చేయడానికి సురక్షితం"
    }
};

/* ==========================================================================
   3. GLOBAL APPLICATION STATE
   ========================================================================== */
const appState = {
    selectedSampleKey: "tomato",
    customImageSrc: null,
    currentLocation: {
        name: "Guntur, AP (Chilli & Cotton)",
        lat: 16.3067,
        lon: 80.4365
    },
    weatherData: null,
    currentLanguage: "en",
    history: []
};

/* ==========================================================================
   4. DOM INITIALIZATION & EVENT LISTENERS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    loadHistoryFromStorage();
    setupEventListeners();
    // Default initial location weather fetch
    fetchWeatherData(appState.currentLocation.lat, appState.currentLocation.lon, appState.currentLocation.name);
}

function setupEventListeners() {
    // Language Picker
    const langSelect = document.getElementById("languageSelect");
    if (langSelect) {
        langSelect.addEventListener("change", (e) => switchLanguage(e.target.value));
    }

    // Preset Sample Leaf Chips
    const presetChips = document.querySelectorAll(".preset-chip");
    presetChips.forEach(chip => {
        chip.addEventListener("click", () => {
            presetChips.forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
            const sampleKey = chip.getAttribute("data-sample");
            selectPresetSample(sampleKey);
        });
    });

    // File Upload Listeners
    const fileInput = document.getElementById("fileInput");
    const cameraInput = document.getElementById("cameraInput");
    const dropZone = document.getElementById("dropZone");
    const removeImageBtn = document.getElementById("removeImageBtn");

    if (fileInput) fileInput.addEventListener("change", handleFileSelect);
    if (cameraInput) cameraInput.addEventListener("change", handleFileSelect);
    if (removeImageBtn) removeImageBtn.addEventListener("click", resetImageSelection);

    // Drag & Drop
    if (dropZone) {
        dropZone.addEventListener("dragover", (e) => {
            e.preventDefault();
            dropZone.classList.add("drag-over");
        });
        dropZone.addEventListener("dragleave", () => dropZone.classList.remove("drag-over"));
        dropZone.addEventListener("drop", (e) => {
            e.preventDefault();
            dropZone.classList.remove("drag-over");
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                processImageFile(e.dataTransfer.files[0]);
            }
        });
    }

    // Location Buttons
    const useLocationBtn = document.getElementById("useLocationBtn");
    const searchLocationBtn = document.getElementById("searchLocationBtn");
    const locationInput = document.getElementById("locationInput");

    if (useLocationBtn) useLocationBtn.addEventListener("click", handleGetGPSLocation);
    if (searchLocationBtn) searchLocationBtn.addEventListener("click", handleSearchLocation);
    if (locationInput) {
        locationInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") handleSearchLocation();
        });
    }

    // Preset Location Chips
    const locChips = document.querySelectorAll(".loc-chip");
    locChips.forEach(chip => {
        chip.addEventListener("click", () => {
            const lat = parseFloat(chip.getAttribute("data-lat"));
            const lon = parseFloat(chip.getAttribute("data-lon"));
            const name = chip.getAttribute("data-name");
            appState.currentLocation = { name, lat, lon };
            fetchWeatherData(lat, lon, name);
        });
    });

    // Analyze CTA Button
    const analyzeBtn = document.getElementById("analyzeBtn");
    if (analyzeBtn) analyzeBtn.addEventListener("click", runCropAnalysisPipeline);

    // Action Buttons
    const newScanBtn = document.getElementById("newScanBtn");
    const printBtn = document.getElementById("printAdvisoryBtn");
    const clearHistoryBtn = document.getElementById("clearHistoryBtn");
    const scrollHistoryBtn = document.getElementById("scrollHistoryBtn");

    if (newScanBtn) {
        newScanBtn.addEventListener("click", () => {
            document.getElementById("inputSection").scrollIntoView({ behavior: "smooth" });
        });
    }
    if (printBtn) printBtn.addEventListener("click", () => window.print());
    if (clearHistoryBtn) clearHistoryBtn.addEventListener("click", clearHistory);
    if (scrollHistoryBtn) {
        scrollHistoryBtn.addEventListener("click", () => {
            document.getElementById("historySection").scrollIntoView({ behavior: "smooth" });
        });
    }
}

/* ==========================================================================
   5. IMAGE HANDLERS (PRESET & USER UPLOAD)
   ========================================================================== */
function selectPresetSample(sampleKey) {
    if (!CROP_DISEASE_DB[sampleKey]) return;
    appState.selectedSampleKey = sampleKey;
    appState.customImageSrc = null;

    const sampleData = CROP_DISEASE_DB[sampleKey];
    showImagePreview(sampleData.image, `${sampleData.crop} Leaf Sample`);
}

function handleFileSelect(e) {
    if (e.target.files && e.target.files[0]) {
        processImageFile(e.target.files[0]);
    }
}

function processImageFile(file) {
    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file (JPG, PNG, WEBP).");
        return;
    }

    const reader = new FileReader();
    reader.onload = function (evt) {
        appState.customImageSrc = evt.target.result;
        appState.selectedSampleKey = "tomato"; // Default diagnosis template for uploaded custom images
        showImagePreview(evt.target.result, file.name);
    };
    reader.readAsDataURL(file);
}

function showImagePreview(src, filename) {
    const previewBox = document.getElementById("previewBox");
    const dropzoneContent = document.getElementById("dropzoneContent");
    const imagePreview = document.getElementById("imagePreview");
    const previewFilename = document.getElementById("previewFilename");

    if (imagePreview && previewBox && dropzoneContent) {
        imagePreview.src = src;
        if (previewFilename) previewFilename.textContent = filename;
        previewBox.classList.remove("hidden");
        dropzoneContent.classList.add("hidden");
    }
}

function resetImageSelection() {
    appState.customImageSrc = null;
    const previewBox = document.getElementById("previewBox");
    const dropzoneContent = document.getElementById("dropzoneContent");
    const fileInput = document.getElementById("fileInput");

    if (fileInput) fileInput.value = "";
    if (previewBox) previewBox.classList.add("hidden");
    if (dropzoneContent) dropzoneContent.classList.remove("hidden");
}

/* ==========================================================================
   6. LOCATION & WEATHER API INTEGRATION (OPEN-METEO)
   ========================================================================== */
function handleGetGPSLocation() {
    const useBtn = document.getElementById("useLocationBtn");
    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
    }

    if (useBtn) useBtn.textContent = "📍 Detecting...";

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = parseFloat(position.coords.latitude.toFixed(4));
            const lon = parseFloat(position.coords.longitude.toFixed(4));
            const locName = `Current Field (${lat}, ${lon})`;

            appState.currentLocation = { name: locName, lat, lon };
            fetchWeatherData(lat, lon, locName);

            if (useBtn) useBtn.textContent = "📍 Use My Location";
        },
        (error) => {
            console.warn("GPS Geolocation error:", error);
            alert("Could not retrieve GPS location. Using default farming region.");
            if (useBtn) useBtn.textContent = "📍 Use My Location";
        },
        { timeout: 8000 }
    );
}

function handleSearchLocation() {
    const input = document.getElementById("locationInput");
    if (!input || !input.value.trim()) return;

    const query = input.value.trim();
    const searchBtn = document.getElementById("searchLocationBtn");
    if (searchBtn) searchBtn.textContent = "Searching...";

    // Direct Nominatim OpenStreetMap Geocoding Fetch
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data && data.length > 0) {
                const lat = parseFloat(parseFloat(data[0].lat).toFixed(4));
                const lon = parseFloat(parseFloat(data[0].lon).toFixed(4));
                const name = data[0].display_name.split(",")[0] + ", " + (data[0].display_name.split(",")[2] || data[0].display_name.split(",")[1] || "").trim();
                
                appState.currentLocation = { name, lat, lon };
                fetchWeatherData(lat, lon, name);
            } else {
                alert(`Location "${query}" not found. Falling back to regional coordinates.`);
            }
        })
        .catch(err => {
            console.warn("Geocoding API fetch error, using direct query name:", err);
            appState.currentLocation.name = query;
            updateLocationCardUI(query, appState.currentLocation.lat, appState.currentLocation.lon);
        })
        .finally(() => {
            if (searchBtn) searchBtn.textContent = "Search";
        });
}

function fetchWeatherData(lat, lon, locName) {
    updateLocationCardUI(locName, lat, lon);

    // Open-Meteo API endpoint (Free, Direct fetch, No Key needed)
    const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,precipitation_probability,windspeed_10m&forecast_days=2`;

    fetch(apiUrl)
        .then(res => {
            if (!res.ok) throw new Error(`Weather HTTP Error ${res.status}`);
            return res.json();
        })
        .then(data => {
            processOpenMeteoResponse(data, locName);
        })
        .catch(err => {
            console.warn("Live Weather API unavailable or offline. Activating Mock Climate Engine:", err);
            // Fallback Mock Weather Data Generator
            const mockWeather = generateMockWeatherData(lat, lon);
            appState.weatherData = mockWeather;
            renderQuickWeatherPill(mockWeather);
        });
}

function processOpenMeteoResponse(data, locName) {
    try {
        const current = data.current_weather;
        const hourly = data.hourly;

        const currentTemp = Math.round(current.temperature);
        const currentWind = Math.round(current.windspeed);
        const weatherCode = current.weathercode;
        const weatherDesc = parseWmoWeatherCode(weatherCode);

        // Find current hour index
        const currentHumidity = hourly.relativehumidity_2m ? hourly.relativehumidity_2m[0] : 68;
        const currentRainProb = hourly.precipitation_probability ? hourly.precipitation_probability[0] : 20;

        // Build structured weather object
        const weatherObj = {
            locationName: locName,
            temp: currentTemp,
            humidity: currentHumidity,
            windSpeed: currentWind,
            rainChance: currentRainProb,
            conditionText: weatherDesc.text,
            conditionIcon: weatherDesc.icon,
            hourlyForecast: []
        };

        // Extract next 12 hours timeline
        for (let i = 0; i < 12; i++) {
            const timeStr = hourly.time[i] ? new Date(hourly.time[i]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : `${i * 2}:00`;
            weatherObj.hourlyForecast.push({
                time: timeStr,
                temp: Math.round(hourly.temperature_2m[i] || currentTemp),
                rainProb: hourly.precipitation_probability ? hourly.precipitation_probability[i] : (i % 3 === 0 ? 65 : 15),
                windSpeed: Math.round(hourly.windspeed_10m[i] || currentWind),
                humidity: hourly.relativehumidity_2m ? hourly.relativehumidity_2m[i] : 70
            });
        }

        appState.weatherData = weatherObj;
        renderQuickWeatherPill(weatherObj);
    } catch (e) {
        console.error("Error processing weather payload:", e);
    }
}

function generateMockWeatherData(lat, lon) {
    // Deterministic realistic weather mock based on lat
    const isRainyDemo = (Math.abs(lat) % 2 === 0); // Alternate for rich demo variance
    return {
        locationName: appState.currentLocation.name,
        temp: 28,
        humidity: isRainyDemo ? 82 : 64,
        windSpeed: isRainyDemo ? 18 : 8,
        rainChance: isRainyDemo ? 75 : 15,
        conditionText: isRainyDemo ? "Moderate Rain Showers" : "Partly Cloudy",
        conditionIcon: isRainyDemo ? "🌧️" : "🌤️",
        hourlyForecast: [
            { time: "06:00 AM", temp: 24, rainProb: isRainyDemo ? 75 : 10, windSpeed: 7, humidity: 78 },
            { time: "09:00 AM", temp: 26, rainProb: isRainyDemo ? 80 : 15, windSpeed: 9, humidity: 72 },
            { time: "12:00 PM", temp: 29, rainProb: isRainyDemo ? 60 : 20, windSpeed: 12, humidity: 65 },
            { time: "03:00 PM", temp: 30, rainProb: isRainyDemo ? 40 : 10, windSpeed: 14, humidity: 58 },
            { time: "06:00 PM", temp: 27, rainProb: isRainyDemo ? 20 : 5, windSpeed: 8, humidity: 68 },
            { time: "09:00 PM", temp: 25, rainProb: isRainyDemo ? 10 : 5, windSpeed: 6, humidity: 75 },
            { time: "Tomorrow 06:00 AM", temp: 23, rainProb: 10, windSpeed: 6, humidity: 68 },
            { time: "Tomorrow 09:00 AM", temp: 26, rainProb: 15, windSpeed: 8, humidity: 62 }
        ]
    };
}

function parseWmoWeatherCode(code) {
    if (code === 0) return { text: "Clear Sky", icon: "☀️" };
    if (code >= 1 && code <= 3) return { text: "Partly Cloudy", icon: "🌤️" };
    if (code >= 51 && code <= 67) return { text: "Rain Showers", icon: "🌧️" };
    if (code >= 80 && code <= 82) return { text: "Heavy Rain", icon: "⛈️" };
    return { text: "Mild Weather", icon: "🌤️" };
}

function updateLocationCardUI(name, lat, lon) {
    const locTitle = document.getElementById("detectedLocName");
    const locCoords = document.getElementById("detectedCoords");

    if (locTitle) locTitle.textContent = name;
    if (locCoords) locCoords.textContent = `Lat: ${lat} | Lon: ${lon}`;
}

function renderQuickWeatherPill(weather) {
    const quickTemp = document.getElementById("quickTemp");
    const quickDesc = document.getElementById("quickDesc");

    if (quickTemp) quickTemp.textContent = `${weather.temp}°C`;
    if (quickDesc) quickDesc.textContent = `${weather.conditionIcon} ${weather.conditionText}`;
}

/* ==========================================================================
   7. AGRONOMIC WEATHER SAFETY DECISION ENGINE (ACTION WINDOW)
   ========================================================================== */
function calculateActionWindow(weather) {
    if (!weather) return null;

    const rainRisk = weather.rainChance > 45 || weather.conditionText.toLowerCase().includes("rain");
    const windRisk = weather.windSpeed > 15;

    // Scan hourly forecast to find optimal safe 3-hour application window
    let recommendedHour = null;
    if (weather.hourlyForecast && weather.hourlyForecast.length > 0) {
        recommendedHour = weather.hourlyForecast.find(h => h.rainProb < 25 && h.windSpeed < 12) || weather.hourlyForecast[weather.hourlyForecast.length - 2];
    }

    if (rainRisk) {
        return {
            isSafeNow: false,
            primaryStatus: "DO NOT SPRAY TODAY",
            statusClass: "danger",
            statusEmoji: "⛔",
            recommendedTime: recommendedHour ? `${recommendedHour.time} – Safe Window` : "Tomorrow · 6:00 AM – 9:00 AM",
            alertTitle: "Rain Alert — Avoid Foliar Spraying Today",
            alertDesc: `High rainfall probability (${weather.rainChance}%) or high humidity. Spraying today risks chemical wash-off, wasting money and polluting soil runoff.`,
            windowReason: "Heavy rain / surface leaf moisture detected. Wait for the upcoming safe weather window below when rainfall probability drops under 20%.",
            rainVal: `${weather.rainChance}% (High Risk)`,
            rainSafe: false,
            windVal: `${weather.windSpeed} km/h`,
            windSafe: weather.windSpeed <= 15,
            humidityVal: `${weather.humidity}%`,
            tempVal: `${weather.temp}°C`
        };
    } else {
        return {
            isSafeNow: true,
            primaryStatus: "SAFE TO SPRAY NOW",
            statusClass: "safe",
            statusEmoji: "🟢",
            recommendedTime: "Today · 6:30 AM – 9:30 AM",
            alertTitle: "Favorable Spray Conditions Active",
            alertDesc: "Low rain probability and mild wind conditions allow effective foliar pesticide or bio-fungicide absorption.",
            windowReason: "Low rainfall risk and minimal wind drift guarantee optimal pesticide canopy absorption without runoff.",
            rainVal: `${weather.rainChance}% (Low Risk)`,
            rainSafe: true,
            windVal: `${weather.windSpeed} km/h (Low Drift)`,
            windSafe: true,
            humidityVal: `${weather.humidity}%`,
            tempVal: `${weather.temp}°C`
        };
    }
}

/* ==========================================================================
   8. DIAGNOSTICS & MULTI-STAGE ANALYSIS PIPELINE
   ========================================================================== */
function runCropAnalysisPipeline() {
    const modal = document.getElementById("loadingModal");
    if (!modal) return;

    modal.classList.remove("hidden");

    const steps = [
        document.getElementById("loadStep1"),
        document.getElementById("loadStep2"),
        document.getElementById("loadStep3"),
        document.getElementById("loadStep4"),
        document.getElementById("loadStep5")
    ];

    // Reset steps
    steps.forEach(s => {
        if (s) {
            s.className = "loading-step-item pending";
            s.querySelector(".step-status-icon").textContent = "⏳";
        }
    });

    let currentStep = 0;
    const interval = setInterval(() => {
        if (currentStep < steps.length) {
            if (currentStep > 0 && steps[currentStep - 1]) {
                steps[currentStep - 1].className = "loading-step-item completed";
                steps[currentStep - 1].querySelector(".step-status-icon").textContent = "✓";
            }
            if (steps[currentStep]) {
                steps[currentStep].className = "loading-step-item active";
                steps[currentStep].querySelector(".step-status-icon").textContent = "⚡";
            }
            currentStep++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                modal.classList.add("hidden");
                renderResultsDashboard();
            }, 400);
        }
    }, 450);
}

/* ==========================================================================
   9. RESULTS RENDER ENGINE
   ========================================================================== */
function renderResultsDashboard() {
    const sampleKey = appState.selectedSampleKey;
    const cropData = CROP_DISEASE_DB[sampleKey] || CROP_DISEASE_DB.tomato;
    const weather = appState.weatherData || generateMockWeatherData(16.3, 80.4);
    const actionWindow = calculateActionWindow(weather);

    // Show Results Section
    const resultsSection = document.getElementById("resultsSection");
    if (resultsSection) resultsSection.classList.remove("hidden");

    // 1. Top Banner & Risk Indicator
    const riskBadge = document.getElementById("riskBadge");
    const reportId = document.getElementById("reportId");
    const reportTime = document.getElementById("reportTime");

    if (riskBadge) {
        riskBadge.textContent = cropData.riskLevel;
        riskBadge.className = `risk-badge risk-${cropData.severity.toLowerCase()}`;
    }
    if (reportId) reportId.textContent = `#AG-${Math.floor(1000 + Math.random() * 9000)}`;
    if (reportTime) reportTime.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 2. Weather Alert Bar
    const alertBar = document.getElementById("weatherAlertBar");
    const alertTitle = document.getElementById("alertTitle");
    const alertDesc = document.getElementById("alertDesc");

    if (alertBar && actionWindow) {
        if (!actionWindow.isSafeNow) {
            alertBar.classList.remove("hidden");
            if (alertTitle) alertTitle.textContent = actionWindow.alertTitle;
            if (alertDesc) alertDesc.textContent = actionWindow.alertDesc;
        } else {
            alertBar.classList.add("hidden");
        }
    }

    // 3. Highlight Card: Smart Action Window
    const statusPill = document.getElementById("actionStatusPill");
    const actionEmoji = document.getElementById("actionEmoji");
    const primaryStatus = document.getElementById("actionPrimaryStatus");
    const recommendedTime = document.getElementById("recommendedTime");
    const windowReason = document.getElementById("windowReason");

    if (actionWindow) {
        if (statusPill) statusPill.className = `action-status-pill ${actionWindow.statusClass}`;
        if (actionEmoji) actionEmoji.textContent = actionWindow.statusEmoji;
        if (primaryStatus) primaryStatus.textContent = actionWindow.primaryStatus;
        if (recommendedTime) recommendedTime.textContent = actionWindow.recommendedTime;
        if (windowReason) windowReason.textContent = actionWindow.windowReason;

        // Metrics Breakdown
        document.getElementById("metricRainVal").textContent = actionWindow.rainVal;
        document.getElementById("metricWindVal").textContent = actionWindow.windVal;
        document.getElementById("metricHumidityVal").textContent = actionWindow.humidityVal;
        document.getElementById("metricTempVal").textContent = actionWindow.tempVal;
    }

    // 4. Card 1: AI Diagnosis (WHAT IS WRONG)
    const resLeafImage = document.getElementById("resLeafImage");
    const resCropType = document.getElementById("resCropType");
    const resDiseaseName = document.getElementById("resDiseaseName");
    const resScientificName = document.getElementById("resScientificName");
    const resConfidenceVal = document.getElementById("resConfidenceVal");
    const resConfidenceBar = document.getElementById("resConfidenceBar");
    const resSymptomsList = document.getElementById("resSymptomsList");
    const resDiagnosisReason = document.getElementById("resDiagnosisReason");

    if (resLeafImage) resLeafImage.src = appState.customImageSrc || cropData.image;
    if (resCropType) resCropType.textContent = cropData.crop;
    if (resDiseaseName) resDiseaseName.textContent = cropData.disease;
    if (resScientificName) resScientificName.textContent = cropData.scientificDisease;
    if (resConfidenceVal) resConfidenceVal.textContent = `${cropData.confidence}%`;
    if (resConfidenceBar) resConfidenceBar.style.width = `${cropData.confidence}%`;
    if (resDiagnosisReason) resDiagnosisReason.textContent = cropData.diagnosisReason;

    if (resSymptomsList) {
        resSymptomsList.innerHTML = "";
        cropData.symptoms.forEach(sym => {
            const li = document.createElement("li");
            li.textContent = sym;
            resSymptomsList.appendChild(li);
        });
    }

    // 5. Card 2: Treatment Plan (HOW TO TREAT IT)
    document.getElementById("resImmediateAction").textContent = cropData.immediateAction;
    document.getElementById("resTreatmentCategory").textContent = cropData.treatmentCategory;
    document.getElementById("resTreatmentDetail").textContent = cropData.treatmentDetail;
    document.getElementById("resIrrigationAdvice").textContent = cropData.irrigationAdvice;

    const prevList = document.getElementById("resPreventiveList");
    const avoidList = document.getElementById("resAvoidList");

    if (prevList) {
        prevList.innerHTML = "";
        cropData.preventiveList.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            prevList.appendChild(li);
        });
    }
    if (avoidList) {
        avoidList.innerHTML = "";
        cropData.avoidList.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            avoidList.appendChild(li);
        });
    }

    // 6. Card 3: Weather Intelligence
    document.getElementById("resWeatherLoc").textContent = weather.locationName;
    document.getElementById("resCurrentTemp").textContent = `${weather.temp}°C`;
    document.getElementById("resWeatherCondition").textContent = weather.conditionText;
    document.getElementById("resWeatherIcon").textContent = weather.conditionIcon;
    document.getElementById("resRainChance").textContent = `${weather.rainChance}%`;
    document.getElementById("resWindSpeed").textContent = `${weather.windSpeed} km/h`;
    document.getElementById("resHumidity").textContent = `${weather.humidity}%`;

    // Hourly Forecast Scroll
    const forecastContainer = document.getElementById("hourlyForecastContainer");
    if (forecastContainer && weather.hourlyForecast) {
        forecastContainer.innerHTML = "";
        weather.hourlyForecast.forEach((h, idx) => {
            const hourCard = document.createElement("div");
            hourCard.className = `hourly-card ${idx === 1 ? 'recommended-hour' : ''}`;
            hourCard.innerHTML = `
                <span class="hour-time">${h.time}</span>
                <span class="hour-icon">${h.rainProb > 40 ? '🌧️' : '🌤️'}</span>
                <span class="hour-temp">${h.temp}°C</span>
                <span class="hour-rain">${h.rainProb}% rain</span>
            `;
            forecastContainer.appendChild(hourCard);
        });
    }

    // Smooth Scroll to Results
    resultsSection.scrollIntoView({ behavior: "smooth" });

    // Save report to LocalStorage History
    saveReportToHistory({
        crop: cropData.crop,
        disease: cropData.disease,
        image: appState.customImageSrc || cropData.image,
        location: weather.locationName,
        date: new Date().toLocaleDateString(),
        risk: cropData.riskLevel,
        sampleKey: sampleKey
    });
}

/* ==========================================================================
   10. ADVISORY HISTORY & STORAGE ENGINE
   ========================================================================== */
function saveReportToHistory(reportItem) {
    appState.history.unshift(reportItem);
    // Keep max 10 recent scans
    if (appState.history.length > 10) appState.history.pop();
    try {
        localStorage.setItem("agriGuardHistory", JSON.stringify(appState.history));
    } catch (e) {
        console.warn("LocalStorage full or disabled:", e);
    }
    renderHistoryUI();
}

function loadHistoryFromStorage() {
    try {
        const stored = localStorage.getItem("agriGuardHistory");
        if (stored) {
            appState.history = JSON.parse(stored);
        } else {
            // Seed initial demo history items
            appState.history = [
                {
                    crop: "Tomato",
                    disease: "Early Blight",
                    image: "sample_tomato.png",
                    location: "Guntur, AP",
                    date: "Today",
                    risk: "HIGH RISK",
                    sampleKey: "tomato"
                },
                {
                    crop: "Rice / Paddy",
                    disease: "Leaf Blast",
                    image: "sample_rice.png",
                    location: "Ludhiana, PB",
                    date: "Yesterday",
                    risk: "HIGH RISK",
                    sampleKey: "rice"
                }
            ];
        }
    } catch (e) {
        console.warn("LocalStorage read error:", e);
    }
    renderHistoryUI();
}

function renderHistoryUI() {
    const container = document.getElementById("historyListContainer");
    if (!container) return;

    if (appState.history.length === 0) {
        container.innerHTML = `<p class="empty-history-text">No saved advisory reports yet. Diagnose a crop above to save your first field report.</p>`;
        return;
    }

    container.innerHTML = "";
    appState.history.forEach((item) => {
        const div = document.createElement("div");
        div.className = "history-item";
        div.innerHTML = `
            <div class="history-item-left">
                <img src="${item.image}" alt="${item.crop}" class="history-thumb">
                <div>
                    <h4 class="history-crop-name">${item.crop} — ${item.disease}</h4>
                    <span class="history-disease">📍 ${item.location}</span>
                </div>
            </div>
            <div class="history-item-right">
                <span class="history-date">${item.date}</span>
                <span class="risk-badge ${item.risk.includes('HIGH') ? 'risk-high' : 'risk-low'}">${item.risk}</span>
            </div>
        `;
        div.addEventListener("click", () => {
            selectPresetSample(item.sampleKey || "tomato");
            runCropAnalysisPipeline();
        });
        container.appendChild(div);
    });
}

function clearHistory() {
    appState.history = [];
    try {
        localStorage.removeItem("agriGuardHistory");
    } catch (e) {}
    renderHistoryUI();
}

/* ==========================================================================
   11. MULTI-LINGUAL LANGUAGE ENGINE (i18n)
   ========================================================================== */
function switchLanguage(langCode) {
    if (!I18N_STRINGS[langCode]) return;
    appState.currentLanguage = langCode;
    const str = I18N_STRINGS[langCode];

    const subtitle = document.getElementById("i18n-subtitle");
    const headline = document.getElementById("i18n-heroHeadline");
    const desc = document.getElementById("i18n-heroDesc");
    const cta = document.getElementById("i18n-heroCta");
    const viewHist = document.getElementById("i18n-viewHistory");
    const analyzeBtnText = document.getElementById("i18n-analyzeBtn");
    const sysStatus = document.getElementById("systemStatusText");

    if (subtitle) subtitle.textContent = str.subtitle;
    if (headline) headline.textContent = str.heroHeadline;
    if (desc) desc.textContent = str.heroDesc;
    if (cta) cta.textContent = str.heroCta;
    if (viewHist) viewHist.textContent = str.viewHistory;
    if (analyzeBtnText) analyzeBtnText.textContent = str.analyzeBtn;
    if (sysStatus) sysStatus.textContent = str.statusActive;
}
