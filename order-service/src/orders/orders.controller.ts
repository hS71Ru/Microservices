import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dtos/order.dtos';
import { UpdateOrderDto } from './dtos/update.dtos';

@Controller()
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @MessagePattern({ cmd: 'create_order' })
  async create(createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto);
  }

  @MessagePattern({ cmd: 'find_all_orders' })
  async findAll() {
    return this.ordersService.findAll();
  }

  @MessagePattern({ cmd: 'find_one_order' })
  async findOne(id: number) {
    return this.ordersService.findOne(id);
  }

  @MessagePattern({ cmd: 'update_order' })
  async update(data: { id: number; updateOrderDto: UpdateOrderDto }) {
    return this.ordersService.update(data.id, data.updateOrderDto);
  }

  @MessagePattern({ cmd: 'delete_order' })
  async remove(id: number) {
    return this.ordersService.remove(id);
  }
}
