// Supplier Dashboard

document.addEventListener("DOMContentLoaded", () => {

    // Dashboard Summary
    document.getElementById("totalProducts").textContent = "0";
    document.getElementById("pendingOrders").textContent = "0";
    document.getElementById("lowStock").textContent = "0";
    document.getElementById("totalSales").textContent = "0";

    // Welcome Notification
    const notificationList = document.getElementById("notificationList");

    if (notificationList) {

        notificationList.innerHTML = `
            <li>Welcome to SRIMS.</li>
            <li>No new notifications.</li>
        `;

    }

});