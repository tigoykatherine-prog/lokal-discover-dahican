// Discover Dahican Activities

const offerings = [
    { name: "Swimming", category: "Water Activities" },
    { name: "Surfing", category: "Water Activities" },
    { name: "Skimboarding", category: "Water Activities" },
    { name: "Beach Relaxation", category: "Beach Activities" },
    { name: "Beach Photography", category: "Beach Activities" },
    { name: "Sunrise Viewing", category: "Beach Activities" },
    { name: "Beach Walking", category: "Beach Activities" },
    { name: "Local Sightseeing", category: "Exploration" }
];

// Get activities by category
function getOfferingsByCategory(category) {
    return offerings.filter(
        offering => offering.category === category
    );
}

// Find an activity by name
function findOfferingByName(name) {
    return offerings.find(
        offering => offering.name.toLowerCase() === name.toLowerCase()
    );
}

// Count activities in each category
function countOfferingsByCategory() {
    return offerings.reduce((counts, offering) => {
        counts[offering.category] =
            (counts[offering.category] || 0) + 1;

        return counts;
    }, {});
}
// Search activities by name
function searchOfferings(keyword) {
    return offerings.filter(offering =>
        offering.name.toLowerCase().includes(keyword.toLowerCase())
    );
}

// Sort activities alphabetically
function sortOfferings() {
    return [...offerings].sort((a, b) =>
        a.name.localeCompare(b.name)
    );
}