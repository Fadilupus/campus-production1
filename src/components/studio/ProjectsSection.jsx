import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Music, Disc3 } from 'lucide-react';
import ProjectLightbox from './ProjectLightbox';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  const { data: projects = [] } = useQuery({
    queryKey: ['projects'],
    queryFn: () => base44.entities.Project.list('-created_date', 20),
  });

  return (
    <section id="projects" className="py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">
            02 — Discographie
          </p>
          <h2 className="font-heading font-bold text-4xl md:text-6xl tracking-tight">
            Der Sound<span className="text-primary">.</span>
          </h2>
        </motion.div>

        {projects.length > 0 ? (
          <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-square bg-muted rounded-sm overflow-hidden mb-4">
                  {project.cover_image ? (
                    <img
                      src={project.cover_image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Disc3 className="w-12 h-12 text-muted-foreground/30" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Music className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-sm text-foreground truncate">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-muted-foreground mt-1">
                  {project.artist} {project.year && `· ${project.year}`}
                </p>
              </motion.div>
            ))}
          </div>
          {selectedProject && (
            <ProjectLightbox project={selectedProject} onClose={() => setSelectedProject(null)} />
          )}
          </>
        
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group">
                <div className="aspect-square bg-muted/50 rounded-sm flex items-center justify-center mb-4 border border-border/50">
                  <Disc3 className="w-12 h-12 text-muted-foreground/20" />
                </div>
                <div className="h-4 w-3/4 bg-muted/50 rounded mb-2" />
                <div className="h-3 w-1/2 bg-muted/30 rounded" />
              </div>
            ))}
            <p className="col-span-full text-center font-mono text-sm text-muted-foreground mt-8">
              Projekte werden hier angezeigt, sobald sie hinzugefügt werden.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}