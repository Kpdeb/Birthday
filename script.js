// 🎯 PERSONALIZATION: Update this date to your special date
// I've updated this to count UP from September 21, 2025.
const specialDate = new Date("2025-09-21T00:00:00");

// 💝 PERSONALIZATION: Add your memories here
const memories = [
  "Remember when we laughed so hard we couldn't breathe? That was the best day ever! 😂",
  "Our one VC resolve our 1000 of stress and makes us relax 💖",
  "That time we stayed up all night talking about everything and nothing... I'll never forget it! specially that 5 hour call 🌙",
  "Your friendship means the world to me. I'm so grateful to have you in my life! 🌟",
  "Every moment with you is a memory I treasure.lots more awated to be unfolded! 🎉",
  "You're not just my best friend, you're my family. Love you always! 💕",
  "Remember our inside jokes? They still make me laugh every single time! 😄",
  "Thank you for always being there, through thick and thin. You're amazing! 🌈",
];

// 📷 PERSONALIZATION: Add your photos and videos here
// I have updated the paths below to point to your "assest" folder.
const mediaItems = [
  {
    type: "image",
    src:"./assest/adventure.jpg",
    caption: "Our first adventure together! 🎈",
  },
  {
    type: "image",
    src: "./assest/sunset.jpg",
    caption: "Sunset memories 🌅",
  },
  {
    type: "image",
    src: "./assest/special.jpg",
    caption: "A cherished moment . ✨",
  },
  {
    type: "image",
    src: "./assest/tea.jpg",
    caption: "Coffee dates are the best! ☕",
  },
  {
    type: "image",
    src: "./assest/cake cutting .jpg",
    caption: "Birthday celebrations! 🎂",
  },
  {
    type: "image",
    src: "./assest/silly.jpg",
    caption: "Our silly moments 🎥",
  },
  {
    type: "image",
    src: "./assest/roadtrip.jpg",
    caption: "Road trip adventures! 🚗",
  },
];

// 💌 PERSONALIZATION: Add your letters here
const letters = [
  {
    icon: "😢",
    title: "Open When You're Sad",
    preview: "For those tough days...",
    content:
      "Hey beautiful soul, I know things are tough right now, but remember that this feeling is temporary. You are so much stronger than you think. I'm always here for you, no matter what. Take a deep breath, have some chocolate, and know that better days are coming. You've got this, and you've got me! 💪💕",
  },
  {
    icon: "🎉",
    title: "Open When You're Happy",
    preview: "Celebrate the good times!",
    content:
      "YES! I'm so happy you're happy! Your smile lights up the world, and seeing you this joyful makes my heart so full. Keep shining, keep smiling, and never forget how amazing you are. You deserve all the happiness in the world! Let's celebrate together soon! 🎊✨",
  },
  {
    icon: "😴",
    title: "Open When You Can't Sleep",
    preview: "For those restless nights...",
    content:
      "Can't sleep? Me neither sometimes! But hey, remember all our late-night conversations? Those are some of my favorite memories.Do vc to me and leave everthing on me after that u just Close your eyes,because meri bakbak sun ke tu so he jye gi.Call me now !  ( Sweet dreams, my dear friend! 🌙💫)",
  },
  {
    icon: "💪",
    title: "Open When You Need Motivation",
    preview: "You've got this!",
    content:
      "Listen up, superstar! You are capable of AMAZING things. Remember all the challenges you've already overcome? This is just another one you'll conquer. I believe in you more than you know. Now get out there and show the world what you're made of! 🚀🔥",
  },
  {
    icon: "🤗",
    title: "Open When You Miss Me",
    preview: "Distance means nothing...",
    content:
      "Aww, I miss you too! But remember, no matter how far apart u are always within me my child . Our friendship is stronger than any distance as [speed =distance/time ] . Let's plan our next hangout soon! Until then, know that I'm thinking of you and call me nowww! 💝🌍",
  },
  {
    icon: "🎂",
    title: "Open On Your Birthday",
    preview: "Happy Birthday!",
    content:
      "HAPPY BIRTHDAY TO THE MOST AMAZING PERSON I KNOW! 🎉🎂 Today is all about celebrating YOU and how incredible you are. Thank you for being born and for being such a wonderful part of my life. Here's to another year of adventures, laughter, and unforgettable memories together! Sath hu tere hamesa !!🌙💖",
  },
];

// --- Secret Modal Logic (No changes here) ---
const secretModal = document.getElementById("secretModal");
const secretAnswer = document.getElementById("secretAnswer");
const submitAnswer = document.getElementById("submitAnswer");
const errorMessage = document.getElementById("errorMessage");

submitAnswer.addEventListener("click", checkAnswer);
secretAnswer.addEventListener("keypress", (e) => {
  if (e.key === "Enter") checkAnswer();
});

function checkAnswer() {
  const answer = secretAnswer.value.trim().toLowerCase();
  const correctAnswer = "soup"; // The correct answer

  if (answer === correctAnswer) {
    secretModal.classList.remove("active");
    document.body.style.overflow = "auto";
  } else {
    errorMessage.textContent = "Hmm, that's not quite right. Try again! 💭";
    secretAnswer.value = "";
    secretAnswer.style.animation = "shake 0.5s ease";
    setTimeout(() => {
      secretAnswer.style.animation = "";
    }, 500);
  }
}

