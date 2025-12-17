export const LOGIN_MUTATION = `
    mutation Login($login: String!, $password: String!){
        user {
            login(login: $login, password: $password){
                user {
                    id,
                    login
                }
                accessToken
                refreshToken
            }
        }
    }
`;

export const REGISTER_MUTATION = `
    mutation Register($login: String!, $password: String!, $dailyCalorie: Decimal){
        user {
            registration(login: $login, password: $password, calorieIntake: $dailyCalorie){
            user {
                id,
                login
            }
            accessToken
            refreshToken
            }
        }
    }
`;

export const GET_USER_INFO_QUERY = `
    query getUserInfo{
      user{
        getUserInfo{
          user{
            id
            login
          }
          lastCalorieLimit{
            id
            calorie
            createdAt
          }
        }
      }
    }
`;

export const REFRESH_TOKEN_MUTATION = `
    mutation RefreshToken($refreshToken: String!) {
        user {
            refreshToken (refreshToken: $refreshToken)
        }
    }
`;

export const LOGIN_EXISTS_QUERY = `
    query CheckLoginExists($login: String!) {
        user {
            loginExists(login: $login)
        }
    }
`;

export const ADD_CALORIE_LIMIT_MUTATION = `
    mutation addCalorieLimit($limit: Decimal!){
      calorieLimit{
        add(limit: $limit){
          id
          calorie
          createdAt
        }
      }
    }
`;

export const CHANGE_USER_LOGIN_MUTATION = `
    mutation ChangeUserLogin($login: String!) {
      user{
        changeLogin(login: $login) {
          id
          login
        }
      }
    }
`;

export const DELETE_USER_MUTATION = `
    mutation DeleteUser {
      user{
        delete
      }
}
`;

export const GET_CALORIE_LIMIT_BY_DATE_QUERY = `
    query GetCalorieLimitByDate($date: DateTime!){
        calorieLimit{
            getByDate(date: $date){
            id,
            calorie,
            createdAt,
        }
    }
}
`;

export const LOGOUT_MUTATION = `
    mutation Logout($accessToken: String!, $refreshToken: String!){
        user {
            logout (accessToken:$accessToken, refreshToken: $refreshToken) 
        }
    }
`;

export const CREATE_FOOD_MUTATION = `
    mutation CreateFoodItemFull(
        $name: String!, 
        $calorie: Decimal, 
        $fat: Decimal, 
        $protein: Decimal, 
        $carb: Decimal
    ){
        foodItemFull {
            createFoodItemFull(foodItemFull: {
                name: $name,
                calorieAmount: $calorie,
                fat: $fat,
                protein: $protein,
                carbohydrates: $carb
        }){
            foodItem {
                id
                name
                createdAt
            }
            calorie {
                calorieAmount
            }
            nutrient {
                fat
                protein
                carbohydrates
            }
            }
        }
    }
`;

export const SEARCH_FOOD_BY_NAME_QUERY = `
    query SearchFullFoodItems($name: String!) {
        foodItemFull{
            searchFoodItemFullByName(foodName: $name) {
                foodItem {
                    id,
                    name,
                    createdAt
                }
                calorie {
                    calorieAmount
                }
                nutrient {
                    fat
                    protein
                    carbohydrates
                }
            }
        }
    }
`;

export const DELETE_FOOD_MUTATION = `
mutation DeleteFoodItemFull($foodItemId: Int!){
    foodItemFull{
        deleteFoodItemFull(foodItemId: $foodItemId){
            foodItem {
                id
                name
                createdAt
            }
            calorie {
                calorieAmount
            }
            nutrient {
                fat
                protein
                carbohydrates
            }
        }
    }
}
`;

export const GET_LAST_MEAL_ENTRIES_QUERY = `
query GetLastMealEntries{
  mealEntry{
    getLastMealEntries{
      nutritions{
        fat,
        protein,
        carbohydrates,
        calorieAmount,
      }
      mealEntries{
        mealType{
          id,
          name
        }
        nutritions{
            fat,
            protein,
            carbohydrates,
            calorieAmount,
        }
        foodItems{
            nutritions{
                fat,
                protein,
                carbohydrates,
                calorieAmount,
            }
            foodEntryId
            foodItem{
                id,
                name,
                createdAt,
                externalId,
            }
            weightGrams
        }
        consumedAt
      }
    }
  }
}
`;

export const ADD_MEAL_TYPE_MUTATION = `
    mutation AddMealType($name: String!) {
        mealType {
            addMealType(name: $name) {
                id
                name,
            }
        }
    }
`;

export const UPDATE_MEAL_TYPE_MUTATION = `
    mutation UpdateMealType($mealType: UpdateMealTypeInput!) {
        mealType {
            updateMealType(mealType: $mealType) {
                id
                name,
            }
        }
    }
`;

export const DELETE_MEAL_TYPE_MUTATION = `
    mutation DeleteMealType($id: Int!) {
        mealType {
            deleteMealType(id: $id) {
                id
                name,
            }
        }
    }
`;

export const GET_MEAL_TYPES_QUERY = `
    query GetMealTypes {
        mealType {
            mealTypes {
                id,
                name
            }
        }
    }
`;

