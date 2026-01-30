// Consignment Database
const trackingDB = {
    "IT-774B": {
        status: "IN AIRSPACE",
        location: "USA ➔ ITALY",
        details: "Flight 774-B. ETA Milan-Malpensa. Deliverable today before 8PM GMT if clearance payment remaining $20 is met.",
        color: "#00ff41"
    },
    "DE-901G": {
        status: "DELIVERED",
        location: "Berlin, DE",
        details: "Asset secured at Berlin Central Distribution Hub.",
        color: "#fff"
    }
};

function track() {
    const id = document.getElementById("trackingInput").value.trim().toUpperCase();
    const result = document.getElementById("trackResult");

    if (trackingDB[id]) {
        const data = trackingDB[id];
        result.innerHTML = `
            <div style="margin-top:20px; padding:20px; background:#000; border: 1px solid #333; border-left: 4px solid ${data.color}">
                <div style="font-size:0.6rem; color:#666">CONSIGNMENT STATUS</div>
                <div style="color:${data.color}; font-weight:bold; font-size:1.2rem">${data.status}</div>
                <div style="margin-top:10px">${data.location}</div>
                <div style="font-size:0.8rem; color:#888; margin-top:5px">${data.details}</div>
            </div>
        `;
    } else {
        result.innerHTML = "<p style='color:red; margin-top:20px; font-size:0.8rem;'>ERR: SHIPMENT ID NOT FOUND</p>";
    }
}

// LOGISTICS FEED
const feed = [
    "✈️ AIR ALERT: Flight 774-B (USA ➔ ITALY) - Entering European airspace soon",
    "🚢 MARITIME: Vessel 'Starman' docking at Port of Naples in 4h",
    "✅ DISPATCH: 12 Units cleared customs at Milan MXP",
    "🚛 TRANSIT: Cross-border transport active: Brenner Pass route"
];

let feedIdx = 0;
function updateFeed() {
    const ticker = document.getElementById("tickerText");
    ticker.style.opacity = 0;
    setTimeout(() => {
        ticker.textContent = feed[feedIdx];
        ticker.style.opacity = 1;
        feedIdx = (feedIdx + 1) % feed.length;
    }, 500);
}

setInterval(updateFeed, 5000);
updateFeed();