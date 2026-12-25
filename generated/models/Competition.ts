/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type Competition = {
  // 是否允许赛后提交（0 不允许、1 允许）
  allowSubmitAfterEnd?: number;
  competitionTitle?: string;
  createTime?: string;
  description?: string;
  endTime?: string;
  // 封榜时间（封榜后排名不再更新）
  freezeTime?: string;
  id?: number;
  // 封榜状态（0 未封榜、1 已封榜）
  isFrozen?: number;
  // 是否揭榜（0 未揭榜、1 已揭榜）
  isRevealed?: number;
  // 参加人数（分页列表接口返回）
  joinCount?: number;
  // 组织 id（null 表示不属于任何组织的个人竞赛）
  organizationId?: number;
  // 竞赛关联的题目 Ids（后端 Long 序列化为字符串）
  questionIds?: Array<string>;
  // 竞赛规则类型（ACM 赛制 / OI 赛制）
  ruleType?: string;
  startTime?: string;
  // 状态：NOT_START 待开始、RUNNING 进行中、END 已结束
  status?: string;
  updateTime?: string;
  userId?: number;
};
