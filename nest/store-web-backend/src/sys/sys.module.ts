import { Module } from '@nestjs/common';
import { SysService } from './sys.service';
import { SysController } from './sys.controller';

import { RedisModule } from 'src/common/redis/redis.module';
import { UserModule } from 'src/user/user.module';
import { PrismaModule } from 'src/common/prisma/prisma.module';
import { MailService } from 'src/common/mail/mail.service';

@Module({
  controllers: [SysController],
  providers: [SysService, MailService],
  imports: [PrismaModule, RedisModule, UserModule],
})
export class SysModule {}
