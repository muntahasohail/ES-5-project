// Question 1

var std1 = +prompt("Enter Marks for Subject 1 : ");
var std2 = +prompt("Enter Marks for Subject 2 : ");

if (
 isNaN(std1) || isNaN(std2) ||
 std1 < 0 || std1 > 100 ||
 std2 < 0 || std2 > 100
) {
    alert("Error: Invalid Input!");
} else {
  if (std1 < 40 || std2 < 40) {
   alert("Failed!");
  } else {
  var score = (std1 + std2) / 2;

  if (score >= 85) {
  alert("Outstanding Performance!");
  } else if (score >= 75) {
  alert("Excellent!");
  } else if (score >= 60) {
  alert("Good!");
  } else if (score >= 50) {
  alert("Pass!");
  }
  }
}
// Question 2
var user1 = "muntaha";
var pass1 = 336699;

var userName = prompt("Enter your name : ");

// username check
if (userName !== user1) {
    alert("Error: Invalid Username!");
} 
else {
for (var attempts = 0; attempts < 3; attempts++) {

var password = +prompt("Enter your password : ");

if (password === pass1) {

if (attempts === 0) {
alert("Login Successful...Welcome Back " + userName + "!");
} else {
alert("Welcome, " + userName + "!");
}
 break;

} else {

if (attempts === 2) {
alert("Error: Too many failed attempts!");
} else {
  alert("Error: Invalid Password!");
  }
  }
    }
}
// Question 3
var products = {
    headphones: 2500,
    handsfree: 2000,
    earbuds: 3000,
    speaker: 5500,
    laptop: 25000
}

    var total = 0;

function bill(){
    var productName = prompt("Enter the product you want to buy : ").toLowerCase();
    var total = 0;

    // Check if product exists
    if (!(productName in products)) {
        alert("Product not available");
        return;
    }

    // Get price
    var price = products[productName];
    total += price;

    alert("Product: " + productName);
    alert("Price: " + price);

    // Premium product check
    if (price > 4000) {
        alert("Premium Product Selected");
    }

    // Apply discount
    var discount = 0;

    if (total > 5000) {
        discount = 0.15;
    } else if (total > 3000) {
        discount = 0.10;
    }

    var discountAmount = total * discount;
    var finalAmount = total - discountAmount;

    alert("Discount Applied: " + (discount * 100) + "%");
    alert("Final Bill Amount: " + finalAmount);
}
// Call the bill function
bill();

// Question 4
var labor = +prompt("Enter the No. of hours of work : ")
if (labor < 0 || labor > 24 ) {
    alert("Value is Invalid ")
}
else{
    if (labor >  10 ){
    alert ("You Have Overworked Today ! ")
    }
  else if (labor >= 8) { 
    alert("You Have Completed Your Full Day!")  
}
else if (labor > 4 && labor < 7 ){
    alert(" You Are Marked As Partially Present !")
}
else if (labor < 4) {
    alert("You Are Marked Absent Today !")
}

}
// Question 5

function checkPass(password) {
  var strength = "";

  // Check length
  if (password.length < 6) {
    strength = "Weak Password";
  } else {
    var hasLetters = /[a-zA-Z]/.test(password);
    var hasNumbers = /[0-9]/.test(password);

    if (hasLetters && hasNumbers) {
      strength = "Strong Password";
    } else if (hasLetters) {
      strength = "Medium Password";
    } else {
      strength = "Weak Password";
    }
  }

  // Check for common pattern
  if (password.includes("123")) {
    alert("Warning: Avoid common patterns");
  }

  alert("Password Strength: " + strength);
}
var userPassword = prompt("Enter your password : ");

checkPass(userPassword);

// Question 6

function bank(balance, amount) {

  if (amount <= 0) {
    alert("Error: Enter a valid positive amount");
    return;
  }

  balance += amount;

  if (amount > 20000) {
    alert("Large Deposit Detected");
  }

  if (balance > 100000) {
    alert("High Account Balance");
  }

  alert("Updated Balance: " + balance);
}
var debitAmount = +prompt("Enter the amount to deposit : ");
bank(25000, debitAmount);

// Question 7
var attend = +prompt("Enter the number of days attended in a month  : ");
if (attend < 0 || attend > 30) {
    alert("Error: Invalid Input!");
}
else {
    if (attend == 30) {
        alert("Perfect Attendance!");
    } else if (attend >= 20) {
        alert("Eligible !");
    } else if (attend >= 15) {
        alert("Warning!");
    } else {
        alert("not Eligible!");
    }
}

// Question 8
var brands = ["samsung", "apple", "huawei", "oppo", "realme"];
var prices = [60000, 120000, 30000, 25000, 15000];

var userBrand = prompt("Enter mobile brand:");

var index = brands.indexOf(userBrand);

if (index === -1) {
  alert("Brand not available");
} else {
  
  var price = prices[index];
  alert("Price: " + price);

  if (price > 50000) {
    alert("High-End Device");
  } else if (price >= 20000 && price <= 50000) {
    alert("Mid-Range Device");
  } else {
    alert("Budget Device");
  }

  if (index === 0) {
    alert("Top Selling Brand");
  }
}

// Question 9

var score = 0;

// Questions and answers
var q1 = prompt("Q1: Which is the second largest mountain in the world?");
if (q1.toLowerCase() === "k2") {
  score++;
}

var q2 = prompt("Q2: Where is capetown located?");
if (q2 === "south africa") {
  score++;
}

var q3 = prompt("Q3: Which language is the most spoken language in the world?");
if (q3.toLowerCase() === "chinese") {
  score++;
}

// Result
if (score === 3) {
  alert("Excellent Performance");
} else if (score === 2) {
  alert("Good Job");
} else if (score === 1) {
  alert("Needs Improvement");
} else {
  alert("Try Again");
}
alert("Your Score: " + score);

// Question 10
var prices = [];
var total = 0;
var  expensiveItem = false;

for (var i = 1; i <= 3; i++) {
  var price = +prompt("Enter price of item " + i + ":");


  if (price <= 0 || isNaN(price)) {
    alert("Error: Invalid price entered");
    total = 0;
    break;
  }

  prices.push(price);
  total += price;
  
  if (price > 2000) {
    expensiveItem = true;
  }
}

// Only proceed if all inputs were valid
if (total > 0) {

  var discount = 0;

  if (total > 5000) {
    discount = total * 0.15;
  } else if (total > 3000) {
    discount = total * 0.10;
  }

  var finalBill = total - discount;

  if (expensiveItem) {
    alert("Expensive Item Included");
  }

  // Final output
  alert("Total Bill: " + total);
  alert("Discount: " + discount);
  alert("Final Bill: " + finalBill);
}