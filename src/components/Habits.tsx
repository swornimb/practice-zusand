import { useState } from "react";
import { useHabit, type Habit } from "../store/habitsState"

function Habits() {
  const {habits, addHabit, delHabit}= useHabit();
  const [name, setName] = useState('');

  const handleSubmit = ()=>{
    const habit11: Habit = {
      id: String(Date.now()),
      name: name,
      timing:'daily',
      createdDate: String(Date)

    }
    addHabit(habit11)
  }

  return (
    <>
    <div>
      <input type="name" onChange={(e)=>setName(e.target.value)}/>
      <button onClick={handleSubmit}>Submit</button>
    </div>
      <div>
          {habits.map((habit:Habit, i)=>(
          <div key={i}>
            <p>{habit.id}</p>
            <p>{habit.name}</p>
            <button onClick={()=>{delHabit(habit.id)}}>Delete</button>
          </div>
        ))}
      </div>
    </>
  )
}

export default Habits
