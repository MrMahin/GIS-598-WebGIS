console.log("app.js loaded");

const WMS = "https://instrumentation-jaguar-bubble-replication.trycloudflare.com/geoserver/asu_webgis/wms";
let stack = "asu_webgis:shade_finder";

async function getWMSCapabilities() {
    console.log("Starting WMS request...");

    const url = `${WMS}?service=WMS&version=1.1.1&request=GetCapabilities`;

    const response = await fetch(url);
    const text = await response.text();

    const xml = new DOMParser().parseFromString(text, "text/xml");

    const names = [...xml.querySelectorAll("Layer > Name")]
        .map(n => n.textContent);

    console.log("WMS Layers:", names);
}

getWMSCapabilities();

const map = L.map("map").setView([33.4242, -111.9281], 13);

const wmsLayer = L.tileLayer.wms(WMS, {
    layers: stack,
    styles: "",
    format: "image/png",
    transparent: true,
    version: "1.1.1"
});

wmsLayer.addTo(map);

map.on("click", async (e) => {
    const bounds = map.getBounds().toBBoxString();
    const size = map.getSize();
    const point = e.containerPoint;

    const url =
        `${WMS}?service=WMS&version=1.1.1&request=GetFeatureInfo` +
        `&layers=${encodeURIComponent(stack)}` +
        `&query_layers=${encodeURIComponent(stack)}` +
        `&srs=EPSG:4326` +
        `&bbox=${bounds}` +
        `&width=${size.x}&height=${size.y}` +
        `&x=${Math.round(point.x)}&y=${Math.round(point.y)}` +
        `&info_format=application/json` +
        `&feature_count=5&buffer=10`;

    const data = await fetch(url).then(r => r.json());

    let html = "";

    data.features.slice().reverse().forEach(feature => {
        html += `<table border="1" style="margin-bottom:8px;">`;

        for (const [key, value] of Object.entries(feature.properties)) {
            html += `<tr><td><b>${key}</b></td><td>${value ?? ""}</td></tr>`;
        }

        html += "</table>";
    });

    if (!html) html = "No features found.";

    L.popup()
        .setLatLng(e.latlng)
        .setContent(html)
        .openOn(map);
});

async function describeLayer() {
    const url =
        `${WMS}?service=WMS&version=1.1.1&request=DescribeLayer` +
        `&layers=${encodeURIComponent(stack)}`;

    const text = await fetch(url).then(r => r.text());
    const xml = new DOMParser().parseFromString(text, "text/xml");

    xml.querySelectorAll("LayerDescription").forEach(layer => {
        const query = layer.querySelector("Query");

        console.log(
            "DescribeLayer:",
            layer.getAttribute("name"),
            layer.getAttribute("owsType"),
            query?.getAttribute("typeName"),
            layer.getAttribute("owsURL")
        );
    });
}

describeLayer();

const legend = L.control({ position: "bottomright" });

legend.onAdd = function () {
    const div = L.DomUtil.create("div");
    div.style.background = "white";
    div.style.padding = "8px";

    const img = document.createElement("img");
    img.src =
        `${WMS}?service=WMS&version=1.1.1&request=GetLegendGraphic` +
        `&format=image/png&layer=${encodeURIComponent(stack)}`;

    div.appendChild(img);
    return div;
};

legend.addTo(map);

const WFS = "https://instrumentation-jaguar-bubble-replication.trycloudflare.com/geoserver/asu_webgis/wfs";

async function getWFSCapabilities() {
    const url = `${WFS}?service=WFS&version=2.0.0&request=GetCapabilities`;

    const text = await fetch(url).then(r => r.text());
    const xml = new DOMParser().parseFromString(text, "text/xml");

    const featureTypes = xml.getElementsByTagNameNS("*", "FeatureType");

    for (const ft of featureTypes) {
        const name = ft.getElementsByTagNameNS("*", "Name")[0]?.textContent;
        const crs = ft.getElementsByTagNameNS("*", "DefaultCRS")[0]?.textContent;

        console.log("WFS FeatureType:", name, crs);
    }

    const operations = xml.getElementsByTagNameNS("*", "Operation");

    console.log(
        "WFS Operations:",
        [...operations].map(op => op.getAttribute("name"))
    );
}

getWFSCapabilities();

async function describeFeatureType() {
    const url =
        `${WFS}?service=WFS&version=2.0.0&request=DescribeFeatureType` +
        `&typeNames=asu_webgis:cooling_centers`;

    const text = await fetch(url).then(r => r.text());
    const xml = new DOMParser().parseFromString(text, "text/xml");

    const elements = xml.getElementsByTagNameNS("*", "element");

    for (const el of elements) {
        const name = el.getAttribute("name");
        const type = el.getAttribute("type");
        const required =
            el.getAttribute("nillable") === "false" ? "required" : "optional";

        console.log("Field:", name, type, required);
    }
}

describeFeatureType();

