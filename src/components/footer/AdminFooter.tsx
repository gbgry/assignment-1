import logo from "../../assets/images/logo.png"
export const AdminFooter = () => {
  return (
    <>
      <footer className="bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto w-full px-4 py-5 sm:px-6 lg:px-8">
          <div className="sm:flex sm:items-center sm:justify-between">
            <div className="flex justify-center text-teal-600 sm:justify-start dark:text-teal-300">
              <img src={logo} alt="logo"  className="size-10 rounded-full" />
            </div>

            <p className="mt-4 text-center text-sm text-gray-500 lg:mt-0 lg:text-right dark:text-gray-400">
              Copyright © 2022. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
