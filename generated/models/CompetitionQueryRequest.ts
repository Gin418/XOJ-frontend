/* generated using openapi-typescript-codegen -- do no edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type CompetitionQueryRequest = {
  // 竞赛名称
  competitionTitle?: string;
  current?: number;
  // 组织 id（传了查询该组织竞赛，不传默认查询个人竞赛）
  organizationId?: number;
  pageSize?: number;
  sortField?: string;
  sortOrder?: string;
  // 状态
  status?: string;
};
