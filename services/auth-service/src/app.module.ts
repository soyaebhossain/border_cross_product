import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import type { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { AuthModule } from "./auth.module";
import { User } from "./user.entity";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService): TypeOrmModuleOptions => {
        const synchronize = configService.get<string>("AUTH_DB_SYNC", "true") === "true";
        const dbType = configService.get<string>("AUTH_DB_TYPE", "postgres");

        if (dbType === "sqlite") {
          return {
            type: "sqlite",
            database: configService.get<string>("AUTH_SQLITE_PATH", "./auth-service.sqlite3"),
            entities: [User],
            synchronize,
          };
        }

        return {
          type: "postgres",
          url: configService.get<string>(
            "AUTH_DATABASE_URL",
            "postgresql://postgres:postgres@localhost:5432/cross_border",
          ),
          entities: [User],
          synchronize,
        };
      },
    }),
    AuthModule,
  ],
})
export class AppModule {}
