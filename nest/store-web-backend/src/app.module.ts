import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UserModule } from './user/user.module';
import { SysModule } from './sys/sys.module';
import { SolModule } from './sol/sol.module';

function getEnvFilePath() {
  const node_env = process.env.NODE_ENV;
  if (node_env === 'docker') return '.env.docker';
  if (node_env === 'production') return '.env.production';
  return '.env';
}

@Module({
  imports: [
    UserModule,
    SysModule,
    SolModule,
    ConfigModule.forRoot({ envFilePath: getEnvFilePath(), isGlobal: true }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
