import useReveal from '../../hooks/useReveal';

const Footer = () => {
  const ref = useReveal<HTMLElement>();

  return (
    <footer
      ref={ref}
      className="reveal-section relative w-full py-12 bg-surface-container-lowest border-t border-secondary-container/20 px-margin-page z-10"
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 w-full max-w-[1440px] mx-auto">
        <div className="flex flex-col items-center md:items-start gap-4">
          <span className="font-headline-lg text-headline-lg text-secondary opacity-50">
            Singularity
          </span>
          <p className="font-technical-sm text-technical-sm text-on-surface-variant">
            © 2025 AI Product Manager.&nbsp;
            <a href="mailto:hello@singularity.io" className="hover:text-primary transition-colors">
              hello@singularity.io
            </a>
          </p>
        </div>

        <div className="flex gap-8">
          <a
            href="#"
            className="font-label-caps text-label-caps text-on-surface-variant hover:text-secondary-fixed-dim transition-colors opacity-80 hover:opacity-100"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="font-label-caps text-label-caps text-on-surface-variant hover:text-secondary-fixed-dim transition-colors opacity-80 hover:opacity-100"
          >
            GitHub
          </a>
          <a
            href="#"
            className="font-label-caps text-label-caps text-on-surface-variant hover:text-secondary-fixed-dim transition-colors opacity-80 hover:opacity-100"
          >
            Substack
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
