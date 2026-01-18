function showFields() {
    const method = document.querySelector('input[name="pay"]:checked').value;

    document.getElementById("cardFields").style.display =
        method === "Card" ? "block" : "none";

    document.getElementById("addressField").style.display =
        method === "COD" ? "block" : "none";
}

function makePayment() {
    const username = document.getElementById("username").value.trim();
    const contact = document.getElementById("contact").value.trim();

    if (!username || !contact) {
        alert("Please enter name and contact number");
        return;
    }

    const paymentMethod = document.querySelector('input[name="pay"]:checked');
    if (!paymentMethod) {
        alert("Please select payment method");
        return;
    }

    const method = paymentMethod.value;
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const total = localStorage.getItem("total") || 0;

    let orderText = `🐾 Lucy Online Pet Store - Order History
----------------------------------
Customer Name: ${username}
Contact: ${contact}
Payment Method: ${method}

Items:
`;

    cart.forEach((item, i) => {
        orderText += `${i + 1}. ${item.name} - ₹${item.price}\n`;
    });

    orderText += `
Total Amount: ₹${total}
Date: ${new Date().toLocaleString()}
----------------------------------
Payment Status: SUCCESS
`;

    const blob = new Blob([orderText], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Lucy_Order.txt";
    link.click();

    document.getElementById("payStatus").innerText =
        "✅ Payment Successful! Please give your feedback below.";

    document.getElementById("feedbackSection").style.display = "block";
}

/* ✅ FEEDBACK FUNCTION (GLOBAL) */
function submitFeedback() {
    const name = document.getElementById("fbName").value.trim();
    const email = document.getElementById("fbEmail").value.trim();
    const mobile = document.getElementById("fbMobile").value.trim();
    const message = document.getElementById("fbMessage").value.trim();
// Email validation
if (!name || !email || !mobile || !message) {
        alert("Please fill all feedback fields");
        return;
    }


    
    let feedbackText = `🐾 Lucy Pet Store - Customer Feedback
----------------------------------
Name: ${name}
Email: ${email}
Mobile: ${mobile}

Feedback:
${message}

Date: ${new Date().toLocaleString()}
----------------------------------
`;

    const blob = new Blob([feedbackText], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Lucy_Feedback.txt";
    link.click();

    alert("Thank you for your feedback!");

    window.location.href = "index.html";
}
