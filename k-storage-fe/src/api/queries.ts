import { gql, type TypedDocumentNode } from "@apollo/client";
import type { GetUserInfoQuery, GetUserInfoVariables } from "../types/types";


export const getUserInfo:TypedDocumentNode<
  GetUserInfoQuery,
  GetUserInfoVariables
> = gql`query GetUserInfo {
  core_user{
    full_name
    email
  }
}`