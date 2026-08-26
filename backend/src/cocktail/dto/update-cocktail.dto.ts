import { PartialType, OmitType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {
  IsOptional,
  IsArray,
  ArrayMinSize,
  ValidateNested,
} from 'class-validator';
import { CreateCocktailIngredientDto } from './create-cocktail-ingredient.dto';
import { CreateCocktailStepDto } from './create-cocktail-step.dto';
import { CreateCocktailDto } from './create-cocktail.dto';

export class UpdateCocktailDto extends PartialType(
  OmitType(CreateCocktailDto, ['ingredients', 'steps'] as const),
) {
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateCocktailIngredientDto)
  ingredients?: CreateCocktailIngredientDto[];

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateCocktailStepDto)
  steps?: CreateCocktailStepDto[];
}
