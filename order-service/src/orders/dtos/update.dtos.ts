import { IsString, IsNumber, IsNotEmpty, IsOptional } from 'class-validator';

export class UpdateOrderDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  product: string;

  @IsNumber()
  @IsOptional()
  amount: number;
}
