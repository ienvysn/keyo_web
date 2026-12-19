import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Business, BusinessDocument } from './entity/business.entity.js';

@Injectable()
export class BusinessesService {
  constructor(
    @InjectModel(Business.name)
    private readonly businessModel: Model<BusinessDocument>,
  ) {}

  async create(name: string): Promise<BusinessDocument> {
    return this.businessModel.create({ name });
  }

  async remove(id: string): Promise<void> {
    await this.businessModel.findByIdAndDelete(id);
  }
}
