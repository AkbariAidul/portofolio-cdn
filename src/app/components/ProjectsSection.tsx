// app/components/ProjectsSection.tsx
import ProjectCard from "./ProjectCard";

const projects = [
    {
        title: 'Project Management App',
        description: 'Aplikasi manajemen proyek berbasis web dengan fitur kolaborasi tim, tracking task, dan visualisasi progres.',
        tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
        image: '/placeholder.png', // Buat file placeholder.png di folder public
        github: 'https://github.com/username/project-1',
        live: 'https://project-1.vercel.app',
    },
    // Tambahkan proyek lain di sini
];


const ProjectsSection = () => {
    return (
        <section id="projects" className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold tracking-tight text-center text-light-foreground dark:text-dark-foreground mb-12">Proyek Pilihan</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ProjectsSection;