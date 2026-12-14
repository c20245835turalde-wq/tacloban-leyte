import type { APIRoute } from 'astro';

export const prerender = false;

const MAX_BODY_BYTES = 8192;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 1200;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(message: string, status: number) {
	return Response.json(
		{ message },
		{
			status,
			headers: { 'Cache-Control': 'no-store' },
		},
	);
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function escapeHtml(value: string): string {
	const entities: Record<string, string> = {
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
		'"': '&quot;',
		"'": '&#39;',
	};

	return value.replace(/[&<>"']/g, (character) => entities[character]);
}

export const POST: APIRoute = async ({ request }) => {
	const origin = request.headers.get('origin');
	if (origin) {
		try {
			if (new URL(origin).origin !== new URL(request.url).origin) {
				return jsonResponse('This request is not allowed.', 403);
			}
		} catch {
			return jsonResponse('This request is not allowed.', 403);
		}
	}

	if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
		return jsonResponse('Please submit the form using the website.', 415);
	}

	const contentLength = Number(request.headers.get('content-length'));
	if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
		return jsonResponse('Your message is too large.', 413);
	}

	let bodyText: string;
	try {
		bodyText = await request.text();
	} catch {
		return jsonResponse('The form submission could not be read.', 400);
	}

	if (new TextEncoder().encode(bodyText).byteLength > MAX_BODY_BYTES) {
		return jsonResponse('Your message is too large.', 413);
	}

	let body: unknown;
	try {
		body = JSON.parse(bodyText);
	} catch {
		return jsonResponse('Please submit a valid form.', 400);
	}

	if (!isRecord(body)) {
		return jsonResponse('Please submit a valid form.', 400);
	}

	const { name, email, message, website } = body;
	if (typeof website === 'string' && website.trim()) {
		return jsonResponse('Thanks, your message has been sent.', 200);
	}

	if (
		typeof name !== 'string' ||
		typeof email !== 'string' ||
		typeof message !== 'string'
	) {
		return jsonResponse('Please provide your name, a valid email, and a message.', 400);
	}

	const cleanName = name.trim();
	const cleanEmail = email.trim();
	const cleanMessage = message.trim();

	if (
		!cleanName ||
		cleanName.length > MAX_NAME_LENGTH ||
		cleanEmail.length > MAX_EMAIL_LENGTH ||
		!EMAIL_PATTERN.test(cleanEmail) ||
		!cleanMessage ||
		cleanMessage.length > MAX_MESSAGE_LENGTH
	) {
		return jsonResponse('Please check your name, email address, and message, then try again.', 400);
	}

	const apiKey = import.meta.env.RESEND_API_KEY;
	const contactEmail = import.meta.env.CONTACT_TO_EMAIL;
	const fromEmail = import.meta.env.CONTACT_FROM_EMAIL;
	if (!apiKey || !contactEmail || !fromEmail) {
		console.error(
			'Email delivery is missing RESEND_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL.',
		);
		return jsonResponse('Email delivery is not configured. Please try again later.', 503);
	}

	const safeName = escapeHtml(cleanName);
	const safeEmail = escapeHtml(cleanEmail);
	const safeMessage = escapeHtml(cleanMessage).replace(/\r?\n/g, '<br>');
	const subject = `Visitor inquiry from ${cleanName}`;
	const html = `<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:28px 12px;background-color:#f6f8fb;color:#34404f;font-family:Arial,Helvetica,sans-serif;">
	<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
		<tr>
			<td align="center">
				<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;border:1px solid #d8e0e9;border-radius:12px;background-color:#ffffff;border-collapse:separate;border-spacing:0;overflow:hidden;">
					<tr>
						<td style="padding:24px 26px;background-color:#2d57c7;">
							<p style="margin:0 0 8px;color:#f0b097;font-size:13px;font-weight:700;letter-spacing:1.5px;">LEYTE VISITOR DESK</p>
							<h1 style="margin:0;color:#ffffff;font-size:22px;line-height:1.35;">New visitor message</h1>
							<p style="margin:6px 0 0;color:#e8edff;font-size:13px;line-height:1.5;">A new message was sent from your contact form.</p>
						</td>
					</tr>
					<tr>
						<td style="padding:24px 26px;">
							<h2 style="margin:0 0 18px;color:#34404f;font-size:16px;">Contact details</h2>
							<p style="margin:0 0 12px;color:#34404f;font-size:14px;line-height:1.6;"><strong style="color:#b65337;">Name:</strong> ${safeName}</p>
							<p style="margin:0 0 22px;color:#34404f;font-size:14px;line-height:1.6;"><strong style="color:#b65337;">Email:</strong> <a href="mailto:${safeEmail}" style="color:#2d57c7;text-decoration:underline;">${safeEmail}</a></p>
							<h2 style="margin:0 0 10px;color:#34404f;font-size:14px;">Message</h2>
							<div style="padding:14px 16px;border-left:4px solid #b65337;border-radius:0 4px 4px 0;background-color:#edf1f6;color:#34404f;font-size:14px;line-height:1.7;overflow-wrap:anywhere;">${safeMessage}</div>
						</td>
					</tr>
					<tr>
						<td style="padding:14px 26px;border-top:1px solid #d8e0e9;background-color:#f6f8fb;color:#687586;font-size:12px;line-height:1.6;">
							Sent from the Leyte Visitor Desk. Reply directly to this email to respond.
						</td>
					</tr>
				</table>
			</td>
		</tr>
	</table>
</body>
</html>`;

	let resendResponse: Response;
	try {
		resendResponse = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${apiKey}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				from: `Leyte Visitor Desk <${fromEmail}>`,
				to: [contactEmail],
				reply_to: cleanEmail,
				subject,
				html,
				text: [
					`Name: ${cleanName}`,
					`Email: ${cleanEmail}`,
					'',
					cleanMessage,
				].join('\n'),
			}),
		});
	} catch (error) {
		console.error(
			'Could not reach the email provider.',
			error instanceof Error ? error.message : 'Unknown network error.',
		);
		return jsonResponse('We could not send your message just now. Please try again later.', 502);
	}

	if (!resendResponse.ok) {
		let providerError: unknown;
		try {
			providerError = await resendResponse.json();
		} catch {
			providerError = null;
		}

		const providerCode =
			isRecord(providerError) && typeof providerError.name === 'string'
				? providerError.name
				: 'unknown_error';
		const providerMessage =
			isRecord(providerError) && typeof providerError.message === 'string'
				? providerError.message
				: 'No error details were returned.';
		const safeMessage = providerMessage
			.split(contactEmail)
			.join('[recipient]')
			.split(fromEmail)
			.join('[sender]')
			.split(cleanEmail)
			.join('[reply-to]')
			.slice(0, 300);
		console.error(
			`The email provider rejected a visitor message (HTTP ${resendResponse.status}, ${providerCode}): ${safeMessage}`,
		);
		return jsonResponse('We could not send your message just now. Please try again later.', 502);
	}

	return jsonResponse('Your message has been sent. Thank you for getting in touch.', 200);
};
