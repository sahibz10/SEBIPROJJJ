"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      "This preview does not send enquiries yet. Connect your contact inbox or form service before publishing.",
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Full name
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          Mobile number
          <input
            autoComplete="tel"
            inputMode="tel"
            name="phone"
            required
            type="tel"
          />
        </label>
      </div>
      <label>
        What would you like help with?
        <textarea name="message" rows={4} />
      </label>
      <button className="button button-gold form-submit" type="submit">
        Request a call <span aria-hidden="true">↗</span>
      </button>
      <p aria-live="polite" className="form-notice">
        {notice}
      </p>
    </form>
  );
}
