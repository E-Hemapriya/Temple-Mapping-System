var templeCoords = [9.9195, 78.1193];
var activeRing = "masi";
var activeLoop = null;
var allLoopsLayer = null;
var userMarker = null;

var map = L.map("map").setView(templeCoords, 15);

var normalMap = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Tiles &copy; Esri"
}).addTo(map);

var ringConfig = {
    masi: {
        title: "Masi Streets",
        description: "The main sacred loop closest to the temple core.",
        color: "#f4b400",
        streets: {
            north: {
                key: "north",
                label: "North Masi Street",
                coords: [9.92307, 78.11903],
                description: "North Masi Street is a busy market-facing edge with vendors, festival movement, and strong visual links to temple activity.",
                history: "Historically, North Masi Street became a trading and gathering corridor supporting pilgrims, flower sellers, and local commerce around the temple."
            },
            south: {
                key: "south",
                label: "South Masi Street",
                coords: [9.9152634, 78.1194355],
                description: "South Masi Street forms an active southern edge with neighborhood access, shops, and daily temple visitors.",
                history: "South Masi Street grew with urban expansion and became an important connection between sacred routes and everyday residential movement."
            },
            east: {
                key: "east",
                label: "East Masi Street",
                coords: [9.92005, 78.12334],
                description: "East Masi Street carries a strong ceremonial character and frames eastern entry movement around the temple.",
                history: "The eastern side has long been associated with processional paths and ritual circulation tied to temple-centered urban planning."
            },
            west: {
                key: "west",
                label: "West Masi Street",
                coords: [9.91603, 78.11572],
                description: "West Masi Street is a commercial edge with dense street activity, shop fronts, and access toward the temple precinct.",
                history: "West Masi Street historically supported traders and pilgrims, becoming one of the most active economic streets near the temple."
            }
        }
    },
    avani: {
        title: "Avani Streets",
        description: "The next ring around the temple, carrying wider local movement.",
        color: "#1e88e5",
        streets: {
            north: {
                key: "northAvani",
                label: "North Avani Moola Street",
                coords: [9.92185, 78.11937],
                description: "North Avani Street extends the temple grid outward with broader movement and local market activity.",
                history: "Avani Streets developed as the city expanded around the temple, linking sacred movement with neighborhood commerce."
            },
            south: {
                key: "southAvani",
                label: "South Avani Moola Street",
                coords: [9.91698, 78.12013],
                description: "South Avani Street supports southern circulation and connects temple travel with everyday street life.",
                history: "The southern Avani segment carried mixed residential and market traffic as the temple city grew outward."
            },
            east: {
                key: "eastAvani",
                label: "East Avani Moola Street",
                coords: [9.92088, 78.1215],
                description: "East Avani Street acts as a cultural and ceremonial edge east of the inner ring.",
                history: "East Avani Street reflects the expansion of temple-linked routes toward more active civic and trading zones."
            },
            west: {
                key: "westAvani",
                label: "West Avani Moola Street",
                coords: [9.91882, 78.11711],
                description: "West Avani Street balances wider access routes with shops and daily city movement.",
                history: "The western Avani stretch supported expansion from the temple core into a more connected street network."
            }
        }
    },
    veli: {
        title: "Veli Streets",
        description: "The broader outer ring linked with city-facing access routes.",
        color: "#43a047",
        streets: {
            north: {
                key: "northVeli",
                label: "North Veli Street",
                coords: [9.92501, 78.12009],
                description: "North Veli Street belongs to the broader outer ring and carries stronger city-facing access.",
                history: "Veli Streets mark the larger urban boundary around the temple-centered core, reflecting long-term outward city growth."
            },
            south: {
                key: "southVeli",
                label: "South Veli Street",
                coords: [9.9112113, 78.1194358],
                description: "South Veli Street supports wider southern movement and acts as a major outer circulation edge.",
                history: "The southern Veli stretch became important as Madurai expanded beyond the inner sacred street rings."
            },
            east: {
                key: "eastVeli",
                label: "East Veli Street",
                coords: [9.9227316, 78.1247697],
                description: "East Veli Street links the temple zone to wider eastern access routes and urban activity.",
                history: "East Veli Street reflects the relationship between the temple core and the broader civic structure of the city."
            },
            west: {
                key: "westVeli",
                label: "West Veli Street",
                coords: [9.919246, 78.1115699],
                description: "West Veli Street is a wider outer edge with stronger transport and commercial movement.",
                history: "The western Veli side served as part of the growing outer circulation network around temple-centered Madurai."
            }
        }
    },
    chithirai: {
        title: "Chithirai Streets",
        description: "A historic processional ring with cultural and ceremonial significance.",
        color: "#8e24aa",
        streets: {
            north: {
                key: "northChithirai",
                label: "North Chitrai Street",
                coords: [9.9206416, 78.118915],
                description: "North Chithirai Street carries the historic character of festival-linked movement north of the temple.",
                history: "Chithirai Streets are closely tied to ceremonial memory and public processions associated with the temple city."
            },
            south: {
                key: "southChithirai",
                label: "South Chitrai Street",
                coords: [9.9182157, 78.1192302],
                description: "South Chithirai Street blends neighborhood activity with a strong ceremonial identity.",
                history: "The southern Chithirai segment preserved processional importance while adapting to modern everyday use."
            },
            east: {
                key: "eastChithirai",
                label: "East Chitrai Street",
                coords: [9.92103, 78.12104],
                description: "East Chithirai Street presents a ritual-facing eastern edge with strong visual and cultural significance.",
                history: "The eastern Chithirai side remained tied to ceremonial routes and the symbolic structure of the temple city."
            },
            west: {
                key: "westChithirai",
                label: "West Chitrai Street",
                coords: [9.9176337, 78.1187363],
                description: "West Chithirai Street is a layered historic edge where street life and festival identity overlap.",
                history: "The western Chithirai stretch preserved processional relevance while serving active local commerce."
            }
        }
    }
};

