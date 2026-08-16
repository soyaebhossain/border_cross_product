import { Body, Controller, Get, Param, Post, Req, ServiceUnavailableException, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto, RefreshDto, RegisterDto } from "./auth.dto";
import { JwtAuthGuard } from "./jwt-auth.guard";

interface AuthenticatedRequest {
  user: {
    sub: number;
  };
}

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get("health")
  health() {
    return { status: "ok", service: "auth-service" };
  }

  @Post("register")
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post("login")
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post("refresh")
  refresh(@Body() dto: RefreshDto) {
    return this.authService.refresh(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get("me")
  me(@Req() request: AuthenticatedRequest) {
    return this.authService.me(request.user.sub);
  }

  @Get("social/:provider/start")
  socialStart(@Param("provider") provider: string) {
    const response = this.authService.socialStart(provider);
    throw new ServiceUnavailableException(response.detail);
  }
}
