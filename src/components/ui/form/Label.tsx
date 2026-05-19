import type { ReactNode } from "react";

export interface IFormLabelProps{
  htmlFor?: string, 
  children: ReactNode, 
  className?: string
}

export const FormLabel = ({htmlFor="", children, className=''}: Readonly<IFormLabelProps>) => {
  return (
    <label htmlFor={htmlFor} className={`text-lg font-semibold ${className}`}>
      {children}
    </label>
  );
}