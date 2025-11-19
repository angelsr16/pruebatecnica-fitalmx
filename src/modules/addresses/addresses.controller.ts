import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AddressesService } from './addresses.service';
import { MakeTransactionDto } from './dto/make-transaction.dto';

@Controller('addresses')
export class AddressesController {
  constructor(private readonly addressService: AddressesService) {}

  @Post('/make-transaction')
  makeTransaction(@Body() makeTransactionDto: MakeTransactionDto) {
    return this.addressService.makeTransaction(makeTransactionDto);
  }

  @Post(':id')
  create(@Param('id') walletId: string) {
    return this.addressService.create(walletId);
  }

  @Get(':id')
  getAddressById(@Param('id') addressId: string) {
    return this.addressService.getAddressById(addressId);
  }

  @Get('wallet/:id')
  getAddresses(@Param('id') walletId: string) {
    console.log(walletId);
    return this.addressService.findByWalletId(walletId);
  }

  @Get(':id/balance')
  getAddressBalance(@Param('id') addressId: string) {
    return this.addressService.getAddressBalance(addressId);
  }
}
