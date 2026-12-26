import React from 'react'
import { brandStyles as s } from "../assets/dummyStyles"

const Brand = ({ variant = "header", className = "", onClick }) => {
  
  const isFooter = variant === "footer";
  const variantStyles = isFooter ? s.footer : s.header;

  return (
    <a
      href="#top"
      onClick={onClick}
      className={`${s.root} ${className}`}
      aria-label={isFooter ? "Back to top" : "Resumely home"}
    >
      <span className={`${s.iconBase} ${!isFooter ? s.iconHover : ""}`}>
        <img src="/icon.png" alt="" className={s.iconImage} />
      </span>
      <span className={`${s.textBase} ${variantStyles.text}`}>
        resumely<span className={variantStyles.dot}>.</span>
      </span>
    </a>
  );
};

export default Brand
