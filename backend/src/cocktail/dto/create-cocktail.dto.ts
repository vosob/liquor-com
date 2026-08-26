import {
  IsString,
  IsOptional,
  IsInt,
  IsUrl,
  IsArray,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateCocktailIngredientDto } from './create-cocktail-ingredient.dto';
import { CreateCocktailStepDto } from './create-cocktail-step.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCocktailDto {
  @ApiProperty({
    description: 'The name of the cocktail',
    example: 'Margarita',
  })
  @IsString()
  name!: string;

  @ApiProperty({
    description: 'The description of the cocktail',
    example: 'A classic cocktail',
  })
  @IsString()
  description!: string;

  @ApiProperty({
    description: 'The image URL of the cocktail',
    example: 'https://example.com/margarita.jpg',
  })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @ApiProperty({
    description: 'The glass type of the cocktail',
    example: 'rocks',
  })
  @IsOptional()
  @IsString()
  glassType?: string;

  @ApiProperty({
    description: 'The method of the cocktail',
    example: 'stirred',
  })
  @IsOptional()
  @IsString()
  method?: string;

  @ApiProperty({
    description: 'The difficulty of the cocktail',
    example: 'easy',
  })
  @IsOptional()
  @IsString()
  difficulty?: string;

  @ApiProperty({
    description: 'The prep time in minutes of the cocktail',
    example: 10,
  })
  @IsOptional()
  @IsInt()
  prepTimeMin?: number;

  @ApiProperty({
    description: 'The ingredients of the cocktail',
    example: [
      { name: 'Tequila', amount: '2 oz', order: 1 },
      { name: 'Lime juice', amount: '1 oz', order: 2 },
    ],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateCocktailIngredientDto)
  ingredients!: CreateCocktailIngredientDto[];

  @ApiProperty({
    description: 'The steps of the cocktail',
    example: [
      { stepNumber: 1, description: 'Add tequila' },
      { stepNumber: 2, description: 'Add lime juice' },
    ],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateCocktailStepDto)
  steps!: CreateCocktailStepDto[];

  @ApiProperty({
    description: 'The brand ids of the cocktail',
    example: ['1', '2'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  brandIds?: string[];
}
