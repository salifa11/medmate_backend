import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { CreateUserDto } from './dto/create-user.dto';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async register(dto: CreateUserDto) {
    const email = dto.email.toLowerCase().trim();
    const phone = dto.phone.replace(/\s+/g, ''); // store without spaces

    // 1. Reject duplicate email or phone
    const existing = await this.userModel.findOne({
      $or: [{ email }, { phone }],
    });
    if (existing) {
      throw new ConflictException(
        existing.email === email
          ? 'This email is already registered'
          : 'This phone number is already registered',
      );
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    // 3. Save the user
    const created = await this.userModel.create({
      fullName: dto.fullName,
      email,
      phone,
      password: hashedPassword,
    });

    // 4. Return the user without the password
    const { password, ...safeUser } = created.toObject();
    return {
      message: 'User registered successfully',
      data: safeUser,
    };
  }
}