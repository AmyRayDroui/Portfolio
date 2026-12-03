import type { ReactNode } from "react";
import { contact } from "@/content/site";

const external = { target: "_blank", rel: "noopener" } as const;

/** Tags usable in messages/en.json rich text, like <email>…</email> or <b>…</b>. */
export const richTags = {
  b: (chunks: ReactNode) => <strong className="font-medium text-white">{chunks}</strong>,
  email: (chunks: ReactNode) => <a className="text-coral" href={`mailto:${contact.email}`}>{chunks}</a>,
  phone: (chunks: ReactNode) => <a className="text-coral" href={contact.phoneHref}>{chunks}</a>,
  github: (chunks: ReactNode) => <a className="text-coral" href={contact.github} {...external}>{chunks}</a>,
  linkedin: (chunks: ReactNode) => <a className="text-coral" href={contact.linkedin} {...external}>{chunks}</a>,
};

/** Values used inside messages, like {emailAddress} and {phoneNumber}. */
export const richValues = { emailAddress: contact.email, phoneNumber: contact.phoneDisplay };

type RichTranslator = { rich: (key: string, values: Record<string, unknown>) => ReactNode };

/**
 * Rich text at a computed path, like "jobs.maris.bullets.0". The typed `t.rich` only accepts
 * literal keys, so list items go through this. The path must exist in messages/en.json.
 */
export const richAt = (t: unknown, key: string, values: Record<string, unknown> = {}) =>
  (t as RichTranslator).rich(key, { ...richTags, ...richValues, ...values });
