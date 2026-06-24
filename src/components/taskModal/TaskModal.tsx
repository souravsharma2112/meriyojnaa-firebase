import { useContext, useRef, useState } from "react";
import ConfirmModel from "../ConfirmModel/ConfirmModal";
import Select from "react-select";
import YojnnaContext from "../../context/YojnaaContext";
interface TaskModelProps {
  handleTaskModelOpen: () => void;
}

type YojnnaForm = {
  id: number;
  yojnna: string;
  plannedDate: string;
  category: number;
};

type YojnnaCategory = {
  id: number;
  value: string;
  label: string;
};

const TaskModal = ({ handleTaskModelOpen }: TaskModelProps) => {
  const context = useContext(YojnnaContext);
  if (!context)
    throw new Error("YojnnaContext must be used inside YojnnaProvider");
  const { dispatch } = context;

  const [yojnnaForm, setYojnnaForm] = useState<YojnnaForm>({
    id: Date.now(),
    yojnna: "",
    plannedDate: "",
    category: 0,
  });

  const modalForm = useRef<HTMLDivElement | null>(null);
  const [confirmModelActive, setConfirmModelActive] = useState<boolean>(false);

  const yojnnaCategory = [
    { id: 1, label: "Personal", value: "personal" },
    { id: 2, label: "Work", value: "work" },
    { id: 3, label: "Health", value: "health" },
    { id: 4, label: "Learning", value: "learning" },
    { id: 5, label: "Finance", value: "finance" },
    { id: 6, label: "Shopping", value: "shopping" },
    { id: 7, label: "Travel", value: "travel" },
    { id: 8, label: "Important", value: "important" },
    { id: 9, label: "Miscellaneous", value: "misc" },
  ];

  const [selectedOption, setSelectedOption] = useState<YojnnaCategory>({
    id: 1,
    value: "personal",
    label: "Personal",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setYojnnaForm({
      ...yojnnaForm,
      [name]: value,
    });
  };

  const handleCloseModal = (event: React.MouseEvent) => {
    const modalFormDiv = modalForm.current;
    if (modalFormDiv && !modalFormDiv.contains(event.target as Node)) {
      handleTaskModelOpen();
    }
  };
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setConfirmModelActive(true);
    console.log(yojnnaForm);
    dispatch({
      type: "addYojnna",
      payload: yojnnaForm,
    });
    const timer = setTimeout(() => {
      setConfirmModelActive(false);
      handleTaskModelOpen();
    }, 2000);
    return () => clearTimeout(timer);
  };

  const handleSelectChange = (
    option: { id: number; value: string; label: string } | null
  ) => {
    if (option) {
      setSelectedOption(option);
      setYojnnaForm({
        ...yojnnaForm,
        category: option.id,
      });
    }
  };

  return (
    <>
      <div
        onClick={(event) => handleCloseModal(event)}
        className="taskModalContainer"
      >
        <div ref={modalForm} className="taskModalInput ">
          <div className="taskFormWrapper flex flex-col gap-5">
            <h2 className="text-center">Add Yojnna</h2>
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2">
                <label htmlFor="taskInput">What is to be done?</label>
                <input
                  name="yojnna"
                  value={yojnnaForm.yojnna}
                  onChange={handleChange}
                  type="text"
                  placeholder="make your yojnna today...."
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="taskInput">Planned Date</label>
                <input
                  required
                  name="plannedDate"
                  value={yojnnaForm.plannedDate}
                  onChange={handleChange}
                  type="date"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="taskInput">Add to List</label>
                <Select
                  name={selectedOption.label}
                  value={selectedOption}
                  options={yojnnaCategory}
                  onChange={(option) => handleSelectChange(option)}
                  isLoading={true}
                  placeholder={"enter"}
                />
              </div>
              <button type="submit" className="btn-primary btn-md-rounded">
                Add
              </button>
            </form>
          </div>
        </div>
      </div>
      {confirmModelActive && <ConfirmModel />}
    </>
  );
};

export default TaskModal;
