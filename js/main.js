// LUJO SALON — site interactions (vanilla JS, no dependencies)
(function () {
  "use strict";

  var PHONE_WA = "919916638989"; // salon number in international format, used for WhatsApp enquiries
  var OPEN_HOUR = 10;            // 10 AM
  var CLOSE_HOUR = 21;           // 9 PM, every day

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- Open / closed status, always in salon (India) time ---- */
  function indiaNow() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", hour: "numeric", hour12: false, weekday: "long"
    }).formatToParts(new Date());
    var out = {};
    parts.forEach(function (p) { out[p.type] = p.value; });
    return { hour: parseInt(out.hour, 10) % 24, day: out.weekday };
  }
  var now = indiaNow();
  var isOpen = now.hour >= OPEN_HOUR && now.hour < CLOSE_HOUR;
  document.querySelectorAll("[data-status]").forEach(function (el) {
    el.classList.add(isOpen ? "open" : "closed");
    el.textContent = isOpen ? "Open now · until 9 PM" : "Closed now · opens 10 AM";
  });
  document.querySelectorAll(".hours tr").forEach(function (tr) {
    if (tr.dataset.day === now.day) tr.classList.add("today");
  });

  /* ---- Scroll reveal ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Filter chips (services + reviews pages) ---- */
  document.querySelectorAll(".filters").forEach(function (bar) {
    var items = document.querySelectorAll(bar.dataset.target);
    bar.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      bar.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      chip.setAttribute("aria-pressed", "true");
      var f = chip.dataset.filter;
      items.forEach(function (it) {
        it.hidden = !(f === "all" || it.dataset.cat === f);
      });
    });
  });

  /* ---- Photo slots: hide the image if the file is missing so the placeholder shows ---- */
  document.querySelectorAll(".photo img").forEach(function (img) {
    function gone() { img.remove(); }
    if (img.complete && img.naturalWidth === 0) gone();
    img.addEventListener("error", gone);
  });

  /* ---- Booking enquiry form → opens WhatsApp with the details filled in ---- */
  var form = document.querySelector("form.book");
  if (form) {
    var dateInput = form.querySelector("#date");
    if (dateInput) {
      var t = new Date();
      dateInput.min = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
    }
    var pre = new URLSearchParams(location.search).get("service");
    if (pre) {
      var sel = form.querySelector("#service");
      Array.prototype.forEach.call(sel.options, function (o) { if (o.value === pre) sel.value = pre; });
    }

    function setErr(id, msg) {
      var field = form.querySelector("#" + id).closest(".field");
      field.classList.toggle("invalid", !!msg);
      field.querySelector(".err").textContent = msg || "";
      return !msg;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.replace(/[\s-]/g, "");
      var service = form.service.value;
      var date = form.date.value;
      var time = form.time.value;
      var notes = form.notes.value.trim();

      var ok = true;
      ok = setErr("name", name.length < 2 ? "Please tell us your name." : "") && ok;
      ok = setErr("phone", /^(\+91)?[6-9]\d{9}$/.test(phone) ? "" : "Enter a 10-digit mobile number.") && ok;
      ok = setErr("service", service ? "" : "Choose a service.") && ok;
      ok = setErr("date", date ? "" : "Pick a preferred date.") && ok;
      if (!ok) {
        var first = form.querySelector(".invalid input, .invalid select");
        if (first) first.focus();
        return;
      }

      var niceDate = new Date(date + "T00:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
      var lines = [
        "Hello Lujo Salon, I'd like to book an appointment.",
        "",
        "Name: " + name,
        "Phone: " + phone,
        "Service: " + service,
        "Preferred date: " + niceDate,
        "Preferred time: " + (time || "Any time")
      ];
      if (notes) lines.push("Notes: " + notes);

      var url = "https://wa.me/" + PHONE_WA + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");

      var okBox = form.querySelector(".form-ok");
      okBox.hidden = false;
      okBox.focus();
    });
  }

  /* ---- Footer year ---- */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
