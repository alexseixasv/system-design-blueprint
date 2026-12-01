import { Controller, Get } from '@nestjs/common'

@Controller('health')
export class HealthController {
  @Get()
  getHealth() {
    return {
      status: 'ok',
      service: 'system-design-blueprint-backend',
      timestamp: new Date().toISOString(),
    }
  }
}
