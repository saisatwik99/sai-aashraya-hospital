type IconProps = { className?: string };

/* Every icon is drawn in the same fine line. */
function Icon({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {children}
    </svg>
  );
}

export const ArrowRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4.500 12h15M13.500 6l6 6-6 6" />
  </Icon>
);

export const PlusIcon = () => (
  <Icon>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

export const Kolam = () => (
  <Icon className="kolam">
    <path d="M12 12c2.5-3.8 9.5-4 9.5 0s-7 3.8-9.5 0c-2.5-3.8-9.5-4-9.5 0s7 3.8 9.5 0Z" />
    <path d="M12 12c-3.8 2.5-4 9.5 0 9.5s3.8-7 0-9.5c-3.8-2.5-4-9.5 0-9.5s3.8 7 0 9.5Z" />
    <circle cx="17.4" cy="12" r=".9" />
    <circle cx="6.6" cy="12" r=".9" />
    <circle cx="12" cy="6.6" r=".9" />
    <circle cx="12" cy="17.4" r=".9" />
  </Icon>
);

export const MenuIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 8.500h16M4 15.500h16" />
  </Icon>
);

export const CloseIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Icon>
);

export const GlobeIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.500" />
    <path d="M3.500 12h17M12 3.500c2.400 2.300 3.600 5.100 3.600 8.500s-1.200 6.200-3.600 8.500c-2.400-2.300-3.600-5.100-3.600-8.500s1.200-6.200 3.600-8.500Z" />
  </Icon>
);
