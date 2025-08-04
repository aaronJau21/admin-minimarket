import { api } from 'src/boot/axios';
import type { ILoginResponse } from 'src/interfaces';

export class LoginService {
  static async login(username: string, password: string): Promise<ILoginResponse> {
    const result = await api.post<ILoginResponse>('/auth/login', {
      username: username,
      password: password,
    });
    return result.data;
  }
}
