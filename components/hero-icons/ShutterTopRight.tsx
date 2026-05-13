import React, { forwardRef } from "react";

const ShutterTopRight = forwardRef<
  SVGSVGElement,
  React.SVGProps<SVGSVGElement>
>((props, ref) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      ref={ref}
    >
      <path
        d="M74 2 H98 V26"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="91.5" cy="8.5" r="5" fill="#FF0000" />
    </svg>
  );
});

ShutterTopRight.displayName = "ShutterTopRight";

export default ShutterTopRight;
