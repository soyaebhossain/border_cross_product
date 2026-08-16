import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectRepository } from "@nestjs/typeorm";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";
import { Repository } from "typeorm";
import { LoginDto, RefreshDto, RegisterDto } from "./auth.dto";
import { User, UserRole } from "./user.entity";

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly usersRepository: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    if (!dto.email && !dto.phone) {
      throw new ConflictException("Either email or phone is required");
    }

    await this.ensureUniqueIdentity(dto.username, dto.email ?? null, dto.phone ?? null);

    const user = this.usersRepository.create({
      username: dto.username,
      email: dto.email?.trim().toLowerCase() ?? null,
      phone: dto.phone?.trim() ?? null,
      passwordHash: await bcrypt.hash(dto.password, 10),
      role: dto.role ?? UserRole.CUSTOMER,
    });

    const savedUser = await this.usersRepository.save(user);
    return this.buildAuthResponse(savedUser);
  }

  async login(dto: LoginDto) {
    const identifier = dto.identifier.trim().toLowerCase();
    const user = await this.usersRepository
      .createQueryBuilder("user")
      .where("LOWER(user.username) = :identifier", { identifier })
      .orWhere("LOWER(user.email) = :identifier", { identifier })
      .orWhere("LOWER(COALESCE(user.phone, '')) = :identifier", { identifier })
      .getOne();

    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException("Invalid credentials");
    }

    return this.buildAuthResponse(user);
  }

  async refresh(dto: RefreshDto) {
    try {
      const payload = await this.jwtService.verifyAsync<{ sub: number }>(dto.refresh, {
        secret: this.configService.get<string>("AUTH_JWT_REFRESH_SECRET", "change-me-refresh"),
      });
      const user = await this.usersRepository.findOneBy({ id: payload.sub });
      if (!user) {
        throw new UnauthorizedException("User not found");
      }

      return {
        access: await this.signAccessToken(user),
      };
    } catch {
      throw new UnauthorizedException("Invalid refresh token");
    }
  }

  async me(userId: number) {
    const user = await this.usersRepository.findOneBy({ id: userId });
    if (!user) {
      throw new UnauthorizedException("User not found");
    }
    return this.toProfile(user);
  }

  socialStart(provider: string) {
    if (!["google", "facebook"].includes(provider)) {
      throw new ConflictException("Unsupported provider");
    }

    return {
      detail: `${provider} social login is not wired into the new Nest auth service yet.`,
    };
  }

  private async ensureUniqueIdentity(username: string, email: string | null, phone: string | null) {
    const existing = await this.usersRepository
      .createQueryBuilder("user")
      .where("LOWER(user.username) = :username", { username: username.trim().toLowerCase() })
      .orWhere(email ? "LOWER(user.email) = :email" : "1 = 0", { email: email?.trim().toLowerCase() })
      .orWhere(phone ? "user.phone = :phone" : "1 = 0", { phone })
      .getOne();

    if (existing) {
      throw new ConflictException("Username, email, or phone already exists");
    }
  }

  private async buildAuthResponse(user: User) {
    const [access, refresh] = await Promise.all([
      this.signAccessToken(user),
      this.signRefreshToken(user),
    ]);

    return {
      access,
      refresh,
      user: this.toProfile(user),
      roles: [user.role],
    };
  }

  private signAccessToken(user: User) {
    const expiresIn = this.configService.get<string>("AUTH_JWT_ACCESS_EXPIRES_IN", "30m") as `${number}${string}`;
    return this.jwtService.signAsync(
      { sub: user.id, username: user.username, role: user.role },
      {
        secret: this.configService.get<string>("AUTH_JWT_ACCESS_SECRET", "change-me-access"),
        expiresIn: expiresIn as any,
      },
    );
  }

  private signRefreshToken(user: User) {
    const expiresIn = this.configService.get<string>("AUTH_JWT_REFRESH_EXPIRES_IN", "14d") as `${number}${string}`;
    return this.jwtService.signAsync(
      { sub: user.id },
      {
        secret: this.configService.get<string>("AUTH_JWT_REFRESH_SECRET", "change-me-refresh"),
        expiresIn: expiresIn as any,
      },
    );
  }

  private toProfile(user: User) {
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      phone: user.phone,
      role: user.role,
    };
  }
}
