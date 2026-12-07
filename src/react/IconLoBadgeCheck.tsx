import * as React from 'react';

export interface IconLoBadgeCheckProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoBadgeCheck: React.FC<IconLoBadgeCheckProps> = ({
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
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4"/>
  </svg>
);

IconLoBadgeCheck.displayName = 'IconLoBadgeCheck';
