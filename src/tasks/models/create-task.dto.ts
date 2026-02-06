import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The title of the task',
    example: 'Finish the TP Final',
  })
  title: string;

  @IsDateString()
  @ApiProperty({
    description: 'The date when the task was started (ISO 8601 format)',
    example: '2026-02-06T10:00:00.000Z',
  })
  startedAt: string;

  @IsBoolean()
  @ApiProperty({
    description: 'Whether the task is completed',
    example: false,
  })
  isCompleted: boolean;
}
