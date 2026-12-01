// UU Project Hub request form.
// Sends each request to the inbox through FormSubmit (https://formsubmit.co), which
// emails the fields as a table. No server or database is involved.
(function () {
  'use strict';

  var ENDPOINT = 'https://formsubmit.co/ajax/prafulljoshi92@gmail.com';
  var form = document.getElementById('request-form');
  if (!form) return;

  var notice = document.getElementById('form-notice');
  var button = document.getElementById('f-submit');
  var other = document.getElementById('f-other');
  var otherBox = form.querySelector('input[name="tech"][value="Other"]');

  // Deadline cannot be in the past.
  var deadline = document.getElementById('f-deadline');
  if (deadline) deadline.min = new Date().toISOString().slice(0, 10);

  if (otherBox && other) {
    otherBox.addEventListener('change', function () {
      other.hidden = !otherBox.checked;
      if (otherBox.checked) other.focus();
    });
  }

  var checks = {
    name: function (v) { return v.length >= 2 ? '' : 'Please enter your name.'; },
    phone: function (v) {
      var digits = v.replace(/[^0-9]/g, '');
      if (!/^[+0-9 ()-]+$/.test(v) || digits.length < 10 || digits.length > 15) {
        return 'Enter a phone or WhatsApp number with 10 to 15 digits.';
      }
      return '';
    },
    email: function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address.';
    },
    college_course: function (v) { return v.length >= 2 ? '' : 'Tell us your college and course.'; },
    service: function (v) { return v ? '' : 'Choose a service.'; },
    description: function (v) { return v.length >= 15 ? '' : 'Add a few lines about the project (at least 15 characters).'; }
  };

  function setError(input, message) {
    var field = input.closest('.field');
    var slot = field && field.querySelector('.err');
    if (field) field.classList.toggle('invalid', !!message);
    if (slot) slot.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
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
    input.addEventListener('blur', function () {
      if (input.value.trim()) setError(input, checks[name](input.value.trim()));
    });
  });

  function show(kind, title, text) {
    notice.className = 'notice show' + (kind === 'error' ? ' error' : '');
    notice.querySelector('h3').textContent = title;
    notice.querySelector('p').textContent = text;
    notice.focus();
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var bad = validate();
    if (bad) {
      bad.focus();
      show('error', 'A few details are missing.', 'Please fix the highlighted fields and send again.');
      return;
    }
    if (form.elements._honey.value) return; // bot

    var tech = Array.prototype.slice.call(form.querySelectorAll('input[name="tech"]:checked'))
      .map(function (box) { return box.value; });
    var v = function (name) { return form.elements[name].value.trim(); };
    var title = v('project_title');

    var payload = {
      'Name': v('name'),
      'Phone / WhatsApp': v('phone'),
      'Email': v('email'),
      'College and course': v('college_course'),
      'Service': v('service'),
      'Project title': title || '(not given)',
      'Description': v('description'),
      'Languages and tech': tech.length ? tech.join(', ') : '(not chosen)',
      'Other tech': v('other_tech') || '-',
      'Deadline': v('deadline') || '(not given)',
      'Budget range': v('budget') || 'Prefer to discuss',
      'Sent from': window.location.href.split('#')[0],
      _subject: 'UU Project Hub request: ' + v('service') + ' from ' + v('name') + (title ? ' (' + title + ')' : ''),
      _replyto: v('email'),
      _template: 'table',
      _captcha: 'false',
      _honey: ''
    };

    button.disabled = true;
    button.textContent = 'Sending...';

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); })
      .then(function (result) {
        var ok = result.ok && (result.data.success === true || result.data.success === 'true');
        if (!ok) throw new Error(result.data && result.data.message ? result.data.message : 'Send failed');
        form.reset();
        if (other) other.hidden = true;
        show('ok', 'Request sent. Thank you, ' + payload['Name'].split(' ')[0] + '.',
          'It is in our inbox now. We read every request and reply on your email or WhatsApp with next steps.');
      })
      .catch(function () {
        show('error', 'That did not go through.',
          'Please try again in a minute, or email prafulljoshi92@gmail.com with the same details.');
      })
      .then(function () {
        button.disabled = false;
        button.textContent = 'Send request';
      });
  });
})();
