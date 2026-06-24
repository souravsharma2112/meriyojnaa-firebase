import "./App.css";
import { useState } from "react";
import AdminLayout from "./components/layout/AdminLayout";
import TaskModal from "./components/taskModal/TaskModal";
import Todaypage from "./pages/TodayPage/Todaypage";
import { FaPlus } from "react-icons/fa";
import { YojnnaProvider } from "./context/YojnaaContext";
import YojnnaDetail from "./pages/YojnnaDetail/YojnnaDetail";
function App() {
  const [isTaskModelOpen, setTaskModelOpen] = useState<boolean>(false)
  const [isYojnnaDetailOpen, setYojnnaDetailOpen] = useState<boolean>(false)
  const handleTaskModelOpen = () => {
    setTaskModelOpen(false)
  }
  const handleTaskDetailOpen = () => {
    setYojnnaDetailOpen(!isYojnnaDetailOpen)
  }
  return (
    <>
      <YojnnaProvider>
        <AdminLayout>
          <div className="container-2 n">
            <h1>Hey, Somu! </h1>
            <div onClick={() => setTaskModelOpen(true)} className="addTask">
              <FaPlus size={28} />
            </div>
            <Todaypage handleTaskDetailOpen={handleTaskDetailOpen} />
          </div>
        </AdminLayout>
        {isTaskModelOpen && <TaskModal handleTaskModelOpen={handleTaskModelOpen} />}
        {isYojnnaDetailOpen && <YojnnaDetail handleTaskDetailOpen={handleTaskDetailOpen} />}
      </YojnnaProvider>
    </>
  );
}

export default App;
