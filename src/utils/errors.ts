export class BaseError extends Error {
  constructor(message: string, public readonly code: string = "BASE_ERROR") {
    super(message);
  }
}

export class NetworkError extends BaseError {
  constructor(message: string = "Server is unreachable") {
    super(message, "NETWORK_ERROR");
  }
}

export class GraphQLError extends BaseError {
  constructor(message: string) {
    super(message, "GRAPHQL_ERROR");
  }
}

export class UnknownError extends BaseError {
  constructor(message: string) {
    super(message, "UNKNOWN_ERROR");
  }
}
