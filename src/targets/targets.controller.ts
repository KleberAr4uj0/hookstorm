import { Controller } from "@nestjs/common";

@Controller('targets')
export class TargetsController {
    constructor( private readonly targetsService: TargetsService) {}
    
}