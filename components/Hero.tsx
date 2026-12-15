import { hero } from "@/data";
import FadeInSection from "./FadeInSection";

const Hero = () => {
  return (
    <FadeInSection className="flex flex-wrap items-center gap-14 pb-[88px] pt-24">
      <div className="min-w-0 flex-[999_1_520px]">
        <p className="mb-5 font-mono text-[13px] uppercase tracking-[0.06em] text-accent">
          {hero.eyebrow}
        </p>
        <h1 className="mb-6 max-w-[640px] text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-fg md:text-[52px]">
          {hero.heading}
        </h1>
        <p className="mb-8 max-w-[600px] text-lg text-muted md:text-[19px]">
          {hero.description}
        </p>
        <div className="mb-8 flex flex-wrap gap-3">
          <a
            href={hero.ctaPrimary.href}
            className="inline-flex min-h-12 items-center rounded-[10px] bg-accent px-[22px] font-medium text-on-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {hero.ctaPrimary.label}
          </a>
          <a
            href={hero.ctaSecondary.href}
            className="inline-flex min-h-12 items-center rounded-[10px] border border-line px-[22px] font-medium text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {hero.ctaSecondary.label}
          </a>
        </div>
        <p className="font-mono text-[13px] text-muted">{hero.meta}</p>
      </div>

      <figure className="m-0 min-w-0 flex-[1_1_360px] rounded-[14px] border border-line bg-surface p-7">
        <figcaption className="mb-5 font-mono text-xs uppercase tracking-[0.06em] text-muted">
          {hero.diagramCaption}
        </figcaption>
        <div className="ml-1.5 flex flex-col gap-[22px] border-l border-dashed border-accent pl-[22px]">
          {hero.diagramSteps.map((step) => (
            <div key={step.title} className="relative">
              <span className="absolute -left-[28px] top-[7px] h-[11px] w-[11px] rounded-sm bg-accent" />
              <div className="font-semibold text-fg">{step.title}</div>
              <div className="text-sm text-muted">{step.description}</div>
            </div>
          ))}
        </div>
      </figure>
    </FadeInSection>
  );
};

export default Hero;
