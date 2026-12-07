import * as React from 'react';

export interface IconLoClipboardProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoClipboard: React.FC<IconLoClipboardProps> = ({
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
    <rect stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" width="8" height="4" x="8" y="2" rx="1" ry="1"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
  </svg>
);

IconLoClipboard.displayName = 'IconLoClipboard';
