import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../app.module';

describe('Requests API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('✅ should create a valid request', () => {
    return request(app.getHttpServer())
      .post('/requests')
      .send({
        employeeId: 1,
        leaveType: 'annual',
        startDate: '2026-05-01',
        endDate: '2026-05-03',
      })
      .expect(201)
      .then((res) => {
        expect(res.body.status).toBe('pending');
      });
  });

  it('❌ should fail on missing fields', () => {
    return request(app.getHttpServer())
      .post('/requests')
      .send({})
      .expect(400);
  });

  it('❌ should fail on invalid dates', () => {
    return request(app.getHttpServer())
      .post('/requests')
      .send({
        employeeId: 1,
        leaveType: 'annual',
        startDate: '2026-05-05',
        endDate: '2026-05-01',
      })
      .expect(400);
  });

  it('❌ should fail on too many days', () => {
    return request(app.getHttpServer())
      .post('/requests')
      .send({
        employeeId: 1,
        leaveType: 'annual',
        startDate: '2026-05-01',
        endDate: '2026-05-20',
      })
      .expect(400);
  });

  it('✅ should approve request', async () => {
    const res = await request(app.getHttpServer())
      .post('/requests')
      .send({
        employeeId: 1,
        leaveType: 'annual',
        startDate: '2026-05-01',
        endDate: '2026-05-02',
      });

    const id = res.body.id;

    return request(app.getHttpServer())
      .patch(`/requests/approve/${id}`)
      .expect(200)
      .then((res) => {
        expect(res.body.status).toBe('approved');
      });
  });

  it('❌ should not approve twice', async () => {
    const res = await request(app.getHttpServer())
      .post('/requests')
      .send({
        employeeId: 1,
        leaveType: 'annual',
        startDate: '2026-05-01',
        endDate: '2026-05-02',
      });

    const id = res.body.id;

    await request(app.getHttpServer()).patch(`/requests/approve/${id}`);

    return request(app.getHttpServer())
      .patch(`/requests/approve/${id}`)
      .expect(400);
  });

  afterAll(async () => {
    await app.close();
  });
});