const map = L.map('map').setView([33.4484, -112.0740], 11); 

const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

L.marker ([33.4242, -111.9281]).addTo(map).bindPopup("ASU Tempe Campus").openPopup();
L.circle([33.4242, -111.9281], {
    color: 'red',
    fillColor: '#f03',
    radius: 400
}).addTo(map);
L.polyline([[33.42, -111.94], [33.43, -111.92]], { weight: 4 }).addTo(map);
L.polygon([[33.40, -111.95], [33.40, -111.90], [33.44, -111.90]], { fillOpacity: 0.2 }).addTo(map);

const locateButton = document.querySelector('#locate');   
locateButton.addEventListener('click', function () { 
    map.locate({ setView: true, maxZoom: 16 });
}); 
map.on('locationerror', function (e) { 
    console.log(e.message);
}); 

map.on("click", e => console.log(e.latlng.lat.toFixed(5), e.latlng.lng.toFixed(5)));
map.on("moveend", () => {console.log("Zoom", map.getZoom());});  
// Have to make changes

const sites = L.geoJSON(null);
const cities = L.geoJSON(null, {
    style: { color: "#555", weight: 1, fillOpacity: 0.15 }
});
const layers = { cities, centers: sites};
for (const box of document.querySelectorAll("[data-layer]")) {
    box.addEventListener("change", () => {
        const layer = layers[box.dataset.layer];
        if (box.checked) {
            layer.addTo(map); } else {map.removeLayer(layer);
        }
    });
}
async function start() {
    const data = await(await fetch("cooling_centers.geojson")).json();
    sites.addData(data);
    sites.addTo(map);
    const cityData = await(await fetch("cities.geojson")).json();
    cities.addData(cityData);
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

const countControl = new CountControl({ position: 'bottomleft' })
    .addTo(map);

function countInView() {
    const bounds = map.getBounds();
    let n = 0;
    sites.eachLayer(layers => {
        if (bounds.contains(layers.getLatLng())) {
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

const waterIcon = L.icon({
    iconUrl: 'water.png',
    iconSize: [30, 40],
    iconAnchor: [15, 40],
    popupAnchor: [0, -40]
}); 
const plainStyle = { radius: 6, color: "white", weight: 1, fillColor: "#2166ac", fillOpacity: 0.9};
function siteLayer(kind) {
    return L.geoJSON(null, {
        filter: f => f.properties.type === kind,
        pointToLayer: (f, latlng) => kind === "hydration" ? L.marker(latlng, {icon: waterIcon}) : L.circleMarker(latlng, plainStyle),
    });
}


