import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users/:userId/orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  getAllOrders(@Param('userId') userId: string) {
    return this.ordersService.getAllOrders(userId);
  }

  @Get(':orderId')
  getOneOrder(
    @Param('userId') userId: string,
    @Param('orderId') orderId: string,
  ) {
    return this.ordersService.getOneOrder(userId, orderId);
  }

  @Post()
  createOrder(
    @Param('userId') userId: string,
    @Body() dto: CreateOrderDto,
  ) {
    return this.ordersService.createOrder(userId, dto);
  }

  @Patch(':orderId')
  updateOrder(
    @Param('userId') userId: string,
    @Param('orderId') orderId: string,
    @Body() dto: UpdateOrderDto,
  ) {
    return this.ordersService.updateOrder(userId, orderId, dto);
  }

  @Delete(':orderId')
  deleteOrder(
    @Param('userId') userId: string,
    @Param('orderId') orderId: string,
  ) {
    return this.ordersService.deleteOrder(userId, orderId);
  }
}
