import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const media = gsap.matchMedia();

media.add(
	{
		reduceMotion: '(prefers-reduced-motion: reduce)',
		noPreference: '(prefers-reduced-motion: no-preference)',
	},
	(context) => {
		const { reduceMotion } = context.conditions;
		const revealItems = gsap.utils.toArray('.reveal');

		if (reduceMotion) {
			gsap.set(revealItems, { autoAlpha: 1, clearProps: 'transform' });
			return;
		}

		if (document.querySelector('.home-hero')) {
			gsap
				.timeline({ defaults: { ease: 'power3.out' } })
				.from('.hero-kicker', { y: 18, autoAlpha: 0, duration: 0.6 })
				.from('.home-hero h1', { y: 34, autoAlpha: 0, duration: 0.85 }, '-=0.25')
				.from('.hero-description, .hero-actions', { y: 18, autoAlpha: 0, duration: 0.65 }, '-=0.4');
		} else {
			gsap.from('.page-hero-content > *', {
				y: 24,
				autoAlpha: 0,
				duration: 0.75,
				stagger: 0.12,
				ease: 'power2.out',
			});
		}

		revealItems.forEach((element) => {
			gsap.fromTo(
				element,
				{ y: 24, autoAlpha: 0 },
				{
					y: 0,
					autoAlpha: 1,
					duration: 0.7,
					ease: 'power2.out',
					scrollTrigger: {
						trigger: element,
						start: 'top 88%',
						once: true,
					},
				},
			);
		});

		gsap.to('.scroll-progress', {
			scaleX: 1,
			ease: 'none',
			scrollTrigger: {
				trigger: document.documentElement,
				start: 'top top',
				end: 'bottom bottom',
				scrub: true,
			},
		});
	},
);