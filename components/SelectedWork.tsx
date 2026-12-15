import { selectedWork } from "@/data";
import FadeInSection from "./FadeInSection";

const SelectedWork = () => {
  return (
    <FadeInSection id="work" className="border-t border-line py-[72px]">
      <p className="mb-3 font-mono text-[13px] uppercase tracking-[0.06em] text-accent">
        01 / Selected work
      </p>
      <h2 className="mb-3 text-[28px] font-semibold leading-[1.2] tracking-[-0.01em] text-fg md:text-[34px]">
        Platform work from a real enterprise assignment
      </h2>
      <p className="mb-10 max-w-[680px] text-muted">
        Described at the level of method and decisions.
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
        {selectedWork.map((item) => (
          <article
            key={item.tag}
            className="flex flex-col gap-4 rounded-[14px] border border-line bg-surface p-7"
          >
            <p className="font-mono text-xs text-muted">{item.tag}</p>
            <h3 className="text-[22px] font-semibold leading-[1.3] text-fg">
              {item.title}
            </h3>
            <p className="text-[15px] text-muted">{item.description}</p>
            <ul className="flex flex-col gap-1.5 pl-[18px] text-[15px] text-fg">
              {item.bullets.map((bullet) => (
                <li key={bullet} className="list-disc">
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="mt-auto border-t border-line pt-4">
              <div className="font-mono text-xl text-accent">
                {item.metricValue}
              </div>
              <div className="text-sm text-muted">{item.metricCaption}</div>
            </div>
          </article>
        ))}
      </div>
    </FadeInSection>
  );
};

export default SelectedWork;
