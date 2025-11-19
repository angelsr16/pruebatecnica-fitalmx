import { Module } from '@nestjs/common';
import { AddressesController } from './addresses.controller';
import { AddressesService } from './addresses.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Address } from './entities/address.entity';
import { WalletsModule } from '../wallets/wallets.module';
import { TatumService } from 'src/common/tatum.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [TypeOrmModule.forFeature([Address]), WalletsModule, HttpModule],
  controllers: [AddressesController],
  providers: [AddressesService, TatumService],
  exports: [AddressesModule],
})
export class AddressesModule {}
