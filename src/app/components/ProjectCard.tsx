// app/components/ProjectCard.tsx
'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface Project {
    title: string;
    description: string;
    tags: string[];
    image: string;
    github: string;
    live?: string;
}

const ProjectCard = ({ project }: { project: Project }) => {
    return (
        <motion.div 
            className="rounded-lg overflow-hidden border border-light-card dark:border-dark-card bg-light-card dark:bg-dark-card"
            whileHover={{ y: -5, boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.1)" }}
            transition={{ duration: 0.3 }}
        >
            <Image src={project.image} alt={project.title} width={600} height={350} className="w-full object-cover" />
            <div className="p-6">
                <h3 className="text-xl font-semibold text-light-foreground dark:text-dark-foreground mb-2">{project.title}</h3>
                <p className="text-light-muted-foreground dark:text-dark-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                        <span key={tag} className="text-xs font-medium bg-accent-DEFAULT/10 text-accent-DEFAULT px-2 py-1 rounded-full">{tag}</span>
                    ))}
                </div>
                <div className="flex items-center gap-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-light-muted-foreground dark:text-dark-muted-foreground hover:text-accent-DEFAULT transition-colors"><FaGithub size={20} /></a>
                    {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-light-muted-foreground dark:text-dark-muted-foreground hover:text-accent-DEFAULT transition-colors"><FaExternalLinkAlt size={20} /></a>}
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;