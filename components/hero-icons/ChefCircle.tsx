import React, { forwardRef } from "react";

const ChefCircle = forwardRef<
  HTMLImageElement,
  React.ImgHTMLAttributes<HTMLImageElement>
>((props, ref) => {
  return (
    <img
      src="/logo/ChefCircle.svg"
      alt="Chef Circle"
      draggable={false}
      {...props}
      ref={ref}
    />
  );
});

ChefCircle.displayName = "ChefCircle";

export default ChefCircle;
