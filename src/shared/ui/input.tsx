 import React from "react";

 interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
   label?: string;
   error?: string;
 }

 export const Input = React.forwardRef<HTMLInputElement, InputProps>(
   ({ label, error, className = "", ...props }, ref) => {
     return (
       <div className="w-full space-y-1">
         {label && (
           <label className="block text-sm font-medium text-gray-700">
             {label}
           </label>
         )}

         <input
           ref={ref}
           className={`
            w-full rounded-md border px-3 py-2 text-sm
            focus:outline-none focus:ring-2
            ${
              error
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-blue-500"
            }
            ${className}
          `}
           {...props}
         />

         {error && <p className="text-sm text-red-600">{error}</p>}
       </div>
     );
   }
 );

 Input.displayName = "Input";
