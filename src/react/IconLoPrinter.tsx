import * as React from 'react';

export interface IconLoPrinterProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoPrinter: React.FC<IconLoPrinterProps> = ({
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
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" width="12" height="8" x="6" y="14" rx="1"/>
  </svg>
);

IconLoPrinter.displayName = 'IconLoPrinter';
