(function () {
  "use strict";

  var STORAGE_KEY = "lakeview_contact_messages";

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector("[data-contact-form]");
    var successEl = document.querySelector("[data-contact-success]");
    var errorEl = document.querySelector("[data-contact-error]");
    var submitBtn = document.querySelector("[data-contact-submit]");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errorEl.style.display = "none";
      errorEl.textContent = "";

      var formData = new FormData(form);
      var phone = String(formData.get("phone") || "").trim();
      var name = String(formData.get("name") || "").trim();
      var email = String(formData.get("email") || "").trim();
      var message = String(formData.get("message") || "").trim();

      if (!name || !email || !message) {
        errorEl.textContent = "Please fill in all required fields.";
        errorEl.style.display = "block";
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending\u2026";

      setTimeout(function () {
        try {
          var record = {
            name: name,
            email: email,
            phone: phone.length > 0 ? phone : undefined,
            message: message,
            createdAt: new Date().toISOString(),
          };
          var existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
          existing.push(record);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));

          form.reset();
          form.style.display = "none";
          successEl.style.display = "block";
        } catch (err) {
          errorEl.textContent = "We couldn't send your message right now. Please try again shortly.";
          errorEl.style.display = "block";
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }
      }, 500);
    });
  });
})();
