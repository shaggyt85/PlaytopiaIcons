import * as React from 'react';

export interface IconLoLoaderCircleProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoLoaderCircle: React.FC<IconLoLoaderCircleProps> = ({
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
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
);

IconLoLoaderCircle.displayName = 'IconLoLoaderCircle';
