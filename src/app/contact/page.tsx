import React from "react";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-heading-3 text-dark-900">Contact Us</h1>
      <p className="mb-4 text-body text-dark-700">
        Have questions or feedback? Fill out the form below or email us at <a href="mailto:support@example.com" className="text-blue-600 underline">support@example.com</a>.
      </p>
      <form className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-caption text-dark-900 mb-1">Name</label>
          <input id="name" name="name" type="text" className="w-full rounded border border-light-300 px-3 py-2" required />
        </div>
        <div>
          <label htmlFor="email" className="block text-caption text-dark-900 mb-1">Email</label>
          <input id="email" name="email" type="email" className="w-full rounded border border-light-300 px-3 py-2" required />
        </div>
        <div>
          <label htmlFor="message" className="block text-caption text-dark-900 mb-1">Message</label>
          <textarea id="message" name="message" rows={4} className="w-full rounded border border-light-300 px-3 py-2" required />
        </div>
        <button type="submit" className="rounded bg-dark-900 px-6 py-2 text-white hover:bg-dark-700">Send</button>
      </form>
    </main>
  );
}
