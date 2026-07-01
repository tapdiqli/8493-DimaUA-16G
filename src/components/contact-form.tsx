"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 border border-primary/25 bg-primary/5 p-10 text-center">
        <CheckCircle2 className="size-10 text-primary" />
        <h3 className="font-display text-xl font-semibold">Thanks — message logged</h3>
        <p className="text-sm text-muted-foreground">
          Our editorial desk typically replies within two working days. This demo form
          stores nothing remotely.
        </p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Send another note
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-4 border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name">
          <input id="name" name="name" required className="input-base" placeholder="Full name" />
        </Field>
        <Field label="Email address" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            className="input-base"
            placeholder="name@example.co.uk"
          />
        </Field>
      </div>
      <Field label="Topic" htmlFor="subject">
        <input id="subject" name="subject" required className="input-base" placeholder="What is this about?" />
      </Field>
      <Field label="Message" htmlFor="message">
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="input-base resize-none"
          placeholder="Share your question or correction..."
        />
      </Field>
      <Button type="submit" size="lg" className="w-full">
        Submit message <Send className="size-4" />
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Mock contact form — no data is transmitted. See our privacy policy for details.
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block space-y-1.5">
      <span className="text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}
