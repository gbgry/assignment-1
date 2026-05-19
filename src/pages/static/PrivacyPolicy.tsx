import { Link, NavLink } from "react-router";

export default function PrivacyPolicy() {
  return (
    <>
      <Link to="/privacy-policy">Go to Home</Link>
      <NavLink 
      // className={({isActive}) => {
      //   return isActive ? 'bg-teal-800 text-white' : ''
      // }}
       to="/">Go to Home</NavLink>
    </>
  );
}