import { Controller, Post } from '@nestjs/common';
import { ScenariosService } from './scenarios.service';
import { CreateScenariosDto } from './dto/create-scenarios.dto';

@Controller('scenarios')
export class ScenariosController {
  constructor(private readonly scenariosService: ScenariosService) {}

  @Post()
  create(createScenariosDto: CreateScenariosDto) {
    return this.scenariosService.create(createScenariosDto);
  }
}
