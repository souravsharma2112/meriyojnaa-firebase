import { CheckCircle, Pencil, Trash2 } from "lucide-react";
import styles from "./style.module.css";
import { useRef } from "react";

interface YojnnaDetailProps{
  handleTaskDetailOpen : () =>void
}

const YojnnaDetail:React.FC<YojnnaDetailProps> = ({handleTaskDetailOpen}) => {
  const modalForm = useRef<HTMLDivElement | null>(null);
  const handleCloseModal = (event: React.MouseEvent) => {
    const modalFormDiv = modalForm.current;
    if (modalFormDiv && !modalFormDiv.contains(event.target as Node)) {
      handleTaskDetailOpen();
    }
  };

  return (
    <div onClick={handleCloseModal} className={`${styles.yojnnaDetail}`}>
      <div ref={modalForm}
        className={`rounded-2xl shadow-xl border border-gray-200 p-6 bg-white ${styles.yojnnaDetailBox}`}
      >
        <div className="space-y-6 h-full flex flex-col justify-between">
          <div className=" ">
            <div className="flex items-center justify-between">
              <h1 className="text-4xl font-bold text-gray-800">{"Todo1"}</h1>
              <span className="text-white bg-green-500 py-1 px-4 rounded">
                Completed
              </span>
            </div>
            <p className="text-lg text-gray-600">{"todo.description"}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-500">
            <div>
              <span className="font-semibold ">📅 Created on: </span>
              {/* {new Date("todo.createdAt").toLocaleDateString()} */}
            </div>
            {/* {todo.dueDate && ( */}
            <div>
              <span className="font-semibold">⏰ Due Date: </span>
              {/* {new Date(todo.dueDate).toLocaleDateString()} */}
            </div>
            {/* )} */}
            <div>
              <span className="font-semibold">🏷️ Category: </span>
              {/* {todo.category || "General"} */}
            </div>
            <div>
              <span className="font-semibold">🔥 Priority: </span>
              {/* {todo.priority || "Normal"} */}
            </div>
          </div>
          <div className="flex flex-wrap gap-4 mt-6">
            <button className={`${styles.actionBtn} `}>
              <Pencil className=" w-5 h-5" />
            </button>
            <button
              className={`${styles.actionBtn} `}
              //   variant="destructive"
              //   onClick={() => {
              //     deleteTodo(todo.id);
              //     navigate("/");
              //   }}
            >
              <Trash2 className="w-5 h-5" />
            </button>
            {/* {todo.status !== "completed" && ( */}
            <button
              className={`${styles.actionBtn} `}
              // variant="secondary"
              // onClick={() => toggleTodoStatus(todo.id)}
            >
              <CheckCircle className="w-5 h-5" />
            </button>
            {/* )} */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default YojnnaDetail;
