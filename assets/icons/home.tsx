import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

interface HomeIconProps extends SvgProps {
	filled?: boolean;
}
const HomeIcon = (props: HomeIconProps) => (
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
				d="M5 22a3 3 0 0 1-3-3v-7.664a3 3 0 0 1 .993-2.23l7-6.3a3 3 0 0 1 4.014 0l7 6.3a3 3 0 0 1 .993 2.23V19a3 3 0 0 1-3 3H5Zm15-10.664V19a1 1 0 0 1-1 1h-3v-5a3 3 0 0 0-3-3h-2a3 3 0 0 0-3 3v5H5a1 1 0 0 1-1-1v-7.664a1 1 0 0 1 .331-.743l7-6.3a1 1 0 0 1 1.338 0l7 6.3a1 1 0 0 1 .331.743ZM10 20v-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5h-4Z"
				clipRule="evenodd"
			/>
		) : (
			<Path
				fill={props.fill}
				fillRule="evenodd"
				d="M2.993 9.106A3 3 0 0 0 2 11.336V19a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-7.664a3 3 0 0 0-.993-2.23l-7-6.3a3 3 0 0 0-4.014 0l-7 6.3ZM11 13a2 2 0 0 0-2 2v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-4a2 2 0 0 0-2-2h-2Z"
				clipRule="evenodd"
			/>
		)}
	</Svg>
)
export default HomeIcon

