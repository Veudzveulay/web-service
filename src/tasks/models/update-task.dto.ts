import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class UpdateTaskDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    required: false,
    description: 'The new title of the task',
    example: 'Updated task title',
  })
  title?: string;

  @IsOptional()
  @IsDateString()
  @ApiProperty({
    required: false,
    description: 'The new start date of the task (ISO 8601 format)',
    example: '2026-02-07T14:00:00.000Z',
  })
  startedAt?: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({
    required: false,
    description: 'Whether the task is completed',
    example: true,
  })
  isCompleted?: boolean;
}
