import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const progressBar = document.querySelector('.scroll-progress-bar');
const motion = gsap.matchMedia();

motion.add(
	{
		reducedMotion: '(prefers-reduced-motion: reduce)',
		smallScreen: '(max-width: 700px)',
	},
	({ conditions }) => {
		if (conditions.reducedMotion) return;

		const distance = conditions.smallScreen ? 16 : 28;
		const homeHero = document.querySelector('.home-hero');

		if (homeHero) {
			const introItems = [
				homeHero.querySelector('.hero-kicker'),
				homeHero.querySelector('h1'),
				homeHero.querySelector('.hero-description'),
				homeHero.querySelector('.hero-actions'),
			].filter(Boolean);

			gsap.timeline({ defaults: { duration: 0.7, ease: 'power2.out' } }).from(introItems, {
				autoAlpha: 0,
				y: distance,
				stagger: 0.12,
			});
		}

		const pageHero = document.querySelector('.page-hero');
		if (pageHero) {
			const headerItems = [
				...pageHero.querySelectorAll('.page-hero-content > *'),
				pageHero.querySelector('.page-hero-caption'),
			].filter(Boolean);

			gsap.from(headerItems, {
				autoAlpha: 0,
				y: distance,
				duration: 0.75,
				ease: 'power2.out',
				stagger: 0.1,
			});
		}

		document.querySelectorAll('.reveal').forEach((element) => {
			gsap.from(element, {
				autoAlpha: 0,
				y: distance,
				duration: 0.65,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: element,
					start: 'top 88%',
					toggleActions: 'play none none reverse',
				},
			});
		});

		if (progressBar) {
			gsap.to(progressBar, {
				scaleX: 1,
				ease: 'none',
				scrollTrigger: {
					start: 0,
					end: 'max',
					scrub: true,
				},
			});
		}
	},
);

if (document.readyState === 'complete') {
	ScrollTrigger.refresh();
} else {
	window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
