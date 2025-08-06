import { BadRequestException, Body, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';
import { UserSignUpDto } from './dto/user-signup.dto';
import { hash,compare} from 'bcrypt';
import { UserSignInDto } from './dto/user-signin.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {

   constructor(
    @InjectRepository(UserEntity)
    private usersRepository: Repository<UserEntity>,private jwtService:JwtService
  ) {}
  
  async signup(userSignUpDto:UserSignUpDto):Promise<UserEntity>{
    const userExists=await this.findUserByEmail(userSignUpDto.email)
    if(userExists) throw new BadRequestException('email is not available')
    userSignUpDto.password=await hash(userSignUpDto.password,10)
    const   user=  this.usersRepository.create(userSignUpDto)
    const savedUser= await this.usersRepository.save(user)
    const {password,...userWithoutPassword}=savedUser
    return userWithoutPassword as UserEntity
   


  }
  async signin(userSignInDto:UserSignInDto){
    const userExists=await this.usersRepository.createQueryBuilder('users').addSelect('users.password').where('users.email=:email',{email:userSignInDto.email}).getOne()
    if(!userExists) throw new BadRequestException('Bad credentials')
    const matchPassword=await compare(userSignInDto.password,userExists.password)
    if(!matchPassword) throw new BadRequestException('Bad credentials')
     const { password, ...safeUser } = userExists;
     return safeUser as UserEntity;

  
    

  }



  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  async findAll(): Promise<UserEntity[]> {
    return await this.usersRepository.find();
  }

  async findOne(id: number) {
    return await this.usersRepository.findOneBy({id});
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
  async findUserByEmail(email:string){
    return await this.usersRepository.findOneBy({email})

  }
  async accessToken(user:UserEntity):Promise<string>{
    return this.jwtService.signAsync({id:user.id,email:user.email})

  }
}

