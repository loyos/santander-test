import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Candidate {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  surname: string;

  @Prop({ required: true, enum: ['junior', 'senior'] })
  seniority: string;

  @Prop({ required: true, min: 0 })
  years: number;

  @Prop({ required: true })
  availability: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}

export type CandidateDocument = Candidate & Document;

export const CandidateSchema = SchemaFactory.createForClass(Candidate);
