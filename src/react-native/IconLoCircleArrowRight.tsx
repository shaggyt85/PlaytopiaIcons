import * as React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface IconLoCircleArrowRightProps extends SvgProps {
  size?: number;
}

export const IconLoCircleArrowRight: React.FC<IconLoCircleArrowRightProps> = ({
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
    <Circle stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" cx="12" cy="12" r="10"/><Path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m12 16 4-4-4-4m-4 4h8"/>
  </Svg>
);

IconLoCircleArrowRight.displayName = 'IconLoCircleArrowRight';
