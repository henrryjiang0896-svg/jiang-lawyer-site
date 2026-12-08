export const featuredGuides: Record<string, { audience: string; next: string; scope: string; cta: string; image?: string }> = {
  'corporate-bank-account-restricted-or-frozen': { audience:'企业负责人、财务和法务', next:'先留存通知和沟通记录，确认限制机关或机构、限制范围及明确期限。', scope:'本文提供识别路径，不判断个案性质或承诺解除限制。', cta:'说明账户限制类型和回复期限', image:'account-review' },
  'six-flows-compliance-map': { audience:'准备出海、调整供应链或重做收款结构的团队', next:'挑一笔代表性订单，把签约、履约、收款和申报放到同一张图上。', scope:'“六流合一”是核查方法，不是法定审核标准。', cta:'说明交易涉及地区和拟调整的环节', image:'six-flows' },
  'digital-rmb-earmarked-funds-risk-isolation': { audience:'设计可编程支付的企业、平台和技术团队', next:'核对钱包登记、指令权限和基础合同，分清“能否动用”和“资金归谁”。', scope:'本文讨论结构判断，不代表每种钱包和合同安排的权利归属相同。', cta:'说明钱包结构和资金用途', image:'rmb-risk' },
  'cross-border-payment-evidence-chain': { audience:'正在向银行说明跨境付款事实的财务和法务', next:'用一笔付款指令关联订单、履约材料和回单，列出不一致的主体或金额。', scope:'本文解释证据梳理思路；实际材料以银行要求及交易事实为准。', cta:'说明银行要求补充哪些材料' },
  'overseas-bank-account-crs-exchange-to-china': { audience:'持有境外账户、准备梳理申报证据的个人', next:'先核对开户地、账户类型、账户持有人和相关年度的税收居民信息。', scope:'信息交换、所得认定与税额计算是不同问题；本文不作个案判断。', cta:'说明账户所在地和涉及年度' },
  'fednow-cross-border-intermediary-payments': { audience:'使用美元跨境收付的企业财务、司库和法务', next:'向服务银行确认付款路径、入账时点及差错处理联系人。', scope:'规则生效时间及参与安排见正文与原始来源；不等于所有银行已提供跨境服务。', cta:'说明美元付款路径和遇到的差错' },
};
