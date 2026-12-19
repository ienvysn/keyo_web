import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Role } from './entity/role.enum.js';
import { User, UserDocument } from './entity/user.entity.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

export interface CreateUserInput {
  business_id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface SafeUser {
  id: string;
  business_id: string;
  name: string;
  email: string;
  role: Role;
  is_active: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(input: CreateUserInput): Promise<SafeUser> {
    const created = await this.userModel.create(input);
    return this.toSafeUser(created);
  }

  async existsByEmail(email: string): Promise<boolean> {
    const existing = await this.userModel.exists({ email: email.toLowerCase() });
    return existing !== null;
  }

  async findByEmailWithPassword(email: string): Promise<UserDocument | null> {
    return this.userModel
      .findOne({ email: email.toLowerCase() })
      .select('+password')
      .exec();
  }

  async findById(id: string, businessId?: string): Promise<SafeUser | null> {
    const filter: Record<string, unknown> = { _id: id };
    if (businessId) {
      filter.business_id = businessId;
    }
    const user = await this.userModel.findOne(filter).exec();
    return user ? this.toSafeUser(user) : null;
  }

  async findAll(businessId: string): Promise<SafeUser[]> {
    const users = await this.userModel
      .find({ business_id: businessId })
      .sort({ createdAt: -1 })
      .exec();
    return users.map((user) => this.toSafeUser(user));
  }

  async update(
    id: string,
    businessId: string,
    dto: UpdateUserDto,
  ): Promise<SafeUser> {
    if (dto.email) {
      const existing = await this.userModel
        .findOne({
          email: dto.email.toLowerCase(),
          _id: { $ne: id },
        })
        .select('_id')
        .exec();
      if (existing) {
        throw new ConflictException('Email already in use');
      }
    }

    const updated = await this.userModel
      .findOneAndUpdate(
        { _id: id, business_id: businessId },
        { $set: dto },
        { new: true, runValidators: true },
      )
      .exec();

    if (!updated) {
      throw new NotFoundException('User not found');
    }

    return this.toSafeUser(updated);
  }

  async remove(id: string, businessId: string): Promise<{ deleted: true }> {
    const deleted = await this.userModel
      .findOneAndDelete({ _id: id, business_id: businessId })
      .exec();
    if (!deleted) {
      throw new NotFoundException('User not found');
    }
    return { deleted: true };
  }

  toSafeUser(user: UserDocument): SafeUser {
    return {
      id: user._id.toString(),
      business_id: user.business_id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      is_active: user.is_active,
      createdAt: user.get('createdAt') as Date | undefined,
      updatedAt: user.get('updatedAt') as Date | undefined,
    };
  }
}
