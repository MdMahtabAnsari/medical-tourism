import { SetMetadata } from "@nestjs/common";
export const REQUIRE_PERMISSION = "carebridge.permission";
export const RequirePermission = (code: string) => SetMetadata(REQUIRE_PERMISSION, code);
