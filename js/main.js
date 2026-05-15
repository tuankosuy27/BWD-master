// Main shared JS for UI helpers
document.addEventListener('DOMContentLoaded', () => {
	// Initialize AOS if available
	if (window.AOS) AOS.init({ duration: 700, once: true });

	// Close bootstrap offcanvas when clicking a nav link (mobile)
	try {
		const offcanvasEl = document.getElementById('mobileMenu');
		if (offcanvasEl) {
			const bs = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
			offcanvasEl.querySelectorAll('.nav-btn').forEach(a => {
				a.addEventListener('click', () => {
					if (bs) bs.hide();
				});
			});
		}
	} catch (e) { console.warn('offcanvas helper error', e); }

	// Hero intro animations (animate.css)
	try {
		const title = document.querySelector('.hero-title');
		const sub = document.querySelector('.hero-sub');
		const badge = document.querySelector('.hero-badge');
		if (badge) { badge.classList.add('animate__animated', 'animate__fadeInDown'); }
		setTimeout(() => { if (title) { title.classList.add('animate__animated', 'animate__fadeInLeft'); } }, 120);
		setTimeout(() => { if (sub) { sub.classList.add('animate__animated', 'animate__fadeInUp'); } }, 300);
	} catch (e) { /* ignore */ }
});

// small utility: add animate class when element enters viewport
function animateOnView(selector, klass = 'animate__fadeInUp') {
	if (!('IntersectionObserver' in window)) return;
	document.querySelectorAll(selector).forEach(el => {
		el.classList.add('animate__animated');
		const io = new IntersectionObserver(entries => {
			entries.forEach(entry => { if (entry.isIntersecting) { el.classList.add(klass); io.unobserve(el); } });
		}, { threshold: 0.12 });
		io.observe(el);
	});
}

// Example: animate cards
animateOnView('.fn-card');
