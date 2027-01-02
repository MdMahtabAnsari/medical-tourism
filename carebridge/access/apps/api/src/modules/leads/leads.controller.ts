import { Controller, Get, Post, Headers, Body, HttpCode, Param, ParseUUIDPipe, Query, Req, UseGuards, DefaultValuePipe, ParseIntPipe } from "@nestjs/common";
import { RequirePermission } from "../../common/access/permission.decorator.js";
import { PermissionGuard, type ScopedRequest } from "../../common/access/permission.guard.js";
import { LeadsService } from "./leads.service.js";

@Controller("api/v1/leads")
@UseGuards(PermissionGuard)
export class LeadsController {
  constructor(private readonly leads: LeadsService) {}
  @Post(":id/assign")
  @HttpCode(200)
  @RequirePermission("leads.assign")
  assign(@Req() req:ScopedRequest, @Param("id",ParseUUIDPipe) id:string,
    @Headers("idempotency-key") key:string, @Body() body:Record<string,unknown>){
    return this.leads.assign(req.carebridgeAccess,id,key,body);
  }
  @Get()
  @RequirePermission("leads.read")
  list(@Req() req: ScopedRequest, @Query("limit", new DefaultValuePipe(25), ParseIntPipe) limit: number, @Query("cursor") cursor?: string) {
    return this.leads.list(req.carebridgeAccess, limit, cursor);
  }
  @Get(":id")
  @RequirePermission("leads.read")
  get(@Req() req: ScopedRequest, @Param("id", ParseUUIDPipe) id: string) {
    return this.leads.get(req.carebridgeAccess, id);
  }
}
