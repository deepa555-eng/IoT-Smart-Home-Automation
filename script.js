
// Store the status of each device
let devices = {
    living: false,
    bedroom: false,
    kitchen: false
};

// Function to turn devices ON and OFF
function toggleDevice(device) {

    // Change device status
    devices[device] = !devices[device];

    // Get HTML elements
    const status = document.getElementById(device + "-status");
    const button = document.getElementById(device + "-button");

    // Update status and button
    if (devices[device]) {

        status.textContent = "ON";
        status.style.color = "#16a34a";

        button.textContent = "Turn OFF";
        button.classList.add("on");

    } else {

        status.textContent = "OFF";
        status.style.color = "#dc2626";

        button.textContent = "Turn ON";
        button.classList.remove("on");
    }

    // Count active devices
    let activeCount = Object.values(devices)
        .filter(value => value).length;

    document.getElementById("active-count").textContent =
        "Active Devices: " + activeCount;
}
