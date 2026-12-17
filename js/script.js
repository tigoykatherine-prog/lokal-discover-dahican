const darkModeBtn = document.getElementById("darkModeBtn");

if (darkModeBtn) {
    darkModeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            darkModeBtn.textContent = "Light Mode";
        } else {
            darkModeBtn.textContent = "Dark Mode";
        }
    });
}

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", !isExpanded);
        mainNav.classList.toggle("show");

        if (isExpanded) {
            menuToggle.textContent = "Menu";
        } else {
            menuToggle.textContent = "Close";
        }
    });
}
// Search and category filtering
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const offeringsContainer = document.getElementById("offeringsContainer");
let currentOfferings = [];

function filterOfferings() {
    if (!offeringsContainer) return;

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

   const filteredOfferings = currentOfferings.filter(function (offering) {
    const matchesSearch = offering.name.toLowerCase().includes(searchText);

    const matchesCategory =
        selectedCategory === "all" ||
        offering.category === selectedCategory;

    return matchesSearch && matchesCategory;
});

    offeringsContainer.innerHTML = "";
    const resultsCount = document.getElementById("resultsCount");

if (resultsCount) {
    resultsCount.textContent =
        filteredOfferings.length + " activities found";
}

    filteredOfferings.forEach(function (offering) {
        const card = document.createElement("div");
        card.className = "activity-card";

       card.innerHTML = `
    <h3>${offering.name}</h3>
    <p>Category: ${offering.category}</p>
    <p>${offering.description}</p>
`;

        offeringsContainer.appendChild(card);
    });
}

if (searchInput && categoryFilter) {
    searchInput.addEventListener("input", filterOfferings);
    categoryFilter.addEventListener("change", filterOfferings);
}

if (offeringsContainer) {
    offeringsContainer.addEventListener("click", function (event) {
        const card = event.target.closest(".activity-card");

        if (card) {
            const activityName = card.querySelector("h3").textContent;
            alert("You selected: " + activityName);
        }
    });
}
// Contact form validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let isValid = true;
        const formStatus = document.getElementById("formStatus");

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const interest = document.getElementById("interest").value;

        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";
        document.getElementById("phoneError").textContent = "";
        document.getElementById("activityError").textContent = "";

        if (name === "") {
            document.getElementById("nameError").textContent =
                "Please enter your full name.";
            isValid = false;
        }

        if (email === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById("emailError").textContent =
                "Please enter a valid email address.";
            isValid = false;
        }

        if (phone === "") {
            document.getElementById("phoneError").textContent =
                "Please enter your contact number.";
            isValid = false;
        }

        if (interest === "") {
            document.getElementById("activityError").textContent =
                "Please select an activity.";
            isValid = false;
        }

        if (isValid) {
    formStatus.textContent = "Your message has been submitted successfully!";
    alert("Your message has been submitted successfully!");
    contactForm.reset();
} else {
    formStatus.textContent = "Please correct the errors in the form.";
}
    });
}
// Load activities from JSON
async function loadOfferings() {
    const loadingMessage = document.getElementById("loadingMessage");
    const errorMessage = document.getElementById("errorMessage");

    if (!offeringsContainer || !loadingMessage || !errorMessage) return;

    try {
        loadingMessage.textContent = "Loading activities...";
        errorMessage.textContent = "";

        const response = await fetch("../data/offerings.json");

        if (!response.ok) {
            throw new Error("Unable to load activities.");
        }

        const jsonOfferings = await response.json();
        currentOfferings = jsonOfferings;

        if (jsonOfferings.length === 0) {
            offeringsContainer.innerHTML = "";
            loadingMessage.textContent = "No activities available.";
            return;
        }

        loadingMessage.textContent = "";

        offeringsContainer.innerHTML = "";

        filterOfferings();
    } catch (error) {
        loadingMessage.textContent = "";
        errorMessage.textContent = "Error loading activities. Please try again.";
        console.error(error);
    }
}

loadOfferings();
// Fetch weather information from Open-Meteo API
async function loadWeather() {
    const weatherLoading = document.getElementById("weatherLoading");
    const weatherInfo = document.getElementById("weatherInfo");
    const weatherError = document.getElementById("weatherError");

    if (!weatherLoading || !weatherInfo || !weatherError) return;

    try {
        const response = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=6.95&longitude=126.22&current=temperature_2m,relative_humidity_2m,wind_speed_10m"
        );

        if (!response.ok) {
            throw new Error("Weather information unavailable.");
        }

        const data = await response.json();
        const weatherCode = data.current.weather_code;
let weatherCondition = "Unknown";

if (weatherCode === 0) {
    weatherCondition = "Clear sky";
} else if ([1, 2, 3].includes(weatherCode)) {
    weatherCondition = "Partly cloudy";
} else if ([45, 48].includes(weatherCode)) {
    weatherCondition = "Foggy";
} else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(weatherCode)) {
    weatherCondition = "Rainy";
} else if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) {
    weatherCondition = "Snowy";
} else if ([95, 96, 99].includes(weatherCode)) {
    weatherCondition = "Thunderstorm";
}

        weatherLoading.textContent = "";

       weatherInfo.textContent =
    "Weather: " + weatherCondition + " | " +
    "Temperature: " + data.current.temperature_2m + " °C | " +
    "Humidity: " + data.current.relative_humidity_2m + "% | " +
    "Wind Speed: " + data.current.wind_speed_10m + " km/h";

    } catch (error) {
        weatherLoading.textContent = "";
        weatherError.textContent = "Unable to load weather information.";
        console.error(error);
    }
}

loadWeather();