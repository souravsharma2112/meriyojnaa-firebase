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
    <div className="flex min-h-screen bg-[#f8faff]">
      <div
        className={`fixed inset-y-0 left-0 z-50 h-full overflow-hidden border-r border-white/60 bg-[#E8EEFF] text-white transition-all duration-300 md:sticky md:inset-auto md:h-screen
          ${toggleBtn ? "w-[340px] translate-x-0" : "w-[92px] -translate-x-full md:translate-x-0"}`}
      >
        <Sidebar collapsed={!toggleBtn} />
      </div>
      <div className="flex min-h-screen flex-1 flex-col">
        <Header toggleSideBar={toggleSideBar} />
        <main className="flex-1 overflow-auto p-4">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
