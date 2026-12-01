import {
  ArrayMaxSize,
  IsArray,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class StressTestDto {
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
}
