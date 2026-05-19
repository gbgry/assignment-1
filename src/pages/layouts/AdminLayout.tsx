import { AdminHeader } from "../../components/header/AdminHeader"
import { AdminSidebar } from "../../components/sidebar/AdminSidebar"
import { AdminFooter } from "../../components/footer/AdminFooter"
import { Outlet } from "react-router";
// import { useState } from "react";

export default function AdminLayout(){
  // const [data, setData] = useState();

  return (
    <>
      <AdminHeader></AdminHeader>
      <section className="w-full flex flex-col">
        <div className="w-full flex">
          <AdminSidebar />

          <section className="flex w-4/5">
            <Outlet />
          </section>
        </div>

        <AdminFooter></AdminFooter>
      </section>
    </>
  );
}