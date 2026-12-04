const languageButton = document.querySelector('#language-toggle');
const toast = document.querySelector('#toast');
const description = document.querySelector('meta[name="description"]');
let toastTimer;

const pageCopy = {
  ar: {
    title: 'ENG. AHMED ABDOELKREEM | Portfolio',
    description: 'المهندس أحمد عبد الكريم، مطور ويب وتطبيقات ومؤسس ومدير تنفيذي لـ Branzar. تعرّف إلى مشروعاته وخبراته وحمّل سيرته الذاتية.',
    switchLabel: 'Switch to English',
    profileCopied: 'تم نسخ رابط الملف المهني',
    cvCopied: 'تم نسخ رابط السيرة الذاتية',
    copyFailed: 'تعذّر نسخ الرابط. جرّب مرة أخرى.'
  },
  en: {
    title: 'ENG. AHMED ABDOELKREEM | Portfolio',
    description: 'Eng. Ahmed Abdoelkreem, web and application developer, and Founder & CEO of Branzar. Explore his work and experience, and download his CV.',
    switchLabel: 'التبديل إلى العربية',
    profileCopied: 'Profile link copied',
    cvCopied: 'CV link copied',
    copyFailed: 'Could not copy the link. Please try again.'
  }
};

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function setLanguage(language, persist = true) {
  const selected = language === 'en' ? 'en' : 'ar';
  const root = document.documentElement;
  root.lang = selected;
  root.dir = selected === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
    element.textContent = element.dataset[selected];
  });
  document.querySelectorAll('[data-ar-label][data-en-label]').forEach((element) => {
    element.setAttribute('aria-label', element.dataset[`${selected}Label`]);
  });
  if (languageButton) {
    languageButton.setAttribute('aria-label', pageCopy[selected].switchLabel);
    languageButton.setAttribute('aria-pressed', String(selected === 'en'));
    const label = languageButton.querySelector('span');
    if (label) label.textContent = selected === 'ar' ? 'EN' : 'عربي';
  }
  document.title = pageCopy[selected].title;
  if (description) description.content = pageCopy[selected].description;
  if (persist) {
    try { localStorage.setItem('ahmed-portfolio-language', selected); } catch { /* Storage can be disabled by the browser. */ }
  }
  return selected;
}

let storedLanguage = null;
try { storedLanguage = localStorage.getItem('ahmed-portfolio-language'); } catch { /* Use Arabic as the accessible default. */ }
let currentLanguage = setLanguage(storedLanguage === 'en' ? 'en' : 'ar', false);

languageButton?.addEventListener('click', () => {
  currentLanguage = setLanguage(currentLanguage === 'ar' ? 'en' : 'ar');
});

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const kind = button.dataset.copy;
    const target = kind === 'cv' ? './cv.pdf' : './';
    const value = new URL(target, window.location.href).href;
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const field = document.createElement('textarea');
        field.value = value;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.append(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      showToast(kind === 'cv' ? pageCopy[currentLanguage].cvCopied : pageCopy[currentLanguage].profileCopied);
    } catch {
      showToast(pageCopy[currentLanguage].copyFailed);
    }
  });
});

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const revealItems = [...document.querySelectorAll('.reveal')];
const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
if (!reducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
  document.documentElement.classList.add('motion-ready');
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
