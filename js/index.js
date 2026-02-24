const default_folder_json = `
[
    {
        "name": "Social",
        "apps": [
            {
                "name": "Reddit",
                "url": "https://reddit.com"
            },
            {
                "name": "Instagram",
                "url": "https://instagram.com"
            },
            {
                "name": "WhatsApp",
                "url": "https://whatsapp.com"
            },
            {
                "name": "Twitter",
                "url": "https://x.com"
            },
            {
                "name": "Discord",
                "url": "https://discord.com/channels/@me"
            },
            {
                "name": "Telegram",
                "url": "https://web.telegram.org/a/"
            },
            {
                "name": "LinkedIn",
                "url": "https://linkedin.com/"
            },
            {
                "name": "Facebook",
                "url": "https://facebook.com/"
            },
            {
                "name": "Bluesky",
                "url": "https://bluesky.com/"
            },
            {
                "name": "TikTok",
                "url": "https://tiktok.com/"
            },
            {
                "name": "Twitch",
                "url": "https://twitch.tv/"
            },
            {
                "name": "Mastodon",
                "url": "https://mastodon.social/explore"
            },
            {
                "name": "VKontakte",
                "url": "https://vkontakte.com"
            },
            {
                "name": "BeoBuild.rs",
                "url": "https://forum.beobuild.rs/"
            },
            {
                "name": "MyAnimeList",
                "url": "https://myanimelist.net/"
            }
        ]
    },
    {
        "name": "Google",
        "apps": [
            {
                "name": "Google Photos",
                "url": "https://photos.google.com"
            },
            {
                "name": "Google Earth",
                "url": "https://earth.google.com/web"
            },
            {
                "name": "Google Maps",
                "url": "https://maps.google.com"
            },
            {
                "name": "Google Contacts",
                "url": "https://contacts.google.com/"
            },
            {
                "name": "Gmail",
                "url": "https://mail.google.com/"
            },
            {
                "name": "Google Translate",
                "url": "https://translate.google.com/"
            },
            {
                "name": "Google Drive",
                "url": "https://drive.google.com/"
            },
            {
                "name": "Google Keep",
                "url": "https://keep.google.com/"
            },
            {
                "name": "Google Calendar",
                "url": "https://calendar.google.com/"
            },
            {
                "name": "YouTube",
                "url": "https://youtube.com/"
            },
            {
                "name": "Google News",
                "url": "https://news.google.com/"
            }
        ]
    },
    {
        "name": "Microsoft",
        "apps": [
            {
                "name": "Teams",
                "url": "https://teams.microsoft.com"
            },
            {
                "name": "Outlook",
                "url": "https://outlook.com"
            },
            {
                "name": "Microsoft Office",
                "url": "https://m365.cloud.microsoft/apps/"
            },
            {
                "name": "Microsoft Copilot",
                "url": "https://copilot.microsoft.com"
            }
        ]
    },
    {
        "name": "News",
        "apps": [
            {
                "name": "CNN",
                "url": "https://edition.cnn.com/"
            },
            {
                "name": "Daily Mail",
                "url": "https://www.dailymail.co.uk/"
            },
            {
                "name": "Google News",
                "url": "https://news.google.com/"
            }
        ]
    },
    {
        "name": "Education",
        "apps": [
            {
                "name": "Wikipedia",
                "url": "https://wikipedia.org"
            },
            {
                "name": "Wolfram Alpha",
                "url": "https://www.wolframalpha.com/"
            }

        ]
    },
    {
        "name": "Linguistics",
        "apps": [
            {
                "name": "Jisho",
                "url": "https://jisho.org/"
            },
            {
                "name": "Wiktionary",
                "url": "https://www.wiktionary.org/"
            }
        ]
    },
    {
        "name": "Music",
        "apps": [
            {
                "name": "Spotify",
                "url": "https://spotify.com"
            },
            {
                "name": "LastFM",
                "url": "https://last.fm"
            },
            {
                "name": "Shazam",
                "url": "https://shazam.com"
            },
            {
                "name": "YouTube Music",
                "url": "https://music.youtube.com/"
            },
            {
                "name": "SoundCloud",
                "url": "https://www.soundcloud.com/"
            },
            {
                "name": "Deezer",
                "url": "https://www.deezer.com/"
            }
        ]
    },
    {
        "name": "AI",
        "apps": [
            {
                "name": "Claude",
                "url": "https://claude.ai"
            },
            {
                "name": "Google Gemini",
                "url": "https://gemini.google.com/"
            },
            {
                "name": "ChatGPT",
                "url": "https://chatgpt.com/"
            },
            {
                "name": "Deepseek",
                "url": "https://www.deepseek.com/en/"
            },
            {
                "name": "Grok",
                "url": "https://grok.com/"
            },
            {
                "name": "Microsoft Copilot",
                "url": "https://copilot.microsoft.com"
            }
        ]
    },
    {
        "name": "Games",
        "apps": [
            {
                "name": "Steam",
                "url": "https://store.steampowered.com/"
            },
            {
                "name": "GameBanana",
                "url": "https://gamebanana.com/"
            }

        ]
    },
    {
        "name": "Art",
        "apps": [
            {
                "name": "DeviantART",
                "url": "https://deviantart.com"
            },
            {
                "name": "Figma",
                "url": "https://figma.com/"
            },
            {
                "name": "Sketchfab",
                "url": "https://sketchfab.com"
            },
            {
                "name": "wallhaven",
                "url": "https://wallhaven.cc/"
            }
        ]
    },
    {
        "name": "Coding",
        "apps": [
            {
                "name": "GitHub",
                "url": "https://github.com"
            },
            {
                "name": "Regex101",
                "url": "https://regex101.com/"
            }
        ]
    }
]
`;

