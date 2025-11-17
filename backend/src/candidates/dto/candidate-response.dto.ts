import { ApiProperty } from '@nestjs/swagger';

export class CandidateResponseDto {
  @ApiProperty({ description: 'Candidate ID' })
  _id?: string;

  @ApiProperty({ description: 'Candidate first name' })
  name: string;

  @ApiProperty({ description: 'Candidate surname' })
  surname: string;

  @ApiProperty({ description: 'Seniority level', enum: ['junior', 'senior'] })
  seniority: string;

  @ApiProperty({ description: 'Years of experience' })
  years: number;

  @ApiProperty({ description: 'Availability status' })
  availability: boolean;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt?: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt?: Date;
}
