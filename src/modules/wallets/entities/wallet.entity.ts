import { Address } from 'src/modules/addresses/entities/address.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum NetworkType {
  POLYGON = 'polygon',
  ETH = 'eth',
  SOLANA = 'solana',
  BTC = 'btc',
  USDT = 'usdt',
  USDC = 'usdc',
}

@Entity()
export class Wallet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'enum', enum: NetworkType, default: NetworkType.ETH })
  network: NetworkType;

  @Column()
  xpub: string;

  @Column()
  mnemonic: string;

  @OneToMany(() => Address, (address) => address.walletId)
  addresses: Address[];

  @CreateDateColumn()
  readonly createdAt: Date;

  @UpdateDateColumn()
  readonly updatedAt: Date;
}
