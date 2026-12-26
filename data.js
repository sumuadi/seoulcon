/* ============================================================
   제품 상세 내용
   tag/line/lead: 소개, figs: 큰 숫자, clinical: 임상 결과(토너·크림)
   feats: [제목, 설명, 함량 표시(선택)]
   중국어 세럼은 국문·영문·일문을 참고해 번역한 문구
   ============================================================ */
const PHOTOS = { toner: 3, serum: 3, cream: 4 }; // images/제품-번호.jpg 장수

/* 구매 링크: 따옴표 안에 주소를 넣으면 그 제품 화면에 버튼이 나온다. 비어 있으면 숨김 */
const SHOP = {
  ko: { label: '네이버에서 구매하기',
    toner: 'https://smartstore.naver.com/sumuadi/products/12067499909',
    serum: 'https://smartstore.naver.com/sumuadi/products/13676560230',
    cream: 'https://smartstore.naver.com/sumuadi/products/12067408919' },
  en: { label: 'Buy on Amazon US',
    toner: 'https://www.amazon.com/dp/B0GF24Q2LY',
    serum: 'https://www.amazon.com/dp/B0HLSBCR2J',
    cream: 'https://www.amazon.com/dp/B0GF96V5L1' },
  ja: { label: 'Qoo10で購入する',
    toner: 'https://www.qoo10.jp/g/1187654580/',
    serum: 'https://www.qoo10.jp/g/1211968720/',
    cream: 'https://www.qoo10.jp/g/1187654849/' }
};

