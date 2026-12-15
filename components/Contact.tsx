import { contact } from "@/data";
import FadeInSection from "./FadeInSection";

const Contact = () => {
  return (
    <FadeInSection id="contact" className="border-t border-line pb-24 pt-[88px]">
      <p className="mb-3 font-mono text-[13px] uppercase tracking-[0.06em] text-accent">
        Contact
      </p>
      <h2 className="mb-4 max-w-[640px] text-[32px] font-semibold leading-[1.15] tracking-[-0.01em] text-fg md:text-[40px]">
        {contact.heading}
      </h2>
      <p className="mb-8 max-w-[560px] text-muted">{contact.description}</p>
      <div className="flex flex-wrap gap-3">
        <a
          href={`mailto:${contact.email}`}
          className="inline-flex min-h-12 items-center rounded-[10px] bg-accent px-[22px] font-medium text-on-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {contact.email}
        </a>
        <a
          href={contact.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center rounded-[10px] border border-line px-[22px] font-medium text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          LinkedIn
        </a>
        <a
          href={contact.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center rounded-[10px] border border-line px-[22px] font-medium text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          GitHub
        </a>
      </div>
    </FadeInSection>
  );
};

export default Contact;
