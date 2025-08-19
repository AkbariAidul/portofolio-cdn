// app/components/Navbar.tsx
import Link from "next/link";
import ThemeSwitcher from "./ThemeSwitcher";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-light-card dark:border-dark-card bg-light-background/80 dark:bg-dark-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <Link href="/" className="font-bold text-lg text-light-foreground dark:text-dark-foreground">
          YourName.
        </Link>
        <nav className="flex items-center space-x-4">
          <Link href="#projects" className="text-sm font-medium text-light-muted-foreground dark:text-dark-muted-foreground hover:text-light-foreground dark:hover:text-dark-foreground transition-colors">
            Projects
          </Link>
          <Link href="#contact" className="text-sm font-medium text-light-muted-foreground dark:text-dark-muted-foreground hover:text-light-foreground dark:hover:text-dark-foreground transition-colors">
            Contact
          </Link>
          <ThemeSwitcher />
        </nav>
      </div>
    </header>
  );
};

export default Navbar;