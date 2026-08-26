import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Patch,
} from '@nestjs/common';
import { CocktailService } from './cocktail.service';
import { CreateCocktailDto } from './dto/create-cocktail.dto';
import { UpdateCocktailDto } from './dto/update-cocktail.dto';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';

@ApiTags('Cocktail')
@Controller('cocktail')
export class CocktailController {
  constructor(private readonly cocktailService: CocktailService) {}

  @ApiOperation({
    summary: 'Get all cocktails',
    description: 'This endpoint returns all cocktails',
  })
  @Get()
  getAllCocktails() {
    return this.cocktailService.getAllCocktails();
  }

  @ApiOperation({
    summary: 'Get cocktail by id',
    description: 'This endpoint returns a cocktail by id',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The id of the cocktail',
  })
  @Get(':id')
  getCocktailById(@Param('id') id: string) {
    return this.cocktailService.getCocktailById(id);
  }

  @ApiOperation({
    summary: 'Create cocktail',
    description: 'This endpoint creates a cocktail',
  })
  @Post()
  createCocktail(@Body() dto: CreateCocktailDto) {
    return this.cocktailService.createCocktail(dto);
  }

  @ApiOperation({
    summary: 'Update cocktail',
    description: 'This endpoint updates a cocktail',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The id of the cocktail',
  })
  @Patch(':id')
  updateCocktail(@Param('id') id: string, @Body() dto: UpdateCocktailDto) {
    return this.cocktailService.updateCocktail(id, dto);
  }

  @ApiOperation({
    summary: 'Delete cocktail',
    description: 'This endpoint deletes a cocktail',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The id of the cocktail',
  })
  @Delete(':id')
  deleteCocktail(@Param('id') id: string) {
    return this.cocktailService.deleteCocktail(id);
  }
}
