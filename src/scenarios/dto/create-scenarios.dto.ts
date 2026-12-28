import { IsBoolean, IsInt, IsOptional, IsUUID, Max, Min} from "class-validator";



export class CreateScenariosDto {
    @IsUUID()
    targetId: string;
    
    @IsOptional() @IsInt() @Min(0) @Max(10)
    duplicates?: number;
    
    @IsOptional() @IsInt() @Min(0) @Max(10000)
    delayMs?: number;   
    
    @IsOptional() @IsBoolean()
    shuffle?: boolean;
}