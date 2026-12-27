import { lessonCopy, promptCases } from './prompt-lesson.js';

const copy = {
  title: '编写提示词',
  reading: '让 AI 起草通知之前，先确定受众、必须保留的事实、尚未确认的信息和消息格式。删除表达同一要求的重复指令。',
  guidance: '检查四项内容：目的、事实、来源限制和格式。',
  education: '返回学习页面',
  catalog: '返回课程目录',
  login: '登录',
  register: '注册',
  choices: '提示词片段',
  preview: '预览提示词',
  source: '来源笔记',
  remove: '移除',
  up: '上移',
  down: '下移',
  check: '检查选择',
  reset: '重做',
  example: '模拟示例',
  solutions: '符合要求的组合',
  completed: '已完成两个练习。',
  'invalid-selection': '请重做并选择本题的片段。',
  'missing-source': '补充一条指令，说明尚未确认的信息。',
  'missing-facts': '补充一条指令，保留所需的事实。',
  'missing-purpose': '说明要写什么消息，以及发给谁。',
  'missing-format': '补充任务要求的消息格式。',
  'duplicate-purpose': '两条指令都要求给读者群写消息。保留一条即可。',
  passed: '已满足所有要求。',
};

const cases = {
  cleanup: {
    title: '社区清洁活动',
    source: '周日上午七点在公园集合。请带手套。下雨时的集合地点尚未确定。',
    task: '为居民群编写一条提示词，要求生成三点式通知。保留时间、地点和用品，说明下雨时的集合地点尚未确定。',
    choices: {
      A: '为居民群起草一则通知。',
      B: '写明日期、时间、地点和需要携带的用品。',
      C: '说明下雨时的集合地点尚未确定。',
      D: '用三个要点呈现。',
      E: '将通知分成三条。',
      F: '如果下雨，请居民到社区会堂集合。',
      G: '介绍公园的历史。',
    },
    hints: {
      unsupported: '笔记没有提到社区会堂。请核对与下雨有关的信息。',
      irrelevant: '去掉公园历史，保留居民参加活动所需的信息。',
      'duplicate-format': '两条指令都要求三个要点。保留一条即可。',
    },
    example: [
      '社区清洁活动于周日上午七点在公园举行。',
      '请带手套。',
      '下雨时的集合地点尚未确定。',
    ],
  },
  library: {
    title: '图书借阅',
    source: '周五下午两点至四点在大厅办理借阅。请带会员卡。借阅上限尚未公布。',
    task: '为读者群编写一条提示词，要求生成两句话的通知。保留到访的全部细节，并说明借阅上限尚未公布。',
    choices: {
      H: '为读者群写一条两句话的通知。',
      I: '写明日期、开放和结束时间、地点及所需证件。',
      J: '说明借阅上限尚未公布。',
      K: '为读者群写一条通知。',
      L: '将通知限制为两句话。',
      M: '规定每人最多借三本书。',
      N: '推荐几本小说。',
    },
    hints: {
      unsupported: '笔记没有提到三本书的限制。请核对借阅上限的状态。',
      irrelevant: '去掉小说推荐，保留有关借阅的细节。',
      'duplicate-format': '已有两条片段规定了两句话的格式。保留一条即可。',
    },
  },
};

const entries = (source, chinese) => Object.entries(chinese).map(([key, text]) => [source[key][0], text]);
export const promptChinese = new Map(entries(lessonCopy, copy));
for (const [caseId, chinese] of Object.entries(cases)) {
  const source = promptCases[caseId];
  for (const [id, text] of [
    ...entries(source, { title: chinese.title, source: chinese.source, task: chinese.task }),
    ...entries(source.choices, chinese.choices),
    ...entries(source.hints, chinese.hints),
    ...(chinese.example ?? []).map((text, index) => [source.example[index][0], text]),
  ]) promptChinese.set(id, text);
}
