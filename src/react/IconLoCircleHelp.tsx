import * as React from 'react';

export interface IconLoCircleHelpProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoCircleHelp: React.FC<IconLoCircleHelpProps> = ({
  size,
  width = 24,
  height = 24,
  ...props
}) => (
  <svg
    width={size ?? width}
    height={size ?? height}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    strokeWidth={2}
    {...props}
  >
    <circle stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" cx="12" cy="12" r="10"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3m.08 4h.01"/>
  </svg>
);

IconLoCircleHelp.displayName = 'IconLoCircleHelp';
