import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface IconLoLoaderCircleProps extends SvgProps {
  size?: number;
}

export const IconLoLoaderCircle: React.FC<IconLoLoaderCircleProps> = ({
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
    <Path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </Svg>
);

IconLoLoaderCircle.displayName = 'IconLoLoaderCircle';
