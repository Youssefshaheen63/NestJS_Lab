import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './schema/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
  ) {}

  async getAllOrders(userId: string) {
    return this.orderModel.find({ userId });
  }

  async getOneOrder(userId: string, orderId: string) {
    const order = await this.orderModel.findOne({ _id: orderId, userId });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async createOrder(userId: string, dto: CreateOrderDto) {
    const newOrder = new this.orderModel({ ...dto, userId });
    return newOrder.save();
  }

  async updateOrder(userId: string, orderId: string, dto: UpdateOrderDto) {
    const order = await this.orderModel.findOneAndUpdate(
      { _id: orderId, userId },
      { $set: dto },
      { new: true },
    );
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async deleteOrder(userId: string, orderId: string) {
    const result = await this.orderModel.deleteOne({ _id: orderId, userId });
    if (result.deletedCount === 0)
      throw new NotFoundException('Order not found');
    return { message: `Order ${orderId} deleted successfully` };
  }
}
