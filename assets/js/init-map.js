let map, heatmap;

function irParaPlanilha() {
    window.location.href = "https://docs.google.com/spreadsheets/d/198M8cEPLwhpF0PVG8seDIpU5hbw4nOn1V_uaK5wGcDs/edit#gid=40350843";
}

function initMap() {
    map = new google.maps.Map(document.getElementById("map"), {
        zoom: 13,
        center: new google.maps.LatLng(37.751266, -122.403355),
        mapTypeId: "roadmap",
    });

    // Fetch default points from CSV file
    fetch('/assets/data/default_points.csv')
        .then(response => response.text())
        .then(texto => {
            readFileWaypoint(texto);
        })
        .catch(error => console.error('Error loading default points:', error));

    document
        .getElementById("toggle-heatmap")
        .addEventListener("click", toggleHeatmap);
    document
        .getElementById("change-gradient")
        .addEventListener("click", changeGradient);
    document
        .getElementById("change-opacity")
        .addEventListener("click", changeOpacity);
    document
        .getElementById("change-radius")
        .addEventListener("click", changeRadius);
}

function toggleHeatmap() {
    heatmap.setMap(heatmap.getMap() ? null : map);
}

function changeGradient() {
    const gradient = [
        "rgba(0, 0, 159, 0)",
        "rgba(0, 0, 127, 1)",
        "rgba(63, 0, 91, 1)",
        "rgba(127, 0, 63, 1)",
        "rgba(191, 0, 31, 1)",
        "rgba(255, 0, 0, 1)",
    ];

    heatmap.set("gradient", heatmap.get("gradient") ? null : gradient);
}

function changeRadius() {
    heatmap.set("radius", heatmap.get("radius") ? null : 5);
}

function changeOpacity() {
    heatmap.set("opacity", 1);
}

window.initMap = initMap;
