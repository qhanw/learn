import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { RedisKeyPrefix } from 'src/common/enums/redis-key.enum';
import { MailService } from 'src/common/mail/mail.service';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { RedisService } from 'src/common/redis/redis.service';
import { getRedisKey } from 'src/common/utils';

@Injectable()
export class SysService {
  @Inject(PrismaService)
  private prisma: PrismaService;
  @Inject(MailService)
  private mailService: MailService;
  @Inject(RedisService)
  private redis: RedisService;

  async sendEmailForForgot(email: string) {
    if (!email) {
      throw new HttpException('邮箱不能为空', HttpStatus.EXPECTATION_FAILED);
    }
    const exists = await this.prisma.user.findUnique({ where: { email } });

    // 1.判断当前的邮箱与用户注册邮箱是否一致
    if (!exists) {
      throw new HttpException(
        '当前用户未绑定邮箱，请检查后重试',
        HttpStatus.EXPECTATION_FAILED,
      );
    }
    // 2.发送邮箱验证码
    const { code } = await this.mailService.sendMail(email, '找回密码验证码');
    const redisKey = getRedisKey(RedisKeyPrefix.PASSWORD_RESET, exists.id);
    await this.redis.set(redisKey, code, 60);

    return '验证码已发送致邮箱，请注意查收';
  }

  async sendEmailForRegistry(email: string, text: string) {
    const { code } = await this.mailService.sendMail(email, text);
    const redisKey = getRedisKey(RedisKeyPrefix.REGISTRY_CODE, email);

    await this.redis.set(redisKey, code, 60);

    return '验证码已发送致邮箱，请注意查收';
  }
}