function getAppList() {
    const storageKey = 'nimbusstratastartpage_appsjson';
    let savedApps = localStorage.getItem(storageKey);
    savedApps = null;

    if (savedApps === null) {
        console.log("No saved config found. Setting default folders...");
        localStorage.setItem(storageKey, default_folder_json);
        savedApps = default_folder_json;
    }

    savedApps = JSON.parse(savedApps);

    return savedApps;
}

function initializeAppFolders() {
    const savedApps = getAppList();

    //console.log(savedApps)

    for (const folder of savedApps) {
        //console.log(folder)
        var new_appfolder_node = document.querySelector(`.app-folder.template`).cloneNode(true);
        new_appfolder_node.classList.remove("template");
        new_appfolder_node.querySelector(`span`).innerHTML = folder.name;
        new_appfolder_node.dataset.foldername = folder.name;

        // var trunc_app_list=folder.apps.sort((a, b) => a.name.localeCompare(b.name)).slice(0, 4);
        var trunc_app_list = folder.apps.slice(0, 4);

        for (const app of trunc_app_list) {
            //console.log(new_appfolder_node)
            new_appfolder_node.querySelector(`.icons`).innerHTML += `<img class="icon" src="img/icons/${app.name.toLowerCase().replaceAll(" ", "-")}.png">`
        }

        document.querySelector(`.app-folders`).appendChild(new_appfolder_node);
    }
}

function setBrowserHeaderText() {
    const titleSpan = document.querySelector('.browser-title-header span.title');
    const imgIcon = document.querySelector('.browser-title-header img.icon');

    if (!titleSpan) return;

    const ua = navigator.userAgent;
    const userBrands = navigator.userAgentData ? navigator.userAgentData.brands : [];
    const isGoogleChrome = userBrands.some(b => b.brand === 'Google Chrome');
    const isChromiumBrand = userBrands.some(b => b.brand === 'Chromium');
    let browserName = "Internet";
    let iconFilename = null;

    if (ua.includes("Firefox")) {
        browserName = "Firefox";
        iconFilename = "firefox.png";
    } else if (ua.includes("SamsungBrowser")) {
        browserName = "Samsung Internet";
    } else if (ua.includes("Opera") || ua.includes("OPR")) {
        browserName = "Opera";
    } else if (ua.includes("Edg")) {
        browserName = "Edge";
    } else if (navigator.brave && typeof navigator.brave.isBrave === 'function') {
        browserName = "Brave";
    } else if (ua.includes("Chrome")) {
        // If it's Google, name it so. Otherwise, it's Chromium.
        if (isGoogleChrome) {
            browserName = "Google Chrome";
            iconFilename = "google-chrome.png";
        } else {
            browserName = "Chromium";
            iconFilename = "chromium.png";
        }
    } else if (ua.includes("Safari") && !ua.includes("Chrome")) {
        browserName = "Safari";
    } else if (ua.includes("Chromium")) {
        browserName = "Chromium";
    }

    titleSpan.textContent = browserName;
    if (iconFilename) imgIcon.src = `img/icons/${iconFilename}`;

    document.querySelector(`.browser-title-header`).classList.remove("fadein");
}

