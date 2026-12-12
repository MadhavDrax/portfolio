"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { person } from "@/lib/data";
import type { Strings } from "@/lib/i18n";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { SocialRow } from "@/components/SocialRow";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

export function Contact({ t }: { t: Strings }) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const notify = (message: string) => {
    setToast(message);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 3200);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (!name || !email || !message) {
      notify(t.contactError);
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
    notify(t.contactEmailOpened);
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <SectionTitle>{t.contactTitle}</SectionTitle>

          <div className="contact-grid">
            <div className="contact-card">
              <h3>{t.contactMe}</h3>
              <ul className="contact-info">
                <li>
                  <Icon name="map-pin" size={22} />
                  <span>{person.location}</span>
                </li>
                <li>
                  <Icon name="mail" size={22} />
                  <a href={`mailto:${person.email}`}>{person.email}</a>
                </li>
                <li>
                  <Icon name="phone" size={22} />
                  <a href={`tel:${person.phone.replace(/[^\d+]/g, "")}`}>
                    {person.phone}
                  </a>
                </li>
              </ul>
              <div className="contact-socials">
                <SocialRow size={18} gap={18} />
              </div>
            </div>

            <div className="contact-form-wrap">
              <h3>{t.getInTouch}</h3>
              <p>{t.feelFree}</p>
              <form className="contact-form" onSubmit={onSubmit}>
                <label className="sr-only" htmlFor="contact-name">
                  {t.yourName}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  value={values.name}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  placeholder={t.yourName}
                  autoComplete="name"
                  maxLength={100}
                  required
                />

                <label className="sr-only" htmlFor="contact-email">
                  {t.yourEmail}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  placeholder={t.yourEmail}
                  autoComplete="email"
                  maxLength={254}
                  required
                />

                <label className="sr-only" htmlFor="contact-message">
                  {t.yourMessage}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  maxLength={5000}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      message: event.target.value,
                    }))
                  }
                  placeholder={t.yourMessage}
                  required
                />

                <button type="submit" className="btn-outline">
                  <span>{t.send}</span>
                  <Icon name="send" size={17} />
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        className={`toast ${toast ? "is-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast ?? ""}
      </div>
    </section>
  );
}
