import { IsNotEmpty, IsString } from 'class-validator';

export class MakeTransactionDto {
  @IsString()
  @IsNotEmpty()
  fromAddress: string;

  @IsString()
  @IsNotEmpty()
  toAddress: string;

  @IsString()
  @IsNotEmpty()
  amount: string;
}
