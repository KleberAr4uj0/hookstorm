import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class EventsService {
    constructor(private readonly prismaService: PrismaService) {}

    async create(targetId: string, payload: Prisma.InputJsonValue){
        const tarhet = await this.prismaService.target.findUnique({
            where: {
                id: targetId
            }
        });
        if(!tarhet){
            throw new NotFoundException(`Target with id ${targetId} not found`);
        }
        return this.prismaService.event.create({
            data: {
                targetId,
                payload
            }
        });
    }
}
