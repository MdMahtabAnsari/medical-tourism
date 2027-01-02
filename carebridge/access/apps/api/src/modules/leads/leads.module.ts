import { Module } from "@nestjs/common";
import { LeadsController } from "./leads.controller.js";
import { LeadsService } from "./leads.service.js";
import { AccessContextService } from "../../common/access/context.service.js";
import { PermissionGuard } from "../../common/access/permission.guard.js";
@Module({ controllers: [LeadsController], providers: [LeadsService, AccessContextService, PermissionGuard] })
export class LeadsModule {}
