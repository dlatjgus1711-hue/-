import type { DeckMode } from '../types/oracle';

export interface IntentClassification {
  mode: DeckMode;
  confidence: 'high' | 'medium' | 'default';
  summary: string;
  matchedHints: string[];
}

interface WeightedKeyword {
  pattern: RegExp;
  label: string;
  weight: number;
}

const FOOD_KEYWORDS: WeightedKeyword[] = [
  {
    pattern:
      /점메추|저메추|아메추|야메추|메추|뭐\s*먹|머\s*먹|모\s*먹|먹을[까지래야]?|먹지|먹자|먹고\s*싶|먹으러|해\s*먹|시켜\s*먹|뭐\s*시킬|배달\s*시킬|만들어\s*먹|메뉴|식사|한\s*끼|끼니|혼밥|집밥|외식|식단|도시락|음식/i,
    label: '메뉴·식사',
    weight: 4,
  },
  {
    pattern:
      /맛집|식당|음식점|밥집|술집|포차|이자카야|호프|뷔페|오마카세|푸드코트|배달|배민|요기요|쿠팡이츠|포장|테이크아웃|요리|레시피|냉장고|냉털|재료|반찬|야식|브런치|디저트|간식|후식|군것질|주전부리|과자|해장|속풀이|안주/i,
    label: '요리·맛집·배달',
    weight: 3,
  },
  {
    pattern:
      /매콤|매운|맵단|얼큰|칼칼|뜨끈|국물|느끼|꾸덕|고소|담백|달달|달콤|상큼|새콤|짭짤|바삭|쫄깃|배고|출출|허기|입맛|땡기|당기|기름진|저칼로리|단백질|비건|채식|건강식/i,
    label: '입맛·컨디션',
    weight: 3,
  },
  {
    pattern:
      /떡볶이|로제|순대|튀김|오뎅|어묵|라멘|라면|라볶이|쫄면|만두|치킨|후라이드|양념치킨|피자|파스타|스파게티|리조또|스테이크|뇨끼|필라프|라자냐|스시|초밥|사시미|마라탕|마라샹궈|마라|훠궈|꿔바로우|양꼬치|딤섬|쌀국수|분짜|반미|팟타이|나시고랭|월남쌈|샤브샤브|김치찌개|된장찌개|부대찌개|순두부|청국장|찌개|전골|제육|불고기|갈비|삼겹살|목살|항정살|소고기|한우|고기|곱창|대창|막창|닭발|닭갈비|닭볶음탕|삼계탕|백숙|찜닭|족발|보쌈|돈까스|돈가스|카츠|규동|가츠동|텐동|사케동|오코노미야끼|타코야끼|야키토리|버거|햄버거|타코|부리또|케밥|토스트|샌드위치|서브웨이|핫도그|샐러드|포케|짜장|자장|짬뽕|탕수육|깐풍기|유린기|칼국수|수제비|우동|소바|메밀|냉면|밀면|막국수|잔치국수|비빔국수|콩국수|국수|카레|커리|국밥|순대국|설렁탕|곰탕|갈비탕|육개장|감자탕|뼈해장국|비빔밥|덮밥|볶음밥|김밥|오니기리|죽|백반|정식|쌈밥|파전|김치전|빈대떡|생선구이|고등어|물회|광어|연어|방어|육회|게장|아구찜|해물찜|조개구이|장어|오리고기|쭈꾸미|낙지|오징어|분식|한식|중식|일식|양식|아시안|멕시칸|이탈리안|해산물|밥/i,
    label: '음식 종류',
    weight: 3,
  },
  {
    pattern:
      /크로플|와플|티라미수|케이크|마카롱|쿠키|브라우니|스콘|휘낭시에|까눌레|도넛|크루아상|소금빵|베이글|바게트|베이커리|빵|빙수|팥빙수|아이스크림|젤라또|요거트|아사이볼|과일|딸기|망고|탕후루|붕어빵|호떡|팬케이크|오믈렛|수프|스프/i,
    label: '디저트·베이커리',
    weight: 3,
  },
  {
    pattern:
      /커피|아아|뜨아|라떼|아메리카노|카푸치노|에스프레소|콜드브루|스무디|에이드|주스|밀크티|버블티|말차|녹차|홍차|음료|탄산|콜라|사이다|맥주|생맥|치맥|피맥|소주|소맥|막걸리|와인|하이볼|칵테일|위스키|사케|술|혼술|한\s*잔/i,
    label: '음료·주류',
    weight: 3,
  },
  {
    pattern: /카페|coffee|cafe|food|menu|lunch|dinner|breakfast|dessert|eat|pizza|chicken|pasta|ramen|sushi/i,
    label: '카페·미식',
    weight: 2,
  },
  {
    pattern: /아침|점심|저녁|아점|점저/i,
    label: '식사 시간대',
    weight: 1,
  },
];