const DATA = {
  ko: {
    badges: [['0.00', '민감성 피부\n저자극 테스트'], ['無', '무향료\n무색소'], ['2in1', '미백·주름개선\n이중기능성'], ['20', '20가지\n주의성분\n무첨가']],
    toner: {
      name: '그린캐비어 모이스쳐 락인 앰플 토너', size: '300ml',
      tag: '#안티칙칙 1단계 - 바다포도를 활용한 속보습 강화', line: '그린캐비어 모이스쳐 락인 라인',
      lead: '칙칙함 개선을 위해 각질비후·세포회전·멜라닌대사에 영향을 주는 수분순환 장애 개선 선행',
      clinical: '임상으로 확인된 수분·진정 개선 효과',
      figs: [['143%', '겉보습 개선'], ['19.9%', '속보습 개선'], ['67.5%', '진정 효과']],
      feats: [
        ['바다포도 추출물 기반의 해양 보습 포뮬라', '천연 다당류·미네랄·후코이단이 풍부한 바다포도 추출물을 함유하여 피부의 수분 장벽을 강화', '바다포도 유래 성분 100,000ppm↑'],
        ['나이아신아마이드·히알루론산·판테놀의 균형 있는 보습·진정 케어', '보습은 물론, 진정·톤 개선·탄력 케어에 도움을 주는 성분을 균형 있게 배합한 데일리 기초의 정석'],
        ['끈적임 없이 빠르게 흡수되는 고밀도 앰플 제형', '앰플처럼 밀도 있는 보습감을 제공하면서도 끈적임 없이 빠르게 흡수되는 특별한 사용감'],
        ['민감 피부를 위한 순한 저자극 토너', '자극지수 0.00 저자극 인증 + 무색소·무향료 안심 포뮬라'],
        ['미백·주름개선 이중 기능성 인증', '미백·주름개선 기능성으로 토너 단계에서부터 시작하는 탄력·광채 케어']]
    },
    serum: {
      name: '마린-테카 B5 리커버리 세럼', size: '30ml',
      tag: '#안티칙칙 2단계 - 15% 고함량 덱스판테놀의 피부장벽 집중 케어', line: '고함량 덱스판테놀 B5 세럼',
      lead: '반복 자극으로 약해진 피부장벽과 수분손실을 집중 케어해 칙칙함 개선을 본격화',
      figs: [['15%', '덱스판테놀'], ['55%', '바다포도\n유래 성분'], ['0.00', '자극지수']],
      feats: [
        ['15% 고함량 덱스판테놀의 강력한 장벽 개선 효과', '함량 5% 이하의 평범한 판테놀 세럼이 아닌 15% 이상의 고함량 처방으로 탁월한 장벽 개선 효과', '덱스판테놀 153,000ppm↑'],
        ['해양 유래 성분으로 완성한 고밀도 수분 베이스', '55% 이상 함유된 바다포도 유래 성분과 감태+다시마 추출물이 만드는 완벽한 수분 바탕', '바다포도 유래 성분 550,000ppm↑'],
        ['TECA가 만드는 진정 시너지', '4종 병풀 유래 성분이 자극 받은 피부를 빠르고 편안하게 진정'],
        ['고함량 판테놀임에도 끈적이지 않는 산뜻한 사용감', '함량이 높아질수록 끈적이는 판테놀의 단점을 완벽히 잡아낸 독보적인 사용감'],
        ['세·콜·지의 확실한 장벽 케어 서포트', '장벽 지질 성분인 세라마이드·콜레스테롤·지방산이 함유되어 장벽 강화 효과를 증대'],
        ['민감 피부를 위한 순한 저자극 세럼', '자극지수 0.00 저자극 인증 + 무색소·무향료 안심 포뮬라'],
        ['미백·주름개선 이중 기능성 인증', '나이아신아마이드, 아데노신 조합의 미백·주름개선 기능성 인증 세럼']]
    },
    cream: {
      name: '그린캐비어 모이스쳐 락인 크림', size: '100ml',
      tag: '#안티칙칙 1단계 - 바다포도를 활용한 속보습 강화', line: '그린캐비어 모이스쳐 락인 라인',
      lead: '칙칙함 개선을 위해 각질비후·세포회전·멜라닌대사에 영향을 주는 수분순환 장애 개선 선행',
      clinical: '임상으로 확인된 수분·진정 개선 효과',
      figs: [['156%', '겉보습 개선'], ['15%', '속보습 개선'], ['75.2%', '진정 효과']],
      feats: [
        ['촉촉하고 실키하게 감싸주는 ‘보습 성벽’ 크림', '수분을 빠르게 채우고 실키한 보습막으로 단단히 잠그는 모이스쳐 락인 포뮬라', '바다포도 유래 성분 100,000ppm↑'],
        ['판테놀·베타인·감초/달맞이꽃 추출물의 진정·보습 복합 처방', '일상의 자극으로 지친 피부를 부드럽게 진정시키고 영양을 공급하는 성분 구성'],
        ['실크처럼 얇고 탄탄한 보습막의 화잘먹 텍스처', '부드럽게 퍼지면서도 피부에 얇고 실키한 보습막을 남겨 메이크업이 ‘착’ 붙는 화잘먹 크림'],
        ['민감 피부를 위한 순한 저자극 크림', '자극지수 0.00 저자극 인증 + 무색소·무향료 안심 포뮬라'],
        ['미백·주름개선 이중 기능성 인증', '나이아신아마이드, 아데노신, 비타민C 조합의 미백·주름개선 기능성 인증 크림']]
    }
  },
  en: {
    badges: [['0.00', 'Sensitive skin tested'], ['NO', 'Fragrance or colorant'], ['2in1', 'Brightening\n& anti-\nwrinkle'], ['20', 'Non-added formula']],
    toner: {
      name: 'Green Caviar Moisture Lock In Ampoule Toner', size: '300 ml',
      tag: '#Anti-Dullness Step 1 — Deep Hydration Enhancement with Green Caviar', line: 'Green Caviar Moisture Lock-In Line',
      lead: 'To visibly improve dullness, it is essential to first correct moisture-circulation dysfunction, which affects keratin buildup, cell turnover, and melanin metabolism.',
      clinical: 'Clinically proven hydration & soothing improvement',
      figs: [['143%', 'Surface hydration'], ['19.9%', 'Deep hydration'], ['67.5%', 'Soothing effect']],
      badge4: ['300ml', 'Jumbo size'],
      feats: [
        ['Marine botanical complex for strong moisture barrier', 'Formulated with sea grape extract rich in natural polysaccharides, minerals, and fucoidan to reinforce the skin’s moisture barrier.', '100,000 ppm+ green caviar-derived ingredients'],
        ['Balanced hydration & soothing care with Niacinamide, Hyaluronic Acid, and Panthenol', 'A balanced daily formula combining ingredients that support hydration, soothing, tone improvement, and elasticity.'],
        ['Dense ampoule-like texture that absorbs effortlessly', 'Provides a dense, ampoule-like moisture feel while absorbing quickly without stickiness.'],
        ['Gentle, irritation-free toner for sensitive skin', 'Certified irritation index 0.00 with a clean formula free of artificial fragrance and colorants.'],
        ['Dual functional certification for brightening & wrinkle care', 'Provides brightening and wrinkle-improvement benefits from the toner step, supporting firmer and more radiant skin.']]
    },
    serum: {
      name: 'Marine-Teca B5 Recovery Serum', size: '30 ml',
      tag: '#Anti-Dullness Step 2 — Intensive Barrier Care with 15% Dexpanthenol', line: 'Dexpanthenol B5 15% Serum',
      lead: 'Intensively cares for a weakened skin barrier and moisture loss caused by repeated irritation, taking anti-dullness care to the next level.',
      figs: [['15%', 'Dexpanthenol'], ['55%', 'Green caviar-derived'], ['0.00', 'Irritation index']],
      feats: [
        ['Powerful Barrier Care with 15% Dexpanthenol', 'A high-strength 15% dexpanthenol formula for intensive skin barrier care.', '153,000 ppm+ D-panthenol'],
        ['Deep Hydration Base with Marine-Derived Ingredients', 'Over 55% Green Caviar-derived ingredients with Ecklonia Cava and Kelp extracts provide deep hydration.', '550,000 ppm+ green caviar-derived ingredients'],
        ['Soothing Synergy Powered by TECA', 'Four Centella-derived ingredients work together to quickly comfort and soothe irritated skin.'],
        ['Fresh, Non-Sticky High-Panthenol Texture', 'Delivers rich barrier care with a fresh, lightweight, non-sticky finish.'],
        ['Ceramide–Cholesterol–Fatty Acid Barrier Support', 'Features ceramide, cholesterol, and fatty acids—key skin barrier lipids—to reinforce and support the moisture barrier.'],
        ['Gentle, Low-Irritation Serum for Sensitive Skin', 'Certified with an irritation index of 0.00 and formulated without artificial fragrance or colorants.'],
        ['Dual-Functional Formula for Brightening & Wrinkle Improvement', 'A certified dual-functional serum featuring niacinamide and adenosine for brightening and wrinkle-care benefits.']]
    },
    cream: {
      name: 'Green Caviar Moisture Lock In Cream', size: '100 ml',
      tag: '#Anti-Dullness Step 1 — Deep Hydration Enhancement with Green Caviar', line: 'Green Caviar Moisture Lock-In Line',
      lead: 'To visibly improve dullness, it is essential to first correct moisture-circulation dysfunction, which affects keratin buildup, cell turnover, and melanin metabolism.',
      clinical: 'Clinically proven hydration & soothing improvement',
      figs: [['156%', 'Surface hydration'], ['15%', 'Deep hydration'], ['75.2%', 'Soothing effect']],
      badge4: ['100ml', 'Big size'],
      feats: [
        ['Moisture-Fortifying Cream with a Silky, Cushiony Finish', 'Quickly replenishes hydration and creates a soft yet resilient moisture barrier that locks it in.', '100,000 ppm+ green caviar-derived ingredients'],
        ['Soothing & Hydrating Complex with Panthenol, Betaine, Licorice & Evening Primrose', 'Helps calm daily irritation while providing comforting hydration and nourishment to sensitive skin.'],
        ['Silky-Light yet Firm Moisture Film for Makeup-Adhering Texture', 'Melts smoothly onto the skin, forming a thin yet lasting moisture veil that enhances makeup adherence.'],
        ['Gentle, Low-Irritation Cream for Sensitive Skin', 'Certified zero-irritation index (0.00) with a fragrance-free, colorant-free formula for complete peace of mind.'],
        ['Dual-Functional Formula for Brightening & Wrinkle Improvement', 'Contains niacinamide, adenosine, and vitamin C derivatives for certified brightening and wrinkle-care benefits.']]
    }
  },
  zh: {
    badges: [['0.00', '敏感肌\n低刺激测试'], ['無', '无香料\n无色素'], ['2in1', '美白·抗皱\n双重功效'], ['20', '20种需注意\n成分无添加']],
    toner: {
      name: '海葡萄锁水保湿安瓶爽肤水', size: '300ml',
      tag: '#抗暗沉1阶段 - 以海葡萄为核心\u200b强化深层保湿力', line: '海葡萄锁水保湿系列',
      lead: '为改善肌肤暗沉，优先针对影响角质增厚、细胞更新周期及黑色素代谢的水分循环障碍进行改善',
      clinical: '经临床验证的保湿与舒缓改善效果',
      figs: [['143%', '表层保湿\n提升'], ['19.9%', '深层保湿\n提升'], ['67.5%', '舒缓效果\n提升']],
      feats: [
        ['基于海葡萄提取物的海洋保湿配方', '富含天然多糖、矿物质及褐藻糖胶的海葡萄提取物，有助于强化肌肤水分屏障', '海葡萄来源成分 100,000ppm↑'],
        ['烟酰胺、透明质酸、泛醇的平衡保湿与舒缓护理', '科学配比兼顾保湿、舒缓、肤色改善与弹力修护，是日常基础护理的理想组合'],
        ['高密度安瓶质地，清爽快速吸收', '兼具安瓶级浓密保湿感，同时实现不黏腻、迅速吸收的独特使用体验'],
        ['专为敏感肌打造的温和低刺激爽肤水', '刺激指数0.00低刺激认证，无色素、无香料的安心配方'],
        ['美白·抗皱双重功效认证', '美白与抗皱双重功能性，从爽肤水阶段开始的弹力与光泽护理']]
    },
    serum: {
      name: '海洋TECA B5修护精华液', size: '30ml',
      tag: '#抗暗沉2阶段 - 15%高含量右泛醇，\u200b集中护理肌肤屏障', line: '高含量右泛醇 B5 精华',
      lead: '集中护理因反复刺激而变弱的肌肤屏障与水分流失，让暗沉护理更进一步',
      figs: [['15%', '右泛醇'], ['55%', '海葡萄\n来源成分'], ['0.00', '刺激指数']],
      feats: [
        ['15%高含量右泛醇，强效护理肌肤屏障', '不同于含量5%以下的普通泛醇精华，以15%以上的高含量配方集中护理肌肤屏障', '右泛醇 153,000ppm↑'],
        ['海洋来源成分打造的高密度水润基底', '55%以上的海葡萄来源成分，搭配腔昆布与海带提取物，为肌肤打下水润基底', '海葡萄来源成分 550,000ppm↑'],
        ['TECA带来的协同舒缓', '4种积雪草来源成分，快速温和地舒缓受刺激的肌肤'],
        ['高含量泛醇，依然清爽不黏腻', '克服泛醇含量越高越黏腻的缺点，带来独特的清爽使用感'],
        ['神经酰胺·胆固醇·脂肪酸\n稳固支持屏障护理', '蕴含构成肌肤屏障的脂质成分神经酰胺、胆固醇与脂肪酸，帮助强化肌肤屏障'],
        ['专为敏感肌打造的温和低刺激精华', '刺激指数0.00低刺激认证，无色素、无香料的安心配方'],
        ['美白·抗皱双重功效认证', '烟酰胺与腺苷协同配方，美白·抗皱双重功效认证精华']]
    },
    cream: {
      name: '海葡萄锁水保湿面霜', size: '100ml',
      tag: '#抗暗沉1阶段 - 以海葡萄为核心\u200b强化深层保湿力', line: '海葡萄锁水保湿系列',
      lead: '为改善肌肤暗沉，优先改善影响角质增厚、细胞更新周期及黑色素代谢的水分循环障碍',
      clinical: '经临床验证的保湿与舒缓改善效果',
      figs: [['156%', '表层保湿\n改善'], ['15%', '深层保湿\n改善'], ['75.2%', '舒缓效果\n改善']],
      feats: [
        ['丝滑润泽，构筑肌肤保湿屏障', '迅速为肌肤注入水分，以丝滑保湿膜层层锁住水润，打造长效锁水配方', '海葡萄来源成分 100,000ppm↑'],
        ['泛醇·甜菜碱·甘草/月见草提取物舒缓保湿复合配方', '甄选多重舒缓保湿成分，温和安抚因日常外界刺激而疲惫的肌肤，同时补充营养，帮助肌肤保持水润舒适状态'],
        ['如丝般轻薄紧密的保湿膜，打造“妆容服帖”质地', '轻盈易推开，在肌肤表面形成细腻保湿膜，帮助后续妆容更加贴肤自然'],
        ['专为敏感肌打造的温和低刺激面霜', '通过低刺激认证（刺激指数0.00），采用无色素、无香精的安心配方'],
        ['美白·抗皱双重功效认证', '烟酰胺、腺苷与维生素C协同配方，美白·抗皱双重功效认证面霜']]
    }
  },
  ja: {
    badges: [['0.00', '敏感肌\n低刺激テスト'], ['無', '無香料\n無着色'], ['2in1', '美白・シワ\n改善'], ['20', '20種の\n注意成分\n無添加']],
    toner: {
      name: 'グリーンキャビア モイスチャーロックイン アンプルトナー', size: '300ml',
      tag: '#アンチくすみステップ① - 海ぶどう由来の\u200bインナー\u200bモイスチャーケア', line: 'グリーンキャビア モイスチャーロックイン ライン',
      lead: '肌のくすみ改善のために角質肥厚・ターンオーバー・メラニン代謝に影響を与える水分循環障害に先行アプローチ。',
      clinical: '臨床試験で確認された保湿・鎮静効果',
      figs: [['143%', '表面\n保湿改善'], ['19.9%', 'インナー\n保湿改善'], ['67.5%', '鎮静効果']],
      feats: [
        ['海ぶどうエキスベースの海洋保湿フォーミュラ', '天然多糖類・ミネラル・フコイダンを豊富に含む海ぶどうエキスが、肌の水分バリアをサポート。', '海ぶどう由来成分 100,000ppm↑'],
        ['ナイアシンアミド・ヒアルロン酸・パンテノール配合', '保湿・鎮静・トーンケア・ハリケアをバランスよく叶えるデイリートナー。'],
        ['ベタつかず素早く浸透する高密度アンプルテクスチャー', 'アンプルのような濃密なうるおい感を与えながら、軽やかになじみます。'],
        ['敏感肌のための低刺激設計', '刺激指数0.00認証。無香料・無着色の安心フォーミュラ。'],
        ['美白・シワ改善 W機能性', 'トナー段階から始めるハリ・ツヤケア。']]
    },
    serum: {
      name: 'マリンTECA B5 リカバリーセラム', size: '30ml',
      tag: '#アンチくすみステップ② - 15%高配合\u200bデクスパンテノールの\u200b集中バリアケア', line: '高配合デクスパンテノール B5 セラム',
      lead: '繰り返す刺激によって弱った肌のバリアと水分損失を集中的にケアし、くすみケアを本格化',
      figs: [['15%', 'デクス\nパンテノール'], ['55%', '海ぶどう\n由来成分'], ['0.00', '刺激指数']],
      feats: [
        ['15%高配合デクスパンテノールによる強力なバリアケア', '15%以上の高配合処方で、集中的なバリアケアを実現', 'デクスパンテノール 153,000ppm↑'],
        ['海洋由来成分で完成させた高密度うるおいベース', '55%以上配合した海ぶどう由来成分と、カジメ＋コンブエキスがつくる豊かなうるおいベース', '海ぶどう由来成分 550,000ppm↑'],
        ['TECAが生み出す鎮静シナジー', '4種のツボクサ由来成分が、刺激を受けた肌をすばやく穏やかに整える'],
        ['高配合パンテノールでもベタつかない、みずみずしい使用感', '高配合になるほどベタつきやすいパンテノールの弱点を抑えた、独自の軽やかな使用感'],
        ['セラミド・コレステロール・脂肪酸による確かなバリアケアサポート', 'セラミド・コレステロール・脂肪酸で、バリアケアをサポート'],
        ['敏感肌のためのやさしい低刺激セラム', '刺激指数0.00の低刺激テスト済み ＋ 無着色・無香料のシンプル処方'],
        ['美白・シワ改善 W機能性', 'ナイアシンアミド・アデノシン配合。']]
    },
    cream: {
      name: 'グリーンキャビア モイスチャーロックイン クリーム', size: '100ml',
      tag: '#アンチくすみステップ① - 海ぶどう由来の\u200bインナー\u200bモイスチャーケア', line: 'グリーンキャビア モイスチャーロックイン ライン',
      lead: '肌のくすみ改善のために角質肥厚・ターンオーバー・メラニン代謝に影響を与える水分循環障害に先行アプローチ。',
      clinical: '臨床試験で確認された保湿・鎮静効果',
      figs: [['156%', '表面\n保湿改善'], ['15%', 'インナー\n保湿改善'], ['75.2%', '鎮静効果']],
      feats: [
        ['シルキーに包み込む“保湿バリア”クリーム', '水分を素早く補給し、シルキーな保湿膜で閉じ込めるモイスチャーロックイン処方。', '海ぶどう由来成分 100,000ppm↑'],
        ['パンテノール・ベタイン・甘草・月見草エキス配合', '外部刺激でゆらいだ肌をやさしく整えます。'],
        ['メイクノリを高めるシルクラッピングテクスチャー', '薄く密着するシルキーな保湿膜が肌をなめらかに整えます。'],
        ['敏感肌のための低刺激クリーム', '刺激指数0.00認証。無香料・無着色処方。'],
        ['美白・シワ改善 W機能性', 'ナイアシンアミド・アデノシン・ビタミンC配合。']]
    }
  }
};
