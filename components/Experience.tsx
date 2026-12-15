import { experience, certifications, learning } from "@/data";
import FadeInSection from "./FadeInSection";

const Experience = () => {
  return (
    <FadeInSection id="experience" className="border-t border-line py-[72px]">
      <p className="mb-3 font-mono text-[13px] uppercase tracking-[0.06em] text-accent">
        04 / Experience
      </p>
      <h2 className="mb-10 text-[28px] font-semibold leading-[1.2] tracking-[-0.01em] text-fg md:text-[34px]">
        From full-stack to platform
      </h2>
      <div className="ml-1 flex flex-col gap-8 border-l border-line pl-7">
        {experience.map((entry) => (
          <div key={entry.period} className="flex flex-wrap gap-x-8 gap-y-1">
            <div className="flex-[0_0_190px] pt-[3px] font-mono text-[13px] text-muted">
              {entry.period}
            </div>
            <div className="flex-[1_1_360px]">
              <div className="text-lg font-semibold text-fg">{entry.role}</div>
              <div className="text-[15px] text-fg">{entry.org}</div>
              {(entry.officialTitle || entry.note) && (
                <div className="text-sm text-muted">{entry.officialTitle ?? entry.note}</div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap gap-6">
        <div className="flex-[1_1_320px] rounded-[14px] bg-soft p-6">
          <div className="mb-2 font-mono text-xs uppercase tracking-[0.06em] text-muted">
            Certifications
          </div>
          <div className="text-[15px] text-fg">{certifications}</div>
        </div>
        <div className="flex-[1_1_320px] rounded-[14px] bg-soft p-6">
          <div className="mb-2 font-mono text-xs uppercase tracking-[0.06em] text-muted">
            Currently learning
          </div>
          <div className="text-[15px] text-fg">{learning}</div>
        </div>
      </div>
    </FadeInSection>
  );
};

export default Experience;
