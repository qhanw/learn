import { ApiProperty } from '@nestjs/swagger';
import { User } from '@prisma/client';
import { Expose } from 'class-transformer';
export class UserEntity implements User {
  @ApiProperty()
  @Expose()
  id: number;

  @Expose() username: string;
  @Expose() password: string;
  @Expose() salt: string;
  @Expose() type: number;
  @Expose() email: string;
  @Expose() freezed: boolean;
  @Expose() createAt: Date;
  @Expose() updateAt: Date;
}
