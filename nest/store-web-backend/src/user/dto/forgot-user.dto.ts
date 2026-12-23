import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class ForgotUserDto {
  @ApiProperty()
  @IsNotEmpty({ message: '用户名不能为空' })
  @IsString({ message: '用户名必须为string类型' })
  username: string;

  @ApiProperty()
  @IsNotEmpty({ message: '密码不能为空' })
  @IsString({ message: '密码必须为string类型' })
  password: string;

  @ApiProperty()
  @IsNotEmpty({ message: '确认密码不能为空' })
  @IsString({ message: '确认密码必须为string类型' })
  confirmPassword: string;

  @ApiProperty()
  @IsNotEmpty({ message: '邮箱不能为空' })
  @IsString({ message: '确认密码必须为string类型' })
  @IsEmail({}, { message: '邮箱格式不正确' })
  email: string;

  @ApiProperty()
  @IsNotEmpty({ message: '验证码不能为空' })
  code: string;
}
