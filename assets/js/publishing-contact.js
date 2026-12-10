(()=> {
  'use strict';
  const form = document.getElementById('publishing-contact-form');
  if (!form) return;
  const button = document.getElementById('contact-submit');
  const status = document.getElementById('contact-status');
  const endpoint = 'https://ouebgmhtyekqnyrkfrcp.supabase.co/functions/v1/publishing-contact';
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
    button.textContent = 'Sending...';
    status.hidden = true;
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(25000)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) {
        throw new Error(result.message || 'Your message could not be sent. Please try again.');
      }
      show('Thank you. Your message has been received. Our team will get back to you.', 'success');
      form.reset();
    } catch (error) {
      show(error && error.name === 'TimeoutError'
        ? 'The request took too long. Please check your connection and try again.'
        : (error && error.message) || 'We could not send your message. Please email info@mizpahtechnology.com.ng.', 'error');
    } finally {
      button.disabled = false;
      button.textContent = 'Send message';
    }
  });
})();