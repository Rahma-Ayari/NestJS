import { Body, Controller, Get, Post, Query, Headers, Put, Param, Delete } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {

     users = [
    { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];

  @Get()
    getAllUsers(@Query('status') status: string ) {
    if (status) {
      return this.users.filter(user => user.status === status);
    }
    return this.users;
  }

  @Get(':id')
    getUserById(@Param('id') id: string) {

    return this.users.find(
        user => user.id === Number(id),
    );
    }

  @Post()
  create(
    @Body() body: CreateUserDto,
    @Headers('authorization') authorization: string,
  ) {

    console.log(authorization);

    const newUser = {
      id: this.users.length + 1,
      ...body,
      status: 'active',
    };

    this.users.push(newUser);

    return {
      message: 'User created successfully',
      newUser,
    };
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() body: CreateUserDto,
  ) {

    const user = this.users.find(
      user => user.id === Number(id),
    );

    if (!user) {
      return {
        message: 'User not found',
      };
    }

    user.username = body.username;
    user.email = body.email;

    return {
      message: 'User updated successfully',
      user,
    };
  }
     

  @Delete(':id')
  remove(@Param('id') id: string) {

    this.users = this.users.filter(
      user => user.id !== Number(id),
    );

    return {
      message: 'User deleted successfully',
    };
  }

  @Get('active/:status')
  getActiveUsers(@Param('status') status: string) {

    return this.users.filter(
      user => user.status === status,
    );
  }
}
