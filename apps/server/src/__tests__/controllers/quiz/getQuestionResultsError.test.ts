import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import type { NextFunction, Request, Response } from 'express';
import { prisma } from '@nocturn/database';
import { buildRouteApp } from '../../helpers/app.helper.ts';
import { TEST_USER } from '../../helpers/auth.helper.ts';
import getQuestionResults from '../../../controllers/live-quiz-controller/getQuestionResults.ts';

describe('getQuestionResults when the database fails', () => {
    it('sends one error response and throws nothing', async () => {
        vi.mocked(prisma.$transaction).mockRejectedValueOnce(new Error('database is down'));
        const thrown = vi.fn();

        const app = buildRouteApp(
            'get',
            '/results',
            (req: Request, _res: Response, next: NextFunction) => {
                req.user = TEST_USER as unknown as Request['user'];
                next();
            },
            getQuestionResults,
        );
        app.use((error: unknown, _req: Request, _res: Response, next: NextFunction) => {
            thrown(error);
            next(error);
        });

        const response = await request(app)
            .get('/results')
            .send({ quizId: 'quiz-1', questionId: 'question-1' })
            .expect(500);

        expect(thrown).not.toHaveBeenCalled();
        expect(response.body.error.code).toBe('INTERNAL_SERVER_ERROR');
    });
});
