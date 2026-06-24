import style from "./sidebar.module.css";
import Logo from "../../ui/Logo/Logo";
import { Link, NavLink } from "react-router-dom";
import { sideBarLinks } from "./sidebarLinks";
import { AiOutlineLogout } from "react-icons/ai";

const Sidebar = () => {
  return (
    <div className={`${style.sideBar} flex flex-col justify-between `}>
      <Logo />
      <div className={`${style.sideBarWrapper} mt-5 flex flex-col gap-1`}>
        {sideBarLinks && sideBarLinks.map((element, index) => (
                <div key={`sidebarlinksCategory${index}`} className={`${style.sideBarOptionList}`}>
                  <h4 className={`text-xl ${index > 0 ? "mt-4" : ""} font-semibold`}>
                    {element.title}
                  </h4>
                  {element.children && (
                    <div className={`${style.sideBarList} flex flex-col gap-2`}>
                      {element.children.map((eChild, eIndex) => (
                            <NavLink key={`links${eIndex}`} className={({ isActive, isPending }) =>
                                isPending ? "btn-primary sideBarListA" : isActive ? "btn-primary active hover:#feda6a" : ""}
                              to={eChild.path}>
                              {eChild.pathName}
                            </NavLink>
                        ))}
                    </div>
                  )}
                </div>
            ))}
      </div>
      <div className={`${style.sideBarOptionList} w-full  flex `}>
        <div className={`${style.sideBarListLogout}  `}>
          <Link className="btn-primary p-2 rounded w-full flex gap-1.5 items-center justify-center" to={"/"}>
          <AiOutlineLogout size={20}/>
            Logout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
