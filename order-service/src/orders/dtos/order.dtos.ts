import { IsString, IsNumber, IsNotEmpty, IsInt } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  product: string;

  @IsNumber()
  amount: number;

  @IsInt()
  userId: number;
}
