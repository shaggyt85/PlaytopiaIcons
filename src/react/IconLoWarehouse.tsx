import * as React from 'react';

export interface IconLoWarehouseProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoWarehouse: React.FC<IconLoWarehouseProps> = ({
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
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8zM6 13h12M6 17h12"/>
  </svg>
);

IconLoWarehouse.displayName = 'IconLoWarehouse';
