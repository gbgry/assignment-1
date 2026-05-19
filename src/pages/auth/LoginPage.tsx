import { NavLink, useNavigate } from "react-router";
import LoginForm from "../../components/auth/LoginForm";
import { Heading, SubHeading } from "../../components/ui/typography/Headings";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../lib/store/store";
import type { ILoggedInUser } from "../../lib/types/Auth.types";

export default function LoginPage() {  
  const [loading, setLoading]= useState<boolean>(true)
  const loggedInUser = useSelector((state: RootState) => {
    return state?.auth?.loggedInUserDetail as ILoggedInUser
  })
  const navigate = useNavigate();

  useEffect(() => {
    if(loggedInUser) {
      // navigate 
      // setLoading(false)
      navigate('/'+loggedInUser.role)
    }

    return () => {
      setLoading(false)
    }
  },[loggedInUser])
  return loading ? (
    "Loading..."
  ) : (
    <>
      <section className="w-full flex h-screen bg-gray-100">
        <div className="w-1/3 bg-emerald-950 text-white flex items-center justify-center">
          <div className="flex w-full flex-col gap-5 justify-center items-center mx-10">
            <Heading pageTitle={"Login Page"}></Heading>

            <SubHeading>
              <strong>Welcome to Admin CMS access panel.</strong> From this page
              you can access the application. Use your correct username and
              password as provided for your account.
            </SubHeading>
          </div>
        </div>
        <div className="w-2/3 flex items-center justify-center">
          <div className="flex w-3/4 p-5 rounded-md shadow flex-col gap-5 bg-emerald-800/5 ">
            <div className="flex flex-col">
              <Heading className="font-semibold">
                <em>Sign In</em>
              </Heading>
              <SubHeading className="text-md text-emerald-800 italic">
                Fill this with your correct username and password.
              </SubHeading>
            </div>

            <LoginForm />

            <span className="text-center text-2xl font-semibold text-emerald-950 text-shadow-lg">
              - OR -{" "}
            </span>
            <NavLink
              to="/register"
              className="w-full flex p-2 border border-emerald-700 rounded-full items-center justify-center text-emerald-700 hover:underline transition hover:scale-98 hover:bg-gray-200"
            >
              Don't have an Account?
            </NavLink>
          </div>
        </div>
      </section>
    </>
  );
}

// Data for User Registraion (Ecom application )