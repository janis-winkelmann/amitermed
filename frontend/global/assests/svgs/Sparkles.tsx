import * as React from "react";
const SVGComponent = (props: { className?: string }) => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={props?.className}
  >
    <path
      fill="currentColor"
      d="M22.625 2c0 15.834-8.557 30-20.625 30 12.068 0 20.625 14.167 20.625 30 0-15.833 8.557-30 20.625-30-12.068 0-20.625-14.166-20.625-30"
    />
  </svg>
);
export default SVGComponent;
