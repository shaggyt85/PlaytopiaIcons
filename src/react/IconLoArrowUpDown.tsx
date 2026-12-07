import * as React from 'react';

export interface IconLoArrowUpDownProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoArrowUpDown: React.FC<IconLoArrowUpDownProps> = ({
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
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m21 16-4 4-4-4m4 4V4M3 8l4-4 4 4M7 4v16"/>
  </svg>
);

IconLoArrowUpDown.displayName = 'IconLoArrowUpDown';
