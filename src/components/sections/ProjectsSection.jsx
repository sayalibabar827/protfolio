import { projectsData } from '../../data/portfolioData';
import { ProjectCard } from '../ui/ProjectCard';
import { SectionHeading } from '../ui/SectionHeading';

export function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={projectsData.eyebrow}
          heading={projectsData.heading}
          description={projectsData.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projectsData.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenDetails={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
