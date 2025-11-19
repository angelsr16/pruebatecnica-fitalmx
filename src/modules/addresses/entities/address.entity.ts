import { Wallet } from 'src/modules/wallets/entities/wallet.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum AddressAccountType {
  MAIN = 'main',
  SECONDARY = 'secondary',
}

@Entity()
export class Address {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: AddressAccountType,
    default: AddressAccountType.MAIN,
  })
  type: AddressAccountType;

  @Column()
  address: string;

  @Column('int')
  index: number;

  @ManyToOne(() => Wallet, (wallet) => wallet.addresses)
  wallet: Wallet;

  @Column()
  walletId: string;

  @CreateDateColumn()
  readonly createdAt: Date;

  @UpdateDateColumn()
  readonly updatedAt: Date;
}