export const ADD_MEAL_ENTRY_MUTATION = `
    mutation AddMealEntry($mealEntry: MealEntryInput!) {
        mealEntry {
            addMealEntry(mealEntryInput: $mealEntry)
        }
    }
`;

export const ADD_MEAL_ENTRY_API_MUTATION = `
    mutation AddMealEntryApi($mealTypeId: Int!, $fatSecretId: Int!, $foodType: MealEntryItemType!, $weightGrams: Decimal!, $consumedAt: Date!) {
        mealEntry {
            addMealEntryByFatSecretId(mealTypeId: $mealTypeId, fatSecretId: $fatSecretId, type: $foodType, weightGrams: $weightGrams, consumedAt: $consumedAt)
        }
    }
`;

export const GET_MEAL_ENTRIES_BY_DATE_QUERY = `
    query GetMealEntriesByDate($date: Date!) {
        mealEntry {
            getByDate (date: $date) {
                nutritions {
                    fat,
                    protein,
                    carbohydrates,
                    calorieAmount
                },
                mealEntries {
                    mealType {
                        id,
                        name
                    },
                    nutritions {
                        fat,
                        protein,
                        carbohydrates,
                        calorieAmount
                    },
                    foodItems {
                        nutritions {
                            fat,
                            protein,
                            carbohydrates,
                            calorieAmount
                        }
                        foodEntryId,
                        foodItem {
                            id
                            name,
                            createdAt
                        },
                        weightGrams
                    },
                    recipes {
                        recipe {
                            name
                        },
                        recipeEntryId,
                        nutritions {
                            fat,
                            protein,
                            carbohydrates,
                            calorieAmount,
                        },
                        weightGrams
                    }
                    consumedAt,
                }
            }
        }
    }
`;

export const DELETE_FOOD_MEAL_ENTRY_MUTATION = `
    mutation DeleteFoodMealEntry($id: Int!) {
        mealEntry {
            deleteFoodEntry(id: $id)
        }
    }
`;

export const DELETE_RECIPE_MEAL_ENTRY_MUTATION = `
    mutation DeleteRecipeMealEntry($id: Int!) {
        mealEntry {
            deleteRecipeEntry(id: $id)
        }
    }
`;

export const ADD_RECIPE_MUTATION = `
    mutation AddRecipe($recipe: AddRecipeInput!){
        recipe {
            addRecipe(recipe: $recipe) {
                id,
                name,
                description,
                ingredients {
                    id
                    recipeId,
                    weightGrams,
                }
            }
        }
    }
`;

export const GET_RECIPES_QUERY = `
    query GetRecipes {
        recipe {
            recipes {
                id
                name,
                weightGrams,
                nutritions {
                    calorieAmount,
                    fat,
                    protein,
                    carbohydrates
                }
            }
        }
    }
`;

export const GET_RECIPE_QUERY = `
    query GetRecipe($id: Int!) {
        recipe {
            recipe(recipeId: $id) {
                id
                name,
                description,
                ingredients {
                  id,
                  weightGrams,
                  foodItem {
                    id,
                    name,
                    nutritions {
                      calorieAmount,
                      fat,
                      protein
                      carbohydrates,
                    }
                  }
                }
            }
        }
    }
`;

export const SEARCH_RECIPES_QUERY = `
    query SearchRecipes($search: String!) {
        recipe {
            recipes(search: $search) {
                id
                name,
                weightGrams,
                nutritions {
                    calorieAmount,
                    fat,
                    protein,
                    carbohydrates
                }
            }
        }
    }
`;

export const UPDATE_RECIPE_MUTATION = `
    mutation UpdateRecipe($recipe: UpdateRecipeInput!) {
        recipe {
            updateRecipe(recipe: $recipe) {
                id,
                name,
                description
            }
        }
    }
`;

export const DELETE_RECIPE_MUTATION = `
    mutation DeleteRecipe($recipeId: Int!) {
        recipe {
            deleteRecipe(recipeId: $recipeId) {
                id,
                name
            }
        }
    }
`;

export const GET_STATISTICS_BY_DATES_QUERY = `
    query GetStatisticByDates($from: Date!, $to: Date!) {
        statistics {
            daily(from: $from, to: $to) {
                nutritions {
                    calorieAmount,
                    fat,
                    protein,
                    carbohydrates,
                },
                date
            }
        }
    }
`;

export const GET_LAST_YEAR_STATISTICS_QUERY = `
    query GetLastYearStatistics {
        statistics {
            lastYear {
                nutritions {
                    calorieAmount,
                    fat,
                    protein,
                    carbohydrates,
                },
                date
            }
        }
    }
`;

export const SEARCH_FOOD_AND_RECIPES_API_QUERY = `
    query SearchFoodAndRecipesApi($search: String!) {
        fatSecret {
            searchFood(search: $search) {
                foodItem {
                    id,
                    name,
                    externalId,
                    createdAt
                }
                calorie {
                    calorieAmount
                }
                nutrient {
                    fat,
                    protein,
                    carbohydrates
                }
            }
            searchRecipes(search: $search) {
                id,
                name,
                fatSecretId,
                nutritions {
                    calorieAmount,
                    fat,
                    protein,
                    carbohydrates
                }
            }
        }
    }
`;
