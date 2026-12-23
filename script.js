// JavaScript Assignment #6 – Switch Statement (Using prompt & alert)

// ==========================================
// Step 2: Employee Role Access System
// ==========================================
let role = prompt("Enter your role (admin / manager / developer / intern)");

switch (role ? role.toLowerCase().trim() : "") {
  case "admin":
    alert("Full system access");
    break;
  case "manager":
    alert("Team management access");
    break;
  case "developer":
    alert("Code access");
    break;
  case "intern":
    alert("Limited access");
    break;
  default:
    alert("Invalid input. Please try again.");
}

// ==========================================
// Step 3: Online Payment Method Selection
// ==========================================
let paymentMethod = prompt(
  "Choose payment method (credit / debit / upi / cod)",
);

switch (paymentMethod ? paymentMethod.toLowerCase().trim() : "") {
  case "credit":
    alert("You selected Credit Card payment.");
    break;
  case "debit":
    alert("You selected Debit Card payment.");
    break;
  case "upi":
    alert("You selected UPI payment.");
    break;
  case "cod":
    alert("You selected Cash on Delivery.");
    break;
  default:
    alert("Invalid input. Please try again.");
}

// ==========================================
// Step 4: Order Status Checker
// ==========================================
let orderStatus = prompt(
  "Enter order status (placed / packed / shipped / delivered / cancelled)",
);

switch (orderStatus ? orderStatus.toLowerCase().trim() : "") {
  case "placed":
    alert("Your order has been placed successfully.");
    break;
  case "packed":
    alert("Your order is packed and ready to ship.");
    break;
  case "shipped":
    alert("Your order is on the way.");
    break;
  case "delivered":
    alert("Your order has been delivered.");
    break;
  case "cancelled":
    alert("Your order was cancelled.");
    break;
  default:
    alert("Invalid input. Please try again.");
}

// ==========================================
// Step 5: Office Working Day Checker
// ==========================================
let day = prompt("Enter day name (Monday - Sunday)");

switch (day ? day.toLowerCase().trim() : "") {
  case "monday":
  case "tuesday":
  case "wednesday":
  case "thursday":
  case "friday":
    alert("Working day");
    break;
  case "saturday":
    alert("Half day");
    break;
  case "sunday":
    alert("Holiday");
    break;
  default:
    alert("Invalid input. Please try again.");
}
