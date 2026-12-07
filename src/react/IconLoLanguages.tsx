import * as React from 'react';

export interface IconLoLanguagesProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoLanguages: React.FC<IconLoLanguagesProps> = ({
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
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m5 8 6 6m-7 0 6-6 2-3M2 5h12M7 2h1m14 20-5-10-5 10m2-4h6"/>
  </svg>
);

IconLoLanguages.displayName = 'IconLoLanguages';
