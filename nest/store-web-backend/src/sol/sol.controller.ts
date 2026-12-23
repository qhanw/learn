import { Controller, Get, Param } from '@nestjs/common';
import { SolService } from './sol.service';

@Controller('sol')
export class SolController {
  constructor(private readonly solService: SolService) {}

  @Get()
  findAll() {
    return this.solService.findAll();
  }

  @Get(':signature')
  findOne(@Param('signature') signature: string) {
    return this.solService.findOne(signature as any);
  }
}
