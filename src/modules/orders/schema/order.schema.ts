import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type OrderDocument = HydratedDocument<Order>;

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  product: string;

  @Prop({ required: true, min: 1 })
  quantity: number;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
