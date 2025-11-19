import { Module } from '@nestjs/common';
import { WalletsService } from './wallets.service';
import { WalletsController } from './wallets.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { Wallet } from './entities/wallet.entity';
import { Address } from '../addresses/entities/address.entity';
import { TatumService } from 'src/common/tatum.service';

@Module({
  imports: [TypeOrmModule.forFeature([Wallet, Address]), HttpModule],
  providers: [WalletsService, TatumService],
  controllers: [WalletsController],
  exports: [WalletsService],
})
export class WalletsModule {}
