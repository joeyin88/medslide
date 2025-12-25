import { Clock, Palette, BarChart3, ShieldCheck, FileText, CheckCircle2, MonitorPlay } from 'lucide-react';

export const NAV_LINKS = [
  { name: '服務優勢', href: '#features' },
  { name: '成功案例', href: '#portfolio' },
  { name: '服務流程', href: '#process' },
  { name: '常見問題', href: '#faq' },
];

export const PAIN_POINTS = [
  {
    icon: Clock,
    title: '時間不夠',
    desc: '值班、巡房、手術，醫務繁忙的您，沒時間細修 PPT 動畫與對齊。'
  },
  {
    icon: Palette,
    title: '美感苦手',
    desc: '擁有頂尖的研究數據，卻受限於陽春的 PowerPoint 模板，無法展現專業度。'
  },
  {
    icon: BarChart3,
    title: '圖表複雜',
    desc: '需要將複雜的統計數據與 PICO 分析，轉化為一目了然的專業醫學圖表。'
  }
];

export const FEATURES = [
  {
    icon: FileText,
    title: '懂醫療語言',
    desc: '不只是美工，我們讀得懂您的 Paper 架構，精準抓取 Research 重點。'
  },
  {
    icon: CheckCircle2,
    title: '學術規範',
    desc: '熟悉醫學會報告格式、字體大小與文獻引用 (Citation) 規範。'
  },
  {
    icon: MonitorPlay,
    title: '極速交付',
    desc: '提供急件服務，趕上您的 Morning Meeting 或國際學術研討會。'
  }
];

export const PROCESS_STEPS = [
  {
    id: 1,
    title: '上傳資料',
    desc: '透過 LINE 或表單傳送 Paper、草稿。'
  },
  {
    id: 2,
    title: '溝通報價',
    desc: '確認風格、頁數與交期，支付訂金。'
  },
  {
    id: 3,
    title: '初稿校對',
    desc: '提供初稿截圖，確認架構設計無誤。'
  },
  {
    id: 4,
    title: '完稿交付',
    desc: '交付可編輯的 PPT 原始檔 (pptx)。'
  }
];