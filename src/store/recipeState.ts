import { create } from "zustand";

export interface Recipe{
    id: string;
    title: string;
    ingridiants: string;
    description: string;
    postDate: string 
}

interface Recipes{
    recipes: Recipe[]
    addRecipe: (recipe: Recipe)=>void
    delRecipe: (id: string)=>void
}

export const useRecipes = create<Recipes>((set)=>({
    recipes: [],
    addRecipe: (recipe)=>
        set((state:Recipes)=>({
            recipes: [...state.recipes, recipe]
        })),
    delRecipe: (id: string)=>
        set((state)=>({
            recipes: state.recipes.filter((oneRecipe)=>(oneRecipe.id!== id))
        }))
}))