function openAppFolder(elem) {
    document.querySelectorAll(`.app-folder-preview-cont .app-grid > *:not(.template)`).forEach(item => item.remove())
    const folderName = elem.dataset.foldername;

    const appGridElem = document.querySelector(`.app-folder-preview-cont`);
    appGridElem.querySelector(`.header .label`).innerHTML = folderName;

    const savedApps = getAppList();
    const appList = savedApps.find(folder => folder.name === folderName).apps;
    //appList.sort((a, b) => a.name.localeCompare(b.name));
    //console.log(appList)

    for (const app of appList) {
        var new_app_node = document.querySelector(`.app-folder-preview-cont .app-grid .app-item-cont.template`).cloneNode(true);
        new_app_node.classList.remove(`template`);
        new_app_node.querySelector(`img`).src = `img/icons/${app.name.toLowerCase().replaceAll(" ", "-")}.png`;
        new_app_node.querySelector(`span.title`).innerHTML = app.name;
        new_app_node.href = app.url;
        document.querySelector(`.app-folder-preview-cont .app-grid`).appendChild(new_app_node);
    }

    document.querySelector(`.main-section-cont`).classList.add("closed")
    appGridElem.classList.remove("invisible");
}

function closeFolderPreview() {
    const appGridElem = document.querySelector(`.app-folder-preview-cont`);
    appGridElem.classList.add("invisible");
    document.querySelector(`.main-section-cont`).classList.remove("closed")
}

function initializeClock() {
    const hourHand = document.querySelector('.clock-widget .hour');
    const minHand = document.querySelector('.clock-widget .min');
    const secHand = document.querySelector('.clock-widget .sec');

    function updateClock() {
        const now = new Date();

        const seconds = now.getSeconds();
        const minutes = now.getMinutes();
        const hours = now.getHours();

        // Calculate Degrees
        // 360 degrees / 60 units = 6 degrees per unit
        const secDeg = seconds * 6;
        // Minutes + partial movement from seconds
        const minDeg = (minutes * 6) + (seconds * 0.1);
        // Hours (12hr format) + partial movement from minutes
        const hourDeg = ((hours % 12) * 30) + (minutes * 0.5);

        // Apply Rotations
        secHand.style.transform = `rotate(${secDeg}deg)`;
        minHand.style.transform = `rotate(${minDeg}deg)`;
        hourHand.style.transform = `rotate(${hourDeg}deg)`;
    }

    // Run every second
    setInterval(updateClock, 1000);

    // Run immediately so there's no 1-second delay on load
    updateClock();
}