var historyData = [
    {
        title: "Meenakshi Temple",
        tag: "Temple Core",
        description: "Madurai Meenakshi Amman Temple stands at the center of the city's sacred layout, with the surrounding street rings shaping movement, worship, trade, and festival traditions."
    },
    {
        title: "Masi Streets",
        tag: "Inner Ring",
        description: "The Masi Streets form the closest active loop around the temple and are deeply tied to ritual circulation, market life, and daily access."
    },
    {
        title: "Avani Streets",
        tag: "Second Ring",
        description: "The Avani Streets extend the temple-centered layout outward and connect the inner sacred zone with local neighborhoods and commercial activity."
    },
    {
        title: "Veli Streets",
        tag: "Outer Ring",
        description: "The Veli Streets mark a broader urban edge and reflect the relationship between temple space and larger city movement."
    },
    {
        title: "Chithirai Streets",
        tag: "Historic Ring",
        description: "The Chithirai Streets are associated with festival memory and ceremonial routes, reinforcing the cultural identity of the temple city."
    }
];

L.marker(templeCoords).addTo(map).bindPopup("Madurai Meenakshi Amman Temple").openPopup();

Object.keys(ringConfig).forEach(function(ringKey) {
    var ring = ringConfig[ringKey];

    Object.keys(ring.streets).forEach(function(direction) {
        var street = ring.streets[direction];

        street.ring = ring.title;

        street.marker = L.marker(street.coords).addTo(map).bindPopup(
            '<div class="popup-card">' +
                '<h3>' + street.label + '</h3>' +
                '<p>' + street.description + '</p>' +
            '</div>'
        );

        street.marker.on("click", function() {
            updateDetailCard(street);
        });

        street.marker.on("mouseover", function() {
            updateDetailCard(street);
        });
    });
});

function getLoopCoords(ringKey) {
    var ring = ringConfig[ringKey];

    return [
        ring.streets.west.coords,
        ring.streets.north.coords,
        ring.streets.east.coords,
        ring.streets.south.coords,
        ring.streets.west.coords
    ];
}

function clearLoops() {
    if (activeLoop) {
        map.removeLayer(activeLoop);
        activeLoop = null;
    }

    if (allLoopsLayer) {
        map.removeLayer(allLoopsLayer);
        allLoopsLayer = null;
    }
}

function showActiveLoop() {
    clearLoops();

    var ring = ringConfig[activeRing];
    activeLoop = L.polyline(getLoopCoords(activeRing), {
        color: ring.color,
        weight: 5,
        opacity: 0.9
    }).addTo(map);

    map.fitBounds(activeLoop.getBounds(), {
        padding: [30, 30]
    });
}

