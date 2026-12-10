import type { FollowUpPromptPreset, FollowUpPromptScope } from '../../shared/types.js';
import type { Translate } from '../i18n.js';

const DEFAULTS: Array<{ id: string; scope: FollowUpPromptScope; zh: string; en: string }> = [
  {
    id: 'mail-tests',
    scope: 'mail',
    zh: '邮件中有哪些测试或验证证据？',
    en: 'What tests or verification evidence does the email provide?',
  },
  {
    id: 'mail-confirmed',
    scope: 'mail',
    zh: '哪些结论已经确认，哪些还待验证？',
    en: 'Which conclusions are confirmed and which need verification?',
  },
  {
    id: 'mail-terms',
    scope: 'mail',
    zh: '能用通俗的话解释关键术语吗？',
    en: 'Can you explain the key terms in plain language?',
  },
  {
    id: 'patch-paths',
    scope: 'patch',
    zh: '修改涉及哪些关键路径和边界条件？',
    en: 'Which key paths and edge cases does the change touch?',
  },
  {
    id: 'patch-risks',
    scope: 'patch',
    zh: '这个补丁可能引入哪些风险？',
    en: 'What risks could this patch introduce?',
  },
  {
    id: 'patch-impact',
    scope: 'patch',
    zh: '哪些设备或使用场景会受影响？',
    en: 'Which devices or use cases are affected?',
  },
  {
    id: 'patch-questions',
    scope: 'patch',
    zh: '有哪些值得向作者追问的问题？',
    en: 'What follow-up questions are worth asking the author?',
  },
  {
    id: 'discuss-disagreement',
    scope: 'discuss',
    zh: '讨论的核心分歧是什么？',
    en: 'What are the main points of disagreement?',
  },
  {
    id: 'discuss-open',
    scope: 'discuss',
    zh: '目前有哪些明确结论或待确认的问题？',
    en: 'What is settled and what remains open?',
  },
  {
    id: 'discuss-feedback',
    scope: 'discuss',
    zh: '作者希望维护者给出什么反馈？',
    en: 'What feedback is the author looking for?',
  },
  {
    id: 'series-deps',
    scope: 'series',
    zh: '这组补丁之间的依赖关系是什么？',
    en: 'What are the dependencies between these patches?',
  },
  {
    id: 'series-order',
    scope: 'series',
    zh: '各补丁分别改了什么，应该按什么顺序阅读？',
    en: 'What does each patch change, and in what order should I read them?',
  },
  {
    id: 'series-review',
    scope: 'series',
    zh: '哪些补丁最值得重点评审？',
    en: 'Which patches deserve the closest review?',
  },
  {
    id: 'thread-concerns',
    scope: 'thread',
    zh: '评审者主要提出了哪些顾虑？',
    en: 'What concerns did reviewers raise?',
  },
  {
    id: 'thread-conclusions',
    scope: 'thread',
    zh: '讨论中有哪些结论和未决问题？',
    en: 'What conclusions and open questions does the thread have?',
  },
  {
    id: 'thread-next',
    scope: 'thread',
    zh: '根据回复，下一步需要确认什么？',
    en: 'What needs to be confirmed next?',
  },
  {
    id: 'file-paths',
    scope: 'file',
    zh: '这个文件的改动影响哪些执行路径？',
    en: 'Which execution paths does this file change affect?',
  },
  {
    id: 'file-risks',
    scope: 'file',
    zh: '这处改动有哪些潜在风险和边界情况？',
    en: 'What risks and edge cases could this change have?',
  },
  {
    id: 'file-tests',
    scope: 'file',
    zh: '应该补充哪些测试来验证？',
    en: 'What tests should be added to verify this?',
  },
];

export function defaultFollowUpPrompts(t: Translate): FollowUpPromptPreset[] {
  return DEFAULTS.map((item) => ({
    id: item.id,
    scope: item.scope,
    text: t(item.zh, item.en),
    visible: true,
  }));
}
