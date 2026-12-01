import { Body, Controller, Get, Post } from '@nestjs/common'
import { Throttle } from '@nestjs/throttler'
import { AiService } from './ai.service'
import {
  EvaluateArchitectureDto,
  GenerateChallengeDto,
  HintDto,
  SimulateInterviewerDto,
  StressTestDto,
} from './dto/ai.dto'

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Get('status')
  status() {
    return this.aiService.getStatus()
  }

  @Post('generate-challenge')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  generateChallenge(@Body() dto: GenerateChallengeDto) {
    return this.aiService.generateChallenge(dto)
  }

  @Post('evaluate-architecture')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  evaluateArchitecture(@Body() dto: EvaluateArchitectureDto) {
    return this.aiService.evaluateArchitecture(dto)
  }

  @Post('hint')
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  hint(@Body() dto: HintDto) {
    return this.aiService.hint(dto)
  }

  @Post('stress-test')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  stressTest(@Body() dto: StressTestDto) {
    return this.aiService.stressTest(dto)
  }

  @Post('simulate-interviewer')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  simulateInterviewer(@Body() dto: SimulateInterviewerDto) {
    return this.aiService.simulateInterviewer(dto)
  }
}
