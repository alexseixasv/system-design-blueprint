import {
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class GenerateChallengeDto {
  @IsString()
  @MinLength(1)
  @MaxLength(64)
  @IsIn(['beginner', 'intermediate', 'advanced', 'expert'])
  difficulty!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(200)
  businessDomain!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  targetSeniority!: string;

  @IsOptional()
  @IsString()
  @MaxLength(300)
  technicalFocus?: string;
}
