/**

 * PC 端楼层装修组件配置清单（对齐万米魔方建站标准，包含用户权益）

 * 共 6 大分类，包含独立顶部导航

 */



export const COMPONENT_GROUPS = [

  {

    key: 'structure',

    title: '结构',

    description: '页头、页脚与基础框架',

    icon: 'House'

  },

  {

    key: 'navigation',

    title: '导航',

    description: '类目、频道和入口',

    icon: 'Compass'

  },

  {

    key: 'media',

    title: '广告',

    description: '轮播、热区与活动图',

    icon: 'Picture'

  },

  {

    key: 'commerce',

    title: '商品',

    description: '商品列表、楼层和推荐',

    icon: 'ShoppingBag'

  },

  {

    key: 'marketing',

    title: '营销',

    description: '用户权益、优惠券等促销能力',

    icon: 'Ticket'

  },

  {

    key: 'content',

    title: '内容',

    description: '标题、文章和公告',

    icon: 'Document'

  }

];



export const COMPONENT_DEFINITIONS = [

  // 1. 结构 (3个)

  {

    type: 'topBar',
    defaultRowHeight: '',

    name: '快捷栏',

    group: 'structure',

    icon: 'Menu',

    description: '顶部欢迎语、登录注册与个人中心入口',

    defaultOptions: {
      welcomeText: '欢迎来到商城',
      loginText: '登录',
      loginUrl: '/login',
      registerText: '免费注册',
      registerUrl: '/signUp',
      userCenterUrl: '/home/MyOrder',
      logoutText: '退出',
      rightMenus: [
        { title: '基本信息', url: '/home/UserInfo' },
        { title: '我的订单', url: '/home/MyOrder' },
        { title: '账户安全', url: '/home/AccountSafe' },
        { title: '消息', url: '/home/Msg' }
      ],
      textColor: '#4b5563',
      fontSize: 12
    },

    defaultComponentStyle: {

      backgroundColor: '#f8fafc',

      textColor: '#64748b',

      height: 36,

      radius: [0, 0, 0, 0],

      padding: [0, 0, 0, 0]

    }

  },

  {
    type: 'searchHeader',
    defaultRowHeight: '',
    name: '搜索头部',
    group: 'structure',
    icon: 'Search',
    description: 'Logo、搜索框、热门搜索词与购物车悬浮按钮',
    defaultOptions: {
      logoUrl: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/logo/logo.png',
      logoLink: '/',
      placeholder: '请输入商品名称',
      showSearchTypes: true,
      defaultSearchType: 'goods',
      storePlaceholder: '请输入店铺名称',
      hotWords: [
        { text: '手机', link: '' },
        { text: '数码家电', link: '' },
        { text: '秋季上新', link: '' },
        { text: '电脑整机', link: '' },
        { text: '智能手表', link: '' }
      ],
      showCart: true,
      showHotWords: true,
      cartText: '我的购物车',
      cartBgColor: '#ffffff',
      cartBorderColor: '#e2e8f0',
      cartTextColor: '#111827',
      cartBadgeColor: '#e05644'
    },
    defaultComponentStyle: {
      backgroundColor: '#ffffff',
      radius: [0, 0, 0, 0],
      padding: [0, 0, 0, 0]
    }
  },

  {

    type: 'footerNav',
    defaultRowHeight: '',

    name: '页脚导航',

    group: 'structure',

    icon: 'Bottom',

    description: '服务保障条、帮助分类、友情链接与备案信息',

    defaultOptions: {

      showAssurance: true,

      assurances: [

        { code: '多', title: '品类齐全', desc: '轻松购物', url: '/article' },

        { code: '快', title: '多仓直发', desc: '极速配送', url: '/article' },

        { code: '好', title: '正品行货', desc: '精致服务', url: '/article' },

        { code: '省', title: '天天低价', desc: '畅选无忧', url: '/article' }

      ],

      guideGroups: [

        { title: '购物指南', links: [{ text: '购物流程', url: '/article' }, { text: '会员介绍', url: '/article' }] },

        { title: '配送方式', links: [{ text: '上门自提', url: '/article' }, { text: '211限时达', url: '/article' }] },

        { title: '支付方式', links: [{ text: '货到付款', url: '/article' }, { text: '在线支付', url: '/article' }] },

        { title: '售后服务', links: [{ text: '售后政策', url: '/article' }, { text: '价格保护', url: '/article' }] }

      ],

      icpText: '浙ICP备XXXXXXXX号-1',

      icpLink: 'https://beian.miit.gov.cn/',

      copyright: 'Copyright © 2026 Lilishop. All Rights Reserved.',

      copyrightLink: ''

    },

    defaultComponentStyle: {

      widthRatio: '100%',

      backgroundColor: 'transparent',

      radius: [0, 0, 0, 0],

      padding: [30, 20, 20, 20]

    }

  },



  // 2. 导航（顶部导航与原类目导航分别保存，旧页面无需迁移）

  {
    type: 'topNav',
    defaultRowHeight: '',
    name: '顶部导航',
    group: 'navigation',
    icon: 'Compass',
    description: '搜索头部下方的横向主导航，支持自定义链接与当前页面高亮',
    defaultOptions: {
      textColor: '#334155',
      activeColor: '#2563eb',
      fontSize: 16,
      gap: 32,
      height: 48,
      navItems: [
        { title: '首页', url: '/', visible: true, newWindow: false },
        { title: '商品分类', url: '/goodsList', visible: true, newWindow: false },
        { title: '秒杀', url: '/seckill', visible: true, newWindow: false },
        { title: '领券中心', url: '/coupon', visible: true, newWindow: false }
      ]
    },
    defaultComponentStyle: {
      widthRatio: '100%',
      backgroundColor: '#ffffff',
      radius: [0, 0, 0, 0],
      padding: [0, 0, 0, 0]
    }
  },

  {

    type: 'categoryNav',
    defaultRowHeight: '',
    name: '类目导航',
    group: 'navigation',
    icon: 'List',
    description: '横向主导航栏条目、分类图标与高亮角标',
    defaultOptions: {
      showAllCategory: false,
      allCategoryText: '全部分类',
      allCategoryIcon: '',
      textColor: '#334155',
      activeColor: '#e11d48',
      navItems: [
        { title: '应急救援', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/category-nav/cat_1.png', url: '/goodsList?categoryId=1', badge: '' },
        { title: '新鲜蔬菜', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/category-nav/cat_2.png', url: '/goodsList?categoryId=2', badge: '' },
        { title: '乳品烘焙', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/category-nav/cat_3.png', url: '/goodsList?categoryId=3', badge: '' },
        { title: '肉禽蛋品', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/category-nav/cat_4.png', url: '/goodsList?categoryId=4', badge: '' },
        { title: '生鲜门店', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/category-nav/cat_5.png', url: '/goodsList?categoryId=5', badge: '' },
        { title: '母婴育儿', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/category-nav/cat_6.png', url: '/goodsList?categoryId=6', badge: '' },
        { title: '美护百货', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/category-nav/cat_7.png', url: '/goodsList?categoryId=7', badge: '' },
        { title: '粮油调味', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/category-nav/cat_8.png', url: '/goodsList?categoryId=8', badge: '' },
        { title: '酒水饮料', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/category-nav/cat_9.png', url: '/goodsList?categoryId=9', badge: '' },
        { title: '海鲜水产', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/category-nav/cat_10.png', url: '/goodsList?categoryId=10', badge: '' }
      ]
    },
    defaultComponentStyle: {
      widthRatio: '100%',
      backgroundColor: '#ffffff',
      height: 42,
      radius: [0, 0, 0, 0],
      padding: [0, 0, 0, 0]
    }
  },

  {

    type: 'channelGrid',
    defaultRowHeight: '',
    name: '频道宫格',
    group: 'navigation',
    icon: 'Grid',
    description: '4~8 列频道入口与图文卡片',
    defaultOptions: {
      columns: 4,
      imageRadius: 10,
      gap: 12,
      items: [
        { title: '企业采购', subtitle: '批量省心', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/channel-grid/channel_1.png', url: '/goodsList?channel=1' },
        { title: '领券中心', subtitle: '先领再买', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/channel-grid/channel_2.png', url: '/coupon' },
        { title: '新品首发', subtitle: '每月上新', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/channel-grid/channel_3.png', url: '/goodsList?channel=3' },
        { title: '品牌馆', subtitle: '精选好店', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/channel-grid/channel_4.png', url: '/brand' }
      ]
    },
    defaultComponentStyle: {
      widthRatio: '100%',
      backgroundColor: 'transparent',
      radius: [0, 0, 0, 0],
      padding: [10, 0, 10, 0]
    }
  },

  {

    type: 'categoryMegaMenu',
    defaultRowHeight: 320,
    name: '商品分类',
    group: 'navigation',
    icon: 'Fold',
    description: '垂直分类菜单与多级展开弹层',
    defaultOptions: {
      title: '商品分类',
      source: 'system',
      textColor: '#111927',
      fontSize: 14,
      activeColor: '#409EFF',
      categories: [
        {
          name: '精选频道',
          subCategories: [
            { name: '每日精选', items: ['新品尝鲜', '大牌特惠', '超级秒杀', '今日热卖'] },
            { name: '特色专区', items: ['企业团购', '会员专享', '积分兑换', '清仓特卖'] }
          ]
        },
        {
          name: '新品上架',
          subCategories: [
            { name: '本周新发', items: ['数码新品', '秋季服饰', '美妆尝新', '家居收纳'] },
            { name: '潮流榜单', items: ['人气推荐', '编辑精选', '预售抢先'] }
          ]
        },
        {
          name: '企业采购',
          subCategories: [
            { name: '办公采购', items: ['办公用纸', '文具收纳', '商用打印', '会议茶水'] },
            { name: '员工福利', items: ['节日礼盒', '数码卡券', '健康体检', '员工关怀'] }
          ]
        },
        {
          name: '领券中心',
          subCategories: [
            { name: '平台券', items: ['全场满减', '品类专享', '运费券', '会员特权'] },
            { name: '大牌券', items: ['数码大额券', '生鲜补贴', '美妆立减', '母婴满减'] }
          ]
        }
      ]
    },
    defaultComponentStyle: {
      widthRatio: '16.67%',
      backgroundColor: '#ffffff',
      radius: [8, 8, 8, 8],
      padding: [0, 0, 0, 0]
    }
  },



  // 3. 广告 (6个)

  {

    type: 'carousel',
    defaultRowHeight: 320,
    name: '轮播图',
    group: 'media',
    icon: 'PictureRounded',
    description: '首页大图焦点轮播',
    defaultOptions: {
      autoPlay: true,
      interval: 4000,
      showArrow: true,
      arrowStyle: 'dark',
      effect: 'fade',
      showIndicator: true,
      fitMode: 'cover',
      aspectRatio: '2.5:1',
      height:  420,
      list: [
        {
          img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/carousel/banner_1.png',
          title: '出游囤好货 · 迎接小长假',
          url: '/goodsList?seckill=1'
        },
        {
          img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/carousel/banner_2.png',
          title: '爆款潮电 · 科技新品首发',
          url: '/goodsList?category=1'
        },
        {
          img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/carousel/banner_3.png',
          title: '原产地直采 · 绿色鲜果集市',
          url: '/goodsList?category=2'
        },
        {
          img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/carousel/banner_4.png',
          title: '甄选大牌美妆 · 唤醒肌肤活力',
          url: '/goodsList?category=3'
        }
      ]
    },
    defaultComponentStyle: {
      widthRatio: '66.67%',
      backgroundColor: '#ffffff',
      radius: [8, 8, 8, 8],
      padding: [0, 0, 0, 0]
    }
  },

  {

    type: 'brandWall',
    defaultRowHeight: '',
    name: '品牌图',
    group: 'media',
    icon: 'Medal',
    description: '精选品牌与活动推广图片列表',
    defaultOptions: {
      columns: 4,
      gap: 12,
      items: [
        { title: '数码潮玩 · 爆款立减500', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/brand-wall/brand_1.png', url: '/goodsList?category=1' },
        { title: '美妆奢宠 · 每满300减50', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/brand-wall/brand_2.png', url: '/goodsList?category=2' },
        { title: '运动潮品 · 爆款低至5折', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/brand-wall/brand_3.png', url: '/goodsList?category=3' },
        { title: '品质生活 · 精选好物', img: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/brand-wall/brand_4.png', url: '/goodsList?category=4' }
      ]
    },
    defaultComponentStyle: {
      widthRatio: '100%',
      backgroundColor: 'transparent',
      radius: [0, 0, 0, 0],
      padding: [10, 0, 10, 0]
    }
  },

  {
    type: 'hotZone',
    defaultRowHeight: '',
    name: '热区图',
    group: 'media',
    icon: 'Aim',
    description: '一张大图框选多个跳转热区',
    defaultOptions: {
      imageUrl: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/hot-zone/hotzone_default.png',
      zones: [
        {
          title: '大促主会场 · 领券中心',
          url: '/coupon',
          left: 3.5,
          top: 12,
          width: 28.5,
          height: 76
        },
        {
          title: '数码潮电馆 · 爆款直降',
          url: '/goodsList?category=1',
          left: 35.5,
          top: 12,
          width: 28.5,
          height: 76
        },
        {
          title: '美妆奢品馆 · 5折特惠',
          url: '/goodsList?category=2',
          left: 67.5,
          top: 12,
          width: 29,
          height: 76
        }
      ]
    },
    defaultComponentStyle: {
      widthRatio: '100%',
      backgroundColor: 'transparent',
      radius: [8, 8, 8, 8],
      padding: [10, 0, 10, 0]
    }
  },

  {
    type: 'freeLayout',
    defaultRowHeight: '',
    name: '自由布局',
    group: 'media',
    icon: 'FullScreen',
    description: '按 1226 设计宽等比缩放的自由画布，支持拖拽定位与多种元素组合',
    defaultOptions: {
      height: 160,
      designWidth: 1226,
      background: {
        color: '#ffffff',
        image: '',
        fit: 'cover'
      },
      elements: [
        {
          id: 'fl_init_title',
          type: 'text',
          name: '文字 1',
          x: 24,
          y: 56,
          w: 240,
          h: 48,
          zIndex: 1,
          content: '补贴专区',
          fontSize: 28,
          color: '#111827',
          align: 'left',
          fontWeight: 700,
          lineHeight: 1.4,
          radius: 0,
          bgColor: '',
          opacity: 1,
          rotate: 0,
          shadow: 'none',
          link: ''
        },
        {
          id: 'fl_init_more',
          type: 'text',
          name: '文字 2',
          x: 1110,
          y: 62,
          w: 92,
          h: 36,
          zIndex: 2,
          content: '更多 >',
          fontSize: 15,
          color: '#64748b',
          align: 'right',
          fontWeight: 400,
          lineHeight: 1.4,
          radius: 0,
          bgColor: '',
          opacity: 1,
          rotate: 0,
          shadow: 'none',
          link: '/goodsList'
        }
      ]
    },
    defaultComponentStyle: {
      backgroundColor: 'transparent',
      radius: [12, 12, 12, 12],
      padding: [0, 0, 0, 0]
    }
  },

  {
    type: 'promoGroup',
    defaultRowHeight: '',
    name: '活动卡组',
    group: 'media',
    icon: 'Files',
    description: '横向等宽活动卡片，按数量与宽度自动排列',
    defaultOptions: {
      radius: 10,
      gap: 12,
      cards: [
        { image: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_1.png', bgImg: '', title: '新品首发', tag: '抢先体验', desc: '首单专享特惠 · 1元起尝鲜', themeColor: '#FF6600', url: '/goodsList' },
        { image: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_2.png', bgImg: '', title: '限时秒杀', tag: 'HOT', desc: '爆款直降 · 每日10点开抢', themeColor: '#FF3B30', url: '/goodsList' },
        { image: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_3.png', bgImg: '', title: '品牌特惠', tag: '大牌', desc: '大牌好物 · 领券再减', themeColor: '#2F80ED', url: '/goodsList' },
        { image: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_4.png', bgImg: '', title: '会员专享', tag: 'VIP', desc: '会员价购 · 积分翻倍', themeColor: '#7B61FF', url: '/goodsList' }
      ]
    },
    defaultComponentStyle: {
      backgroundColor: 'transparent',
      radius: [12, 12, 12, 12]
    }
  },

  {

    type: 'video',
    defaultRowHeight: '',
    name: '视频',
    group: 'media',
    icon: 'VideoCamera',
    description: '品牌宣传与商品视频播放',
    defaultOptions: {
      videoUrl: '',
      height: 450,
      coverUrl: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/video/video_cover.png',
      url: '',
      autoPlay: false,
      loop: false,
      controls: true,
      height: 450
    },

    defaultComponentStyle: {

      radius: [12, 12, 12, 12]

    }

  },



  // 4. 商品 (8个)

  {

    type: 'goodsList',
    defaultRowHeight: '',

    name: '商品列表',

    group: 'commerce',

    icon: 'Goods',

    description: '基础网格商品流，支持手动选品与分类加载',

    defaultOptions: {

      dataSource: 'manual', // 'manual' | 'category'

      categoryId: '',
      showTitleBar: false,
      title: '',
      subtitle: '',
      showMoreLink: true,
      moreText: '查看更多',
      moreUrl: '/goodsList',
      loadMode: 'none',
      maxPages: 3,
      showSales: false,
      showComment: false,
      showGoodRate: false,
      showStore: false,

      goodsCount: 12,

      goods: [],

      columns: 6,

      showTitle: true,

      showPrice: true,

      showOriginalPrice: true,

      showCartBtn: true,

      showTags: true

    },

    defaultComponentStyle: {

      backgroundColor: 'transparent'

    }

  },

  {

    type: 'gridFloor',
    defaultRowHeight: '',

    name: '宫格楼层',

    group: 'commerce',

    icon: 'Grid',

    description: '百货大楼层：1F标题 + 左侧立体海报 + 右侧商品网格',

    defaultOptions: {

      showFloorTitle: true,

      floorNum: '1F',

      title: '潮流数码',

      subtitle: 'DIGITAL & TECH',

      subCategories: ['旗舰手机', '轻薄笔电', '降噪耳机', '智能穿戴', '数码配件'],

      moreUrl: '/goods',

      showPoster: true,

      posterImg: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/banner-floor/floor_banner_1.png',

      posterTitle: '数码潮电 酷玩季',

      posterSub: '领券最高立减 600 元',

      posterUrl: '/goods',

      posterTags: ['爆款低至5折', '新品首发', '分期免息'],

      columns: 4,

      goodsCount: 8,

      goods: []

    },

    defaultComponentStyle: {

      backgroundColor: '#ffffff',

      radius: [12, 12, 12, 12],

      padding: [20, 20, 20, 20]

    }

  },

  {

    type: 'goodsGrid',
    defaultRowHeight: '',
    name: '商品宫格',
    group: 'commerce',
    icon: 'Menu',
    description: '严谨商品矩阵：带网格分割线商品单元格',
    defaultOptions: {
      title: '爆款热卖榜',
      subtitle: '近30天爆卖好物精选',
      showBorder: true,
      showMoreLink: true,
      moreText: '查看全部',
      columns: 5,
      goods: []
    },

    defaultComponentStyle: {

      backgroundColor: '#ffffff',

      radius: [12, 12, 12, 12],

      padding: [16, 16, 16, 16]

    }

  },

  {
    type: 'goodsCard',
    defaultRowHeight: '',
    name: '商品卡片',
    group: 'commerce',
    icon: 'Postcard',
    description: '横向商品小卡片网格，支持自选商品位、展示字段开关与自动列数',
    defaultOptions: {
      type: 'goodsCard',
      columns: 0,
      imageRadius: 10,
      gap: 12,
      showFields: {
        price: true,
        originalPrice: false,
        sales: false,
        comment: false,
        goodRate: false,
        store: false,
        tag: true,
        promotion: true,
        cart: false
      },
      items: [
        { key: 'gc_init_1', skuId: '', goodsId: '', goodsName: '', thumbnail: '', price: '', originalPrice: '', title: '', priceText: '', tag: '', url: '' },
        { key: 'gc_init_2', skuId: '', goodsId: '', goodsName: '', thumbnail: '', price: '', originalPrice: '', title: '', priceText: '', tag: '', url: '' },
        { key: 'gc_init_3', skuId: '', goodsId: '', goodsName: '', thumbnail: '', price: '', originalPrice: '', title: '', priceText: '', tag: '', url: '' },
        { key: 'gc_init_4', skuId: '', goodsId: '', goodsName: '', thumbnail: '', price: '', originalPrice: '', title: '', priceText: '', tag: '', url: '' }
      ]
    },
    defaultComponentStyle: {
      backgroundColor: 'transparent',
      radius: [0, 0, 0, 0],
      padding: [0, 0, 0, 0]
    }
  },

  {

    type: 'bannerFloor',
    defaultRowHeight: '',

    name: '横幅楼层',

    group: 'commerce',

    icon: 'Reading',

    description: '左侧海报横幅 + 右侧商品网格',

    defaultOptions: {
      title: '大牌热销榜',
      subtitle: '经典楼层 · 专享特惠',
      bannerImg: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/banner-floor/floor_banner_1.png',
      bannerUrl: '/goodsList?category=1',
      goodsCount: 6,
      columns: 3,
      goods: []
    },

    defaultComponentStyle: {

      backgroundColor: '#ffffff',

      radius: [12, 12, 12, 12],

      padding: [16, 16, 16, 16]

    }

  },

  {

    type: 'goodsBar',
    defaultRowHeight: '',

    name: '商品条',

    group: 'commerce',

    icon: 'DArrowRight',

    description: '单行横向横滑商品条',

    defaultOptions: {
      title: '限时好物推荐',
      subtitle: '每日人气尖货爆款直降',
      columns: 6,
      goods: []
    },

    defaultComponentStyle: {

      backgroundColor: '#ffffff',

      radius: [12, 12, 12, 12],

      padding: [16, 16, 16, 16]

    }

  },

  {type: 'channelFloor',
    defaultRowHeight: '',

    name: '频道楼层',

    group: 'commerce',

    icon: 'CollectionTag',

    description: '场景频道：主视觉 + 活动入口 + 精选商品组合',

    defaultOptions: {
      showTitle: true,
      title: '场景频道',
      subtitle: '主视觉 + 商品组合楼层',
      heroImage: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/banner-floor/floor_banner_1.png',
      heroTitle: '品质生活馆',
      heroSubtitle: '精选场景好物，一站购齐',
      heroButtonText: '进入频道',
      heroHref: '/goods',
      heroStyle: 'gradient',
      promos: [
        { title: '大牌补贴', desc: '领券最高减100', tag: '限时', url: '/goods' },
        { title: '新品驾到', desc: '官方正品首发', tag: '新品', url: '/goods' }
      ],
      goodsCount: 6,
      goods: []
    },

    defaultComponentStyle: {
      backgroundColor: '#ffffff',
      radius: [12, 12, 12, 12],
      padding: [20, 20, 20, 20]
    }
  },

  {
    type: 'recommendFeed',
    defaultRowHeight: '',
    name: '推荐商品',
    group: 'commerce',
    icon: 'Star',
    description: '猜你喜欢：精选大卡+瀑布网格推荐流',
    defaultOptions: {
      title: '猜你喜欢',
      subtitle: '真实推荐商品流',
      layoutStyle: 'featured',
      pageSize: 8,
      maxPages: 3,
      backgroundColor: '#f8fafc',
      imageRadius: 10,
      gap: 12,
      goods: []
    },
    defaultComponentStyle: {
      backgroundColor: '#f8fafc',
      radius: [12, 12, 12, 12],
      padding: [24, 20, 24, 20]
    }
  },

  // 5. 营销 (2个)
  {
    type: 'userBenefits',
    defaultRowHeight: 420,
    name: '用户权益',
    group: 'marketing',
    icon: 'User',
    description: '展示会员信息、登录/注册/退出、可排序权益入口、服务入口与底部扩展卡片',
    defaultOptions: {
      badgeText: '请登录',
      welcomeText: '欢迎来到商城',
      subtitle: '登录后查看专属权益',
      avatar: '',
      loginText: '登录',
      registerText: '注册',
      logoutText: '退出登录',
      loginUrl: '/login',
      registerUrl: '/signUp',
      loginBtnColor: '#ffffff',
      loginBtnBgColor: '#409EFF',
      loginBtnFontSize: 12,
      registerBtnColor: '#409EFF',
      registerBtnBgColor: '#ffffff',
      registerBtnFontSize: 12,
      metrics: [
        { key: 'cart', enabled: true, label: '购物车', url: '/cart', bgColor: '#f8fafc', borderColor: '#eef2f7' },
        { key: 'coupon', enabled: true, label: '优惠券', url: '/home/Coupons', bgColor: '#f8fafc', borderColor: '#eef2f7' },
        { key: 'order', enabled: true, label: '订单', url: '/home/MyOrder', bgColor: '#f8fafc', borderColor: '#eef2f7' }
      ],
      services: [
        { name: '收藏', url: '/home/Favorites', icon: 'Star' },
        { name: '足迹', url: '/home/MyTracks', icon: 'Clock' },
        { name: '领券', url: '/coupon', icon: 'Present' },
        { name: '帮助', url: '/article', icon: 'Service' }
      ],
      extCard: {
        enabled: true,
        image: '',
        title: '品牌团',
        subtitle: '精选品牌权益专区',
        badge: 'HOT',
        moreText: '查看全部',
        bgColor: '#fff7ed',
        url: ''
      }
    },
    defaultComponentStyle: {
      widthRatio: '16.67%',
      margin: [0, 0, 0, 0],
      padding: [0, 0, 0, 0],
      radius: [8, 8, 8, 8],
      backgroundColor: '#ffffff'
    }
  },
  {
    type: 'couponList',
    defaultRowHeight: '',

    name: '优惠券',

    group: 'marketing',

    icon: 'Ticket',

    description: '大促优惠券领取卡片列表',

    defaultOptions: {
      columns: 4,
      couponIds: ['1', '2', '3', '4'],
      skin: 'red', // 'red' | 'dark' | 'gradient'
      showLimitText: true,
      coupons: [
        { id: '1', price: 20, consumeThreshold: 199, title: '全品类通用券', limitText: '全场通用 无门槛限制' },
        { id: '2', price: 50, consumeThreshold: 399, title: '数码家电专享券', limitText: '数码/手机/家电可用' },
        { id: '3', price: 100, consumeThreshold: 699, title: '大牌美妆特惠券', limitText: '美妆奢护专区可用' },
        { id: '4', price: 10, consumeThreshold: 99, title: '新客首单立减券', limitText: '首次下单专享福利' }
      ]
    },

    defaultComponentStyle: {

      backgroundColor: 'transparent',

      padding: [8, 0, 8, 0]

    }

  },



  // 6. 内容 (3个)

  {

    type: 'titleBar',
    defaultRowHeight: '',

    name: '标题栏',

    group: 'content',

    icon: 'Edit',

    description: '楼层独立大标题与查看更多入口',

    defaultOptions: {

      mainTitle: '楼层标题',

      subtitle: '副标题说明文字',

      align: 'left', // 'left' | 'center'

      showMore: true,

      moreText: '查看更多 >',

      moreUrl: '/'

    },

    defaultComponentStyle: {
      widthRatio: '100%',
      backgroundColor: 'transparent',
      padding: [16, 8, 12, 8]
    }

  },

  {type: 'articleContent',
    defaultRowHeight: '',
    name: '文章内容',
    group: 'content',
    icon: 'Document',
    description: '富文本文章排版：品牌故事、专栏、购物评测与图文',
    defaultOptions: {
      showTitle: true,
      title: '品牌故事 · 匠心传承',
      subtitle: '关于我们的品牌理念与品质坚持',
      showMeta: true,
      tag: '品牌专栏',
      author: '官方商城运营部',
      date: '2026-10-28',
      fontSize: 15,
      textAlign: 'left',
      content: `<h3>关于我们 · 甄选美好生活</h3>
<p>我们始终坚信，一件好的产品不仅能改善日常生活的品质，更传递着对美好生活的执着追求。自创立以来，我们严选全球顶尖供应链，深耕每一道生产工艺与质检环节，力求将兼具美学价值与极致实用性的商品送达每一位用户手中。</p>
<blockquote>品质是我们的信仰，体验是我们的底线。从选材到交付，每一步都经得起时光检验。</blockquote>
<h4>四大核心服务保障</h4>
<ul>
  <li><strong>100% 官方正品</strong>：源头品牌直采，全链路防伪溯源，假一赔十保障。</li>
  <li><strong>极速顺丰冷链</strong>：全国多仓联动发货，核心城市支持当日达/次日达。</li>
  <li><strong>7天无理由退换</strong>：专业客服团队 7×24 小时贴心守护，售后无忧。</li>
  <li><strong>会员专享权益</strong>：尊享积分抵现、生日特权礼及专属品鉴沙龙。</li>
</ul>
<p>感谢一路相伴的每一位朋友，未来我们将持续探索更多优质生活场景，与您共同见证品质生活的美好绽放。</p>`
    },
    defaultComponentStyle: {
      widthRatio: '100%',
      backgroundColor: '#ffffff',
      radius: [12, 12, 12, 12],
      padding: [24, 28, 24, 28]
    }
  },

  {
    type: 'noticeBar',
    defaultRowHeight: '',

    name: '公告快讯',

    group: 'content',

    icon: 'Bell',

    description: '跑马灯/垂直翻滚公告快讯条',

    defaultOptions: {
      title: '公告快讯',
      showMore: true,
      moreText: '更多',
      moreUrl: '/article',
      items: [
        { tag: '最新', title: '商城秋季大促重磅开启，全场满300立减50元！', time: '10-28', url: '/article' },
        { tag: '活动', title: '会员专享积分商城全新上线，精选好礼0元兑换', time: '10-27', url: '/article' },
        { tag: '通知', title: '关于商城系统例行优化维护及物流发货保障通知', time: '10-26', url: '/article' },
        { tag: '热议', title: '品质生活馆场景专区火热来袭，领券最高减100', time: '10-25', url: '/article' }
      ]
    },

    defaultComponentStyle: {
      widthRatio: '100%',
      backgroundColor: '#ffffff',
      radius: [8, 8, 8, 8],
      padding: [0, 16, 0, 16]
    }
  }
];

/**
 * 行高自适应组件：行高仅作为最小高度（min-height），内容超出时行随内容撑开，避免溢出压住下一行。
 * 仅轮播图、商品分类、用户权益需要按固定行高铺满（同行等高的首屏三件套），不在此列表中。
 */
export const AUTO_HEIGHT_COMPONENT_TYPES = [
  'topBar', 'searchHeader', 'footerNav', 'topNav', 'categoryNav', 'channelGrid',
  'brandWall', 'hotZone', 'freeLayout', 'promoGroup', 'video',
  'goodsList', 'gridFloor', 'goodsGrid', 'goodsCard', 'bannerFloor', 'goodsBar', 'channelFloor', 'recommendFeed',
  'couponList', 'titleBar', 'articleContent', 'noticeBar'
];

/**
 * 各组件旧版默认行高（px）。旧默认值为固定高度，加载已保存页面时若行高等于旧默认值则清空为自适应。
 */
export const LEGACY_DEFAULT_ROW_HEIGHTS = {
  topBar: [40], searchHeader: [120], footerNav: [450], categoryNav: [48], hotZone: [750],
  freeLayout: [450], promoGroup: [220], video: [450], titleBar: [48], noticeBar: [40], goodsCard: [360]
};

export const DEFAULT_ROW_STYLE = {
  width: 1920,
  height: '',
  gap: 0,
  margin: [0, 0, 0, 0],
  padding: [0, 0, 0, 0],
  radius: [0, 0, 0, 0]
};



/**

 * 生成新行

 */

/** 通栏组件类型：页头、导航、页脚默认铺满 1920，其余主体组件默认 1400 版心（与魔方建站一致） */
export const FULL_WIDTH_COMPONENT_TYPES = ['topBar', 'searchHeader', 'footerNav', 'topNav', 'categoryNav'];

/** 主体行默认版心宽度（px） */
export const CONTENT_ROW_WIDTH = 1400;

/**
 * 按组件类型获取新建行的默认宽度
 * @param {string} type 组件类型
 * @returns {number} 行宽度（px），1920 表示通栏
 */
export function getDefaultRowWidth(type) {
  return FULL_WIDTH_COMPONENT_TYPES.includes(type) ? DEFAULT_ROW_STYLE.width : CONTENT_ROW_WIDTH;
}

export function createRow(component = null) {
  const rowId = `row_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const components = [];
  let rowHeight = '';
  // 空白行默认使用主体版心宽度；放入通栏组件时再调整
  let rowWidth = CONTENT_ROW_WIDTH;

  if (component) {
    if (component.type && !component.componentStyle) {
      // 传入的是组件定义 def
      components.push(createComponent(component));
      rowWidth = getDefaultRowWidth(component.type);
      if (component.defaultRowHeight !== undefined && component.defaultRowHeight !== null) {
        rowHeight = component.defaultRowHeight;
      }
    } else {
      // 传入的是已有组件实例
      components.push(component);
      rowWidth = getDefaultRowWidth(component.type);
      const def = COMPONENT_DEFINITIONS.find(d => d.type === component.type);
      if (def?.defaultRowHeight !== undefined && def?.defaultRowHeight !== null) {
        rowHeight = def.defaultRowHeight;
      }
    }
  }

  return {
    id: rowId,
    rowStyle: { ...DEFAULT_ROW_STYLE, width: rowWidth, height: rowHeight },
    components
  };
}



/**

 * 生成新组件实例

 */

export function createComponent(def) {

  const cmpId = `cmp_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  const style = JSON.parse(JSON.stringify(def.defaultComponentStyle || {}));

  if (!style.margin) style.margin = [0, 0, 0, 0];

  if (!style.padding) style.padding = [0, 0, 0, 0];

  if (!style.radius) style.radius = [0, 0, 0, 0];

  if (!style.widthRatio) style.widthRatio = '100%';

  if (!style.backgroundColor && style.backgroundColor !== 'transparent') style.backgroundColor = '#ffffff';

  if (!style.backgroundImage) style.backgroundImage = '';

  return {

    id: cmpId,

    type: def.type,

    name: def.name,

    icon: def.icon,

    componentStyle: style,

    options: JSON.parse(JSON.stringify(def.defaultOptions || {}))

  };

}

