const config = window.REL_SITE ?? {};
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
const serviceMenu = navigation.querySelector('.service-nav');
const desktopMenu = window.matchMedia('(min-width: 841px) and (hover: hover)');
const leadDialog = document.querySelector('#lead-dialog');
const bookingDialog = document.querySelector('#booking-dialog');
let opener;

function closeNavigation() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  serviceMenu.open = false;
}

menuButton.addEventListener('click', () => {
  if (navigation.classList.contains('open')) {
    closeNavigation();
    return;
  }
  navigation.classList.add('open');
  menuButton.setAttribute('aria-expanded', 'true');
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    const wasMobile = navigation.classList.contains('open');
    closeNavigation();
    if (wasMobile && link.getAttribute('href')?.startsWith('#')) menuButton.focus();
  });
});

serviceMenu.addEventListener('pointerenter', () => {
  if (desktopMenu.matches) serviceMenu.open = true;
});
serviceMenu.addEventListener('pointerleave', () => {
  if (desktopMenu.matches && !serviceMenu.contains(document.activeElement)) {
    serviceMenu.open = false;
  }
});
serviceMenu.addEventListener('focusout', event => {
  if (desktopMenu.matches && !serviceMenu.contains(event.relatedTarget) && !serviceMenu.matches(':hover')) {
    serviceMenu.open = false;
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header')) closeNavigation();
  else if (!serviceMenu.contains(event.target)) serviceMenu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
  if (serviceMenu.open) {
    serviceMenu.open = false;
    serviceMenu.querySelector('summary').focus();
  } else if (navigation.classList.contains('open')) {
    closeNavigation();
    menuButton.focus();
  }
});

function httpsUrl(value) {
  try {
    const url = new URL(value, location.href);
    if (value && url.protocol === 'https:') return url.href;
  } catch {
    return '';
  }
  return '';
}

const bookingUrl = httpsUrl(config.bookingUrl);
const embedUrl = httpsUrl(config.bookingEmbedUrl);
const endpoint = httpsUrl(config.leadEndpoint);
const bookingFrame = bookingDialog.querySelector('iframe');
if (bookingUrl || embedUrl) {
  bookingDialog.querySelector('.booking-fallback').hidden = true;
  bookingDialog.querySelector('.booking-live').hidden = false;
  bookingDialog.querySelector('.booking-external').href = bookingUrl || embedUrl;
  bookingFrame.hidden = !embedUrl;
}

const leadForm = leadDialog.querySelector('form');
document.querySelectorAll('[data-open]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const modal = link.dataset.open === 'booking' ? bookingDialog : leadDialog;
    if (typeof modal.showModal !== 'function') return;
    event.preventDefault();

    const current = link.closest('dialog');
    if (current) current.close();
    else opener = link;

    if (modal === leadDialog) {
      leadForm.elements.need.value = link.dataset.need || 'clients';
      leadForm.querySelector('.form-result').hidden = true;
      leadForm.querySelector('.form-msg').textContent = '';
    } else if (embedUrl && !bookingFrame.hasAttribute('src')) {
      bookingFrame.src = embedUrl;
    }
    modal.showModal();
    document.documentElement.classList.add('dialog-open');
  });
});

[leadDialog, bookingDialog].forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (document.querySelector('dialog[open]')) return;
    document.documentElement.classList.remove('dialog-open');
    opener?.focus({ preventScroll: true });
  });
});

document.querySelectorAll('.lead-form').forEach(form => {
  const submit = form.querySelector('.form-submit');
  const status = form.querySelector('.form-msg');
  const result = form.querySelector('.form-result');
  const copy = form.querySelector('.form-copy');
  submit.hidden = false;
  submit.textContent = endpoint ? form.dataset.sendLabel : form.dataset.copyLabel;
  form.querySelector('.form-fallback').hidden = Boolean(endpoint);

  form.addEventListener('input', () => {
    result.hidden = true;
    status.textContent = '';
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    status.textContent = '';

    if (!endpoint) {
      const fields = Array.from(form.querySelectorAll('.form-grid label'));
      copy.value = fields.map(label => {
        const control = label.querySelector('input, select, textarea');
        const value = control.selectedOptions?.[0].textContent || control.value.trim();
        return value ? `${label.firstChild.textContent.trim()}\n${value}` : '';
      }).filter(Boolean).join('\n\n');
      result.hidden = false;
      try {
        await navigator.clipboard.writeText(copy.value);
        status.textContent = form.dataset.copied;
      } catch {
        status.textContent = form.dataset.copyFailed;
        copy.select();
      }
      return;
    }

    if (submit.disabled) return;
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        redirect: 'error',
      });
      if (!response.ok) throw new Error('Contact request failed');
      const need = form.elements.need.value;
      form.reset();
      form.elements.need.value = need;
      status.textContent = form.dataset.success;
    } catch {
      status.textContent = form.dataset.error;
    } finally {
      submit.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
});
