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
    mutation Register($login: String!, $password: String!){
        user {
            registration(login: $login, password: $password){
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
