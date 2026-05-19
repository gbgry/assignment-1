import { FormLabel } from "../ui/form/Label";
import { CancelButton, SubmitButton } from "../ui/button/FormButtons";
import { Controller, useForm } from "react-hook-form";
import { FormInput } from "../ui/form/Input";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../../lib/store/store";
import { userLogin } from "../../lib/reducers/AuthReducer";
import type { RootState } from "../../lib/store/store";
import type { ILoggedInUser } from "../../lib/types/Auth.types";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const LoginDTO = z.object({
  username: z.string().nonempty("Username is required").nonoptional(),
  password: z.string().nonempty("Password is required").nonoptional()
})

export type ICredentials = z.infer<typeof LoginDTO>

const LoginForm = () => {
  const {control, handleSubmit, formState: {errors, isSubmitting}} = useForm<ICredentials>({
    defaultValues: {
      username: "",
      password: ""
    },
    resolver: zodResolver(LoginDTO)
  })
  const navigate = useNavigate()

  const dispatch = useDispatch<AppDispatch>()
  const loggedInUser = useSelector((state: RootState) => {
    return state.auth.loggedInUserDetail as ILoggedInUser
  })

  const submitEvent = async(data: ICredentials) => {
    try {
      dispatch(userLogin(data))
    } catch (exception) {
      console.log(exception)
      // handle 
    }
  }

  useEffect(() => {
    if(loggedInUser) {
      // redirect user to dashboard
      // notify 
      navigate("/"+loggedInUser.role)
    }
  }, [loggedInUser])

  return (
    <form
      onSubmit={handleSubmit(submitEvent)}
      className="w-full flex flex-col gap-5"
    >
      <div>
        <FormLabel>User Name: </FormLabel>

        <FormInput
          name="username"
          control={control}
          errMsg={errors?.username?.message}
        />
      </div>

      <div>
        <FormLabel>Password: </FormLabel>
        <Controller
          name="password"
          control={control}
          render={({ field }) => {
            return (
              <>
                <input
                  type="password"
                  {...field}
                  className="w-full border border-gray-300 p-2 rounded-md bg-white"
                  placeholder="enter your password..."
                />
                <span className="text-red-800 text-sm">
                  {errors?.password?.message}
                </span>
              </>
            );
          }}
        />
      </div>
      <div className="text-xs italic">
        By logging in the platform, I agree to
        <a
          href="/terms-and-conditions"
          className="text-teal-700 font-semibold underline"
        >
          {" "}
          Terms & Conditions{" "}
        </a>{" "}
        and
        <a
          href="/privacy-policy"
          className="text-teal-700 font-semibold underline"
        >
          {" "}
          Privacy Policy{" "}
        </a>{" "}
        of the company
      </div>
      <div className="flex gap-3">
        <CancelButton disabled={isSubmitting}>Cancel</CancelButton>
        <SubmitButton disabled={isSubmitting}>Login</SubmitButton>
      </div>
    </form>
  );
}
export default LoginForm