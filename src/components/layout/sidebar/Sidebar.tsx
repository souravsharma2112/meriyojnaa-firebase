import style from "./sidebar.module.css";
import Logo from "../../ui/Logo/Logo";
import { Link, NavLink } from "react-router-dom";
import { sideBarLinks } from "./sidebarLinks";
import { AiOutlineLogout } from "react-icons/ai";
import type { IconType } from "react-icons";

type SidebarProps = {
  collapsed?: boolean;
};

const Sidebar = ({ collapsed = false }: SidebarProps) => {
  const renderMenuItems = () =>
    sideBarLinks.map((element, index) => (
      <div key={`sidebarlinksCategory${index}`} className={`${style.sideBarOptionList}`}>
        {!collapsed && (
          <h4 className={`text-xl ${index > 0 ? "mt-4" : ""} font-semibold`}>
            {element.title}
          </h4>
        )}
        {element.children && (
          <div className={`${style.sideBarList} flex flex-col gap-2`}>
            {element.children.map((eChild, eIndex) => {
              const Icon = eChild.icon as IconType;
              return (
                <NavLink
                  key={`links${eIndex}`}
                  className={({ isActive, isPending }) =>
                    isPending
                      ? "btn-primary sideBarListA"
                      : isActive
                        ? "btn-primary active hover:#feda6a"
                        : ""
                  }
                  to={eChild.path}
                  title={collapsed ? eChild.pathName : undefined}
                >
                  <span className={`flex items-center ${collapsed ? "justify-center px-0" : "gap-2"}`}>
                    {Icon && <Icon size={18} />}
                    {!collapsed && <span>{eChild.pathName}</span>}
                  </span>
                </NavLink>
              );
            })}
          </div>
        )}
      </div>
    ));

  return (
    <div className={`${style.sideBar} flex h-full flex-col overflow-hidden`}>
      <div className="flex flex-col">
        <Logo collapsed={collapsed} />
      </div>

      <div className={`${style.sideBarWrapper} mt-5 flex flex-1 flex-col gap-1`}>
        {collapsed ? (
          <div className="flex flex-col items-center gap-2">
            {renderMenuItems()}
          </div>
        ) : (
          renderMenuItems()
        )}
      </div>

      <div className={`${style.sideBarOptionList} mt-auto w-full flex`}>
        <div className={`${style.sideBarListLogout} ${collapsed ? "px-0" : ""}`}>
          <Link
            className={`btn-primary flex w-full items-center justify-center gap-1.5 rounded p-2 ${collapsed ? "px-0" : ""}`}
            to={"/"}
            title={collapsed ? "Logout" : undefined}
          >
            <AiOutlineLogout size={20} />
            {!collapsed && <span>Logout</span>}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
