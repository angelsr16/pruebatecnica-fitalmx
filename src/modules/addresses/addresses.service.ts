import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Address, AddressAccountType } from './entities/address.entity';
import { Repository } from 'typeorm';
import { WalletsService } from '../wallets/wallets.service';
import { TatumService } from 'src/common/tatum.service';
import { MakeTransactionDto } from './dto/make-transaction.dto';

@Injectable()
export class AddressesService {
  constructor(
    @InjectRepository(Address)
    private readonly addressRepository: Repository<Address>,
    private readonly walletsService: WalletsService,
    private readonly tatumService: TatumService,
  ) {}

  async create(walletId: string) {
    try {
      const wallet = await this.walletsService.findOne(walletId);

      if (!wallet) {
        throw new NotFoundException('Wallet not found');
      }

      const addressesCountByWallet = await this.addressRepository.count({
        where: { walletId: wallet.id },
      });

      const data = await this.tatumService.get(
        `/ethereum/address/${wallet.xpub}/${addressesCountByWallet}`,
        {
          testnetType: 'ethereum-sepolia',
        },
      );

      const address = this.addressRepository.create({
        type:
          addressesCountByWallet === 0
            ? AddressAccountType.MAIN
            : AddressAccountType.SECONDARY,
        address: data.address,
        index: addressesCountByWallet,
        walletId: wallet.id,
      });

      return this.addressRepository.save(address);
    } catch (error) {
      throw new Error(error);
    }
  }

  async findByWalletId(walletId: string): Promise<Address[]> {
    return await this.addressRepository.find({ where: { walletId } });
  }

  async getAddressById(addressId: string): Promise<Address> {
    return await this.addressRepository.findOneBy({ id: addressId });
  }

  async getAddressBalance(addressId: string) {
    try {
      const addressRecord = await this.addressRepository.findOne({
        where: { id: addressId },
      });

      if (!addressRecord) {
        throw new NotFoundException('Address not found');
      }

      const data = await this.tatumService.get(
        `/ethereum/account/balance/${addressRecord.address}`,
        {
          testnetType: 'ethereum-sepolia',
        },
      );

      return { balance: data.balance };
    } catch (error) {
      throw new Error(error);
    }
  }

  async makeTransaction(makeTransactionDto: MakeTransactionDto) {
    try {
      const { fromAddress, toAddress, amount } = makeTransactionDto;

      const address = await this.getAddressById(fromAddress);
      if (!address) {
        throw new NotFoundException('From address not found');
      }

      const wallet = await this.walletsService.findOne(address.walletId, true);
      if (!wallet) {
        throw new NotFoundException('Wallet not found');
      }

      const address_pk = await this.tatumService.post(
        `/ethereum/wallet/priv`,
        {
          index: address.index,
          mnemonic: wallet.mnemonic,
        },
        {
          testnetType: 'ethereum-sepolia',
        },
      );

      const body = {
        to: toAddress,
        amount,
        currency: 'ETH',
        fromPrivateKey: address_pk.key,
      };

      const transaction_response = await this.tatumService.post(
        '/ethereum/transaction',
        body,
        { testnetType: 'ethereum-sepolia' },
      );

      return transaction_response;
    } catch (error) {
      throw new Error(error.data);
    }
  }
}
