import { Injectable } from "@nestjs/common";
import { CreateTargetDto } from "./dto/create-target.dto";
import { PrismaService } from "../prisma/prisma.service";


@Injectable()
export class TargetsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateTargetDto) {
    return this.prisma.target.create({ data: dto });
  }

  findAll() {
    return this.prisma.target.findMany();
  }
}