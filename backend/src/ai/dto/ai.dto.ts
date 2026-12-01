import {
  ArrayMaxSize,
  IsArray,
  IsIn,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator'

export class GenerateChallengeDto {
  @IsIn(['junior', 'mid', 'senior', 'staff'])
  difficulty!: 'junior' | 'mid' | 'senior' | 'staff'

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  businessDomain!: string

  @IsString()
  @MinLength(2)
  @MaxLength(80)
  targetSeniority!: string

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  technicalFocus!: string
}

export class EvaluateArchitectureDto {
  @IsString()
  @MaxLength(4_000)
  problemStatement!: string

  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  functionalRequirements!: string[]

  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  nonFunctionalRequirements!: string[]

  @IsOptional()
  @IsObject()
  capacityEstimates?: Record<string, unknown>

  @IsArray()
  @ArrayMaxSize(200)
  architectureNodes!: unknown[]

  @IsArray()
  @ArrayMaxSize(400)
  architectureEdges!: unknown[]

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  assumptions?: string[]

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  userDecisions?: string[]
}

export class HintDto {
  @IsString()
  @MaxLength(4_000)
  problemStatement!: string

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  level?: number

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(200)
  architectureNodes?: unknown[]
}

export class StressTestDto {
  @IsString()
  @MaxLength(4_000)
  problemStatement!: string

  @IsArray()
  @ArrayMaxSize(200)
  architectureNodes!: unknown[]

  @IsArray()
  @ArrayMaxSize(400)
  architectureEdges!: unknown[]
}

export class SimulateInterviewerDto {
  @IsString()
  @MaxLength(4_000)
  problemStatement!: string

  @IsArray()
  @ArrayMaxSize(200)
  architectureNodes!: unknown[]

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  focusAreas?: string[]
}
