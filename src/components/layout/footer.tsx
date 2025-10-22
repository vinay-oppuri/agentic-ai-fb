import Link from 'next/link';
import { SOCIAL_LINKS } from '@/lib/constants';
import Logo from '@/components/icons/logo';

const Footer = () => {
  return (
    <footer className="border-t border-border/40 bg-background/95">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <Logo className="h-6 w-6" />
          <p className="text-sm font-medium text-muted-foreground">
            © {new Date().getFullYear()} Agentic Startup Research Assistant
          </p>
        </div>
        <div className="flex items-center gap-4">
          {SOCIAL_LINKS.map((social) => (
            <Link
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <social.icon className="h-5 w-5" />
              <span className="sr-only">{social.icon.displayName}</span>
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
