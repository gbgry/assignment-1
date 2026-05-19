import { FormLabel } from "../ui/form/Label";
import { CancelButton, SubmitButton } from "../ui/button/FormButtons";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { InputFormField, SelectFormField } from "../ui/form/Input";

const registerDTO = z.object({
  firstName: z.string().nonempty("First Name is required").nonoptional(),
  lastName: z.string().nonempty("Last Name is required").nonoptional(),
  email: z.email().nonempty("Email is required").nonoptional(),
  username: z
    .string()
    .min(5, "Username should have atleast 5 characters")
    .max(20, "Username should not exceed 20 characters")
    .nonempty("Username is required")
    .nonoptional(),
  gender: z.string().nonempty("Gender is required").nonoptional(),
  phone: z.string().nonempty("Phone is required").nonoptional(),
  password: z.string().nonempty("Password is required").nonoptional(),
  confirmPassword: z
    .string()
    .nonempty("Confirm Password is required")
    .nonoptional(),
  birthDate: z.string().nonempty("DOB is required").nonoptional(),
  address: z.object({
    address: z.string().nonempty("Adress is required").nonoptional(),
    city: z.string().nonempty("City is required").nonoptional(),
    state: z.string().nonempty("State is required").nonoptional(),
    country: z.string().nonempty("Country is required").nonoptional(),
  }),
  // university: z.string().nonempty().nonoptional(),
  role: z.string().nonempty("Role is required").nonoptional(),
});

export type IUserRegister = z.infer<typeof registerDTO>

export const RegisterForm = () => {

  const { control, handleSubmit, formState:{errors} } = useForm<IUserRegister>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      username: "",
      gender:"",
      phone:"",
      password:"",
      confirmPassword:"",
      birthDate:"",
      address: {
        address:"",
        city:"",
        state:"",
        country:"",
      },
      // university:"",
      role:"",
    },
    resolver: zodResolver(registerDTO)
  });

  const submitHandler = (data: IUserRegister) => {
    console.log(data)
  }

  return (
    <section className="w-full">
      <form
        onSubmit={handleSubmit(submitHandler)}
        className="w-full flex flex-col gap-5"
      >
        <div className="w-full flex gap-3">
          <div className="flex-1">
            <FormLabel htmlFor="firstName">First Name</FormLabel>
            <InputFormField
              name={"firstName"}
              control={control}
              errMsg={errors?.firstName?.message}
            />
          </div>

          <div className="flex-1">
            <FormLabel htmlFor="lastName">Last Name</FormLabel>
            <InputFormField
              name={"lastName"}
              control={control}
              errMsg={errors?.lastName?.message}
            />
          </div>
        </div>

        <div className="w-full flex gap-3">
          <div className="flex-1">
            <FormLabel htmlFor="email">Email</FormLabel>
            <InputFormField
              type="email"
              name={"email"}
              control={control}
              errMsg={errors?.email?.message}
            />
          </div>
          <div className="flex-1">
            <FormLabel htmlFor="username">Username</FormLabel>
            <InputFormField
              name={"username"}
              control={control}
              errMsg={errors?.username?.message}
            />
          </div>
        </div>

        <div className="w-full flex gap-3">
          <div className="flex-1">
            <FormLabel htmlFor="password">Password</FormLabel>
            <InputFormField
              type="password"
              name={"password"}
              control={control}
              errMsg={errors?.password?.message}
            />
          </div>
          <div className="flex-1">
            <FormLabel htmlFor="confirmPassword">Re-Password</FormLabel>
            <InputFormField
              type="password"
              name={"confirmPassword"}
              control={control}
              errMsg={errors?.confirmPassword?.message}
            />
          </div>
        </div>

        <div className="w-full flex gap-3">
          <div className="flex-1">
            <FormLabel htmlFor="phone">Phone</FormLabel>
            <InputFormField
              name={"phone"}
              type="tel"
              control={control}
              errMsg={errors?.phone?.message}
            />
          </div>
          <div className="flex-1">
            <FormLabel htmlFor="birthDate">DOB</FormLabel>
            <InputFormField
              type="date"
              name={"birthDate"}
              control={control}
              errMsg={errors?.birthDate?.message}
            />
          </div>
        </div>

        <div className="w-full flex gap-3">
          <div className="flex-1">
            <FormLabel htmlFor="gender">Gender</FormLabel>
            <SelectFormField
              control={control}
              name="gender"
              options={[
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
                { value: "other", label: "Other" },
              ]}
              errMsg={errors?.gender?.message}
            />
          </div>
          <div className="flex-1">
            <FormLabel htmlFor="role">Role</FormLabel>
            <SelectFormField
              control={control}
              name="role"
              options={[
                { value: "user", label: "User" },
                { value: "moderator", label: "Moderator" },
              ]}
              errMsg={errors?.role?.message}
            />
          </div>
        </div>
        <div className="w-full flex text-2xl font-semibold border-b border-b-gray-300">
          Address
        </div>
        <div className="w-full flex gap-3">
          <div className="flex-1">
            <FormLabel htmlFor="address.coruntry">Country</FormLabel>
            <InputFormField
              name="address.country"
              control={control}
              errMsg={errors?.address?.country?.message}
            />
          </div>
          <div className="flex-1">
            <FormLabel htmlFor="address.state">State</FormLabel>
            <InputFormField
              name="address.state"
              control={control}
              errMsg={errors?.address?.state?.message}
            />
          </div>
        </div>
        <div className="w-full flex gap-3">
          <div className="flex-1">
            <FormLabel htmlFor="address.city">City</FormLabel>
            <InputFormField
              name="address.city"
              control={control}
              errMsg={errors?.address?.city?.message}
            />
          </div>
          <div className="flex-1">
            <FormLabel htmlFor="address.address">Address</FormLabel>
            <InputFormField
              name="address.address"
              control={control}
              errMsg={errors?.address?.address?.message}
            />
          </div>
        </div>

        <div className="flex gap-3">
          <CancelButton>Cancel</CancelButton>
          <SubmitButton>Register</SubmitButton>
        </div>
      </form>
    </section>
  );
}