import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'Full name is required' })
  @MinLength(2, { message: 'Full name must be at least 2 characters' })
  fullName: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  email: string;

  // Accepts 9XXXXXXXXX, +9779XXXXXXXXX or "+977 9XXXXXXXXX"
  @Matches(/^(\+977\s?)?9\d{9}$/, {
    message: 'Please provide a valid Nepali phone number (e.g. +977 9800000000)',
  })
  phone: string;

  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;
}