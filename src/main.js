import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Set this to false after the seasonal booking notice is no longer relevant.
const ANNOUNCEMENT_ENABLED = true;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const touchDevice = window.matchMedia('(pointer: coarse)').matches;
const lowPower = navigator.deviceMemory && navigator.deviceMemory <= 4;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

if (!ANNOUNCEMENT_ENABLED) $('#announcement')?.remove();
$('#year').textContent = String(new Date().getFullYear());

const preloader = $('#preloader');
const dismissIntro = () => preloader?.classList.add('done');
$('#skip-intro')?.addEventListener('click', dismissIntro);
if (reducedMotion) dismissIntro();
else window.setTimeout(dismissIntro, 1120);

const menuToggle = $('#menu-toggle');
menuToggle?.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});
$$('.main-nav a').forEach((link) => link.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open menu');
}));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    document.body.classList.remove('menu-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }
});

if (!reducedMotion) {
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.prepend(progress);
  const heroHeading = $('#hero-title');
  const textNodes = [];
  const walker = document.createTreeWalker(heroHeading, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (!part.trim()) fragment.append(document.createTextNode(part));
      else { const word = document.createElement('span'); word.className = 'hero-word'; word.textContent = part; fragment.append(word); }
    });
    node.replaceWith(fragment);
  });
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: .9 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('.reveal').forEach((el) => {
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => el.classList.add('is-visible') });
  });
  $$('.section-title').forEach((el) => {
    ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => el.classList.add('underlined') });
  });
  gsap.from('.hero-word', { opacity: 0, y: 25, filter: 'blur(9px)', duration: 1.05, stagger: .07, delay: .32, ease: 'power3.out' });
  gsap.from('.hero-sub, .hero-actions, .hero-trust', { opacity: 0, y: 15, filter: 'blur(5px)', duration: .8, stagger: .13, delay: .7, ease: 'power2.out' });
  gsap.to('.experience-halo', { rotation: 20, ease: 'none', scrollTrigger: { trigger: '.experience', scrub: 1.6, start: 'top bottom', end: 'bottom top' } });
  gsap.to('.about-seal', { y: -35, ease: 'none', scrollTrigger: { trigger: '.about', scrub: 1.4, start: 'top bottom', end: 'bottom top' } });
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => { progress.style.transform = `scaleX(${self.progress})`; } });
  gsap.to('.hero-photo', { scale: 1.18, yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
  gsap.to('.hero-copy', { yPercent: 16, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
  $$('.photo-frame img').forEach((img) => {
    gsap.fromTo(img, { clipPath: 'inset(0 100% 0 0)', scale: 1.18 }, { clipPath: 'inset(0 0% 0 0)', scale: 1.04, duration: 1.05, ease: 'power3.inOut', scrollTrigger: { trigger: img.closest('.photo-frame'), start: 'top bottom', once: true } });
  });
  $$('.service-card').forEach((card, i) => {
    const img = card.querySelector('img');
    if (img) {
      gsap.fromTo(img, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .88, delay: (i % 2) * .08, ease: 'power3.inOut', scrollTrigger: { trigger: card, start: 'top bottom', once: true } });
      gsap.fromTo(img, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.04, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1.2 } });
    }
  });
  $$('.event-card').forEach((card, i) => {
    gsap.fromTo(card, { rotateY: i % 2 ? 11 : -11, rotateX: 9, z: -130 }, { rotateY: 0, rotateX: 0, z: 0, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 45%', scrub: 1 } });
  });
  if (!touchDevice) {
    $$('.button').forEach((button) => {
      button.addEventListener('pointermove', (event) => {
        const r = button.getBoundingClientRect();
        gsap.to(button, { x: (event.clientX - r.left - r.width / 2) * .1, y: (event.clientY - r.top - r.height / 2) * .16, duration: .3, overwrite: true });
      });
      button.addEventListener('pointerleave', () => gsap.to(button, { x: 0, y: 0, duration: .45, ease: 'back.out(1.8)', overwrite: true }));
    });
  }
} else {
  $$('.reveal').forEach((el) => el.classList.add('is-visible'));
  $$('.section-title').forEach((el) => el.classList.add('underlined'));
}

// Small, responsive 3D tilt. Coarse pointers keep the cards flat for legibility.
if (!reducedMotion && !touchDevice) {
  $$('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
  const cursor = $('#cursor');
  let cx = -50, cy = -50, tx = -50, ty = -50;
  window.addEventListener('pointermove', (event) => { tx = event.clientX; ty = event.clientY; cursor.style.opacity = '1'; }, { passive: true });
  const animateCursor = () => {
    cx += (tx - cx) * .16; cy += (ty - cy) * .16;
    cursor.style.left = `${cx}px`; cursor.style.top = `${cy}px`;
    requestAnimationFrame(animateCursor);
  };
  animateCursor();
  $$('a, button, summary').forEach((el) => {
    el.addEventListener('pointerenter', () => cursor.classList.add('active'));
    el.addEventListener('pointerleave', () => cursor.classList.remove('active'));
  });
}

// Coverflow testimonials, with controls, slow advance, hover pause and touch swipe.
const cards = $$('.story-card');
const dotsWrap = $('#story-dots');
let activeStory = 1;
let carouselPaused = false;
const showStory = (index) => {
  activeStory = (index + cards.length) % cards.length;
  cards.forEach((card, i) => {
    const distance = (i - activeStory + cards.length) % cards.length;
    const position = distance === 0 ? 'center' : distance === 1 ? 'right' : 'left';
    card.dataset.position = position;
    card.setAttribute('aria-hidden', String(position !== 'center'));
  });
  [...dotsWrap.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === activeStory)));
};
cards.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.type = 'button'; dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
  dot.addEventListener('click', () => showStory(i));
  dotsWrap.append(dot);
});
$('#story-prev')?.addEventListener('click', () => showStory(activeStory - 1));
$('#story-next')?.addEventListener('click', () => showStory(activeStory + 1));
showStory(activeStory);
$('#story-stage')?.addEventListener('pointerenter', () => { carouselPaused = true; });
$('#story-stage')?.addEventListener('pointerleave', () => { carouselPaused = false; });
$('#story-stage')?.addEventListener('focusin', () => { carouselPaused = true; });
$('#story-stage')?.addEventListener('focusout', () => { carouselPaused = false; });
if (!reducedMotion) window.setInterval(() => { if (!carouselPaused && !document.hidden) showStory(activeStory + 1); }, 6500);
let touchStart = 0;
$('#story-stage')?.addEventListener('touchstart', (event) => { touchStart = event.changedTouches[0].screenX; }, { passive: true });
$('#story-stage')?.addEventListener('touchend', (event) => {
  const difference = event.changedTouches[0].screenX - touchStart;
  if (Math.abs(difference) > 40) showStory(activeStory + (difference < 0 ? 1 : -1));
}, { passive: true });

// The hero uses an actual photograph. Its depth comes from camera movement and light rings.
if (!reducedMotion && !touchDevice) {
  const photo = $('.hero-photo');
  const hero = $('.hero');
  const moveX = gsap.quickTo(photo, 'x', { duration: 1.1, ease: 'power2.out' });
  hero?.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    moveX(((event.clientX - rect.left) / rect.width - .5) * 22);
  }, { passive: true });
  hero?.addEventListener('pointerleave', () => moveX(0));
}

// Refresh after fonts and layout changes so section triggers stay aligned.
window.addEventListener('load',()=>{if(!reducedMotion)ScrollTrigger.refresh();});
