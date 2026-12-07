import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface IconLoArrowUpDownProps extends SvgProps {
  size?: number;
}

export const IconLoArrowUpDown: React.FC<IconLoArrowUpDownProps> = ({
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
    <Path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m21 16-4 4-4-4m4 4V4M3 8l4-4 4 4M7 4v16"/>
  </Svg>
);

IconLoArrowUpDown.displayName = 'IconLoArrowUpDown';
