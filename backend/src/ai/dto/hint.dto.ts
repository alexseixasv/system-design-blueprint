import {
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class HintDto {
  @IsString()
  @MinLength(1)
  @MaxLength(8_000)
  problemStatement!: string;

  @IsOptional()
  @IsObject()
  currentArchitecture?: Record<string, unknown>;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  level?: number;

  @IsOptional()
  @IsString()
  @MaxLength(300)
  focusArea?: string;
}
