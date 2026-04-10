export type ReportTemplate = {
  code: string
  name: string
  intro: string
  sections: string[]
}

export const reportTemplates: ReportTemplate[] = [
  {
    code: 'TMPL-LTC-01',
    name: '长护服务记录表',
    intro: '标准上门护理服务过程记录与签字模板',
    sections: ['基础信息', '服务过程', '签字确认'],
  },
  {
    code: 'TMPL-EV-02',
    name: '服务评估问卷',
    intro: '服务对象满意度与合规性评估问卷模板',
    sections: ['评估打分', '缺失项记录', '违规项记录'],
  },
  {
    code: 'TMPL-DEV-03',
    name: '设备巡检清单',
    intro: '机构内智能设备例行巡检项模板',
    sections: ['巡检明细', '异常上报', '整改跟踪'],
  },
]

export function getTemplateByCode(code: string) {
  return reportTemplates.find((item) => item.code === code) ?? null
}
