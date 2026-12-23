import { Injectable } from '@nestjs/common';

export type User = {
  id: number;
  username: string;
  password: string;
};

@Injectable()
export class UserService {
  private users: User[] = [
    { id: 1, username: 'user1', password: 'user11' },
    { id: 2, username: 'user2', password: 'user22' },
    { id: 3, username: 'user3', password: 'user33' },
  ];

  async findOneByUsername(username: string): Promise<User | undefined> {
    return this.users.find((c) => c.username === username);
  }
}
