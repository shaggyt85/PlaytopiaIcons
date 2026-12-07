import * as React from 'react';

export interface IconLoCloudUploadProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const IconLoCloudUpload: React.FC<IconLoCloudUploadProps> = ({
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
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12 13v8m-8-6.101A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8 17 4-4 4 4"/>
  </svg>
);

IconLoCloudUpload.displayName = 'IconLoCloudUpload';
