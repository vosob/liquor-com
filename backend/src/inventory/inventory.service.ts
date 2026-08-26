import { Injectable, NotFoundException } from '@nestjs/common';
import { InventoryItem } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateInventoryItemDto } from './dto/create-inventory.dto';

@Injectable()
export class InventoryService {
  constructor(private readonly prismaService: PrismaService) {}

  async getInventory(): Promise<InventoryItem[]> {
    const inventory = await this.prismaService.inventoryItem.findMany();

    if (!inventory) {
      throw new NotFoundException('No inventory found');
    }

    return inventory;
  }

  async getInventoryById(id: string): Promise<InventoryItem> {
    const inventory = await this.prismaService.inventoryItem.findUnique({
      where: { id },
    });

    if (!inventory) {
      throw new NotFoundException('Inventory not found');
    }

    return inventory;
  }

  async createInventoryItem(
    dto: CreateInventoryItemDto,
  ): Promise<InventoryItem> {
    const inventory = await this.prismaService.inventoryItem.create({
      data: {
        name: dto.name,
        type: dto.type,
        description: dto.description,
        price: dto.price,
        imageUrl: dto.imageUrl,
        inStock: dto.inStock,
      },
    });

    return inventory;
  }
}
