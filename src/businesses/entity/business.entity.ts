import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BusinessDocument = HydratedDocument<Business>;

@Schema({ timestamps: true })
export class Business {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ type: Date, default: null })
  last_reminder_check_at: Date | null;
}

export const BusinessSchema = SchemaFactory.createForClass(Business);
