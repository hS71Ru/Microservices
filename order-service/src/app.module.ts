import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersModule } from './orders/orders.module';
import { Order } from './orders/entities/order.entity';
import { User } from './users/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'QUCaClHm@27',
      database: 'nestjs_microservices',
      entities: [Order, User],
      synchronize: true, // Set to false in production
    }),
    OrdersModule,
  ],
})
export class AppModule {}
