import { useState } from "react"
import { useRecipes } from "../store/recipeState"
import { type Recipe } from "../store/recipeState"

function RecipeC() {

    const {recipes,addRecipe,delRecipe} = useRecipes()
    const [title, setTitle] = useState<string>('')

    const handleSubmit = ()=>{
        const data: Recipe = {
            id: String(Date.now()),
            title: title,
            description: "Lorem",
            ingridiants: "Ipsum",
            postDate: String(Date())
        }
        addRecipe(data)
    }
    return (
    <>
        <div>
            <input placeholder="title" onChange={(e)=>e.target.value}/>
            <button onClick={handleSubmit}>Submit</button>
        </div>
        <div>
        {recipes.map((oneR,i)=>(
            <div key={i}>
                <p>{oneR.id}</p>
                <p>{oneR.title}</p>
                <p>{oneR.ingridiants}</p>
                <p>{oneR.description}</p>
                <button onClick={()=>delRecipe(oneR.id)}>Delete</button>
            </div>
        ))}
    </div>
    </>
  )
}

export default RecipeC