"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 p-8 text-center">
        <CheckCircle2 className="h-12 w-12 text-primary" />
        <h3 className="mt-4 text-xl font-extrabold text-foreground">
          Message Sent!
        </h3>
        <p className="mt-2 max-w-md text-sm text-muted">
          Thanks for reaching out, <strong>{name}</strong>. Our TravelGo support
          team will reply to <strong>{email}</strong> within 24 hours.
        </p>
        <div className="mt-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setName("");
              setEmail("");
              setSubject("");
              setMessage("");
              setSubmitted(false);
            }}
          >
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Your Name"
        name="name"
        placeholder="e.g. Vugar Aliyev"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <Input
        label="Your Email"
        name="email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <Input
        label="Subject"
        name="subject"
        placeholder="Trip inquiry, custom package, support..."
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        required
      />

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Your Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us where you'd like to travel or how we can help..."
          required
          className="w-full rounded-xl border border-border bg-surface p-3.5 text-sm text-foreground placeholder:text-muted transition-colors hover:border-primary/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <Button type="submit" variant="primary" size="lg" fullWidth>
        <Send className="h-4 w-4" />
        Send Message
      </Button>
    </form>
  );
}
