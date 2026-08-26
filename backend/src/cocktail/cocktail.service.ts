import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCocktailDto } from './dto/create-cocktail.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Cocktail } from '@prisma/client';
import { UpdateCocktailDto } from './dto/update-cocktail.dto';

@Injectable()
export class CocktailService {
  constructor(private readonly prismaService: PrismaService) {}

  async getAllCocktails(): Promise<Cocktail[]> {
    const cocktails = await this.prismaService.cocktail.findMany({
      include: {
        ingredients: {
          orderBy: { order: 'asc' },
          select: { name: true, amount: true, order: true },
        },
        steps: {
          orderBy: { stepNumber: 'asc' },
          select: { stepNumber: true, description: true },
        },
        brands: {
          select: { id: true, name: true, imageUrl: true },
        },
      },
    });

    if (!cocktails) {
      throw new NotFoundException('Cocktails not found');
    }

    return cocktails;
  }

  async getCocktailById(id: string): Promise<Cocktail> {
    const cocktail = await this.prismaService.cocktail.findUnique({
      where: { id },
      include: {
        ingredients: {
          orderBy: { order: 'asc' },
          select: {
            name: true,
            amount: true,
            order: true,
          },
        },
        steps: {
          orderBy: { stepNumber: 'asc' },
          select: {
            stepNumber: true,
            description: true,
          },
        },
        brands: true,
      },
    });

    if (!cocktail) {
      throw new NotFoundException('Cocktail not found');
    }

    return cocktail;
  }

  async createCocktail(dto: CreateCocktailDto): Promise<Cocktail> {
    const cocktail = await this.prismaService.cocktail.create({
      data: {
        name: dto.name,
        description: dto.description,
        imageUrl: dto.imageUrl,
        glassType: dto.glassType,
        method: dto.method,
        difficulty: dto.difficulty,
        prepTimeMin: dto.prepTimeMin,
        ingredients: {
          create: dto.ingredients,
        },
        steps: {
          create: dto.steps,
        },
        brands: dto.brandIds?.length
          ? { connect: dto.brandIds.map((id) => ({ id })) }
          : undefined,
      },
    });

    return cocktail;
  }

  async updateCocktail(id: string, dto: UpdateCocktailDto) {
    const cocktail = await this.getCocktailById(id);

    if (!cocktail) {
      throw new NotFoundException('Cocktail not found');
    }

    return this.prismaService.cocktail.update({
      where: { id },
      data: {
        name: dto.name,
        description: dto.description,
        imageUrl: dto.imageUrl,
        glassType: dto.glassType,
        method: dto.method,
        difficulty: dto.difficulty,
        prepTimeMin: dto.prepTimeMin,
        ...(dto.ingredients && {
          ingredients: {
            deleteMany: {},
            create: dto.ingredients,
          },
        }),
        ...(dto.steps && {
          steps: {
            deleteMany: {},
            create: dto.steps,
          },
        }),
        ...(dto.brandIds && {
          brands: { set: dto.brandIds.map((id) => ({ id })) },
        }),
      },
    });
  }

  async deleteCocktail(id: string): Promise<{ message: string }> {
    const cocktail = await this.getCocktailById(id);

    if (!cocktail) {
      throw new NotFoundException('Cocktail not found');
    }

    await this.prismaService.cocktail.delete({ where: { id } });

    return { message: 'Cocktail deleted successfully' };
  }
}
