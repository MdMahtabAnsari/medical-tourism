import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { AccessContextService, type AccessContext } from "./context.service.js";
import { REQUIRE_PERMISSION } from "./permission.decorator.js";
import type { Request } from "express";

export type ScopedRequest = Request & { carebridgeAccess: AccessContext };

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private readonly reflector: Reflector, private readonly access: AccessContextService) {}
  async canActivate(context: ExecutionContext) {
    const permission = this.reflector.getAllAndOverride<string>(REQUIRE_PERMISSION, [context.getHandler(), context.getClass()]);
    if (!permission) throw new ForbiddenException("Permission not declared");
    const request = context.switchToHttp().getRequest<ScopedRequest>();
    request.carebridgeAccess = await this.access.require(request, permission);
    return true;
  }
}
// Install guard on domain modules. Public intake and signed gateway webhooks use different guards.
