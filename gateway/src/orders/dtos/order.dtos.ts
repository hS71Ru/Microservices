import { IsString, IsNumber, IsNotEmpty, IsInt } from 'class-validator';

export class CreateOrderDto {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNotEmpty()
  product: string;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNumber()
  amount: number;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsInt()
  userId: number;
}
