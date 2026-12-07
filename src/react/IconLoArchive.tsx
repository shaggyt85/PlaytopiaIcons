import * as React from 'react';

export interface IconLoArchiveProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoArchive: React.FC<IconLoArchiveProps> = ({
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
    <rect stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" width="20" height="5" x="2" y="3" rx="1"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8m-10 4h4"/>
  </svg>
);

IconLoArchive.displayName = 'IconLoArchive';
