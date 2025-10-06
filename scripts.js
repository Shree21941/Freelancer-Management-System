// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const heroSubtitle = document.querySelector(".hero-subtitle");

  // --- Sticky Nav + Shadow on Scroll ---
  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      nav.classList.add("nav-scrolled");
    } else {
      nav.classList.remove("nav-scrolled");
    }
  });

  // --- Smooth Scrolling for Navigation ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      target.scrollIntoView({
        behavior: "smooth",
      });
      navLinks.classList.remove("open"); // Close mobile menu
    });
  });

  // --- Mobile Menu Toggle ---
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active");
  });

  // --- Typing Effect in Hero Section ---
  const taglineText = "Hire skilled freelancers or offer your own expertise!";
  let i = 0;
  function typeEffect() {
    if (i < taglineText.length) {
      heroSubtitle.textContent += taglineText.charAt(i);
      i++;
      setTimeout(typeEffect, 40);
    }
  }
  typeEffect();

  // --- Fade-In Animation on Scroll ---
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll(".section").forEach((section) => {
    observer.observe(section);
  });
});

// Fetch data from backend API
fetch("http://localhost:5000/api/feeds")
  .then((response) => response.json())
  .then((data) => {
    console.log("Fetched data:", data);
    // Example: display data on your page
    const container = document.getElementById("feedContainer");
    data.forEach((feed) => {
      const div = document.createElement("div");
      div.textContent = `${feed.name} - ${feed.description}`;
      container.appendChild(div);
    });
  })
  .catch((error) => console.error("Error fetching data:", error));

const API_URL = "http://localhost:5000/api/freelancers";

// ✅ Fetch and display all freelancers
function loadFreelancers() {
  fetch(API_URL)
    .then((res) => res.json())
    .then((data) => {
      const container = document.getElementById("freelancerContainer");
      container.innerHTML = "";

      if (data.length === 0) {
        container.innerHTML = "<p>No freelancers found.</p>";
        return;
      }

      data.forEach((freelancer) => {
        const div = document.createElement("div");
        div.className = "freelancer-card";
        div.innerHTML = `
          <h3>${freelancer.name}</h3>
          <p><b>Skills:</b> ${freelancer.skills}</p>
          <p><b>Rating:</b> ${freelancer.rating}</p>
          <p><b>Email:</b> ${freelancer.email}</p>
        `;
        container.appendChild(div);
      });
    })
    .catch((err) => console.error("Error loading freelancers:", err));
}

// ✅ Add freelancer
document.getElementById("freelancerForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const freelancer = {
    name: document.getElementById("name").value,
    skills: document.getElementById("skills").value,
    rating: document.getElementById("rating").value,
    email: document.getElementById("email").value,
  };

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(freelancer),
  })
    .then((res) => res.json())
    .then((data) => {
      alert(data.message);
      document.getElementById("freelancerForm").reset();
      loadFreelancers(); // refresh list
    })
    .catch((err) => console.error("Error adding freelancer:", err));
});

// Load data on startup
loadFreelancers();
