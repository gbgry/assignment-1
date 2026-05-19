import type { ReactNode } from "react";

export interface IButtonProps {
  className?: string, 
  disabled?: boolean, 
  children: ReactNode
}
export const CancelButton = ({className="", disabled=false, children}: Readonly<IButtonProps>) => {
  return (
    <button
      disabled={disabled}
      type="reset"
      className={`
        disabled:bg-red-800/50 disabled:cursor-not-allowed disabled:hover:bg-red-900/50
    bg-red-800 text-white flex-1 p-2 rounded-md cursor-pointer transition hover:scale-98 hover:bg-red-900 ${className}`}
    >
      {children}
    </button>
  );
}

export const SubmitButton = ({className="", disabled=false, children}: Readonly<IButtonProps>) => {
  return (
    <button
      disabled={disabled}
      type="submit"
      className={`
        disabled:bg-emerald-800/50 disabled:cursor-not-allowed disabled:hover:bg-emerald-900/50
    bg-emerald-800 text-white flex-1 p-2 rounded-md cursor-pointer transition hover:scale-98 hover:bg-emerald-900 ${className}`}
    >
      {children}
    </button>
  );
}