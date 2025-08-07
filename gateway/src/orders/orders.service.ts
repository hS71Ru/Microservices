import { Injectable } from '@nestjs/common';
import {
  ClientProxy,
  ClientProxyFactory,
  Transport,
} from '@nestjs/microservices';
import { CreateOrderDto } from './dtos/order.dtos';
import { UpdateOrderDto } from './dtos/update.dtos';

@Injectable()
export class OrdersService {
  private client: ClientProxy;

  constructor() {
    this.client = ClientProxyFactory.create({
      transport: Transport.TCP,
      options: { host: 'localhost', port: 3002 },
    });
  }

  create(createOrderDto: CreateOrderDto) {
    return this.client.send({ cmd: 'create_order' }, createOrderDto);
  }

  findAll() {
    return this.client.send({ cmd: 'find_all_orders' }, {});
  }

  findOne(id: number) {
    return this.client.send({ cmd: 'find_one_order' }, id);
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return this.client.send({ cmd: 'update_order' }, { id, updateOrderDto });
  }

  remove(id: number) {
    return this.client.send({ cmd: 'delete_order' }, id);
  }
}
