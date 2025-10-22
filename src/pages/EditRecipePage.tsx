import CustomRecipe from "../components/CustomRecipe.tsx";

const EditRecipePage = () => {
    return (
        <CustomRecipe headerTitle="Edit Custom Recipe"
                      nutritionData={[
                          {background: "bg-[var(--color-fire)]", nutrientAmount: 1200, nutrientName: "Calories"},
                          {background: "bg-[var(--color-protein)]", nutrientAmount: 45, nutrientName: "Protein"},
                          {background: "bg-[var(--color-carbs)]", nutrientAmount: 121, nutrientName: "Carbs"},
                          {background: "bg-[var(--color-fats)]", nutrientAmount: 38, nutrientName: "Fats"},
                      ]}
                      meals={[
                          {
                              name: "Potato",
                              calories: "100 kcal",
                              carbs: "20g",
                              fats: "10g",
                              protein: "10g",
                              time: "100g"
                          },
                          {
                              name: "Chicken",
                              calories: "100 kcal",
                              carbs: "20g",
                              fats: "10g",
                              protein: "10g",
                              time: "100g"
                          },
                      ]} buttonText="Save"/>
    )
}
export default EditRecipePage;