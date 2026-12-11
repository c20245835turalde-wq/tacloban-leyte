import { Resend } from 'resend';
import { CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';

export const prerender = false;

const validTopics = new Set([
	'Getting around Leyte',
	'Landmarks and local history',
	'Festivals and cultural events',
	'Responsible island visits',
	'Other visitor feedback',
]);

function readText(formData, name) {
	const value = formData.get(name);
	return typeof value === 'string' ? value.trim() : '';
}

export async function POST({ request, redirect }) {
	let formData;
	try {
		formData = await request.formData();
	} catch (error) {
		console.error('Could not parse visitor contact form data.', error);
		return redirect('/error', 303);
	}

	if (readText(formData, 'website')) {
		return redirect('/thanks', 303);
	}

	const name = readText(formData, 'name');
	const email = readText(formData, 'email');
	const topic = readText(formData, 'topic');
	const message = readText(formData, 'message');
	const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

	if (
		!name ||
		name.length > 100 ||
		email.length > 254 ||
		!emailIsValid ||
		!validTopics.has(topic) ||
		message.length < 10 ||
		message.length > 2000
	) {
		return redirect('/error', 303);
	}

	const apiKey = RESEND_API_KEY?.trim();
	const recipient = CONTACT_TO_EMAIL?.trim();
	if (!apiKey || !recipient) {
		console.error('Contact form is missing RESEND_API_KEY or CONTACT_TO_EMAIL.');
		return redirect('/error', 303);
	}

	const resend = new Resend(apiKey);
	try {
		const { error } = await resend.emails.send({
			from: 'Leyte Visitor Guide <onboarding@resend.dev>',
			to: recipient,
			replyTo: email,
			subject: 'New visitor inquiry — Leyte cultural guide',
			text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
		});

		if (error) {
			console.error('Resend rejected the visitor inquiry:', error.message);
			return redirect('/error', 303);
		}
	} catch (error) {
		const detail = error instanceof Error ? error.message : 'Unknown provider error';
		console.error('Could not deliver the visitor inquiry through Resend:', detail);
		return redirect('/error', 303);
	}

	return redirect('/thanks', 303);
}
