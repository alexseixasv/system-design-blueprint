import {
  ArrayMaxSize,
  IsArray,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class EvaluateArchitectureDto {
  @IsString()
  @MinLength(1)
  @MaxLength(8_000)
  problemStatement!: string;

  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  functionalRequirements!: string[];

  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  nonFunctionalRequirements!: string[];

  @IsOptional()
  @IsObject()
  capacityEstimates?: Record<string, unknown>;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(200)
  nodes?: unknown[];

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(400)
  edges?: unknown[];

  @IsOptional()
  decisions?: unknown;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  assumptions?: string[];
}
