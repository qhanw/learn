import { Module } from '@nestjs/common';
import { SolService } from './sol.service';
import { SolController } from './sol.controller';

@Module({
  controllers: [SolController],
  providers: [SolService],
})
export class SolModule {}
