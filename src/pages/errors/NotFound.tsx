import { NavLink } from "react-router";

export const NotFoundComponent = () => {
  return (
    <div className="max-w-4xl text-center bg-white p-10 shadow rounded-lg">
      <h1 className="text-7xl font-extrabold text-red-600 mb-4 select-none">
        404
      </h1>

      <h2 className="text-4xl font-semibold text-red-800 mb-2">
        Page Not Found
      </h2>
      <p className="text-red-600 mb-8 text-lg">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <NavLink
        to="/"
        className="inline-block px-6 py-2 rounded bg-red-800 text-white font-semibold hover:bg-red-700 transition-colors shadow"
      >
        Go Home
      </NavLink>
    </div>
  );
}


export default function NotFound() {
  return (
    <>
      <section className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
        <NotFoundComponent />
      </section>
    </>
  );
}