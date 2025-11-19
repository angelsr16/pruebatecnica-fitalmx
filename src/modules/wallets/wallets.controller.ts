import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { WalletsService } from './wallets.service';
import { CreateWalletDto } from './dto/create-wallet.dto';

@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @Post()
  create(@Body() createWalletDto: CreateWalletDto) {
    return this.walletsService.create(createWalletDto);
  }

  @Get()
  getWallets() {
    return this.walletsService.findAll();
  }

  @Get(':id')
  getWallet(@Param('id') walletId: string) {
    return this.walletsService.findOne(walletId);
  }
}
