(function () {
  "use strict";

  var STORAGE_KEY = "lakeview_reservations";

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector("[data-reservation-form]");
    var successEl = document.querySelector("[data-reservation-success]");
    var errorEl = document.querySelector("[data-reservation-error]");
    var submitBtn = document.querySelector("[data-reservation-submit]");
    var resetBtn = document.querySelector("[data-reservation-reset]");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errorEl.style.display = "none";
      errorEl.textContent = "";

      var formData = new FormData(form);
      var guests = Number(formData.get("guests"));
      var email = String(formData.get("email") || "").trim();
      var name = String(formData.get("name") || "").trim();
      var mobile = String(formData.get("mobile") || "").trim();

      if (!Number.isFinite(guests) || guests < 1) {
        errorEl.textContent = "Please enter a valid number of guests.";
        errorEl.style.display = "block";
        return;
      }
      if (!name || !mobile) {
        errorEl.textContent = "Please fill in your name and mobile number.";
        errorEl.style.display = "block";
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Confirming\u2026";

      setTimeout(function () {
        try {
          var record = {
            name: name,
            mobile: mobile,
            email: email.length > 0 ? email : undefined,
            reservationDate: String(formData.get("reservationDate") || ""),
            reservationTime: String(formData.get("reservationTime") || ""),
            guests: guests,
            occasion: String(formData.get("occasion") || "") || undefined,
            message: String(formData.get("message") || "") || undefined,
            createdAt: new Date().toISOString(),
          };
          var existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
          existing.push(record);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));

          form.reset();
          form.style.display = "none";
          successEl.style.display = "block";
        } catch (err) {
          errorEl.textContent = "We couldn't confirm your booking. Please check your details and try again.";
          errorEl.style.display = "block";
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Confirm Booking";
        }
      }, 500);
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        successEl.style.display = "none";
        form.style.display = "block";
      });
    }
  });
})();
