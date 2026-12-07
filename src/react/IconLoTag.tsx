import * as React from 'react';

export interface IconLoTagProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoTag: React.FC<IconLoTagProps> = ({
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
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" cx="7.5" cy="7.5" r=".5" fill="currentColor"/>
  </svg>
);

IconLoTag.displayName = 'IconLoTag';
