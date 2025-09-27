import { Body, Controller,Get, NotFoundException, Param, ParseIntPipe, Post, Query, ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdatUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
 constructor(private readonly usersService:UsersService)
 {}

 @Get()
 findAll(@Query('role') role?:'user'|'moderator')
 {
    return this.usersService.fiindAll(role)
 }

 @Post()
 create(@Body(ValidationPipe) createUserdto:CreateUserDto)
 {
    return this.usersService.create(createUserdto);
 }

 
 @Get(':id')
 GetOne(@Param('id',ParseIntPipe) id:number)
 {
    return this.usersService.findOne(id);
 }


}
