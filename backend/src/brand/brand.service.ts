import { Injectable, NotFoundException } from '@nestjs/common';
import { Brand } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBrandDto } from './dto/create-brand.dto';

@Injectable()
export class BrandService {
  constructor(private readonly prismaService: PrismaService) {}

  async getAllBrands(): Promise<Brand[]> {
    const brands = await this.prismaService.brand.findMany();

    if (!brands) {
      throw new NotFoundException('No brands found');
    }

    return brands;
  }

  async getBrandById(id: string): Promise<Brand> {
    const brand = await this.prismaService.brand.findUnique({ where: { id } });

    if (!brand) {
      throw new NotFoundException('Brand not found');
    }

    return brand;
  }

  async createBrand(dto: CreateBrandDto): Promise<Brand> {
    const brand = await this.prismaService.brand.create({
      data: {
        name: dto.name,
        description: dto.description,
        category: dto.category,
        abv: dto.abv,
        originCountry: dto.originCountry,
        imageUrl: dto.imageUrl,
      },
    });

    return brand;
  }
}
