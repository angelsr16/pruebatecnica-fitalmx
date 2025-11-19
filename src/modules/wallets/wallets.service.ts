import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Wallet } from './entities/wallet.entity';
import { Repository } from 'typeorm';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { TatumService } from 'src/common/tatum.service';

@Injectable()
export class WalletsService {
  constructor(
    @InjectRepository(Wallet)
    private readonly walletRepository: Repository<Wallet>,
    private readonly tatumService: TatumService,
  ) {}

  async create(createWalletDto: CreateWalletDto): Promise<Wallet> {
    try {
      const data = await this.tatumService.get('/ethereum/wallet', {
        testnetType: 'ethereum-sepolia',
      });

      const { name } = createWalletDto;

      const newWallet = this.walletRepository.create({
        name: name,
        xpub: data.xpub,
        mnemonic: data.mnemonic,
      });

      const wallet = this.walletRepository.create(newWallet);
      return this.walletRepository.save(wallet);
    } catch (error) {
      throw new Error(error);
    }
  }

  async findAll(): Promise<Wallet[]> {
    return this.walletRepository.find({
      select: {
        id: true,
        name: true,
        network: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findOne(id: string, mnemonic?: boolean): Promise<Wallet> {
    const wallet = await this.walletRepository.findOne({
      select: {
        id: true,
        name: true,
        network: true,
        createdAt: true,
        updatedAt: true,
        xpub: true,
        mnemonic: mnemonic,
      },
      where: { id },
    });

    if (!wallet) {
      throw new NotFoundException(`Wallet with ID "${id}" not found`);
    }

    return wallet;
  }
}
