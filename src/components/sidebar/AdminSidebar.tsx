import { useSelector } from "react-redux";
import type { RootState } from "../../lib/store/store";
import type { ILoggedInUser } from "../../lib/types/Auth.types";

export const AdminSidebar = () => {
  const loggedInUser = useSelector((state: RootState) => {
    return state?.auth?.loggedInUserDetail as ILoggedInUser
  })
  return <div className="flex h-screen w-1/5 flex-col justify-between border-e border-gray-100 bg-gray-100">
  <div className="px-4 py-6">
    <span className="grid h-10 w-32 place-content-center rounded-lg bg-gray-50 text-xs text-gray-600">
      Logo
    </span>

    <ul className="mt-6 space-y-1">
      <li>
        <a href="#" className="block rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700">
          General
        </a>
      </li>

      <li>
        <details className="group [&amp;_summary::-webkit-details-marker]:hidden">
          <summary className="bg-white flex cursor-pointer items-center justify-between rounded-lg px-4 py-2 text-gray-500  hover:text-gray-700">
            <span className="text-sm font-medium"> Teams </span>

            <span className="shrink-0 transition duration-300 group-open:-rotate-180">
              <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </span>
          </summary>

          <ul className="mt-2 space-y-1 px-4">
            <li>
              <a href="#" className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 bg-white hover:text-gray-700">
                Banned Users
              </a>
            </li>

            <li>
              <a href="#" className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 bg-white hover:text-gray-700">
                Calendar
              </a>
            </li>
          </ul>
        </details>
      </li>

      <li>
        <a href="#" className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 bg-white hover:text-gray-700">
          Billing
        </a>
      </li>

      <li>
        <a href="#" className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 bg-white hover:text-gray-700">
          Invoices
        </a>
      </li>

      <li>
        <details className="group [&amp;_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer items-center justify-between rounded-lg px-4 py-2 text-gray-500 bg-white hover:text-gray-700">
            <span className="text-sm font-medium"> Account </span>

            <span className="shrink-0 transition duration-300 group-open:-rotate-180">
              <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </span>
          </summary>

          <ul className="mt-2 space-y-1 px-4">
            <li>
              <a href="#" className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 bg-white hover:text-gray-700">
                Details
              </a>
            </li>

            <li>
              <a href="#" className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 bg-white hover:text-gray-700">
                Security
              </a>
            </li>

            <li>
              <a href="#" className="w-full rounded-lg px-4 py-2 [text-align:inherit] text-sm font-medium text-gray-500 bg-white hover:text-gray-700">
                Logout
              </a>
            </li>
          </ul>
        </details>
      </li>
    </ul>
  </div>

  <div className="sticky inset-x-0 bottom-0 border-t border-gray-100">
    <a href="#" className="flex items-center gap-2 bg-white p-4 hover:bg-gray-50">
      <img alt="" src={loggedInUser?.image} className="size-10 rounded-full object-cover" />

      <div>
        <p className="text-xs">
          <strong className="block font-medium">{loggedInUser?.firstName + " "+loggedInUser?.lastName}</strong>

          <span> {loggedInUser?.email} </span>
        </p>
      </div>
    </a>
  </div>
</div>;
};
