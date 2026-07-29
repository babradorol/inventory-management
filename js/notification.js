// Clear Notifications
function clearNotifications() {

    const list = document.getElementById("notificationList");

    list.innerHTML = "<li>No notifications available.</li>";

    alert("Notifications cleared.");

}

// Add Notification
function addNotification(message) {

    const list = document.getElementById("notificationList");

    if (list.innerHTML.includes("No notifications")) {

        list.innerHTML = "";

    }

    const item = document.createElement("li");

    item.textContent = message;

    list.prepend(item);

}

// Sample Notifications
window.onload = function () {

    addNotification("Welcome to SRIMS.");
    addNotification("You have a new order.");
    addNotification("Some products are running low.");

};