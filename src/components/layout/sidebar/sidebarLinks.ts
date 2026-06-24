import {
  AiOutlineHome,
  AiOutlineCalendar,
  AiOutlineSchedule,
  AiOutlineAppstore,
  AiOutlineCheckCircle,
  AiOutlineClockCircle,
  AiOutlineDelete,
  AiOutlineShoppingCart,
  AiOutlineUser,
  AiOutlineHeart,
  AiOutlineTool,
  AiOutlineFlag,
  AiOutlineBook,
  AiOutlineQuestionCircle,
} from "react-icons/ai";

export const sideBarLinks = [
  {
    title: "Quick Access",
    children: [
      { path: "/", pathName: "Home", icon: AiOutlineHome },
      { path: "/today", pathName: "Today", icon: AiOutlineCalendar },
      { path: "/tomorrow", pathName: "Tomorrow", icon: AiOutlineSchedule },
      { path: "/upcoming", pathName: "Upcoming", icon: AiOutlineAppstore },
    ],
  },
  {
    title: "Task Status",
    children: [
      { path: "/all", pathName: "All", icon: AiOutlineCheckCircle },
      { path: "/completed", pathName: "Completed", icon: AiOutlineCheckCircle },
      { path: "/pending", pathName: "Pending", icon: AiOutlineClockCircle },
      { path: "/deleted", pathName: "Deleted", icon: AiOutlineDelete },
    ],
  },
  {
    title: "Categories",
    children: [
      { path: "/work", pathName: "Work", icon: AiOutlineTool },
      { path: "/personal", pathName: "Personal", icon: AiOutlineUser },
      { path: "/shopping", pathName: "Shopping", icon: AiOutlineShoppingCart },
      { path: "/Health", pathName: "Health", icon: AiOutlineHeart },
      { path: "/travel", pathName: "Travel", icon: AiOutlineFlag },
      { path: "/fitness", pathName: "Fitness", icon: AiOutlineSchedule },
      { path: "/study", pathName: "Study", icon: AiOutlineBook },
      { path: "/other", pathName: "Other", icon: AiOutlineQuestionCircle },
    ],
  },
];