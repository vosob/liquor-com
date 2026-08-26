import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { BrandService } from './brand.service';
import { CreateBrandDto } from './dto/create-brand.dto';

@Controller('brand')
export class BrandController {
  constructor(private readonly brandService: BrandService) {}

  @Get()
  getAllBrands() {
    return this.brandService.getAllBrands();
  }

  @Get(':id')
  getBrandById(@Param('id') id: string) {
    return this.brandService.getBrandById(id);
  }

  @Post()
  createBrand(@Body() dto: CreateBrandDto) {
    return this.brandService.createBrand(dto);
  }
}
