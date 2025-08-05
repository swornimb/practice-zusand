import { create } from "zustand";

export interface Habit {
    id: string
    name: string;
    timing: 'daily'|'weekly';
    createdDate: string
}

export interface Habits{
    habits: Habit[]
    addHabit: (oneHabit: Habit)=>void
    delHabit: (ids: string)=>void
}

export const useHabit = create<Habits>((set)=>({
    habits: [],
    addHabit: (oneHabit: Habit)=>
        set((state: { habits: Habit[] })=>(
            {
                habits:[...state.habits, oneHabit]
            } )),
    delHabit: (ids:string)=>
        set((state:{habits: Habit[]})=>
            ({
                habits: state.habits.filter((habitss: Habit)=>(habitss.id!==ids))
            }))
}))