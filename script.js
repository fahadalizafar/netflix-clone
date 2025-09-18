// sticky nav
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// add left/right buttons to each row and hookup scrolling
document.querySelectorAll('.row').forEach(row => {
  const cards = row.querySelector('.row-cards');

  // create buttons (only for non-touch large screens)
  const left = document.createElement('button');
  left.className = 'row-btn left';
  left.setAttribute('aria-label', 'Scroll left');
  left.innerHTML = '‹';

  const right = document.createElement('button');
  right.className = 'row-btn right';
  right.setAttribute('aria-label', 'Scroll right');
  right.innerHTML = '›';

  row.appendChild(left);
  row.appendChild(right);

  const scrollAmount = () => Math.round(cards.clientWidth * 0.8);

  right.addEventListener('click', () => {
    cards.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
  });
  left.addEventListener('click', () => {
    cards.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
  });
});

// CARD click -> open modal
const modal = document.getElementById('modal');
const modalImg = modal.querySelector('.modal-img');
const modalTitle = modal.querySelector('.modal-title');
const modalDesc = modal.querySelector('.modal-desc');
const closeBtn = modal.querySelector('.modal-close');

function openModal(imgSrc, title, desc, alt) {
  modalImg.src = imgSrc;
  modalImg.alt = alt || title;
  modalTitle.textContent = title || '';
  modalDesc.textContent = desc || '';
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  // optional: clear
  // modalImg.src = '';
}

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    const src = img.src;
    const title = card.dataset.title || '';
    const desc = card.dataset.desc || '';
    openModal(src, title, desc, img.alt);
  });
});

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

// optional: smooth scroll for Get Started
const gs = document.getElementById('get-started');
gs && gs.addEventListener('click', () => {
  const firstRow = document.querySelector('.rows .row');
  if (firstRow) firstRow.scrollIntoView({ behavior: 'smooth' });
});

// ✅ FAQ toggle (Accordion with + / ×)
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const icon = question.querySelector('.icon');

  question.addEventListener('click', () => {
    // close all other faq items
    faqItems.forEach(i => {
      if (i !== item) {
        i.classList.remove('active');
        i.querySelector('.icon').textContent = '+';
      }
    });

    // toggle current faq
    item.classList.toggle('active');
    icon.textContent = item.classList.contains('active') ? '×' : '+';
  });
});
// Smooth Scrollbar init
const options = {
  damping: 0.03,   // inertia speed (0.05 - 0.1 best lagta hai)
  alwaysShowTracks: true
};

Scrollbar.init(document.querySelector('#my-scroll'), options);
