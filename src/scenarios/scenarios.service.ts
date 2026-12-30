import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateScenariosDto } from './dto/create-scenarios.dto';

@Injectable()
export class ScenariosService {
    constructor(private readonly prismaService: PrismaService) {}

    create(createScenariosDto: CreateScenariosDto) {
        return this.prismaService.scenario.create({
            data: createScenariosDto,
        });
    }
}
