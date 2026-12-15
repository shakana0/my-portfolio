import { lab, contact } from "@/data";
import FadeInSection from "./FadeInSection";

const Lab = () => {
  return (
    <FadeInSection id="projects" className="border-t border-line py-[72px]">
      <p className="mb-3 font-mono text-[13px] uppercase tracking-[0.06em] text-accent">
        03 / Lab
      </p>
      <h2 className="mb-3 text-[28px] font-semibold leading-[1.2] tracking-[-0.01em] text-fg md:text-[34px]">
        Built on my own time
      </h2>
      <p className="mb-10 max-w-[680px] text-muted">
        Personal projects where I try things before I need them at work. Each README says what
        is built and what is next.
      </p>
      <div className="flex flex-col border-t border-line">
        {lab.map((project) => (
          <div
            key={project.name}
            className="flex flex-wrap items-baseline gap-x-8 gap-y-2 border-b border-line py-6"
          >
            <div className="flex-[1_1_260px]">
              <div className="text-[19px] font-semibold text-fg">{project.name}</div>
              <div className="font-mono text-xs text-accent">{project.status}</div>
            </div>
            <div className="flex-[999_1_380px] text-[15px] text-muted">
              {project.description}
            </div>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-none font-medium text-accent"
            >
              Repo →
            </a>
          </div>
        ))}
      </div>
      <p className="mt-6">
        <a
          href={contact.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent"
        >
          More on GitHub →
        </a>
      </p>
    </FadeInSection>
  );
};

export default Lab;
