import { IsString, IsInt, Min } from 'class-validator';

export class CreateCocktailIngredientDto {
  @IsString()
  name!: string;

  @IsString()
  amount!: string;

  @IsInt()
  @Min(0)
  order!: number;
}
