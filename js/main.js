/* =====================================================
   The Bellmore Barber - main.js
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ---- footer year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- mobile nav toggle ---- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- build the gallery (10 photos) ----
     Photos live in /gallery named gallery-1.jpg ... gallery-10.jpg
     If a photo is missing we show a "coming soon" placeholder instead. */
  var grid = document.getElementById("galleryGrid");
  var galleryFiles = [];
  if (grid) {
    for (var i = 1; i <= 10; i++) {
      var file = "gallery/gallery-" + i + ".jpg";
      galleryFiles.push(file);

      var item = document.createElement("div");
      item.className = "gallery-item";
      item.dataset.index = i - 1;

      var ph = document.createElement("span");
      ph.className = "placeholder";
      ph.textContent = "Photo " + i + " coming soon";

      var img = document.createElement("img");
      img.src = file;
      img.alt = "The Bellmore Barber photo " + i;
      img.loading = "lazy";
      img.addEventListener("error", function () { this.classList.add("hidden"); });

      item.appendChild(ph);
      item.appendChild(img);
      grid.appendChild(item);
    }
  }

  /* ---- lightbox ---- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightboxImg");
  var lbClose = document.getElementById("lightboxClose");
  var lbPrev = document.getElementById("lightboxPrev");
  var lbNext = document.getElementById("lightboxNext");
  var current = 0;

  function openLightbox(index) {
    current = index;
    lbImg.src = galleryFiles[current];
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function step(dir) {
    current = (current + dir + galleryFiles.length) % galleryFiles.length;
    lbImg.src = galleryFiles[current];
  }

  if (grid && lb) {
    grid.addEventListener("click", function (e) {
      var item = e.target.closest(".gallery-item");
      if (!item) return;
      // only open if the image actually loaded
      var img = item.querySelector("img");
      if (img && !img.classList.contains("hidden")) {
        openLightbox(parseInt(item.dataset.index, 10));
      }
    });
    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", function () { step(-1); });
    lbNext.addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* ---- open / closed status ----
     Hours in 24hr [open, close]. Day 0 = Sunday.
     These match the Hours list in the page. Edit both if hours change. */
  var hours = {
    0: [11, 21], // Sunday   11 AM - 9 PM
    1: [11, 21], // Monday   11 AM - 9 PM
    2: [20, 22], // Tuesday   8 PM - 10 PM
    3: [11, 21], // Wednesday 11 AM - 9 PM
    4: [11, 21], // Thursday  11 AM - 9 PM
    5: [8, 22],  // Friday    8 AM - 10 PM
    6: [11, 21]  // Saturday  11 AM - 9 PM
  };

  var now = new Date();
  var day = now.getDay();
  var hour = now.getHours() + now.getMinutes() / 60;
  var todays = hours[day];
  var isOpen = todays && hour >= todays[0] && hour < todays[1];

  // highlight today in the hours list
  var todayLi = document.querySelector('.hours-list li[data-day="' + day + '"]');
  if (todayLi) todayLi.classList.add("today");

  function fmt(h) {
    var ampm = h >= 12 ? "PM" : "AM";
    var hr = h % 12; if (hr === 0) hr = 12;
    return hr + " " + ampm;
  }

  // little "open now" line under the hours
  var openNow = document.getElementById("openNow");
  if (openNow) {
    if (isOpen) {
      openNow.className = "open-now open";
      openNow.innerHTML = '<span class="dot"></span>Open now until ' + fmt(todays[1]);
    } else {
      openNow.className = "open-now closed";
      openNow.innerHTML = '<span class="dot"></span>Closed right now';
    }
  }

  // status line in the hero
  var heroStatus = document.getElementById("heroStatus");
  if (heroStatus) {
    if (isOpen) {
      heroStatus.className = "hero-status open";
      heroStatus.innerHTML = '<span class="dot"></span>Open now, come on in';
    } else {
      heroStatus.className = "hero-status closed";
      heroStatus.innerHTML = '<span class="dot"></span>Closed right now, check the hours below';
    }
  }
});
