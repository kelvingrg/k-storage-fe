export interface CoreUser {
  full_name: string
  email: string
}

export interface GetUserInfoQuery {
  core_user: CoreUser[]
}

export type GetUserInfoVariables = Record<string, never>