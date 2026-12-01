import {
  ArrayMaxSize,
  IsArray,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class SimulateInterviewerDto {
  @IsString()
  @MinLength(1)
  @MaxLength(8_000)
  problemStatement!: string;

  @IsOptional()
  @IsObject()
  architecture?: Record<string, unknown>;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(200)
  nodes?: unknown[];

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(400)
  edges?: unknown[];

  @IsOptional()
  @IsString()
  @MaxLength(300)
  focus?: string;
}
