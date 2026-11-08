const map = L.map('map').setView([33.4484, -112.0740], 11); 

const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

L.marker ([33.4242, -111.9281]).addTo(map).bindPopup("ASU Tempe Campus").openPopup();
L.circle([33.4242, -111.9281], {
    color: 'red',
    fillColor: '#f1a340',
    radius: 400
}).addTo(map);
L.polyline([[33.42, -111.94], [33.43, -111.92]], { weight: 4 }).addTo(map);
L.polygon([[33.40, -111.95], [33.40, -111.90], [33.44, -111.90]], { fillOpacity: 0.2 }).addTo(map);

const locateButton = document.querySelector('#locate');   
locateButton.addEventListener('click', function () { 
    map.locate({ setView: true, maxZoom: 14 });
}); 
map.on("locationfound", function (e){
    L.circle(e.latlng, { radius: e.accuracy / 2 }).addTo(map);
});
map.on('locationerror', function (e) { 
    console.log(e.message);
}); 

map.on("click", e => console.log(e.latlng.lat.toFixed(5), e.latlng.lng.toFixed(5)));
map.on("moveend", () => console.log("Zoom", map.getZoom()));  

// Load and display interactive map layers for cooling centers, hydration stations, and cities.
const cities = L.geoJSON(null, {
    style: cityStyle,
    onEachFeature: (feature, layer) => 
        layer.bindPopup(`${feature.properties.name}: ${feature.properties.pop_2020 ?? "population not reported"}`)
});

const waterIcon = L.icon({
    iconUrl: 'water.png',
    iconSize: [30, 40],
    iconAnchor: [15, 40],
    popupAnchor: [0, -40]
}); 

const waterIconBig = L.icon({
    iconUrl: 'img/water.png',
    iconSize: [42, 56],
    iconAnchor: [21, 56],
    popupAnchor: [0, -56]});

const plainStyle = { radius: 6, color: "white", weight: 1, fillColor: "#2166ac", fillOpacity: 0.9};

const centers = siteLayer("Cooling Center");
const hydration = siteLayer("Hydration Station");

const clustered = L.markerClusterGroup();

const layers = {
    cities,
    centers,
    hydration: clustered
};
for (const box of document.querySelectorAll("[data-layer]")) {
    box.addEventListener("change", () => {
        const layer = layers[box.dataset.layer];
        if (box.checked) {
            layer.addTo(map);
        } else {
            map.removeLayer(layer);
        }
    });
}
async function start() {
    const data = await(await fetch("cooling_centers.geojson")).json();
    centers.addData(data);
    hydration.addData(data);
    clustered.addLayer(hydration);
    centers.addTo(map);
    const cityData = await (await fetch("cities.geojson")).json();

    console.log("Cities loaded:", cityData.features.length);

    cities.addData(cityData);
    cities.addTo(map);
    countInView();
}
start();

const CountControl = L.Control.extend({
    onAdd: function () {
        this.box = L.DomUtil.create('div', 'count-box');
        this.box.textContent = "...";
        return this.box;
    },
    update: function (n) {
        this.box.textContent = `${n} sites in view`;

    }
});

function getColor(pop) {
    if (pop == null) return "#cccccc";
    if (pop > 500000) return "#b30000";
    if (pop > 100000) return "#fc8d59";
    if (pop > 50000) return "#fdcc8a";
    return "#fef0d9";
}

function cityStyle(f) {
    return { fillColor: getColor(f.properties.pop_2020), color: "#555", weight: 1, fillOpacity: 0.6 };
}

const Legend = L.Control.extend({
    onAdd: function () {
        const div = L.DomUtil.create("div", "legend");

        div.innerHTML =
            '<i style="background:#b30000"></i> over 500,000<br>' +
            '<i style="background:#fc8d59"></i> 100,000 to 500,000<br>' +
            '<i style="background:#fdcc8a"></i> 50,000 to 100,000<br>' +
            '<i style="background:#fef0d9"></i> under 50,000<br>' +
            '<i style="background:#cccccc"></i> no data';

        return div;
    }
});

new Legend({ position: "bottomright" }).addTo(map);

const countControl = new CountControl({ position: 'bottomleft' })
    .addTo(map);

function countInView() {
    const bounds = map.getBounds();
    let n = 0;

    centers.eachLayer(layer => {
        if (bounds.contains(layer.getLatLng())) {
            n++;
        }
    });

    hydration.eachLayer(layer => {
        if (bounds.contains(layer.getLatLng())) {
            n++;
        }
    });

    countControl.update(n);
}

map.on("moveend", countInView);

const usgs = L.tileLayer.wms("https://basemap.nationalmap.gov/arcgis/services/" + "USGSImageOnly/MapServer/WMSServer", {
    layers: "0",
    format: "image/png",
    transparent: true,
    attribution: "USGS The National Map"
});

const basemaps = {
    "OpenStreetMap": osm,
    "USGS Topo": usgs
};
L.control.layers(basemaps,null, {position: 'topleft'}).addTo(map);



function siteLayer(kind) {
    return L.geoJSON(null, {
        filter: f => f.properties.kind === kind,
        pointToLayer: (f, latlng) => kind === "Hydration Station" ? L.marker(latlng, {icon: waterIcon}) : L.circleMarker(latlng, plainStyle),
        onEachFeature: (feature, layer) => {
            const p = feature.properties;
            layer.bindPopup(`${p.name}<br>${p.city}<br>` + `Wheelchair: ${p.wheelchair ?? "not reported"}`);
        layer.on("click", e => {
            if (current) highlight(current, false);
            current = layer; highlight(layer, true);
            document.querySelector("#selected").textContent = `${p.name} (${p.kind}, ${p.city})`;
            L.DomEvent.stopPropagation(e);
        });
        }
    });
}


const selectedStyle = { radius: 9, color: "#8C1D40", weight: 3, fillColor: "#FFC627", fillOpacity: 1 };


let current = null;

function highlight(layer, on) {
    if  (layer.setStyle) layer.setStyle(on ? selectedStyle : plainStyle);
    else layer.setIcon(on ? waterIconBig : waterIcon);
}

map.on("click", () => { 
    if (current) highlight(current, false);
    current = null;
    document.querySelector("#selected").textContent = "Click a site.";
}); 



