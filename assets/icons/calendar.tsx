import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

interface CalendarIconProps extends SvgProps {
	filled?: boolean;
}
const CalendarIcon = (props: CalendarIconProps) => (
	<Svg
		width="24"
		height="24"
		viewBox={`0 0 24 24`}
		{...props}
	>
		{!props.filled ? (
			<Path
				fill={props.fill}
				fillRule="evenodd"
				d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Zm9 4v1a1 1 0 1 0 2 0V6h1a1 1 0 0 1 1 1v3H4V7a1 1 0 0 1 1-1h1v1a1 1 0 0 0 2 0V6h8ZM4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7H4Z"
				clipRule="evenodd"
			/>
		) : (
			<Path
				fill={props.fill}
				d="M2 13a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-6ZM7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Z"
			/>
		)}
	</Svg>
)
export default CalendarIcon

