import {  IsString, IsUrl } from 'class-validator';

export  class CreateTargetDto {
    @IsString()
    name: string;

    @IsUrl({ require_tld: false })
    url: string;
}