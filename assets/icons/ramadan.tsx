import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

interface RamadanIconProps extends SvgProps {
	filled?: boolean;
}
const RamadanIcon = (props: RamadanIconProps) => (
	<Svg
		width="24"
		height="24"
		viewBox={`0 0 24 24`}
		{...props}
	>
		<Path
			fill={props.filled ? props.fill : 'none'}
			stroke={props.filled ? 'none' : props.fill}
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth={1.5}
			d="m18.191 3.078.704 1.42a.87.87 0 0 0 .568.423l1.276.213c.816.137 1.008.734.42 1.323l-.992 1a.88.88 0 0 0-.208.73l.284 1.238c.224.98-.292 1.359-1.152.847l-1.196-.714a.858.858 0 0 0-.792 0l-1.196.714c-.856.512-1.376.129-1.152-.847l.284-1.238a.88.88 0 0 0-.208-.73l-.992-1c-.583-.589-.395-1.186.42-1.323l1.276-.213a.872.872 0 0 0 .564-.424l.704-1.42c.384-.77 1.008-.77 1.388 0Z"
		/>
		<Path
			fill={props.filled ? props.fill : 'none'}
			stroke={props.filled ? 'none' : props.fill}
			strokeLinejoin="round"
			strokeWidth={1.5}
			d="M2.5 11.805c0 5.354 4.34 9.695 9.695 9.695 4.406 0 8.125-2.939 9.305-6.963A8.618 8.618 0 0 1 9.463 2.5C5.44 3.68 2.5 7.399 2.5 11.805Z"
		/>
	</Svg>
)
export default RamadanIcon

