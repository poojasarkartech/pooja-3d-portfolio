// Sends the contact form through Formspree (https://formspree.io).
// The form ID comes from the VITE_FORMSPREE_FORM_ID environment variable (see .env.example).
// It resolves only when Formspree confirms the message was received; otherwise it throws.

const FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID;

export const isContactConfigured = Boolean(FORM_ID && FORM_ID.trim() && FORM_ID.trim() !== "your_form_id_here");

export async function sendMessage({ name, phone, email, message }) {
  if (!isContactConfigured) {
    throw new Error("The contact form isn't connected yet. Please try again later or reach out on Instagram.");
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(`https://formspree.io/f/${encodeURIComponent(FORM_ID.trim())}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, phone, email, message, _replyto: email, _subject: `New message from ${name} (Tech Pooja AI website)` }),
      signal: controller.signal,
    });
    if (!res.ok) {
      let detail = "";
      try {
        const data = await res.json();
        detail = data?.errors?.map(e => e.message).join(" ") || "";
      } catch { /* ignore */ }
      throw new Error(detail || `The message could not be sent (error ${res.status}). Please try again.`);
    }
    return true;
  } catch (err) {
    if (err.name === "AbortError") throw new Error("The request timed out. Please check your connection and try again.");
    if (err instanceof TypeError) throw new Error("Network error. Please check your connection and try again.");
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

export function validate({ name, phone, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Please enter your full name.";
  else if (name.trim().length < 2) errors.name = "Name looks too short.";
  const digits = phone.replace(/\D/g, "");
  if (!phone.trim()) errors.phone = "Please enter your phone number.";
  else if (!/^\+?[\d\s()-]+$/.test(phone.trim()) || digits.length < 7 || digits.length > 15) errors.phone = "Enter a valid phone number (7 to 15 digits, + allowed).";
  if (!email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = "Enter a valid email address, like name@example.com.";
  if (!message.trim()) errors.message = "Please write a message.";
  else if (message.trim().length < 20) errors.message = `Message is too short (${message.trim().length}/20 characters).`;
  return errors;
}
