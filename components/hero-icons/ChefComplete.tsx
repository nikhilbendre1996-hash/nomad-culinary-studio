import React, { forwardRef } from "react";

const ChefComplete = forwardRef<
  HTMLImageElement,
  React.ImgHTMLAttributes<HTMLImageElement>
>((props, ref) => {
  return (
    <img
      src="/logo/chef_with_shutter.png"
      alt="Chef Complete"
      draggable={false}
      {...props}
      ref={ref}
    />
  );
});

ChefComplete.displayName = "ChefComplete";

export default ChefComplete;
