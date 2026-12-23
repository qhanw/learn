import { ApiProperty } from '@nestjs/swagger';

import { IsEmail } from 'class-validator';
export class EmailCaptchaDto {
  @ApiProperty()
  @IsEmail()
  email: string;
}
