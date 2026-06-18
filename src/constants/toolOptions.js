export const TOOL_CATEGORIES = [
  '电动工具',
  '户外装备',
  '家居用品',
  '维修工具',
  '厨房电器',
  '影音设备',
  '其他'
];

export const TOOL_CONDITIONS = ['全新', '九成新', '良好', '有使用痕迹', '需谨慎使用'];

export const TOOL_STATUSES = ['可借用', '已借出', '维护中'];

export const COMMUNITIES = [
  { value: 'all', label: '全部社区' },
  { value: 'haitang', label: '海棠苑' },
  { value: 'wutong', label: '梧桐里' },
  { value: 'xinghe', label: '星河湾' },
  { value: 'lvyin', label: '绿茵花园' },
  { value: 'jinyuan', label: '锦园小区' }
];

export const INITIAL_TOOLS = [
  {
    id: 'tool-drill',
    name: '博世冲击电钻',
    category: '电动工具',
    condition: '良好',
    community: 'haitang',
    location: '海棠苑 3 号楼',
    pricing: '押金50元',
    availability: '周末 9:00-18:00',
    contact: '王师傅 13800001111',
    photo: '',
    status: '可借用',
    ownerName: '王建国',
    shareCount: 12,
    borrowerReviews: [
      { id: 'br-1', rating: 5, text: '沟通准时，工具归还干净。', reviewer: '王建国', createdAt: '2026-05-18' }
    ],
    ownerReviews: [
      { id: 'or-1', rating: 5, text: '电钻很稳，钻墙效率高。', reviewer: '李女士', createdAt: '2026-05-12' },
      { id: 'or-2', rating: 4, text: '配件齐全，借还方便。', reviewer: '陈先生', createdAt: '2026-05-30' }
    ],
    createdAt: '2026-05-01T09:00:00.000Z'
  },
  {
    id: 'tool-ladder',
    name: '折叠人字梯',
    category: '家居用品',
    condition: '九成新',
    community: 'wutong',
    location: '梧桐里南区',
    pricing: '免费借用',
    availability: '工作日晚上或周日全天',
    contact: '赵女士 微信 zhao-tools',
    photo: '',
    status: '已借出',
    ownerName: '赵敏',
    shareCount: 18,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-3', rating: 5, text: '梯子很稳，搬运也方便。', reviewer: '周阿姨', createdAt: '2026-04-20' },
      { id: 'or-4', rating: 5, text: '邻里共享很省心。', reviewer: '刘先生', createdAt: '2026-05-06' }
    ],
    createdAt: '2026-04-10T14:30:00.000Z'
  },
  {
    id: 'tool-projector',
    name: '便携投影仪',
    category: '影音设备',
    condition: '良好',
    community: 'xinghe',
    location: '星河湾东门',
    pricing: '日租10元',
    availability: '提前一天预约',
    contact: '林同学 18600002222',
    photo: '',
    status: '可借用',
    ownerName: '林晨',
    shareCount: 9,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-5', rating: 4, text: '画面清楚，适合家庭观影。', reviewer: '孙先生', createdAt: '2026-05-25' }
    ],
    createdAt: '2026-05-15T19:20:00.000Z'
  },
  {
    id: 'tool-tent',
    name: '3-4人自动帐篷',
    category: '户外装备',
    condition: '九成新',
    community: 'lvyin',
    location: '绿茵花园 8 栋',
    pricing: '免费借用',
    availability: '周六日及节假日',
    contact: '张先生 13900003333',
    photo: '',
    status: '可借用',
    ownerName: '张伟',
    shareCount: 7,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-6', rating: 5, text: '搭建方便，质量很好。', reviewer: '钱女士', createdAt: '2026-05-08' }
    ],
    createdAt: '2026-04-22T10:00:00.000Z'
  },
  {
    id: 'tool-wrench',
    name: '专业扳手套装',
    category: '维修工具',
    condition: '良好',
    community: 'jinyuan',
    location: '锦园小区 2 号楼',
    pricing: '押金30元',
    availability: '提前2小时联系',
    contact: '刘师傅 13700004444',
    photo: '',
    status: '可借用',
    ownerName: '刘强',
    shareCount: 15,
    borrowerReviews: [
      { id: 'br-2', rating: 5, text: '按时归还，很讲信用。', reviewer: '刘强', createdAt: '2026-05-20' }
    ],
    ownerReviews: [
      { id: 'or-7', rating: 5, text: '工具齐全，修水管很方便。', reviewer: '黄先生', createdAt: '2026-05-14' },
      { id: 'or-8', rating: 4, text: '借还都很顺畅。', reviewer: '吴女士', createdAt: '2026-05-28' }
    ],
    createdAt: '2026-03-28T16:45:00.000Z'
  },
  {
    id: 'tool-blender',
    name: '破壁料理机',
    category: '厨房电器',
    condition: '全新',
    community: 'haitang',
    location: '海棠苑 5 号楼',
    pricing: '日租15元',
    availability: '工作日晚间',
    contact: '陈女士 18800005555',
    photo: '',
    status: '维护中',
    ownerName: '陈美玲',
    shareCount: 4,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-9', rating: 5, text: '打豆浆很细腻，好用。', reviewer: '赵阿姨', createdAt: '2026-05-02' }
    ],
    createdAt: '2026-05-05T08:30:00.000Z'
  },
  {
    id: 'tool-bbq',
    name: '家用烧烤架套装',
    category: '户外装备',
    condition: '良好',
    community: 'wutong',
    location: '梧桐里北区',
    pricing: '押金80元',
    availability: '提前一天预约',
    contact: '孙大哥 18900006666',
    photo: '',
    status: '可借用',
    ownerName: '孙志强',
    shareCount: 11,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-10', rating: 4, text: '烧烤架质量不错，还送了炭。', reviewer: '周先生', createdAt: '2026-05-16' }
    ],
    createdAt: '2026-04-18T11:20:00.000Z'
  },
  {
    id: 'tool-saw',
    name: '曲线锯套装',
    category: '电动工具',
    condition: '有使用痕迹',
    community: 'xinghe',
    location: '星河湾西门',
    pricing: '免费借用',
    availability: '周末全天',
    contact: '郑师傅 13600007777',
    photo: '',
    status: '可借用',
    ownerName: '郑卫国',
    shareCount: 8,
    borrowerReviews: [
      { id: 'br-3', rating: 4, text: '归还及时，工具保养得不错。', reviewer: '郑卫国', createdAt: '2026-05-22' }
    ],
    ownerReviews: [
      { id: 'or-11', rating: 4, text: '锯木板很顺手。', reviewer: '冯先生', createdAt: '2026-05-10' }
    ],
    createdAt: '2026-04-08T09:15:00.000Z'
  },
  {
    id: 'tool-cleaner',
    name: '高压洗车水枪',
    category: '家居用品',
    condition: '九成新',
    community: 'lvyin',
    location: '绿茵花园 12 栋',
    pricing: '押金50元',
    availability: '周六下午',
    contact: '韩先生 13500008888',
    photo: '',
    status: '已借出',
    ownerName: '韩梅',
    shareCount: 6,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-12', rating: 5, text: '水压够大，洗车很干净。', reviewer: '董先生', createdAt: '2026-05-24' }
    ],
    createdAt: '2026-05-02T14:00:00.000Z'
  },
  {
    id: 'tool-air-pump',
    name: '车载充气泵',
    category: '其他',
    condition: '良好',
    community: 'jinyuan',
    location: '锦园小区 6 号楼',
    pricing: '免费借用',
    availability: '随时可用',
    contact: '于女士 13400009999',
    photo: '',
    status: '可借用',
    ownerName: '于芳',
    shareCount: 13,
    borrowerReviews: [
      { id: 'br-4', rating: 5, text: '用完就还，非常靠谱。', reviewer: '于芳', createdAt: '2026-05-19' }
    ],
    ownerReviews: [
      { id: 'or-13', rating: 5, text: '充气很快，应急救了急。', reviewer: '许先生', createdAt: '2026-05-26' },
      { id: 'or-14', rating: 5, text: '邻里互助太方便了。', reviewer: '付女士', createdAt: '2026-05-04' }
    ],
    createdAt: '2026-03-15T07:30:00.000Z'
  },
  {
    id: 'tool-speaker',
    name: '蓝牙音箱',
    category: '影音设备',
    condition: '九成新',
    community: 'haitang',
    location: '海棠苑 1 号楼',
    pricing: '日租8元',
    availability: '提前预约',
    contact: '小唐 18700001234',
    photo: '',
    status: '可借用',
    ownerName: '唐艺',
    shareCount: 5,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-15', rating: 4, text: '音质不错，派对用很合适。', reviewer: '曹女士', createdAt: '2026-05-18' }
    ],
    createdAt: '2026-05-08T20:00:00.000Z'
  },
  {
    id: 'tool-repair-kit',
    name: '家用工具箱套装',
    category: '维修工具',
    condition: '良好',
    community: 'wutong',
    location: '梧桐里西区',
    pricing: '押金60元',
    availability: '工作日晚间或周末',
    contact: '袁师傅 18500002345',
    photo: '',
    status: '可借用',
    ownerName: '袁立',
    shareCount: 9,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-16', rating: 5, text: '工具很全，修家具很方便。', reviewer: '邓女士', createdAt: '2026-05-12' }
    ],
    createdAt: '2026-04-25T13:40:00.000Z'
  },
  {
    id: 'tool-mower',
    name: '电动割草机',
    category: '其他',
    condition: '有使用痕迹',
    community: 'xinghe',
    location: '星河湾 15 栋',
    pricing: '日租20元',
    availability: '周末上午',
    contact: '柳先生 13900003456',
    photo: '',
    status: '可借用',
    ownerName: '柳青',
    shareCount: 3,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-17', rating: 4, text: '割草很快，省了不少力气。', reviewer: '薛阿姨', createdAt: '2026-05-20' }
    ],
    createdAt: '2026-04-30T10:10:00.000Z'
  },
  {
    id: 'tool-sleeping-bag',
    name: '户外睡袋（成人）',
    category: '户外装备',
    condition: '良好',
    community: 'lvyin',
    location: '绿茵花园 3 栋',
    pricing: '押金100元',
    availability: '节假日',
    contact: '姜女士 18600004567',
    photo: '',
    status: '可借用',
    ownerName: '姜雪',
    shareCount: 4,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-18', rating: 5, text: '很保暖，露营用很合适。', reviewer: '谢先生', createdAt: '2026-05-06' }
    ],
    createdAt: '2026-05-10T15:30:00.000Z'
  },
  {
    id: 'tool-rice-cooker',
    name: '智能电饭煲',
    category: '厨房电器',
    condition: '九成新',
    community: 'jinyuan',
    location: '锦园小区 9 号楼',
    pricing: '日租12元',
    availability: '提前半天预约',
    contact: '曾阿姨 13700005678',
    photo: '',
    status: '可借用',
    ownerName: '曾敏',
    shareCount: 7,
    borrowerReviews: [
      { id: 'br-5', rating: 5, text: '清洗干净，保养很好。', reviewer: '曾敏', createdAt: '2026-05-25' }
    ],
    ownerReviews: [
      { id: 'or-19', rating: 5, text: '做饭很香，客人来借很方便。', reviewer: '郝女士', createdAt: '2026-05-14' }
    ],
    createdAt: '2026-04-05T09:20:00.000Z'
  }
];
