import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import { prisma } from '@nocturn/database';
import { buildTestApp } from '../../helpers/app.helper.ts';
import { bearerHeader, TEST_USER } from '../../helpers/auth.helper.ts';
import liveQuizRouter from '../../../routes/live-quiz.router.ts';

// The global mock has no enums, and the controller reads this one.
vi.mock('@nocturn/database', () => ({
    prisma: { $transaction: vi.fn() },
    ParticipantScreen: { QUESTION_RESULTS: 'QUESTION_RESULTS' },
}));

const app = buildTestApp(liveQuizRouter);

const URL = '/api/v1/quiz/get-question-results';
const BODY = { quizId: 'quiz-1', questionId: 'question-1' };

const tx = {
    quiz: { findUnique: vi.fn() },
    gameSession: { findUnique: vi.fn() },
    question: { findUnique: vi.fn() },
    response: { findMany: vi.fn() },
    participant: { findMany: vi.fn() },
};

describe('getQuestionResults', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(prisma.$transaction).mockImplementation((async (fn: (t: unknown) => unknown) =>
            fn(tx)) as never);
        tx.quiz.findUnique.mockResolvedValue({ id: BODY.quizId });
        tx.gameSession.findUnique.mockResolvedValue({ phaseStartTime: null });
        tx.question.findUnique.mockResolvedValue({ correctAnswer: 2, explanation: 'because' });
        tx.response.findMany.mockResolvedValue([]);
        tx.participant.findMany.mockResolvedValue([]);
    });

    it('returns 401 and no answer without a login', async () => {
        const response = await request(app).get(URL).send(BODY).expect(401);

        expect(response.body.data).toBeUndefined();
        expect(tx.question.findUnique).not.toHaveBeenCalled();
    });

    it('gives the answer to the host of the quiz', async () => {
        const response = await request(app)
            .get(URL)
            .set('Authorization', bearerHeader())
            .send(BODY)
            .expect(200);

        expect(response.body.data.correctAnswer).toBe(2);
        expect(tx.quiz.findUnique).toHaveBeenCalledWith(
            expect.objectContaining({ where: { id: BODY.quizId, hostId: TEST_USER.id } }),
        );
    });

    it('returns 404 and no answer to a user who is not the host', async () => {
        tx.quiz.findUnique.mockResolvedValue(null);

        const response = await request(app)
            .get(URL)
            .set('Authorization', bearerHeader({ id: 'someone-else' }))
            .send(BODY)
            .expect(404);

        expect(response.body.data).toBeUndefined();
        expect(tx.question.findUnique).not.toHaveBeenCalled();
    });

    it('returns 404 for a question from another quiz', async () => {
        tx.question.findUnique.mockResolvedValue(null);

        const response = await request(app)
            .get(URL)
            .set('Authorization', bearerHeader())
            .send(BODY)
            .expect(404);

        expect(response.body.data).toBeUndefined();
        expect(tx.question.findUnique).toHaveBeenCalledWith(
            expect.objectContaining({ where: { id: BODY.questionId, quizId: BODY.quizId } }),
        );
        expect(tx.response.findMany).not.toHaveBeenCalled();
    });

    it('returns 400 when an id is not a string', async () => {
        await request(app)
            .get(URL)
            .set('Authorization', bearerHeader())
            .send({ quizId: { not: '' }, questionId: 'question-1' })
            .expect(400);

        expect(tx.quiz.findUnique).not.toHaveBeenCalled();
    });
});
