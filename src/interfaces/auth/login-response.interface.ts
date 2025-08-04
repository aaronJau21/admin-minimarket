export interface ILoginResponse {
  user: IUser;
  token: string;
}

export interface IUser {
  id: number;
  username: string;
}
