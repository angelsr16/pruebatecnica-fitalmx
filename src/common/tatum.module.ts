import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { TatumService } from './tatum.service';

@Module({
  imports: [HttpModule, ConfigModule.forRoot()],
  providers: [TatumService],
  exports: [TatumService],
})
export class TatumModule {}
