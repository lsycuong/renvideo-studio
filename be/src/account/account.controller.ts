//src/account/account.controller
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AccountService } from './account.service';
import { Throttle } from '@nestjs/throttler';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Public } from 'src/common/decorators/public.decorator';
import { GetCurrentUserId } from 'src/common/decorators/get-current-user.decorator';

@Controller('account')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Public()
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @Post('forgot')
  @HttpCode(HttpStatus.OK)
  async forgotPassword(@Body('email') email: string) {
    return this.accountService.resetPasswordByEmail(email);
  }

  @Public()
  @Post('reset-password-by-token')
  @HttpCode(HttpStatus.OK)
  async resetPasswordByToken(
    @Body() body: { email: string; token: string; newPassword: string },
  ) {
    return this.accountService.resetPasswordByToken(
      body.email,
      body.token,
      body.newPassword,
    );
  }

  @Post('change-password')
  @HttpCode(HttpStatus.OK)
  async changePassword(
    @GetCurrentUserId() userId: number,
    @Body('newPassword') newPass: string,
  ) {
    return this.accountService.changePassword(userId, newPass);
  }

  @Get('all')
  @UseGuards(RolesGuard)
  @Roles('admin')
  async getAll() {
    return this.accountService.findAll();
  }

  @Get(':id')
  @UseGuards(RolesGuard)
  @Roles('admin', 'mod')
  async getOne(@Param('id') id: number) {
    return this.accountService.findOne(id);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('admin')
  async remove(@Param('id') id: number) {
    await this.accountService.delete(id);
    return { message: 'Account deleted successfully' };
  }
}