function showAllLoops() {
    clearLoops();

    var layers = Object.keys(ringConfig).map(function(ringKey) {
        var ring = ringConfig[ringKey];

        return L.polyline(getLoopCoords(ringKey), {
            color: ring.color,
            weight: 4,
            opacity: 0.88
        });
    });

    allLoopsLayer = L.featureGroup(layers).addTo(map);
    map.fitBounds(allLoopsLayer.getBounds(), {
        padding: [30, 30]
    });
}

function locateTemple() {
    clearLoops();
    map.flyTo(templeCoords, 16, {
        animate: true,
        duration: 1.4
    });
}

function locateUser() {
    navigator.geolocation.getCurrentPosition(function(pos) {
        var userLatLng = [pos.coords.latitude, pos.coords.longitude];

        if (userMarker) {
            map.removeLayer(userMarker);
        }

        userMarker = L.circleMarker(userLatLng, {
            radius: 8,
            color: "#ffffff",
            weight: 2,
            fillColor: "#ca7a2f",
            fillOpacity: 0.95
        }).addTo(map).bindPopup("You are here");

        map.flyTo(userLatLng, 17, {
            animate: true,
            duration: 1.4
        });
    });
}

function renderStreetCard(elementId, direction) {
    var street = ringConfig[activeRing].streets[direction];
    var element = document.getElementById(elementId);

    if (!element) {
        return;
    }

    element.innerHTML =
        "<strong>" + direction.charAt(0).toUpperCase() + direction.slice(1) + "</strong>" +
        "<span>" + street.label + "</span>" +
        "<span>" + ringConfig[activeRing].title + "</span>";

    element.onmouseenter = function() {
        updateDetailCard(street);
    };

    element.onclick = function() {
        clearLoops();
        updateDetailCard(street);
        map.flyTo(street.coords, 17, {
            animate: true,
            duration: 1.2
        });
        if (street.marker) {
            street.marker.openPopup();
        }
    };
}

function renderStreetLayout() {
    var ring = ringConfig[activeRing];

    document.getElementById("activeRingTitle").textContent = ring.title;
    document.getElementById("activeRingDescription").textContent = ring.description;

    renderStreetCard("streetNorth", "north");
    renderStreetCard("streetSouth", "south");
    renderStreetCard("streetEast", "east");
    renderStreetCard("streetWest", "west");

    document.querySelectorAll(".ring-tab").forEach(function(button) {
        button.classList.toggle("active", button.dataset.ring === activeRing);
    });
}

function renderHistory() {
    var container = document.getElementById("historyGrid");

    if (!container) {
        return;
    }

    container.innerHTML = historyData.map(function(item) {
        return (
            '<article class="history-card">' +
                '<div class="history-card-body">' +
                    '<span class="history-tag">' + item.tag + "</span>" +
                    "<h3>" + item.title + "</h3>" +
                    "<p>" + item.description + "</p>" +
                "</div>" +
            "</article>"
        );
    }).join("");
}

function updateDetailCard(street) {
    var detailCard = document.getElementById("detailCard");
    var side = street.label.split(" ")[0];
    var layoutText = street.ring + " on the " + side + " side of the temple.";

    if (!detailCard || !street) {
        return;
    }

    detailCard.innerHTML =
        '<div class="detail-card-body">' +
            '<div class="detail-header">' +
                '<div class="detail-topline">' +
                    '<span class="detail-meta">' + street.ring + '</span>' +
                    '<span class="detail-layout-chip">' + side + ' side layout</span>' +
                '</div>' +
                '<h3>' + street.label + '</h3>' +
            '</div>' +
            '<p class="detail-lead">' + street.description + '</p>' +
            '<div class="detail-divider"></div>' +
            '<div class="detail-layout-block">' +
                '<span class="detail-label">Street Layout</span>' +
                '<p class="detail-layout-text">' + layoutText + '</p>' +
            '</div>' +
        '</div>';
}

function setActiveRing(ringKey) {
    if (!ringConfig[ringKey]) {
        return;
    }

    activeRing = ringKey;
    renderStreetLayout();
    showActiveLoop();
    updateDetailCard(ringConfig[activeRing].streets.north);
}

renderStreetLayout();
renderHistory();
showAllLoops();
updateDetailCard(ringConfig[activeRing].streets.north);
