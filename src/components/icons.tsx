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

export const PhoneIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 4h3.500l1.600 4.200-2 1.400a12 12 0 0 0 6.300 6.300l1.400-2 4.200 1.600V19a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 3 6.200 2 2 0 0 1 5 4Z" />
  </Icon>
);

export const CalendarIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3.750" y="5.250" width="16.500" height="15" rx="1.500" />
    <path d="M3.750 9.750h16.500M8 3.250v3.500M16 3.250v3.500M9.250 15l2 2 3.750-4" />
  </Icon>
);

export const PapersIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M13.500 3.250H7a1.500 1.500 0 0 0-1.500 1.500v14.500a1.500 1.500 0 0 0 1.500 1.500h10a1.500 1.500 0 0 0 1.500-1.500V8.250l-5-5Z" />
    <path d="M13.500 3.250v5h5M8.750 12.750h6.500M8.750 16.250h6.500" />
  </Icon>
);

export const ArrowRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4.500 12h15M13.500 6l6 6-6 6" />
  </Icon>
);

export const ArrowUpRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M7 17 17 7M8.500 7H17v8.500" />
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

export const PulseIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M2.750 12.500h4l2.500-6.500 4.500 12 2.500-5.500h5" />
  </Icon>
);
