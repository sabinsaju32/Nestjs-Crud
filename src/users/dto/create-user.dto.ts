import { IsEmail, IsEnum, IsNotEmpty, IsString } from "class-validator";
export class CreateUserDto{
    @IsString({ message: 'Name must be a string' })
    @IsNotEmpty({ message: 'Name is required' })
    name:string;

    @IsEmail()
    email:string;

    @IsEnum(["user","moderator"],{
        message:'valid role required'
    })
    role:'user'|'moderator';
}