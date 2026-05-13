import React, { forwardRef } from "react";

const Wordmark = forwardRef<
  HTMLImageElement,
  React.ImgHTMLAttributes<HTMLImageElement>
>((props, ref) => {
  return (
    <img
      src="/logo/wordmark.svg"
      alt="Nomad Culinary Studio"
      draggable={false}
      {...props}
      ref={ref}
    />
  );
});

Wordmark.displayName = "Wordmark";

export default Wordmark;
