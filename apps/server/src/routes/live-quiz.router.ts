import { Router } from 'express';
const router: Router = Router();

// <---------------------- CONTROLLERS ---------------------->
import getLiveQuizSummarizedData from '../controllers/live-quiz-controller/getLiveQuizSummarizedData';
import getSelectedQuestionDetails from '../controllers/live-quiz-controller/getSelectedQuestionDetails';
import getSpectatorOnCall from '../controllers/live-quiz-controller/getSpectatorOnCall';
import getParticipantsOnCall from '../controllers/live-quiz-controller/getParticipantsOnCall';
import getQuestionResults from '../controllers/live-quiz-controller/getQuestionResults';
import spectatorJoinQuizViaURLController from '../controllers/live-quiz-controller/spectatorJoinQuizViaURLController';

// <---------------------- MIDDLEWARES ---------------------->
import authMiddleware from '../middlewares/auth.middleware';
import verifyQuizOwnershipMiddleware from '../middlewares/verifyQuizOwnershipMiddleware';
import getUnAskedQuestionController from '../controllers/live-quiz-controller/getUnAskedQuestionController';
import getLiveQuizDataController from '../controllers/live-quiz-controller/getLiveQuizDataController';
import Subscription from '../middlewares/subscription.middleware';
import JoinQuizController from '../controllers/live-quiz-controller/joinQuizController';
import GetLivePrizePoolController from '../controllers/live-quiz-controller/getLivePrizePoolController';

// <---------------------- LIVE-QUIZ-ROUTES ---------------------->
router.post('/quiz/host-join-quiz', authMiddleware, JoinQuizController.host);
router.post(
    '/quiz/participant-join-quiz',
    Subscription.participant_limit_via_code,
    JoinQuizController.participant,
);
router.get(
    '/quiz/spectator-join-quiz-via-link',
    Subscription.spectator_limit_via_url,
    spectatorJoinQuizViaURLController,
);
router.post(
    '/quiz/spectator-join-quiz',
    Subscription.spectator_limit_via_code,
    JoinQuizController.spectator,
);

router.get('/quiz/get-live-quiz-data/:quizId', getLiveQuizDataController);

router.get('/quiz/get-sumarized-quiz/:quizId', authMiddleware, getLiveQuizSummarizedData);
router.get(
    '/quiz/get-selected-question-data/:quizId/:questionIndex',
    authMiddleware,
    verifyQuizOwnershipMiddleware,
    getSelectedQuestionDetails,
);
router.get('/quiz/get-un-asked-question/:quizId', authMiddleware, getUnAskedQuestionController);
router.get('/quiz/spectators/:quizId', authMiddleware, getSpectatorOnCall);
router.get('/quiz/participants/:quizId', authMiddleware, getParticipantsOnCall);
router.get('/quiz/get-question-results', authMiddleware, getQuestionResults);
router.get('/quiz/get-live-prize-pool/:quizId', GetLivePrizePoolController.process);

export default router;
