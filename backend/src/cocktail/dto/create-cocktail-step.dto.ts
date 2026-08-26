import { IsString, IsInt, IsOptional, IsUrl } from 'class-validator';

export class CreateCocktailStepDto {
  @IsInt()
  stepNumber!: number;

  @IsString()
  description!: string;

  @IsOptional()
  @IsUrl()
  imageUrl?: string;
}
