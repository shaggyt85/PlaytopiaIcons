import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface IconLoCloudUploadProps extends SvgProps {
  size?: number;
}

export const IconLoCloudUpload: React.FC<IconLoCloudUploadProps> = ({
  size,
  width = 24,
  height = 24,
  ...props
}) => (
  <Svg
    width={size ?? width}
    height={size ?? height}
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={2}
    {...props}
  >
    <Path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12 13v8m-8-6.101A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><Path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8 17 4-4 4 4"/>
  </Svg>
);

IconLoCloudUpload.displayName = 'IconLoCloudUpload';
