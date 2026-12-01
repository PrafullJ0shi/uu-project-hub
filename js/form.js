/**
 * Request form. Posts to FormSubmit, which emails every field as a table
 * to prafulljoshi92@gmail.com. No server of our own is involved.
 */
(function () {
  "use strict";

  var ENDPOINT = "https://formsubmit.co/ajax/prafulljoshi92@gmail.com";
  var form = document.getElementById("request-form");
  if (!form) return;

  var notice = document.getElementById("form-notice");
  var button = document.getElementById("f-submit");
  var other = document.getElementById("f-other");
  var otherBox = form.querySelector('input[name="tech"][value="Other"]');
  var deadline = document.getElementById("f-deadline");

  if (deadline) {
    deadline.min = new Date().toISOString().slice(0, 10);
  }

  if (otherBox && other) {
    otherBox.addEventListener("change", function () {
      other.hidden = !otherBox.checked;
      other.required = otherBox.checked;
      if (otherBox.checked) other.focus();
    });
  }

  var checks = {
    name: function (v) {
      return v.length >= 2 ? "" : "Please enter your name.";
    },
    phone: function (v) {
      var digits = v.replace(/[^0-9]/g, "");
      if (!/^[+0-9 ()-]+$/.test(v) || digits.length < 10 || digits.length > 15) {
        return "Enter a phone or WhatsApp number with 10 to 15 digits.";
      }
      return "";
    },
    email: function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
        ? ""
        : "Enter a valid email address.";
    },
    college_course: function (v) {
      return v.length >= 2 ? "" : "Tell us your college and course.";
    },
    service: function (v) {
      return v ? "" : "Choose a service.";
    },
    description: function (v) {
      return v.length >= 15
        ? ""
        : "Add a few lines about the project (at least 15 characters).";
    }
  };

  function setError(input, message) {
    var field = input.closest(".field");
    var slot = field && field.querySelector(".err");
    if (field) field.classList.toggle("invalid", Boolean(message));
    if (slot) {
      slot.textContent = message;
      if (!slot.id) slot.id = input.id ? input.id + "-error" : "";
    }
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (slot && slot.id) {
      var described = (input.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter(function (id) { return id && id !== slot.id; });
      if (message) described.push(slot.id);
      if (described.length) input.setAttribute("aria-describedby", described.join(" "));
      else input.removeAttribute("aria-describedby");
    }
  }

  function validate() {
    var firstBad = null;
    Object.keys(checks).forEach(function (name) {
      var input = form.elements[name];
      var message = checks[name](input.value.trim());
      setError(input, message);
      if (message && !firstBad) firstBad = input;
    });
    return firstBad;
  }

  Object.keys(checks).forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener("blur", function () {
      if (input.value.trim()) setError(input, checks[name](input.value.trim()));
    });
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") {
        setError(input, checks[name](input.value.trim()));
      }
    });
  });

  function show(kind, title, text) {
    notice.className = "notice show" + (kind === "error" ? " error" : "");
    notice.querySelector("h3").textContent = title;
    notice.querySelector("p").textContent = text;
    notice.setAttribute("role", kind === "error" ? "alert" : "status");
    notice.focus();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var bad = validate();
    if (bad) {
      bad.focus();
      show("error", "A few details are missing.", "Please fix the highlighted fields and send again.");
      return;
    }
    if (form.elements._honey.value) return;

    var tech = Array.prototype.slice
      .call(form.querySelectorAll('input[name="tech"]:checked'))
      .map(function (box) { return box.value; });
    var valueOf = function (name) { return form.elements[name].value.trim(); };
    var title = valueOf("project_title");

    var payload = {
      name: valueOf("name"),
      phone_whatsapp: valueOf("phone"),
      email: valueOf("email"),
      college_course: valueOf("college_course"),
      service: valueOf("service"),
      project_title: title || "(not given)",
      description: valueOf("description"),
      languages_tech: tech.length ? tech.join(", ") : "(not chosen)",
      other_tech: valueOf("other_tech") || "-",
      deadline: valueOf("deadline") || "(not given)",
      budget: valueOf("budget") || "Prefer to discuss",
      sent_from: window.location.href.split("#")[0],
      _subject: "UU Project Hub request: " + valueOf("service") + " from " + valueOf("name") + (title ? " (" + title + ")" : ""),
      _replyto: valueOf("email"),
      _template: "table",
      _captcha: "false",
      _honey: ""
    };

    button.disabled = true;
    button.textContent = "Sending...";
    var slow = setTimeout(function () {
      button.textContent = "Still sending, please wait...";
    }, 6000);

    fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          return { ok: res.ok, status: res.status, data: data };
        });
      })
      .then(function (result) {
        var ok = result.ok && (result.data.success === true || result.data.success === "true");
        if (!ok) {
          var err = new Error(result.data && result.data.message ? result.data.message : "Send failed");
          err.status = result.status;
          throw err;
        }
        form.reset();
        if (other) {
          other.hidden = true;
          other.required = false;
        }
        show(
          "ok",
          "Request sent. Thank you, " + payload.name.split(" ")[0] + ".",
          "It is in our inbox now. We read every request and reply on your email or WhatsApp with next steps."
        );
      })
      .catch(function (err) {
        if (err && err.status >= 500) {
          show(
            "error",
            "We could not confirm delivery.",
            "The mail service did not reply properly. Your request may still arrive, but to be safe, email prafulljoshi92@gmail.com with the same details."
          );
        } else {
          show(
            "error",
            "That did not go through.",
            "Please try again in a minute, or email prafulljoshi92@gmail.com with the same details."
          );
        }
      })
      .then(function () {
        clearTimeout(slow);
        button.disabled = false;
        button.textContent = "Send request";
      });
  });
})();