const LIFE_KEYWORDS: WeightedKeyword[] = [
  {
    pattern:
      /만날[까지지]?|만나[야서자고]?|약속|모임|동창회|회식|소개팅|미팅|데이트|썸|고백|연애|이별|헤어질|헤어지|재회|연락|답장|선톡|카톡|문자|전화|사과|화해|용서|축의금|결혼식|돌잔치|생일|파티|번개|참석|불참|취소|거절|초대|집들이/i,
    label: '만남·약속·관계',
    weight: 4,
  },
  {
    pattern:
      /나갈[까지지]?|나가[야자]?|외출|집콕|방콕|집에\s*있|집에서|쉴[까지지]?|쉬[어야자]?|휴식|힐링|코스|일정|플랜|놀거리|할거리|휴가|연차|월차|반차|놀[까지지자]|놀러|뭐\s*하[지까자]|뭐하[지까]|머하[지까]|뭐\s*할[까지]|어디\s*갈|어디갈|갈까|갈지|가볼/i,
    label: '외출·휴식·여가',
    weight: 4,
  },
  {
    pattern:
      /살[까지지]|사말|살말|구매|쇼핑|결제|장바구니|위시리스트|지름|지르|질러|살지\s*말지|환불|반품|교환|중고|당근|구독|해지|할부|일시불|적금|예금|투자|주식|코인|부동산|이사|자취|독립|월세|전세|예매|티켓팅/i,
    label: '소비·쇼핑·재정',
    weight: 4,
  },
  {
    pattern:
      /미용실|염색|파마|펌|단발|커트|앞머리|헤어|머리\s*자르|머리\s*하|네일|속눈썹|피부과|성형|다이어트|스타일|코디|옷\s*입|입을[까지]/i,
    label: '스타일·뷰티',
    weight: 4,
  },
  {
    pattern:
      /운동|헬스|헬스장|피티|PT|필라테스|요가|수영|러닝|조깅|산책|등산|클라이밍|테니스|배드민턴|골프|자전거|홈트|스트레칭|낮잠|꿀잠|늦잠|일찍\s*자|일찍\s*잘|잘까|잘지|잠들|취침|수면|기상|밤샐|철야|루틴|습관|청소|정리|빨래|설거지|병원|치과|한의원/i,
    label: '운동·건강·루틴',
    weight: 3,
  },
  {
    pattern:
      /영화|넷플릭스|드라마|유튜브|웹툰|게임|롤|피시방|PC방|노래방|볼링|당구|보드게임|방탈출|만화카페|찜질방|사우나|마사지|스파|드라이브|나들이|피크닉|캠핑|글램핑|호캉스|여행|국내여행|해외여행|숙소|호텔|펜션|바다|놀이공원|전시회|미술관|박물관|콘서트|공연|뮤지컬|연극|페스티벌|취미/i,
    label: '문화·여행·취미',
    weight: 3,
  },
  {
    pattern:
      /공부|시험|자격증|토익|영어|코딩|독서|학원|인강|강의|수업|과제|레포트|발표|면접|취업|취준|이직|퇴사|사표|창업|부업|알바|아르바이트|출근|야근|재택|휴학|복학|대학원|유학|전공|진로|커리어|프로젝트|글쓰기|블로그/i,
    label: '직장·학업·진로',
    weight: 3,
  },
  {
    pattern:
      /친구[들랑과]?|절친|지인|애인|남친|여친|남자친구|여자친구|짝사랑|썸남|썸녀|전남친|전여친|동료|팀장|상사|선배|후배|동기|교수|부모|엄마|아빠|가족|동생|누나|언니|오빠|형|혼자/i,
    label: '사람·관계',
    weight: 2,
  },
  {
    pattern:
      /옷|코트|패딩|자켓|니트|청바지|바지|치마|원피스|셔츠|티셔츠|후드|맨투맨|가방|백팩|지갑|신발|운동화|구두|부츠|시계|반지|목걸이|귀걸이|안경|선글라스|모자|향수|화장품|선물|꽃|노트북|맥북|아이패드|태블릿|아이폰|갤럭시|핸드폰|스마트폰|폰|이어폰|에어팟|헤드폰|키보드|마우스|모니터|카메라|청소기|침대|소파|책상|의자|인테리어|아이템|굿즈|책|소설|자동차|면허/i,
    label: '쇼핑 품목',
    weight: 2,
  },
  {
    pattern:
      /할까\s*말까|할지\s*말지|말까|해야\s*할까|해도\s*될까|그만둘까|시작할까|도전할까|포기할까|참을까|주말|휴일|평일|연휴|buy|shop|meet|friend|date|rest|sleep|travel|trip|movie|gym|workout|study|job|quit|haircut|gift|weekend/i,
    label: '일상 결정',
    weight: 2,
  },
];