async function getCoolingCenters() {
    const cql = "kind = 'Cooling Center'";

    const url =
        `${WFS}?service=WFS&version=2.0.0&request=GetFeature` +
        `&typeNames=asu_webgis:cooling_centers` +
        `&outputFormat=application/json` +
        `&srsName=EPSG:4326` +
        `&cql_filter=${encodeURIComponent(cql)}`;

    const data = await fetch(url).then(r => r.json());

    console.log("Cooling centers matched:", data.numberMatched);

    L.geoJSON(data, {
        pointToLayer: (feature, latlng) =>
            L.circleMarker(latlng, {
                radius: 7
            }),

        onEachFeature: (feature, layer) => {
            layer.bindPopup(
                `<b>${feature.properties.name ?? "Cooling Center"}</b><br>` +
                `${feature.properties.city ?? ""}`
            );
        }
    }).addTo(map);

    // Show only cities + rail lines underneath
    wmsLayer.setParams({
        layers: "asu_webgis:cities,asu_webgis:rail_lines"
    });

    wmsLayer.setOpacity(0.5);
}

getCoolingCenters();

async function transaction(xml, user, pass) {
    const headers = {
        "Content-Type": "text/xml"
    };

    if (user) {
        headers["Authorization"] = "Basic " + btoa(user + ":" + pass);
    }

    const response = await fetch(WFS, {
        method: "POST",
        headers,
        body: xml
    });

    const text = await response.text();
    console.log("WFS-T response:", text);
}

const insertXML = `
<wfs:Transaction service="WFS" version="1.1.0"
    xmlns:wfs="http://www.opengis.net/wfs"
    xmlns:gml="http://www.opengis.net/gml"
    xmlns:ogc="http://www.opengis.net/ogc"
    xmlns:asu_webgis="http://sgsup.asu.edu/webgis">

    <wfs:Insert>
        <asu_webgis:cooling_centers>
            <asu_webgis:name>CW06 Test Cooling Center</asu_webgis:name>
            <asu_webgis:kind>Cooling Center</asu_webgis:kind>
            <asu_webgis:geom>
                <gml:Point srsName="EPSG:4326">
                    <gml:pos>-111.943 33.425</gml:pos>
                </gml:Point>
            </asu_webgis:geom>
        </asu_webgis:cooling_centers>
    </wfs:Insert>
</wfs:Transaction>
`;

//const geoServerPassword = prompt("GeoServer password:");

//transaction(insertXML, "admin", geoServerPassword);

document.getElementById("dl").addEventListener("click", async () => {
    const cql = "kind = 'Cooling Center'";

    const url =
        `${WFS}?service=WFS&version=2.0.0&request=GetFeature` +
        `&typeNames=asu_webgis:cooling_centers` +
        `&outputFormat=SHAPE-ZIP` +
        `&format_options=filename:cooling_centers.zip` +
        `&cql_filter=${encodeURIComponent(cql)}`;

    const response = await fetch(url);
    const blob = await response.blob();

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "cooling_centers.zip";
    a.click();

    URL.revokeObjectURL(a.href);
});

const WCS = "https://instrumentation-jaguar-bubble-replication.trycloudflare.com/geoserver/asu_webgis/wcs";
const COV = "asu_webgis__phoenix_metro_dem_3dep_30m";

async function getWCSInfo() {
    // GetCapabilities
    let url =
        `${WCS}?service=WCS&version=2.0.1&request=GetCapabilities`;

    let text = await fetch(url).then(r => r.text());
    let xml = new DOMParser().parseFromString(text, "text/xml");

    console.log(
        "WCS Coverage IDs:",
        [...xml.getElementsByTagNameNS("*", "CoverageId")]
            .map(x => x.textContent)
    );

    console.log(
        "WCS Formats:",
        [...xml.getElementsByTagNameNS("*", "formatSupported")]
            .map(x => x.textContent)
    );

    // DescribeCoverage
    url =
        `${WCS}?service=WCS&version=2.0.1&request=DescribeCoverage` +
        `&coverageId=${COV}`;

    text = await fetch(url).then(r => r.text());
    xml = new DOMParser().parseFromString(text, "text/xml");

    const envelope = xml.getElementsByTagNameNS("*", "Envelope")[0];

    console.log("WCS CRS:", envelope?.getAttribute("srsName"));
    console.log("WCS axes:", envelope?.getAttribute("axisLabels"));
    console.log("Lower:", xml.getElementsByTagNameNS("*", "lowerCorner")[0]?.textContent);
    console.log("Upper:", xml.getElementsByTagNameNS("*", "upperCorner")[0]?.textContent);
    console.log("Grid high:", xml.getElementsByTagNameNS("*", "high")[0]?.textContent);
    console.log("Field:", xml.getElementsByTagNameNS("*", "field")[0]?.getAttribute("name"));
    console.log("Nil:", xml.getElementsByTagNameNS("*", "nilValue")[0]?.textContent);
}

getWCSInfo();

document.getElementById("dem").addEventListener("click", () => {
    const bounds = map.getBounds();

    const sw = L.CRS.EPSG3857.project(bounds.getSouthWest());
    const ne = L.CRS.EPSG3857.project(bounds.getNorthEast());

    const url =
        `${WCS}?service=WCS&version=2.0.1&request=GetCoverage` +
        `&coverageId=${COV}` +
        `&subset=X(${sw.x.toFixed(2)},${ne.x.toFixed(2)})` +
        `&subset=Y(${sw.y.toFixed(2)},${ne.y.toFixed(2)})` +
        `&scaleFactor=0.25` +
        `&format=image/tiff`;

    console.log("GetCoverage:", url);

    window.location.href = url;
});