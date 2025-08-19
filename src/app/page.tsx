// app/page.tsx
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
// Import Contact & Footer jika sudah dibuat

export default function Home() {
  return (
    <div className="bg-light-background dark:bg-dark-background transition-colors duration-300">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        {/* <ContactSection /> */}
      </main>
      {/* <Footer /> */}
    </div>
  );
}