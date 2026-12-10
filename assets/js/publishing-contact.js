(()=> {
  'use strict';
  const form = document.getElementById('publishing-contact-form');
  if (!form) return;
  const button = document.getElementById('contact-submit');
  const status = document.getElementById('contact-status');
  const endpoint = 'https://ouebgmhtyekqnyrkfrcp.supabase.co/functions/v1/publishing-contact';
  let requestTimer = null;
  const makeTimeoutSignal = (milliseconds) => {
    if (typeof AbortController === 'undefined') return { signal: undefined, cancel: () => {} };
    const controller = new AbortController();
    requestTimer = window.setTimeout(() => controller.abort(), milliseconds);
    return { signal: controller.signal, cancel: () => { if (requestTimer !== null) window.clearTimeout(requestTimer); requestTimer = null; } };
  };
  const show = (message, kind) => {
    status.textContent = message;
    status.className = 'contact-status ' + kind;
    status.hidden = false;
  };
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    button.textContent = 'Sending...';
    status.hidden = true;
    const timeout = makeTimeoutSignal(25000);
    try {
      const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      };
      if (timeout.signal) requestOptions.signal = timeout.signal;
      const response = await fetch(endpoint, requestOptions);
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) {
        throw new Error(result.message || 'Your message could not be sent. Please try again.');
      }
      show('Thank you. Your message has been received. Our team will get back to you.', 'success');
      form.reset();
    } catch (error) {
      show(error && error.name === 'AbortError'
        ? 'The request took too long. Please check your connection and try again.'
        : (error && error.message) || 'We could not send your message. Please email info@mizpahtechnology.com.ng.', 'error');
    } finally {
      timeout.cancel();
      button.disabled = false;
      button.removeAttribute('aria-busy');
      button.textContent = 'Send message';
    }
  });
})();