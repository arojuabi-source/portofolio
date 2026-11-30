import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import type { KeyboardEvent } from 'react';
import LiveProjectButton from './LiveProjectButton';
import type { Project } from '../data/projects';

type ProjectCardProps = {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onOpen: () => void;
};

const IMAGE_RADIUS = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';

export default function ProjectCard({ project, index, total, progress, onOpen }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpen();
    }
  };

  return (
    <div className="sticky top-24 flex h-[85vh] w-full items-start justify-center md:top-32">
      <motion.div
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.name} project details`}
        onClick={onOpen}
        onKeyDown={handleKeyDown}
        style={{ scale: shouldReduceMotion ? 1 : scale, top: `${index * 28}px` }}
        className="relative w-full cursor-pointer rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA] sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 sm:mb-6 md:mb-8">
          <div className="flex items-end gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 120px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-1 pb-1 md:pb-2">
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#D7E2EA]/55 sm:text-xs md:text-sm">
                {project.category}
              </span>
              <span className="text-lg font-medium uppercase leading-tight text-[#D7E2EA] sm:text-2xl md:text-3xl">
                {project.name}
              </span>
            </div>
          </div>

          <LiveProjectButton onClick={onOpen} />
        </div>

        <div className="grid grid-cols-[40%_60%] gap-2 sm:gap-3">
          <div className="flex flex-col gap-2 sm:gap-3">
            <img
              src={project.images[0]}
              alt={`${project.name} preview one`}
              loading="lazy"
              decoding="async"
              draggable={false}
              className={`w-full object-cover ${IMAGE_RADIUS}`}
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={project.images[1]}
              alt={`${project.name} preview two`}
              loading="lazy"
              decoding="async"
              draggable={false}
              className={`w-full object-cover ${IMAGE_RADIUS}`}
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>

          <img
            src={project.images[2]}
            alt={`${project.name} preview three`}
            loading="lazy"
            decoding="async"
            draggable={false}
            className={`h-full w-full object-cover ${IMAGE_RADIUS}`}
          />
        </div>
      </motion.div>
    </div>
  );
}
