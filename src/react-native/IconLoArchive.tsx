import * as React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

export interface IconLoArchiveProps extends SvgProps {
  size?: number;
}

export const IconLoArchive: React.FC<IconLoArchiveProps> = ({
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
    <Rect stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" width="20" height="5" x="2" y="3" rx="1"/><Path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8m-10 4h4"/>
  </Svg>
);

IconLoArchive.displayName = 'IconLoArchive';
