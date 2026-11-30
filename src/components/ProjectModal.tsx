import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { Project } from '../data/projects';

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} project details`}
        >
          <motion.div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-5 sm:p-8"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] transition-colors duration-300 hover:bg-[#D7E2EA] hover:text-[#0C0C0C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
            >
              <X size={18} />
            </button>

            <p className="text-xs uppercase tracking-[0.25em] text-[#D7E2EA]/55">
              {project.number} — {project.category}
            </p>
            <h3 className="mt-2 pr-12 text-2xl font-medium uppercase leading-tight text-[#D7E2EA] sm:text-3xl md:text-4xl">
              {project.name}
            </h3>
            <p className="mt-4 max-w-2xl font-light leading-relaxed text-[#D7E2EA]/70">
              {project.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-[40%_60%]">
              <div className="flex flex-col gap-3">
                <img
                  src={project.images[0]}
                  alt={`${project.name} detail one`}
                  loading="lazy"
                  className="h-40 w-full rounded-2xl object-cover sm:h-48"
                />
                <img
                  src={project.images[1]}
                  alt={`${project.name} detail two`}
                  loading="lazy"
                  className="h-52 w-full rounded-2xl object-cover sm:h-64"
                />
              </div>
              <img
                src={project.images[2]}
                alt={`${project.name} detail three`}
                loading="lazy"
                className="h-64 w-full rounded-2xl object-cover sm:h-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
