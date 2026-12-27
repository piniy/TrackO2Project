export const courses = [{
  id: 'perjalanan-ai',
  route: 'course-perjalanan-ai',
  title: 'Apa yang terjadi saat kamu menekan Kirim?',
  summary: 'Ikuti perjalanan permintaan dari perangkatmu ke pusat data dan kembali.',
  summaryEn: 'Follow a request from your device to a data centre and back.',
  summaryZh: '了解请求如何从设备传到数据中心，以及回答如何返回。',
  chapters: [
    { id: 'perjalanan', title: ['Perjalanan permintaan', 'A request’s journey', '请求的传递过程'] },
    { id: 'model', title: ['Melatih dan memakai model', 'Training and using a model', '训练与使用模型'] },
    { id: 'energi', title: ['Listrik, panas, dan pendinginan', 'Electricity, heat, and cooling', '电力、发热与冷却'] },
  ],
  titleEn: 'What happens when you press Send?',
  titleZh: '按下发送后会发生什么？',
}, {
  id: 'susun-prompt',
  route: 'course-susun-prompt',
  titleEn: "How do you ask for the result you need?",
  titleZh: "如何提出请求以获得所需结果？",
  summaryEn: 'Write instructions that keep the facts and meet the requested format.',
  summaryZh: '编写保留事实并符合格式要求的指令。',
  chapters: [
    { id: "penerima", title: ["Tujuan dan pembaca","Purpose and audience","目的与受众"] },
    { id: "fakta", title: ["Konteks dan fakta","Context and facts","背景与事实"] },
    { id: "batas", title: ["Batas informasi","Limits of the source","信息边界"] },
    { id: "format", title: ["Format, pemeriksaan, dan revisi","Format, review, and revision","格式、核对与修订"] },
  ],
  title: 'Bagaimana meminta hasil yang kamu butuhkan?',
  summary: 'Susun instruksi yang mempertahankan fakta dan memenuhi format tugas.',
  lessons: [{
    id: 'susun-prompt',
    title: 'Susun prompt',
    href: './susun-prompt.html',
    version: 1,
    positions: ['main', 'cleanup', 'library'],
  }],
}];

courses.push({
  id: "energi-ai",
  route: "course-energi-ai",
  title: "Apakah semua tugas AI memakai energi yang sama?",
  titleEn: "Do all AI tasks use the same energy?",
  titleZh: "不同 AI 任务的耗能相同吗？",
  summary: "Baca grafik energi dan uji pengaruh jumlah inferensi.",
  summaryEn: "Read an energy chart and test the effect of inference count.",
  summaryZh: "阅读能耗图表，测试推理次数的影响。",
  chapters: [
    { id: "jenis-tugas", title: ["Bandingkan jenis tugas","Compare task types","比较任务类型"] },
    { id: "baca-grafik", title: ["Baca grafik dan satuan","Read the chart and units","阅读图表与单位"] },
    { id: "eksperimen", title: ["Ubah satu variabel","Change one variable","只改变一个变量"] },
  ],
});

courses.push({
  id: "jejak-karbon-air",
  route: "course-jejak-karbon-air",
  title: "Dari mana emisi dan jejak air berasal?",
  titleEn: "Where do emissions and water use come from?",
  titleZh: "碳排放与用水来自哪里？",
  summary: "Ubah intensitas karbon dan telusuri dua jalur penggunaan air.",
  summaryEn: "Change carbon intensity and trace two water pathways.",
  summaryZh: "改变碳强度，追踪两种用水途径。",
  chapters: [
    { id: "listrik", title: ["Sumber listrik","Electricity sources","电力来源"] },
    { id: "karbon", title: ["Intensitas karbon","Carbon intensity","碳强度"] },
    { id: "pendinginan", title: ["Pendinginan dan air","Cooling and water","冷却与用水"] },
    { id: "dua-jalur", title: ["Air langsung dan tidak langsung","Direct and indirect water","直接与间接用水"] },
  ],
});

courses.push({
  id: "pilih-ai",
  route: "course-pilih-ai",
  title: "Kapan AI membantu?",
  titleEn: "When does AI help?",
  titleZh: "什么时候适合使用 AI？",
  summary: "Pilih alat, lindungi informasi, dan periksa klaim.",
  summaryEn: "Choose a tool, protect information, and check claims.",
  summaryZh: "选择工具、保护信息并核对说法。",
  chapters: [
    { id: "alat", title: ["Pilih cara untuk tugas","Choose an approach","为任务选择方法"] },
    { id: "periksa", title: ["Lindungi informasi dan cek jawaban","Protect information and check the answer","保护信息并核对回答"] },
    { id: "revisi", title: ["Perbaiki klaim yang berlebihan","Repair an unsupported claim","修正缺少依据的说法"] },
  ],
});

courses.push({
  id: "kebiasaan-ai",
  route: "course-kebiasaan-ai",
  title: "Apa yang bisa kamu ubah minggu ini?",
  titleEn: "What can you change this week?",
  titleZh: "本周你可以改变什么？",
  summary: "Bandingkan kebiasaan lewat data contoh dan rencanakan cara mengujinya.",
  summaryEn: "Compare sample habits and plan how to test a change.",
  summaryZh: "用示例数据比较习惯，并计划如何检验变化。",
  chapters: [
    { id: "baca-estimasi", title: ["Baca estimasi","Read an estimate","读懂估算"] },
    { id: "bandingkan", title: ["Bandingkan dua kebiasaan","Compare two habits","比较两种习惯"] },
    { id: "tindakan", title: ["Rencanakan tindakan","Plan what to observe","制定观察计划"] },
  ],
});

export function lessonsFor(course) {
  if (!course.chapters) return course.lessons;
  const chapters = course.chapters.map(chapter => ({
    id: course.id + '/' + chapter.id,
    title: chapter.title[0],
    href: './' + course.route + '.html',
    anchor: chapter.id,
    version: 1,
    positions: [chapter.id],
  }));
  return [...chapters, ...(course.lessons ?? [])];
}