// --- Count-up Timer (UPDATED CODE) ---
function updateCountdown() {
  const now = new Date();
  // Calculate the difference to get the time ELAPSED since the special date
  const difference = now - specialDate;

  // If the special date hasn't happened yet, show zeros.
  if (difference < 0) {
    document.getElementById("days").textContent = "0";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    return;
  }

  // Time calculations for days, hours, minutes and seconds
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  // Add leading zeros for a cleaner look
  const formattedHours = hours.toString().padStart(2, "0");
  const formattedMinutes = minutes.toString().padStart(2, "0");
  const formattedSeconds = seconds.toString().padStart(2, "0");

  // Display the results
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = formattedHours;
  document.getElementById("minutes").textContent = formattedMinutes;
  document.getElementById("seconds").textContent = formattedSeconds;
}

// Call the function immediately and then every second
updateCountdown();
setInterval(updateCountdown, 1000);


// --- Navigation (No changes here) ---
const navLinks = document.querySelectorAll(".nav-link");
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Update active nav link
  const sections = document.querySelectorAll(".section");
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").slice(1);
    scrollToSection(targetId);
  });
});

function scrollToSection(id) {
  const element = document.getElementById(id);
  const offset = 80;
  const elementPosition = element.offsetTop - offset;

  window.scrollTo({
    top: elementPosition,
    behavior: "smooth",
  });
}

// --- Memory Jar (No changes here) ---
const memoryJar = document.getElementById("memoryJar");
const memoryText = document.getElementById("memoryText");
let lastMemoryIndex = -1;

memoryJar.addEventListener("click", () => {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * memories.length);
  } while (randomIndex === lastMemoryIndex && memories.length > 1);

  lastMemoryIndex = randomIndex;

  memoryText.style.animation = "none";
  setTimeout(() => {
    memoryText.textContent = memories[randomIndex];
    memoryText.style.animation = "fadeIn 0.5s ease";
  }, 50);

  // Animate jar
  memoryJar.style.animation = "none";
  setTimeout(() => {
    memoryJar.style.animation = "shake 0.5s ease";
  }, 50);
});

// --- Gallery (No changes here) ---
const gallery = document.getElementById("gallery");

mediaItems.forEach((item, index) => {
  const galleryItem = document.createElement("div");
  galleryItem.className = "gallery-item";
  galleryItem.style.animationDelay = `${index * 0.1}s`;

  if (item.type === "image") {
    galleryItem.innerHTML = `
            <img src="${item.src}" alt="${item.caption}">
            <div class="gallery-overlay">
                <div class="gallery-caption">${item.caption}</div>
            </div>
        `;
  } else {
    galleryItem.innerHTML = `
            <video src="${item.src}" muted loop playsinline></video>
            <div class="gallery-overlay">
                <div class="gallery-caption">${item.caption}</div>
            </div>
        `;
  }

  galleryItem.addEventListener("click", () => openMediaModal(item));
  gallery.appendChild(galleryItem);
});

// --- Media Modal (No changes here) ---
function openMediaModal(item) {
  const modal = document.getElementById("mediaModal");
  const container = document.getElementById("mediaContainer");

  if (item.type === "image") {
    container.innerHTML = `<img src="${item.src}" alt="${item.caption}">`;
  } else {
    container.innerHTML = `<video src="${item.src}" controls autoplay></video>`;
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeMediaModal() {
  const modal = document.getElementById("mediaModal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// --- Letters (No changes here) ---
const lettersGrid = document.getElementById("lettersGrid");

letters.forEach((letter, index) => {
  const letterCard = document.createElement("div");
  letterCard.className = "letter-card";
  letterCard.style.animationDelay = `${index * 0.1}s`;
  letterCard.innerHTML = `
        <div class="letter-icon">${letter.icon}</div>
        <h3 class="letter-title">${letter.title}</h3>
        <p class="letter-preview">${letter.preview}</p>
    `;

  letterCard.addEventListener("click", () => openLetterModal(letter));
  lettersGrid.appendChild(letterCard);
});

// --- Letter Modal (No changes here) ---
function openLetterModal(letter) {
  const modal = document.getElementById("letterModal");
  document.getElementById("letterTitle").textContent = letter.title;
  document.getElementById("letterContent").textContent = letter.content;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLetterModal() {
  const modal = document.getElementById("letterModal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// --- Close modals on outside click (No changes here) ---
document.getElementById("mediaModal").addEventListener("click", (e) => {
  if (e.target.id === "mediaModal") closeMediaModal();
});

document.getElementById("letterModal").addEventListener("click", (e) => {
  if (e.target.id === "letterModal") closeLetterModal();
});

// --- Add hover effects to gallery videos (No changes here) ---
document.querySelectorAll(".gallery-item video").forEach((video) => {
  video.parentElement.addEventListener("mouseenter", () => {
    video.play();
  });
  video.parentElement.addEventListener("mouseleave", () => {
    video.pause();
  });
});

