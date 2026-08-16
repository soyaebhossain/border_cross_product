import { IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { UserRole } from "./user.entity";

export class RegisterDto {
  @IsString()
  username!: string;

  @IsOptional()
  @IsString()
  email?: string | null;

  @IsOptional()
  @IsString()
  phone?: string | null;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}

export class LoginDto {
  @IsString()
  identifier!: string;

  @IsString()
  password!: string;
}

export class RefreshDto {
  @IsString()
  refresh!: string;
}
