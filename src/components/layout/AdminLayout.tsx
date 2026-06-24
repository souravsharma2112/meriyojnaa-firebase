import { useState } from "react";
import Header from "./header/Header";
import Sidebar from "./sidebar/Sidebar";

type AdminLayoutProps = {
  children: React.ReactNode;
};

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const [toggleBtn, setToggleBtn] = useState(true);
  const toggleSideBar = () => {
    setToggleBtn((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen">
      <div
        className={`transition-all duration-300 fixed md:static top-0 left-0 h-full bg-gray-800 text-white z-50
          ${toggleBtn ? "w-max" : "w-16"} 
          ${toggleBtn ? "block" : "block"}
          ${toggleBtn ? "md:block" : "md:block"}`}
      >
        <Sidebar />
      </div>
      <div
        className={`
          flex flex-col flex-1 transition-all duration-300
          ${toggleBtn ? "md:ml-0" : "md:ml-16"}
          ml-0
        `}
      >
        <Header toggleSideBar={toggleSideBar} />
        <main className="p-4">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
