import { NavLink } from "react-router";
import { Heading, SubHeading } from "../../components/ui/typography/Headings";
import { RegisterForm } from "../../components/auth/RegisterForm";
export default function UserRegister() {
  return (
    <>
      <section className="w-full flex h-screen bg-gray-100">
        <div className="w-1/3 bg-emerald-950 text-white flex items-center justify-center">
          <div className="flex w-full flex-col gap-5 justify-center items-center mx-10">
            <Heading pageTitle={"Register Page"}></Heading>

            <SubHeading>
              <strong>Welcome to Admin CMS access panel.</strong> From this page
              you can access the application. Use your correct username and
              password as provided for your account.
            </SubHeading>
          </div>
        </div>
        <div className="w-2/3 flex items-center justify-center">
          <div className="flex w-full mx-5 p-5 rounded-md shadow flex-col gap-5 bg-emerald-800/5 ">
            <div className="flex flex-col">
              <Heading className="font-semibold">
                <em>Sign Up</em>
              </Heading>
              <SubHeading className="text-md text-emerald-800 italic">
                Provide your information for user Registration...
              </SubHeading>
            </div>


            <RegisterForm />
            

            <span className="text-center text-2xl font-semibold text-emerald-950 text-shadow-lg">
              - OR -{" "}
            </span>
            <NavLink
              to="/"
              className="w-full flex p-2 border border-emerald-700 rounded-full items-center justify-center text-emerald-700 hover:underline transition hover:scale-98 hover:bg-gray-200"
            >
              Already a registered user?
            </NavLink>
          </div>
        </div>
      </section>
    </>
  );
}