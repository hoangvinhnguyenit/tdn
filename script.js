const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Menu trên điện thoại
$('.burger').addEventListener('click', (e) => {
  const open = $('.menu').classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open);
});

// Link "#" chưa có trang đích: không nhảy lên đầu trang
$$('a[href="#"]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));

// Slider thông báo
const track = $('.track');
$$('.slider .arrow').forEach((btn) => btn.addEventListener('click', () => {
  const step = track.firstElementChild.offsetWidth + 15;
  const end = track.scrollWidth - track.clientWidth - 5;
  const dir = Number(btn.dataset.dir);
  if (dir > 0 && track.scrollLeft >= end) track.scrollTo({ left: 0, behavior: 'smooth' });
  else if (dir < 0 && track.scrollLeft <= 5) track.scrollTo({ left: end + 5, behavior: 'smooth' });
  else track.scrollBy({ left: dir * step, behavior: 'smooth' });
}));

// Tab chuyên mục cán bộ: đổi thứ tự thẻ (thay bằng dữ liệu thật của từng mục khi có)
const cards = $('#staff-cards');
const original = cards ? [...cards.children] : [];
$$('.tabs button').forEach((tab, i) => tab.addEventListener('click', () => {
  $$('.tabs button').forEach((t) => t.setAttribute('aria-selected', t === tab));
  cards.append(...original.slice(i), ...original.slice(0, i));
}));

// Nút yêu thích
$$('.like').forEach((b) => b.addEventListener('click', () => {
  b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
}));

// Clip hướng dẫn: dán link nhúng (ví dụ https://www.youtube.com/embed/ID) vào đây
const VIDEO_URL = '';
$('.play')?.addEventListener('click', () => {
  if (VIDEO_URL) window.open(VIDEO_URL, '_blank', 'noopener');
  else alert('Clip hướng dẫn đang được cập nhật.');
});

// Form liên hệ: chưa có máy chủ nhận dữ liệu
$('#contact')?.addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.querySelector('output').textContent = 'Bản demo: nội dung chưa được gửi đi. Vui lòng gọi 0961300246.';
});

// Co giãn khối ảnh banner theo màn hình
const box = $('.art-box');
const fit = () => {
  const k = Math.min(1, box.clientWidth / 580);
  $('.art').style.transform = `scale(${k})`;
  box.style.height = `${580 * k}px`;
};
if (box) {
  addEventListener('resize', fit);
  fit();
}

// Số năm kinh nghiệm chạy dần
const num = $('[data-count]');
if (num && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const target = Number(num.dataset.count);
  let n = 0;
  num.textContent = n;
  const timer = setInterval(() => { num.textContent = ++n; if (n >= target) clearInterval(timer); }, 60);
}

// Nút lên đầu trang
addEventListener('scroll', () => $('.to-top').classList.toggle('show', scrollY > 600), { passive: true });

// Trang khoa: thẻ tin ở banner
const slides = $$('.slide');
$$('.dot').forEach((dot, i) => dot.addEventListener('click', () => {
  slides.forEach((s, j) => { s.hidden = i !== j; });
  $$('.dot').forEach((d) => d.setAttribute('aria-current', d === dot));
}));

// Trang khoa: sinh viên ưu tú
const people = $$('.student');
let current = 0;
$$('[data-student]').forEach((b) => b.addEventListener('click', () => {
  people[current].hidden = true;
  current = (current + Number(b.dataset.student) + people.length) % people.length;
  people[current].hidden = false;
}));
