import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, genSalt, hash } from 'bcrypt';

import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { ForgotUserDto } from './dto/forgot-user.dto';

// import { plainToInstance } from 'class-transformer';
// import { UserEntity } from './entities/user.entity';

import { getRedisKey } from 'src/common/utils';
import { RedisKeyPrefix } from 'src/common/enums/redis-key.enum';
import { RedisService } from 'src/common/redis/redis.service';
import { PrismaService } from 'src/common/prisma/prisma.service';

import type { User } from '@prisma/client';

@Injectable()
export class UserService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  @Inject(JwtService)
  private jwtService: JwtService;

  async create(createUserDto: CreateUserDto) {
    // 1. 判断用户是否存在，参数为用户名或邮箱
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [{ username: { equals: createUserDto.username } }, { email: { equals: createUserDto.email } }],
      },
    });

    if (user) {
      throw new HttpException('用户名或邮箱已存在，请重新输入', HttpStatus.CONFLICT);
    }
    // 2.检验两次输入密码是否一致
    if (createUserDto.password !== createUserDto.confirmPassword) {
      throw new HttpException('两次输入密码不一致，请重新输入', HttpStatus.EXPECTATION_FAILED);
    }
    // 3. 校验注册验证码
    // const codeRedisKey = getRedisKey(
    //   RedisKeyPrefix.REGISTRY_CODE,
    //   createUserDto.email,
    // );

    // const code = await this.redis.get(codeRedisKey);

    // if (!code) {
    //   throw new HttpException(
    //     '验证码有误或已过期',
    //     HttpStatus.EXPECTATION_FAILED,
    //   );
    // }

    // 4. 哈希加密
    const salt = await genSalt();
    createUserDto.password = await hash(createUserDto.password, salt);
    Reflect.deleteProperty(createUserDto, 'confirmPassword');
    Reflect.deleteProperty(createUserDto, 'code');
    // const newUser = plainToInstance(
    //   UserEntity,
    //   { salt, ...createUserDto },
    //   { excludeExtraneousValues: true },
    // );

    // const codeRedisKey = getRedisKey(
    //   RedisKeyPrefix.REGISTRY_CODE,
    //   createUserDto.email,
    // );

    // 5.若用户不存在则创建用户

    const { password, salt: salter, ...rest } = await this.prisma.user.create({ data: { salt, ...createUserDto } });

    // 6. 缓存用户信息
    const redisKey = getRedisKey(RedisKeyPrefix.USER_INFO, rest.id);
    await this.redis.hSet(redisKey, rest);
    return rest;
  }

  async login(loginUserDto: LoginUserDto) {
    // 1. 判断用户是否存在
    const user = await this.prisma.user.findUnique({
      where: { username: loginUserDto.username },
    });

    if (!user) {
      throw new HttpException('帐号或密码错误', HttpStatus.EXPECTATION_FAILED);
    }

    // 2. 判断密码是否正确
    const checkPassword = await compare(loginUserDto.password, user.password);
    if (!checkPassword) {
      throw new HttpException('帐号或密码错误', HttpStatus.EXPECTATION_FAILED);
    }

    // 3. 判断用户是否被冻结
    if (user.freezed) {
      throw new HttpException('帐号已被冻结，请联系管理员', HttpStatus.EXPECTATION_FAILED);
    }

    // 4. 生成 token
    const { password, salt, ...rest } = user;
    const access_token = this.generateAccessToken(rest);

    return { access_token };
  }

  generateAccessToken(payload: Omit<User, 'password' | 'salt'>) {
    return this.jwtService.sign(payload);
  }

  verifyToken(token: string) {
    return this.jwtService.verify(token.replace('Bearer ', ''));
  }

  async updatePassword(dto: ForgotUserDto) {
    const { password, confirmPassword, code, username } = dto;
    if (password !== confirmPassword) {
      throw new HttpException('两次密码输入不一致', HttpStatus.EXPECTATION_FAILED);
    }
    // 1.判断用户是否存在
    const exists = await this.prisma.user.findUnique({ where: { username } });
    if (!exists) {
      throw new HttpException('用户不存在或已删除', HttpStatus.EXPECTATION_FAILED);
    }
    const { id, freezed } = exists;
    if (freezed) {
      throw new HttpException('用户已被冻结，请解冻后再修改', HttpStatus.EXPECTATION_FAILED);
    }

    // 2.验证 redis 中的验证码与用户输入的验证码是否一致
    const cacheCode = await this.redis.get(getRedisKey(RedisKeyPrefix.PASSWORD_RESET, id));
    if (code !== cacheCode) {
      throw new HttpException('验证码错误或已过期', HttpStatus.EXPECTATION_FAILED);
    }
    // 3.更新密码
    const newPassword = await hash(password, exists.salt);
    const u = await this.prisma.user.update({
      where: { id },
      data: { password: newPassword },
    });

    if (!u) {
      throw new HttpException('修改失败，请稍后重试', HttpStatus.EXPECTATION_FAILED);
    }

    // 4. 删除 redis 缓存的验证码和用户信息
    this.redis.del(getRedisKey(RedisKeyPrefix.PASSWORD_RESET, id));
    this.redis.del(getRedisKey(RedisKeyPrefix.USER_INFO, id));
    return '修改成功，请重新登录';
  }

  findAll() {
    return this.prisma.user.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
