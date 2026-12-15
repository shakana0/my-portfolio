import { principles } from "@/data";
import FadeInSection from "./FadeInSection";

const HowIWork = () => {
  return (
    <FadeInSection className="border-t border-line py-[72px]">
      <p className="mb-3 font-mono text-[13px] uppercase tracking-[0.06em] text-accent">
        02 / How I work
      </p>
      <h2 className="mb-10 text-[28px] font-semibold leading-[1.2] tracking-[-0.01em] text-fg md:text-[34px]">
        Evidence before conclusions
      </h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-8">
        {principles.map((principle) => (
          <div key={principle.number}>
            <div className="mb-2 font-mono text-[13px] text-accent">{principle.number}</div>
            <div className="mb-1.5 font-semibold text-fg">{principle.title}</div>
            <div className="text-[15px] text-muted">{principle.description}</div>
          </div>
        ))}
      </div>
    </FadeInSection>
  );
};

export default HowIWork;
