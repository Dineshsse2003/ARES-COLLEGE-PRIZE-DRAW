const winners = {
  1: "Dinesh",
  2: "Rahul",
  3: "Anu",
  4: "Kumar",
  5: "Suresh",
  6: "Arun",
  7: "Priya",
  8: "Vijay",
  9: "Karthik",
  10: "Divya",
  11: "Manoj",
  12: "Sneha",
  13: "Ramesh",
  14: "Pooja",
  15: "Ajith",
  16: "Meena",
  17: "Naveen",
  18: "Kavya",
  19: "Prakash",
  20: "Keerthi",
  21: "Sanjay",
  22: "Aishwarya",
  23: "Balaji",
  24: "Harini",
  25: "Ganesh",
  26: "Deepa",
  27: "Sathish",
  28: "Janani",
  29: "Mohan",
  30: "Nithya",
  31: "Ravi",
  32: "Swathi",
  33: "Surya",
  34: "Anitha",
  35: "Vimal",
  36: "Revathi",
  37: "Ashok",
  38: "Lakshmi",
  39: "Saravanan",
  40: "Bhavya",
  41: "Senthil",
  42: "Shalini",
  43: "Vinoth",
  44: "Preethi",
  45: "Murugan",
  46: "Yamini",
  47: "Rajesh",
  48: "Monika",
  49: "Sivakumar",
  50: "Rithika",
  51: "Kiran",
  52: "Mahalakshmi",
  53: "Aravind",
  54: "Soundarya",
  55: "Hari",
  56: "Abinaya",
  57: "Lokesh",
  58: "Pavithra",
  59: "Gokul",
  60: "Thenmozhi",
  61: "Srinivasan",
  62: "Nandhini",
  63: "Deepak",
  64: "Sowmya",
  65: "Praveen",
  66: "Roshini",
  67: "Anand",
  68: "Dhivya",
  69: "Elango",
  70: "Madhu",
  71: "Kishore",
  72: "Varsha",
  73: "Bala",
  74: "Sangeetha",
  75: "Ragunathan",
  76: "Akshaya",
  77: "Vasanth",
  78: "Iswarya",
  79: "Sarath",
  80: "Nivetha",
  81: "Pranesh",
  82: "Gayathri",
  83: "Vignesh",
  84: "Sandhya",
  85: "Kamal",
  86: "Anjali",
  87: "Shankar",
  88: "Hemalatha",
  89: "Tharun",
  90: "Aarthi",
  91: "Suresh Babu",
  92: "Ramya",
  93: "Yogesh",
  94: "Shruthi",
  95: "Nithin",
  96: "Kalyani",
  97: "Rohit",
  98: "Mounika",
  99: "Siva",
  100: "Bhargavi"
};


let isTamil = false;

function startDraw() {
  const drum = document.getElementById("drum");
  drum.currentTime = 0;
  drum.play();

  document.getElementById("congrats").style.display = "none";
  document.getElementById("winnerName").style.display = "none";

  let count = 0;

  const roll = setInterval(() => {
    const num = Math.floor(Math.random() * 100) + 1;
    document.getElementById("number").innerText = num;
    count++;

    if (count === 20) {
      clearInterval(roll);
      showResult(num);
    }
  }, 100);
}

function showResult(finalNumber) {
  const ticketEl = document.getElementById("ticketNo");
  const nameEl = document.getElementById("winnerName");
  const congratsEl = document.getElementById("congrats");

  // Show elements
  congratsEl.style.display = "block";
  nameEl.style.display = "block";
  ticketEl.style.display = "block";

  // Animate ticket rolling
  let tick = 0;
  const ticketRoll = setInterval(() => {
    ticketEl.innerText = "🎫 Ticket No: " + Math.floor(Math.random() * 100 + 1);
    tick++;
    if (tick > 15) {
      clearInterval(ticketRoll);

      // Final ticket + name
      ticketEl.innerText = "🎫 Ticket No: " + finalNumber;
      nameEl.innerText = winners[finalNumber];
    }
  }, 80);
}


function goFullscreen() {
  document.documentElement.requestFullscreen();
}

function toggleLang() {
  isTamil = !isTamil;

  document.getElementById("title").innerText =
    isTamil ? "🎉 மாபெரும் பரிசு குலுக்கல் 🎉" : "🎉 GRAND PRIZE DRAW 🎉";

  document.getElementById("startBtn").innerText =
    isTamil ? "குலுக்கலை தொடங்கு" : "START DRAW";

  document.getElementById("congrats").innerText =
    isTamil ? "🎊 வாழ்த்துக்கள் 🎊" : "🎊 CONGRATULATIONS 🎊";

  document.querySelector(".lang").innerText =
    isTamil ? "🌐 EN" : "🌐 தமிழ்";
}


