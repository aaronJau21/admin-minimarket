import { api } from 'src/boot/axios';
import type { ICategory } from 'src/interfaces';

export class CategoryService {
  static async list(): Promise<ICategory[]> {
    const { data } = await api.get<ICategory[]>('/category');
    return data;
  }

  static async create(name: string) {
    const { data } = await api.post('/category', {
      name,
      is_active: true,
    });
    return data;
  }

  static async updateStatus(id: number) {
    const { data } = await api.patch(`/category/changeStatus/${id}`);
    return data;
  }
}
