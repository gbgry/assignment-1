import type { ReactNode } from "react";
import "./Heading.css"
import style from "./Headings.module.css"
// const headingCss = {};

type IHeadingProps= { 
  pageTitle?: string; 
  children?: ReactNode;
  className?: string
};

export const Heading = (props: Readonly<IHeadingProps>) => {
  
  return <h1 className={`${style.heading} ${props.className}`}>
    {props.children || props.pageTitle}
  </h1>;

};

// compons 

// A(props) => B(A props forward C) => C(Forward D) => D(forward E) => E(From A)
// Props drilling -> hook (ref, context)

export const SubHeading = ({className="text-xl  text-center font-semibold italic",children}: Readonly<IHeadingProps>) => {
  return (
    <p className={`${className}`}>
      {children}
    </p>
  );
};