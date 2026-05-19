import type { HTMLInputTypeAttribute } from "react";
import { useController, type Control, type FieldValues, type Path } from "react-hook-form";

export interface IFormInputProps<T extends FieldValues>{
  type?: HTMLInputTypeAttribute,
  name: Path<T>,
  placeholder?: string ,
  control: Control<T>,
  errMsg?: string | null
}

// // export const FormInput = ({type='text', name,placeholder="Enter your value..."}: Readonly<IFormInputProps>) =>{
// export const FormInput = <T extends FieldValues>(props: Readonly<IFormInputProps<T>>) =>{
//   // const {field} = useController({name: props.name, control: props.control});
//   return (
//     <>
//       <Controller 
//         control={props.control}
//         name={props.name}
//         render={({field}) => {
//           return (
//             <>
//               <input
//                 {...field}
//                 name={props.name}
//                 type={props.type}
//                 placeholder={props.placeholder ?? "Enter your value..."}
//                 className="w-full border border-gray-300 p-2 rounded-md bg-white"
//               />
//               <span className="text-red-800 text-sm">{props?.errMsg}</span>
//             </>
//           );
//         }}
//       />
//     </>
//   );
// }



// export const FormInput = ({type='text', name,placeholder="Enter your value..."}: Readonly<IFormInputProps>) =>{

export const FormInput = <T extends FieldValues>(props: Readonly<IFormInputProps<T>>) =>{
  
  const {field} = useController({
    name: props.name, 
    control: props.control
  });

  return (
    <>
      <input
        {...field}
        type={props.type}
        placeholder={props.placeholder ?? "Enter your value..."}
        className="w-full border border-gray-300 p-2 rounded-md bg-white"
      />
      <span className="text-red-800 text-sm">{props?.errMsg}</span>

    </>
  );
}


export interface IInputFormFieldProps<T extends FieldValues> {
  control: Control<T>, 
  name: Path<T>, 
  type?: HTMLInputTypeAttribute,   // pasword
  errMsg?: string | null
}

export const InputFormField = <T extends FieldValues>({control, name, type="text", errMsg=null}: Readonly<IInputFormFieldProps<T>>) => {
  const {field} = useController({
    name: name, 
    control: control
  })
  return (
    <>
      <input
        type={type}
        {...field}
        placeholder={"Enter your value..."}
        className="w-full border border-gray-300 p-2 rounded-md bg-white"
      />
      <span className="text-red-500 text-sm font-semibold">{errMsg}</span>
    </>
  );
}

export interface ISingleOption{
  label: string, value: string
}

export interface ISelectFormFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  options: Array<ISingleOption>
  errMsg?: string | null;
}

export const SelectFormField = <T extends FieldValues>({control, name, errMsg=null, options= []}: Readonly<ISelectFormFieldProps<T>>) => {
  const {field} = useController({
    name: name, 
    control: control
  })
  return (
    <>
      <select
        {...field}
        className="w-full border border-gray-300 p-2 rounded-md bg-white"
      >
        <option>--Select Any One--</option>
        {
          options && options.map((option: ISingleOption, index: number)=> (
            <option key={index} value={option.value}>{option.label}</option>
          ))
        }
      </select>
      <span className="text-red-500 text-sm font-semibold">{errMsg}</span>
    </>
  );
}


