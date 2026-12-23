import { Body, Controller, Get, Inject, Post, Query } from '@nestjs/common';
import { SysService } from './sys.service';
import { UserService } from 'src/user/user.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { LoginUserDto } from 'src/user/dto/login-user.dto';
import { ForgotUserDto } from 'src/user/dto/forgot-user.dto';
import { EmailCaptchaDto } from './dto/email-captcha.dto';

@Controller('sys')
export class SysController {
  @Inject(UserService)
  private userService: UserService;

  constructor(private readonly sysService: SysService) {}

  @Post('registry')
  registry(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Post('login')
  login(@Body() loginUserDto: LoginUserDto) {
    return this.userService.login(loginUserDto);
  }

  @Post('forgot')
  forgot(@Body() forgotUserDto: ForgotUserDto) {
    return this.userService.updatePassword(forgotUserDto);
  }

  @Get('getForgotCaptcha')
  sendEmailForForgot(@Query() dto: EmailCaptchaDto) {
    return this.sysService.sendEmailForForgot(dto.email);
  }

  @Get('getRegistryCaptcha')
  sendEmailForRegistry(@Query() dto: EmailCaptchaDto) {
    return this.sysService.sendEmailForRegistry(dto.email, '注册验证码');
  }
}
