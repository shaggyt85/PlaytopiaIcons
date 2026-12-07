import * as React from 'react';

export interface IconLoAtSignProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoAtSign: React.FC<IconLoAtSignProps> = ({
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
    <circle stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" cx="12" cy="12" r="4"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>
  </svg>
);

IconLoAtSign.displayName = 'IconLoAtSign';
