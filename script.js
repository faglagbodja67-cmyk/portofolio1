document.addEventListener('DOMContentLoaded', function(){
	const nav = document.getElementById('site-nav');
	const toggle = document.getElementById('nav-toggle');

	toggle.addEventListener('click', () => {
		nav.classList.toggle('open');
		toggle.classList.toggle('open');
	});

	// Smooth scroll for internal links
	document.querySelectorAll('a[href^="#"]').forEach(a => {
		a.addEventListener('click', function(e){
			const target = this.getAttribute('href');
			if(target === '#') return;
			const el = document.querySelector(target);
			if(el){
				e.preventDefault();
				el.scrollIntoView({behavior:'smooth', block:'start'});
				// close nav on mobile
				if(nav.classList.contains('open')) nav.classList.remove('open');
			}
		})
	});
});
