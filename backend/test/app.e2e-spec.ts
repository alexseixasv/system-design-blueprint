import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('API (e2e)', () => {
  let app: INestApplication<App>;
  const previousEnv = { ...process.env };

  beforeAll(async () => {
    process.env.AI_ENABLED = 'false';
    process.env.OPENAI_API_KEY = '';
    process.env.FRONTEND_URL = 'http://localhost:5173';

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    process.env = previousEnv;
    await app.close();
  });

  it('GET /api/health', () => {
    return request(app.getHttpServer())
      .get('/api/health')
      .expect(200)
      .expect((res) => {
        expect(res.body.status).toBe('ok');
      });
  });

  it('GET /api/ai/status when disabled', () => {
    return request(app.getHttpServer())
      .get('/api/ai/status')
      .expect(200)
      .expect((res) => {
        expect(res.body.enabled).toBe(false);
        expect(res.body).toHaveProperty('configured');
        expect(res.body).toHaveProperty('model');
        expect(res.body).toHaveProperty('message');
      });
  });

  it('POST /api/ai/evaluate-architecture returns 503 when disabled', () => {
    return request(app.getHttpServer())
      .post('/api/ai/evaluate-architecture')
      .send({
        problemStatement: 'Design a URL shortener',
        functionalRequirements: ['Create short links'],
        nonFunctionalRequirements: ['Low latency reads'],
        architectureNodes: [],
        architectureEdges: [],
      })
      .expect(503)
      .expect((res) => {
        // Nest may nest custom fields under message when using object responses.
        const payload = res.body.message ?? res.body;
        const aiEnabled =
          typeof payload === 'object' && payload !== null
            ? payload.aiEnabled
            : res.body.aiEnabled;
        const message =
          typeof payload === 'object' && payload !== null && 'message' in payload
            ? payload.message
            : res.body.message;
        expect(aiEnabled).toBe(false);
        expect(typeof message).toBe('string');
      });
  });
});
