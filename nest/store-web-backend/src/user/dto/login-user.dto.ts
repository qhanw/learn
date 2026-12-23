import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';
export class LoginUserDto {
  @ApiProperty()
  @IsNotEmpty({ message: '账号不能为空' })
  @IsString({ message: '账号必须为string类型' })
  username: string;

  @ApiProperty()
  @IsNotEmpty({ message: '账号不能为空' })
  @IsString({ message: '账号必须为string类型' })
  password: string;
}
