import { MISSIONARY } from '../data/missionaryData';

const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

interface EmailJSGlobal {
  init: (options: { publicKey: string }) => void;
  sendForm: (serviceID: string, templateID: string, form: HTMLFormElement) => Promise<unknown>;
}

declare global {
  interface Window {
    emailjs?: EmailJSGlobal;
  }
}

let emailJsInitialized = false;

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface SendContactResult {
  ok: boolean;
  mailtoUrl: string;
  errorMessage?: string;
}

/**
 * Builds a pre-filled mailto: URI targeting Sunday's contact email.
 */
export function buildMailtoUrl({ name, email, subject, message }: ContactPayload): string {
  const emailSubject = subject?.trim() || `Message from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  return `mailto:${MISSIONARY.contactEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Sends a contact form submission via EmailJS, returning a mailto fallback URL on error.
 */
export async function sendContactMessage(
  form: HTMLFormElement,
  payload: ContactPayload
): Promise<SendContactResult> {
  const mailtoUrl = buildMailtoUrl(payload);

  try {
    if (!window.emailjs) {
      throw new Error('EmailJS SDK failed to load.');
    }

    if (!EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
      throw new Error('Missing EmailJS environment variables.');
    }

    if (!emailJsInitialized) {
      window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      emailJsInitialized = true;
    }

    await window.emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
    return { ok: true, mailtoUrl };
  } catch (error) {
    console.error('EmailJS error:', error);
    return {
      ok: false,
      mailtoUrl,
      errorMessage: 'Sorry, your message could not be sent. Please try again.',
    };
  }
}