export function classifyQuestionIntent(rawText: string): IntentClassification {
  const text = rawText.trim();
  if (!text) {
    return {
      mode: 'all',
      confidence: 'default',
      summary: '질문을 입력하면 음식 고민인지 일상·약속·소비 고민인지 바로 파악합니다',
      matchedHints: [],
    };
  }

  let foodScore = 0;
  let lifeScore = 0;
  const foodHints: string[] = [];
  const lifeHints: string[] = [];

  for (const item of FOOD_KEYWORDS) {
    if (item.pattern.test(text)) {
      foodScore += item.weight;
      if (!foodHints.includes(item.label)) {
        foodHints.push(item.label);
      }
    }
  }

  for (const item of LIFE_KEYWORDS) {
    if (item.pattern.test(text)) {
      lifeScore += item.weight;
      if (!lifeHints.includes(item.label)) {
        lifeHints.push(item.label);
      }
    }
  }

  // "오늘 저녁 메뉴랑 뭐 하고 놀지", "데이트 코스랑 저녁 추천" 등 음식 + 일상 복합 고민 감지
  const hasExplicitFoodAction =
    /점메추|저메추|아메추|야메추|메추|뭐\s*먹|머\s*먹|먹을[까지래]?|먹지|먹고\s*싶|먹으러|해\s*먹|시켜\s*먹|메뉴|요리|식사|맛집|배달|야식|브런치|디저트|간식|안주|해장/.test(
      text
    );
  const hasExplicitLifeDecision =
    /놀[까지지자]|뭐\s*하[지까]|뭐하[지까]|코스|쉴[까지지]|살[까지지]|나갈[까지지]|만날[까지지]|갈까|갈지|공부|영화|여행|쇼핑|운동|헬스|산책|데이트|연락|고백|이직|퇴사|염색|파마|단발/.test(
      text
    );

  // "카페에서 공부할까 집에서 할까"처럼 카페가 장소 배경이고 핵심은 일상 활동인 경우
  const isPlaceBackgroundForLife =
    /카페에서|식당에서|밥\s*먹고/.test(text) && hasExplicitLifeDecision && !hasExplicitFoodAction;
  if (isPlaceBackgroundForLife) {
    return {
      mode: 'life',
      confidence: 'high',
      summary: '일상·활동 선택 고민으로 파악해 일상 무드 덱(10종)을 적용했습니다',
      matchedHints: lifeHints.slice(0, 3),
    };
  }

  if (hasExplicitFoodAction && hasExplicitLifeDecision && foodScore >= 3 && lifeScore >= 3) {
    // 단, "친구 만나서 뭐 먹지" / "퇴근하고 뭐 먹을까"처럼 만남·퇴근은 배경이고 핵심 질문이 음식인 경우 제외
    const isFoodCoreWithLifeContext =
      !/만날[까지지]|놀[까지지]|뭐\s*하[지까]|코스|쉴[까지지]|살[까지지]|영화|여행|쇼핑/.test(
        text
      );
    if (!isFoodCoreWithLifeContext) {
      return {
        mode: 'all',
        confidence: 'high',
        summary: '음식과 일상 선택이 함께 담긴 복합 고민으로 파악했습니다',
        matchedHints: [...foodHints.slice(0, 2), ...lifeHints.slice(0, 2)],
      };
    }
  }

  // "친구들이랑 만나서 뭐 먹지", "혼자 점심 뭐 먹지", "비 오는 날 뭐 먹을까" 등 음식 핵심 우선
  if (
    hasExplicitFoodAction &&
    !/만날[까지지]|갈까|갈지|놀[까지지]|쉴[까지지]|살[까지지]/.test(text) &&
    foodScore >= 3
  ) {
    return {
      mode: 'food',
      confidence: 'high',
      summary: '음식·메뉴 결정 고민으로 파악해 미식 덱(14종)을 적용했습니다',
      matchedHints: foodHints.slice(0, 3),
    };
  }

  // "오늘 점심", "저녁 추천", "아침 골라줘" 등 식사 시간대 단독/추천 질문도 음식으로 즉시 파악
  const isMealTimeOnlyQuery =
    /^(오늘\s*|내일\s*)?(아침|점심|저녁|아점|점저)(\s*(추천|고민|골라|뭐|어때|할까|어떡))?.*$/i.test(
      text
    ) && lifeScore === 0;
  if (isMealTimeOnlyQuery && foodScore >= 1) {
    return {
      mode: 'food',
      confidence: 'medium',
      summary: '식사 시간대 메뉴 고민으로 파악해 미식 덱(14종)을 적용했습니다',
      matchedHints: foodHints.slice(0, 3),
    };
  }

  // 점수 비교로 최종 분류
  if (lifeScore >= 3 && lifeScore > foodScore) {
    return {
      mode: 'life',
      confidence: 'high',
      summary: '일상·약속·선택 고민으로 파악해 일상 무드 덱(10종)을 적용했습니다',
      matchedHints: lifeHints.slice(0, 3),
    };
  }

  if (foodScore >= 2 && foodScore > lifeScore) {
    return {
      mode: 'food',
      confidence: foodScore >= 4 ? 'high' : 'medium',
      summary: '음식·메뉴 결정 고민으로 파악해 미식 덱(14종)을 적용했습니다',
      matchedHints: foodHints.slice(0, 3),
    };
  }

  if (lifeScore >= 2 && lifeScore >= foodScore) {
    return {
      mode: 'life',
      confidence: lifeScore >= 4 ? 'high' : 'medium',
      summary: '일상·약속·선택 고민으로 파악해 일상 무드 덱(10종)을 적용했습니다',
      matchedHints: lifeHints.slice(0, 3),
    };
  }

  // 음식/일상 단서가 전혀 없지만 "~할까 말까 / ~할지 말지 / ~볼까" 형태면 일상 선택 덱으로 안내
  if (/을까|을지|할까|할지|볼까|볼지|쓸까|쓸지|낼까|잘까|말까|바꿀까|고민|결정|선택/.test(text)) {
    return {
      mode: 'life',
      confidence: 'medium',
      summary: '일반 결정 고민으로 파악해 일상 무드 덱(10종)을 적용했습니다',
      matchedHints: ['일상 결정'],
    };
  }

  return {
    mode: 'all',
    confidence: 'default',
    summary: '전체 통합 덱(24종)으로 폭넓게 분석할 준비가 되었습니다',
    matchedHints: [],
  };
}