async function getLocationByIP() {
    const IP_API_URL = 'http://ip-api.com/json/';

    try {
        const response = await fetch(IP_API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        if (data.status !== 'success') {
            throw new Error(`IP lookup failed: ${data.message || 'Unknown reason'}`);
        }

        return {
            latitude: data.lat,
            longitude: data.lon,
            city: data.city,
            country: data.country
        };

    } catch (error) {
        console.error("Error fetching location by IP:", error.message);
        throw new Error("Could not retrieve IP-based location data.");
    }
}

async function getLabelFromCoordinates(lat, lon) {
    const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/reverse';

    const url = new URL(NOMINATIM_URL);
    url.searchParams.append('lat', lat);
    url.searchParams.append('lon', lon);
    url.searchParams.append('format', 'jsonv2');
    url.searchParams.append('zoom', 10);
    url.searchParams.append('addressdetails', 1);

    try {
        const response = await fetch(url.toString());

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        //console.log(data)

        const address = data.address;

        if (!address) {
            return "Unknown Location";
        }

        const city = address.county || address.town || address.village || address.hamlet;
        const countryCode = address.country_code ? address.country_code.toUpperCase() : null;

        if (city && countryCode) {
            return `${city}, ${countryCode}`;
        } else return ""

    } catch (error) {
        console.error("Error during reverse geocoding:", error);
        return "Location Lookup Failed";
    }
}

function getFormattedDate(date) {
    // Google Gemini
    // 1. Get the day suffix (st, nd, rd, th)
    const getOrdinal = (n) => {
        const s = ["th", "st", "nd", "rd"];
        const v = n % 100;
        // Handles the 11th, 12th, 13th exception, then matches last digit
        const suffix = s[(v - 20) % 10] || s[v] || s[0];
        return n + suffix;
    };

    // 2. Extract components using the Intl (Internationalization) API
    const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
    const month = date.toLocaleDateString('en-US', { month: 'long' });
    const day = date.getDate();
    const year = date.getFullYear();

    // 3. String interpolation to put it all together
    return `${weekday}, ${month} ${getOrdinal(day)}, ${year}`;
}

async function updateWeather(lat = 50, long = 20) {
    const wmoWeatherCodes = [
        { "code": 0, "description": "Clear sky" },
        { "code": 1, "description": "Clouds dissolving" },
        { "code": 2, "description": "Sky unchanged" },
        { "code": 3, "description": "Clouds forming" },
        { "code": 4, "description": "Low visibility" },
        { "code": 5, "description": "Haze present" },
        { "code": 6, "description": "Widespread dust" },
        { "code": 7, "description": "Wind dust" },
        { "code": 8, "description": "Dust whirls" },
        { "code": 9, "description": "Duststorm" },
        { "code": 10, "description": "Light mist" },
        { "code": 11, "description": "Patches fog" },
        { "code": 12, "description": "Continuous fog" },
        { "code": 13, "description": "Lightning visible" },
        { "code": 14, "description": "Distant rain" },
        { "code": 15, "description": "Far rain" },
        { "code": 16, "description": "Near rain" },
        { "code": 17, "description": "Thunderstorm dry" },
        { "code": 18, "description": "Squalls present" },
        { "code": 19, "description": "Funnel cloud" },
        { "code": 20, "description": "Non-shower drizzle" },
        { "code": 21, "description": "Non-shower rain" },
        { "code": 22, "description": "Non-shower snow" },
        { "code": 23, "description": "Non-shower mixed" },
        { "code": 24, "description": "Freezing drizzle" },
        { "code": 25, "description": "Rain showers" },
        { "code": 26, "description": "Snow showers" },
        { "code": 27, "description": "Hail showers" },
        { "code": 28, "description": "Dense fog" },
        { "code": 29, "description": "Thunderstorm active" },
        { "code": 30, "description": "Slight duststorm" },
        { "code": 31, "description": "Unchanged duststorm" },
        { "code": 32, "description": "Increasing duststorm" },
        { "code": 33, "description": "Severe duststorm" },
        { "code": 34, "description": "Unchanged severe" },
        { "code": 35, "description": "Increasing severe" },
        { "code": 36, "description": "Slight drifting" },
        { "code": 37, "description": "Heavy drifting" },
        { "code": 38, "description": "Slight blowing" },
        { "code": 39, "description": "Heavy blowing" },
        { "code": 40, "description": "Distant fog" },
        { "code": 41, "description": "Fog patches" },
        { "code": 42, "description": "Fog sky-visible" },
        { "code": 43, "description": "Fog sky-invisible" },
        { "code": 44, "description": "Thicker fog" },
        { "code": 45, "description": "Thick fog" },
        { "code": 46, "description": "Fog clearing" },
        { "code": 47, "description": "Thick fog clearing" },
        { "code": 48, "description": "Rime fog" },
        { "code": 49, "description": "Rime fog invisible" },
        { "code": 50, "description": "Slight drizzle" },
        { "code": 51, "description": "Slight drizzle" },
        { "code": 52, "description": "Moderate drizzle" },
        { "code": 53, "description": "Moderate drizzle" },
        { "code": 54, "description": "Heavy drizzle" },
        { "code": 55, "description": "Heavy drizzle" },
        { "code": 56, "description": "Slight freezing" },
        { "code": 57, "description": "Heavy freezing" },
        { "code": 58, "description": "Slight mixed" },
        { "code": 59, "description": "Heavy mixed" },
        { "code": 60, "description": "Slight rain" },
        { "code": 61, "description": "Slight rain" },
        { "code": 62, "description": "Moderate rain" },
        { "code": 63, "description": "Moderate rain" },
        { "code": 64, "description": "Heavy rain" },
        { "code": 65, "description": "Heavy rain" },
        { "code": 66, "description": "Slight freezing" },
        { "code": 67, "description": "Heavy freezing" },
        { "code": 68, "description": "Slight rain/snow" },
        { "code": 69, "description": "Heavy rain/snow" },
        { "code": 70, "description": "Slight snow" },
        { "code": 71, "description": "Slight snow" },
        { "code": 72, "description": "Moderate snow" },
        { "code": 73, "description": "Moderate snow" },
        { "code": 74, "description": "Heavy snow" },
        { "code": 75, "description": "Heavy snow" },
        { "code": 76, "description": "Ice crystals" },
        { "code": 77, "description": "Snow grains" },
        { "code": 78, "description": "Ice splinters" },
        { "code": 79, "description": "Ice pellets" },
        { "code": 80, "description": "Slight shower" },
        { "code": 81, "description": "Moderate shower" },
        { "code": 82, "description": "Violent shower" },
        { "code": 83, "description": "Slight mixed" },
        { "code": 84, "description": "Heavy mixed" },
        { "code": 85, "description": "Slight snow" },
        { "code": 86, "description": "Heavy snow" },
        { "code": 87, "description": "Slight soft" },
        { "code": 88, "description": "Heavy soft" },
        { "code": 89, "description": "Slight hard" },
        { "code": 90, "description": "Heavy hard" },
        { "code": 91, "description": "Thunderstorm slight" },
        { "code": 92, "description": "Thunderstorm heavy" },
        { "code": 93, "description": "Thunderstorm snow" },
        { "code": 94, "description": "Thunderstorm heavy" },
        { "code": 95, "description": "Thunderstorm rain/snow" },
        { "code": 96, "description": "Thunderstorm hail" },
        { "code": 97, "description": "Heavy thunderstorm" },
        { "code": 98, "description": "Thunderstorm dust" },
        { "code": 99, "description": "Heavy thunderstorm" }
    ];

    var loc_data = 0;
    try {
        loc_data = await getLocationByIP();
    } catch (error) {
        loc_data = { latitude: weather_configs.latitude, longitude: weather_configs.longitude, city: "", country: "" };
    }

    //console.log(loc_data)
    //const location_text = await getLabelFromCoordinates(loc_data.latitude,loc_data.longitude);
    location_text = `${loc_data.city}`;
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc_data.latitude}&longitude=${loc_data.longitude}&daily=temperature_2m_min,temperature_2m_max&current=temperature_2m,is_day,precipitation,weather_code`);
    const data = await response.json();
    //console.log(data)

    icon_filename = data.current.weather_code;
    if ((data.current.weather_code == 0 || data.current.weather_code == 1 || data.current.weather_code == 2) && data.current.is_day == 0) {
        icon_filename += "n";
    }
    icon_filename = `img/weather/${icon_filename}.png`
    document.querySelector(`.widget-row-1 .weather-widget img.condition-icon`).src = icon_filename;

    document.querySelector(`.widget-row-1 .weather-widget .info .degrees h1`).innerHTML = data.current.temperature_2m + "°C";
    document.querySelector(`.widget-row-1 .weather-widget .info .degrees .min`).innerHTML = Math.min(...data.daily.temperature_2m_min) + "°C";
    document.querySelector(`.widget-row-1 .weather-widget .info .degrees .max`).innerHTML = Math.max(...data.daily.temperature_2m_max) + "°C";

    document.querySelector(`.widget-row-1 .weather-widget .info span.condition`).innerHTML = wmoWeatherCodes.find(item => item.code == data.current.weather_code).description;

    document.querySelector(`.widget-row-1 .weather-widget .info .precipitation .value`).innerHTML = data.current.precipitation;

    document.querySelector(`.widget-row-1 .weather-widget .info h3`).innerHTML=getFormattedDate(new Date())

    document.querySelector(`.widget-row-1 .weather-widget .info h2`).innerHTML = location_text;

    document.querySelector(`.widget-row-1 .weather-widget .info`).classList.remove("fadein");
    document.querySelector(`.widget-row-1 .weather-widget img.condition-icon`).classList.remove("fadein");
    document.querySelector(`.widget-row-1 .weather-widget img.provider-icon`).classList.remove("fadein");
}

function initialize() {
    setBrowserHeaderText();
    initializeAppFolders();
    initializeClock();
    updateWeather();

    document.querySelector(`#background`).classList.remove("fadein");
    document.getElementById('googleSearch').focus();
}

initialize();
