/* =====================================================
   The Roost Restaurant — script.js
   Handles: navigation, page routing, menu filter,
            order modal, contact form, scroll effects
   ===================================================== */

// ===== PAGE ROUTING =====
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Update active nav link
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.remove('active-link');
    if (a.getAttribute('href') === '#' + pageId) a.classList.add('active-link');
  });
}

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

function closeMenu() {
  navLinks.classList.remove('open');
  hamburger.classList.remove('active');
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
    closeMenu();
  }
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 40) {
    navbar.style.boxShadow = '0 4px 32px rgba(0,0,0,0.3)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// ===== MENU FILTER =====
function filterMenu(category, btn) {
  // Update active tab
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Show/hide cards
  const cards = document.querySelectorAll('.menu-card');
  cards.forEach(card => {
    if (category === 'all' || card.dataset.cat === category) {
      card.classList.remove('hidden');
      card.style.animation = 'fadeUp 0.4s ease both';
    } else {
      card.classList.add('hidden');
    }
  });
}

// ===== ORDER MODAL =====
const orderModal = document.getElementById('orderModal');

function openOrderModal(itemName, itemPrice) {
  orderModal.classList.add('open');
  document.body.style.overflow = 'hidden';

  const hint    = document.getElementById('modal-item-hint');
  const textarea = document.getElementById('o-items');

  if (itemName) {
    hint.textContent = `(${itemName} ${itemPrice} pre-filled)`;
    textarea.value = `1x ${itemName} – ${itemPrice}`;
    textarea.focus();
  } else {
    hint.textContent = '';
    textarea.value = '';
  }
}

function closeOrderModal(event) {
  // Close if clicking overlay background or the close button
  if (!event || event.target === orderModal || event.currentTarget.classList.contains('modal-close')) {
    orderModal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    orderModal.classList.remove('open');
    document.body.style.overflow = '';
  }
});

function submitOrder(event) {
  event.preventDefault();

  const name  = document.getElementById('o-name').value.trim();
  const phone = document.getElementById('o-phone').value.trim();
  const type  = document.getElementById('o-type').value;
  const items = document.getElementById('o-items').value.trim();
  const notes = document.getElementById('o-notes').value.trim();

  // Build WhatsApp message
  let msg = `Hello The Roost Restaurant! 🐦\n\n`;
  msg += `*New Order Request*\n`;
  msg += `━━━━━━━━━━━━━━━━\n`;
  msg += `👤 Name: ${name}\n`;
  msg += `📱 Phone: ${phone}\n`;
  msg += `🛍️ Order Type: ${type}\n`;
  msg += `━━━━━━━━━━━━━━━━\n`;
  msg += `🍽️ Order:\n${items}\n`;
  if (notes) msg += `\n📝 Notes: ${notes}\n`;
  msg += `━━━━━━━━━━━━━━━━\n`;
  msg += `Thank you!`;

  const encodedMsg = encodeURIComponent(msg);
  const whatsappURL = `https://wa.me/18677772727?text=${encodedMsg}`;

  // Open WhatsApp
  window.open(whatsappURL, '_blank');

  // Show success feedback
  showToast('Order sent! We\'ll confirm via WhatsApp shortly. 🎉');

  // Close modal
  orderModal.classList.remove('open');
  document.body.style.overflow = '';

  // Reset form
  event.target.reset();
}

// ===== CONTACT FORM =====
function submitContactForm(event) {
  event.preventDefault();
  showToast('Message sent! We\'ll get back to you soon. ✉️');
  event.target.reset();
}

// ===== TOAST NOTIFICATION =====
function showToast(message) {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 32px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: #1A1208;
    color: #FAF5EC;
    padding: 14px 28px;
    border-radius: 50px;
    font-family: 'Jost', sans-serif;
    font-size: 0.95rem;
    font-weight: 500;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    z-index: 99999;
    border: 1px solid rgba(201,168,64,0.3);
    opacity: 0;
    transition: all 0.35s ease;
    white-space: nowrap;
  `;
  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  // Auto remove
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Ensure Home is shown on load
  showPage('home');

  // Handle nav clicks via href hash
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const pageId = link.getAttribute('href').replace('#', '');
      const pages = ['home', 'menu', 'about', 'gallery', 'contact'];
      if (pages.includes(pageId)) {
        e.preventDefault();
        showPage(pageId);
      }
    });
  });
});
