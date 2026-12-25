/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import type { JudgeCaseResult } from './JudgeCaseResult';
import type { JudgeInfo } from './JudgeInfo';
import type { LanguageVO } from './LanguageVO';
import type { QuestionVO } from './QuestionVO';
import type { UserVO } from './UserVO';

export type QuestionSubmitVO = {
    caseResults?: Array<JudgeCaseResult>;
    code?: string;
    codeSize?: number;
    createTime?: string;
    customId?: string;
    id?: number;
    judgeInfo?: JudgeInfo;
    language?: LanguageVO;
    questionId?: number;
    questionTitle?: string;
    questionVO?: QuestionVO;
    status?: string;
    updateTime?: string;
    userId?: number;
    userName?: string;
    userVO?: UserVO;
};
