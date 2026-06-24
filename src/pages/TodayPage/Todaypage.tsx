import { useContext } from 'react'
import TaskList from '../../components/ui/tasklist/TaskList'
import YojnnaContext from '../../context/YojnaaContext'

interface TodaypageProps{
  handleTaskDetailOpen : () => void
}

const Todaypage:React.FC<TodaypageProps> = ({handleTaskDetailOpen}) => {
  const context = useContext(YojnnaContext)
  if (!context)
    throw new Error("YojnnaContext must be used inside YojnnaProvider");
  const {state} = context
  console.log(state);
  
  return (
    <div className='pl-5 pt-5 flex flex-col gap-2'>
      {/* <h1>class</h1> */}
      {state.map((yojnnaObj) => (
        <TaskList onClick={handleTaskDetailOpen} key={yojnnaObj.id} yojnnaObj={yojnnaObj} />
      ))}
    </div>
  )
}

export default Todaypage
