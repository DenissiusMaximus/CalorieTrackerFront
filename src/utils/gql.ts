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
          calorieLimits{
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
