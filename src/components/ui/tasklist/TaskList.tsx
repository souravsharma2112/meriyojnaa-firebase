
interface YojnnaTaskList{
  id : number;
  yojnna : string;
  plannedDate : string;
  category : number
  
}
interface TaskListProps {
  onClick : () => void
  yojnnaObj: YojnnaTaskList;
}

const TaskList = ({yojnnaObj , onClick}:TaskListProps) => {
  console.log(yojnnaObj);
  
  return (
    <div onClick={onClick} className='flex gap-4 pl-5 checklist'>
      <input type="checkbox" name="checkbox" id="" />
      <h4>{yojnnaObj?.yojnna}</h4>
    </div>
  )
}

export default TaskList
