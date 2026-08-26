import {
  IsString,
  IsOptional,
  IsUrl,
  IsNumber,
  IsEnum,
  Min,
  Max,
} from 'class-validator';
import { DrinkCategory } from '@prisma/client';

export class CreateBrandDto {
  @IsString()
  name!: string;

  @IsString()
  description!: string;

  @IsEnum(DrinkCategory)
  category!: DrinkCategory;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  abv?: number;

  @IsOptional()
  @IsString()
  originCountry?: string;

  @IsOptional()
  @IsUrl()
  imageUrl?: string;
}
