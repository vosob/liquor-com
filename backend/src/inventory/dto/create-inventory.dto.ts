import {
  IsString,
  IsOptional,
  IsEnum,
  IsNumber,
  IsUrl,
  IsBoolean,
  Min,
} from 'class-validator';
import { InventoryType } from '@prisma/client';

export class CreateInventoryItemDto {
  @IsString()
  name!: string;

  @IsEnum(InventoryType)
  type!: InventoryType;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number;

  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @IsOptional()
  @IsBoolean()
  inStock?: boolean;
}
