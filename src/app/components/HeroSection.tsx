// app/components/HeroSection.tsx
'use client'
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Link from 'next/link';

const HeroSection = () => {
    return (
        <section className="min-h-[calc(100vh-64px)] flex items-center">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-light-foreground dark:text-dark-foreground">
                        <span className="block">Nama Kamu</span>
                        <span className="block text-accent-DEFAULT mt-2">Software Developer</span>
                    </h1>
                    <p className="mt-6 max-w-2xl mx-auto text-lg text-light-muted-foreground dark:text-dark-muted-foreground">
                        Membangun solusi digital yang intuitif dan berperforma tinggi. Bersemangat mengubah ide kompleks menjadi kenyataan melalui kode yang bersih dan efisien.
                    </p>
                    <div className="mt-8 flex justify-center gap-4">
                        <Link href="#contact" className="inline-flex items-center justify-center rounded-md bg-accent-DEFAULT px-6 py-3 text-base font-medium text-accent-foreground shadow-sm hover:opacity-90 transition-opacity">
                            Hubungi Saya
                        </Link>
                        <a href="https://github.com/username" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-md border border-light-card dark:border-dark-card px-6 py-3 text-base font-medium text-light-foreground dark:text-dark-foreground hover:bg-light-card dark:hover:bg-dark-card transition-colors">
                            <FaGithub className="mr-2 h-5 w-5" /> GitHub
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default HeroSection;