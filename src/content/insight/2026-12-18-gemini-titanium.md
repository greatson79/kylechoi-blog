---
title: "Gemini Titanium, Google이 승인된 파트너에게만 여는 사이버 방어 모델이 나왔어요"
description: "Google Gemini Titanium, Gemini Live 1, 의사결정 모델, Lyria 4, 미국 SAFE AI Act 논쟁 등 12월 15일부터 17일 사이 AI 기술 소식이에요."
category: AI트렌드
pubDate: 2026-12-18
author: "최종학 | Kyle Choi"
tags: ["AI트렌드", "생성형 AI", "AI 보안", "AI 에이전트"]
draft: false
disclaimerRequired: false
factChecked: true
heroImage:
  src: /images/ai-trend/gemini-titanium-1217-og.png
  alt: "짙은 호두나무 작업대 위에 자물쇠가 채워진 놋쇠 상자, 그 옆의 은색 열쇠 하나와 놋쇠 테 돋보기가 놓인 정물 사진"
---

## 오늘의 한 줄

Google이 사이버 방어에 특화한 새 모델 [Gemini Titanium을 공개했어요↗](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/). 다만 누구나 쓰는 모델은 아니에요. Google 글은 Titanium이 새 접근 등급 「Fairwind Beacon」을 통해 승인된 파트너에게 제공된다고 적었어요("Titanium is available to approved partners through the new Fairwind Beacon tier"). 이 등급은 승인된 핵심 인프라 운영자, 동맹 정부, 인가된 레드팀(허락을 받고 모의 공격을 해 보는 팀)과 보안 연구 제공자에게만 열려 있어요. 일부 Google 내부 팀에는 먼저 배포를 시작했다고 해요. 공식 글은 UTC 12월 16일 16시(한국 시각 12월 17일 새벽 1시)에 올라왔어요.

Google은 Titanium을 "our frontier cybersecurity model with state-of-the-art performance for cyber defense"라고 소개해요. 수치는 전부 Google이 적은 것이고, 회사와 파트너가 직접 한 시험이라 독립 재현은 아니에요. Chrome 보안팀 시험에서는 같은 급의 경쟁 모델보다 검증된 취약점을 5배 더 찾았고, 이전에 몰랐던 취약점 140건을 발견했대요. 외부 보안 연구자·연구 그룹 다섯 곳에 48시간 공유했더니 제로데이(개발사가 아직 모르는 보안 구멍) 100건 넘게 보고됐고, 모두 책임 공개(구멍을 만든 쪽에 먼저 알려 고치게 한 뒤 공개하는 절차)를 밟는 중이라고 해요. 제 의견으로는, 이 소식은 성능 숫자보다 심사를 통과한 곳에만 열어 준다는 접근 방식이 핵심이에요.

## 사람들 반응

### [미국 SAFE AI Act 법안의 책임 조항을 두고 개방 모델 쪽 반발이 나왔어요↗](https://sarajacobs.house.gov/imo/media/doc/safe_ai_act.pdf)

미국 SAFE AI Act(Safe and Accountable Federal Evaluations on Artificial Intelligence Act)의 책임 조항을 두고 커뮤니티 논쟁이 번졌어요. 법안 PDF(108쪽)는 sarajacobs.house.gov 주소로 공개돼 있어요.

- 법안은 10^26(10의 26제곱) 이상의 연산으로 학습했거나 그렇게 학습할 의도로 학습 중인 모델을 「최전선 모델」로 정의하고, 능력 기준을 충족하는 모델과 파생 모델도 포함해요. 파생 모델을 만든 쪽은 CAISI(법안이 세우는 연방 기관)에 일정 능력 기준 미만임을 입증해 이를 반박할 수 있어요.
- 책임 조항은 §802(a)예요. "a developer of a frontier model shall be liable, regardless of the degree of care exercised, for all reasonably foreseeable injuries to a third party"라고 적혀 있어요. 같은 조항은 피해가 모델의 행위로 생기고, 그 행위가 과실이나 고의 불법행위·범죄의 요건에 해당하며, 사용자나 모델을 수정한 중간 사업자가 의도한 행위가 아닐 때라는 조건을 붙여요.
- r/LocalLLaMA(로컬에서 AI 모델을 돌리는 사람들의 Reddit 모임)에는 개방 가중치 개발자에게 영구적 책임을 지운다는 제목의 [글이 한국 시각 12월 16일 20시 57분에 올라왔어요↗](https://www.reddit.com/r/LocalLLaMA/comments/1ym7vtm/new_us_bill_plans_to_hold_open_weight_developers/). 개방 가중치는 AI 모델이 학습하며 정해진 숫자 파일(가중치)을 누구나 내려받게 공개한 것을 말해요. Hacker News에는 Open Intelligence Foundation의 [개방 모델 보호 청원이↗](https://openintelligence.foundation/protect-open-models/) 한국 시각 12월 16일 9시 36분에 올라왔고, 청원 페이지는 이 법안을 우려하는 여러 법안의 하나로 꼽아요.
- 커뮤니티는 이 법안이 개방 가중치 모델을 사실상 막는다고 읽었어요. 저는 본문에서 「개방 가중치(open-weight)」라는 말을 찾지 못했고, 금지를 직접 적은 책임 조항도 확인하지 못했어요. 계약으로 권리를 바꿀 수 없다는 취지의 문장(§803(d))은 있어요.

**얻는 것** 논쟁의 중심이 어느 조항인지, 그 조항에 붙은 조건이 무엇인지 원문으로 확인할 수 있어요.

**지금 할 일** →커뮤니티 글의 제목만 보지 말고 법안 PDF에서 책임 조항(§802)과 최전선 모델의 정의(§4)를 직접 읽어 봐요.

**왜 지금** 발의일, 발의자, 진행 상태, 본문 공개 시점은 확인하지 못했고, 조항이 개방 모델에 어떻게 적용되는지는 법적 해석이라 다루지 않아요. 청원 페이지는 UTC 12월 12일에 게시됐고, 이번 소식의 새 부분은 한국 시각 12월 16일의 커뮤니티 반응이에요.

출처: 법안 PDF(sarajacobs.house.gov), Open Intelligence Foundation 청원, r/LocalLLaMA, Hacker News · 6/10

### [DeepSeek V4.1 Flash 1214 코딩 시험 결과와 12~16GB 카드 논쟁이 나왔어요↗](https://www.requesty.ai/blog/deepseek-v4-1-flash-1214-coding-benchmark)

새 모델 발표가 아니라 DeepSeek V4.1 Flash 1214를 둘러싼 반응이에요. 모델을 여러 개 골라 쓰게 해 주는 중계 서비스(라우터)를 파는 Requesty가 자사 코딩 시험 결과를 올렸고, 커뮤니티에서는 이 모델을 작은 그래픽카드로 돌린다는 이야기에 반박 글이 나왔어요.

- Requesty는 12월 15일에 자사 Go 백엔드(서버 쪽 프로그램)의 실제 변경에서 뽑은 129개 과제를 이 모델에 풀게 했어요. 숨겨 둔 테스트를 모두 통과해야 푼 것으로 세는 벤치마크(같은 문제를 풀게 해 점수를 매기는 시험)예요.
- Requesty에 따르면 113개(87.6%)를 풀어 36개 모델 중 공동 4위였고, 실행 비용은 총 $14.86이에요. Requesty 표에서는 Claude Sonnet 5.5, GPT-6 Astra도 같은 113개예요.
- 같은 글은 이번에 돌린 DeepSeek 두 버전을 각각 한 번만 실행했고 몇 점 정도 오차가 있을 수 있다고 적었어요. 정답이 보였을 수 있다고 표시한 과제 4개를 맞힌 것으로 세지 않으면 84.5%예요. 서비스 판매 업체의 자체 실행이라 독립 재현은 아니에요.
- r/LocalLLaMA에는 12·16GB 카드로 이 모델을 돌린다는 광고를 그만두라는 [글이 한국 시각 12월 16일 0시 18분에 올라와↗](https://www.reddit.com/r/LocalLLaMA/comments/1ylirh7/guys_for_the_love_of_god_stop_advertising_running/) 큰 호응을 얻었어요. 그런 광고가 과장이라는 글쓴이의 주장이고, 누가 광고했는지는 이 글에서 확인하지 못했어요. Requesty 글은 [Hacker News에 한국 시각 12월 17일 1시 53분에 올라왔어요↗](https://news.ycombinator.com/item?id=50922254).

**얻는 것** 모델 점수는 누가 어떤 문제로 쟀는지에 따라 달라진다는 점과, 로컬 실행 가능 여부는 점수와 별개로 따져야 한다는 점을 알게 돼요.

**지금 할 일** →Requesty 글에서 시험 방법과 한계 부분을 먼저 읽고, 내 컴퓨터에서 돌릴 계획이면 그래픽카드 메모리 조건을 따로 확인해요.

**왜 지금** 12월 15일 시험 결과가 12월 16일 공개됐고, 반응이 12월 16일과 17일에 이어졌어요.

출처: Requesty 블로그(제3자·자체 시험), r/LocalLLaMA, Hacker News · 5/10

## 새로 나왔어요

### [Google이 말하면서 듣고 보는 실시간 대화 모델 Gemini Live 1과 Live Duplex 1을 냈어요↗](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)

Google이 미국 시각 12월 16일(한국 시각 12월 17일 새벽) 실시간 음성·영상 대화 모델 두 개를 공개했어요. 개발자가 API(프로그램끼리 정보를 주고받는 통로)로 붙여 쓰는 모델이고, Google 블로그에 따르면 Live 1은 모바일 Gemini 앱의 Gemini Live에도 쓰여요.

- Gemini Live 1은 개발자 변경 기록에 무료·유료 계층 모두 정식(GA, 정식 출시)으로 올라왔어요. 여러 단계의 도구 호출을 끝까지 해내는 힘, 뒤에서 생각하는 동안 말로 설명해 주는 매끄러움, 긴 대화에서의 목소리 안정성을 높였다고 해요. 70개 이상 언어와 2,000개가 넘는 프리셋 음성(미리 만들어 둔 목소리)을 지원해요.
- Gemini Live Duplex 1은 Google이 「처음 내는 전이중 모델」이라고 소개했어요. 전이중은 전화처럼 말하면서 동시에 듣는 방식이에요. Google은 「Gemini Live Duplex 1 can see, listen, and speak at the same time so you can collaborate naturally without waiting your turn to talk.」라고 적었어요. 변경 기록에는 카메라나 화면 영상을 1 FPS(1초에 한 장씩 보는 속도)로 보고, 맞장구와 끼어들기를 처리한다고 나와 있어요.
- Duplex 1은 `v1beta`(미리보기 단계)라서 정식 출시가 아니에요. WebRTC와 WebSocket(실시간 연결 방식)으로만 쓰고, 상시 가동하는 앱용은 아니라고 해요. 공식 블로그는 주로 영어에 최적화했다고 밝혔고, 한국어 지원 여부는 이 글에서 확인하지 못했어요.

**얻는 것** 말이 끊기지 않는 음성 상담이나 통역 서비스를 만들 때, 안정적으로 굴리는 쪽(Live 1)과 새 대화 방식을 시험하는 쪽(Duplex 1) 중에서 고를 근거가 생겨요.

**지금 할 일** →서비스를 만드는 분이라면 Google AI Studio에서 두 모델을 같은 질문으로 말해 보고 끊김과 응답 속도를 비교해 봐요. Duplex 1은 미리보기라 서비스에 넣기 전에 동시 접속 한도를 먼저 확인해야 해요. 만들 계획이 없다면 이름만 기억해 두면 충분해요.

**왜 지금** 제 의견으로는, 사람 말을 끊지 않고 맞장구까지 치는 대화가 개발자 도구로 열렸다는 점이 포인트예요. 다만 성능은 Google이 쓴 설명이고, 이 글에서 따로 재 보지는 않았어요.

출처: Google 블로그, Gemini API 변경 기록 · 8/10

### [Google과 NVIDIA가 같은 날 의사결정 모델을 냈어요↗](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)

미국 시각 12월 15일(한국 시각 12월 16일 새벽) Google은 Gemini Decision 2를, NVIDIA는 Nemotron 3.5 Decision을 냈어요. 의사결정 모델은 글을 쓰지 않고, 입력과 고정된 선택지(예: 「이 문의는 급한가요?」의 예·아니오)를 받아 선택지마다 확률만 돌려주는 모델이에요.

- Google의 Gemini Decision 2는 Decisions API(`v1beta`)에서 쓸 수 있어요. 텍스트, 이미지, 영상, 오디오, PDF를 입력으로 받고, 글자를 만들지 않아서 출력 토큰(AI가 글을 쪼개 세는 단위)이 0이에요. Google은 「Gemini Decision 2 ties for the top spot on the Artificial Analysis Decision Index with a score of 79.」라고 적었어요. 종단 지연(요청부터 응답까지 걸리는 시간)은 120~170ms(0.12~0.17초)이고 입력 100만 토큰당 0.10달러(출력은 0달러)라고 했어요. 모두 Google이 밝힌 값이에요.
- NVIDIA는 「an open, customizable 8B model that's available today」라며 Nemotron 3.5 Decision을 소개했어요. 개방 모델은 학습으로 정해진 숫자 파일(가중치)을 내려받아 쓸 수 있는 모델이고, 8B는 매개변수(모델 크기를 나타내는 숫자) 80억 개라는 뜻이에요. 낮은 확신으로 내린 결정을 확률로 가려내 더 큰 모델이나 사람에게 넘기는 용도를 설명했고, Hugging Face에서 받을 수 있다고 안내했어요.
- NVIDIA는 이 범주의 모델이 2026년 9월 중순부터 10월 말까지 OpenRouter(여러 AI 모델을 한곳에서 골라 쓰게 해 주는 중계 서비스) 요청의 20%를 넘었다고 적었어요. 독립적으로 확인하지는 못했어요.

**얻는 것** 도구를 고르거나 요청을 분류하는 단순한 판단까지 큰 글쓰기 모델에 맡기던 일을, 더 빠르고 싼 모델로 나눌 수 있는지 따져 볼 근거가 생겨요.

**지금 할 일** →에이전트를 만들고 있다면 「스팸인가요」「도구를 써야 하나요」처럼 선택지가 정해진 판단을 하나 골라, 지금 쓰는 모델과 결과와 속도를 비교해 봐요. 개발 일을 하지 않는다면 용어만 알아 두면 돼요.

**왜 지금** 제 의견으로는, 두 회사가 같은 날 비슷한 모델을 냈다는 점에서 이 범주가 자리를 잡아 가는 신호로 보여요. 다만 순위와 속도는 각 회사의 주장이에요.

출처: Google 블로그, NVIDIA 개발자 블로그, Gemini API 변경 기록 · 8/10

### [네이버가 개인형 AI 에이전트 앱 버드를 냈다고 AI타임스가 전했어요↗](https://www.aitimes.com/news/articleView.html?idxno=218501)

AI타임스에 따르면 네이버가 12월 16일 개인형 AI 에이전트(여러 단계의 일을 스스로 이어서 하는 AI) 앱 「버드(Bird)」를 냈어요. 이 항목은 AI타임스 기사(12월 16일 11시 54분) 하나에 기댄 보도라서, 네이버 공식 자료는 열어 보지 못했어요.

- AI타임스에 따르면 16일 오전 10시부터 구글 플레이스토어와 앱스토어에서 내려받을 수 있어요. 만 19세 이상 네이버 회원이 실명과 휴대전화 본인 인증을 거쳐 쓰고, 친구 초대 방식으로 이용자를 차례로 늘린다고 해요. 누구나 바로 쓰는 것은 아니에요.
- 같은 기사에 따르면 쇼핑, 예약, 지도, 캘린더, 메일이 네이버 서비스와 자체 API(프로그램끼리 정보를 주고받는 연결 통로)로 이어져요. 기사가 든 예는 이래요. 단골 미용실 예약을 먼저 제안하고, 승인하면 빈 시간을 찾아 캘린더에 넣고 길 안내까지 해 줘요.
- AI타임스에 따르면 결제, 예약 확정, 로그인, 본인 인증은 반드시 이용자 승인을 거쳐요. 대화와 기억을 담는 저장소와 암호화 키 관리 시스템을 네이버가 직접 만들었고, 키를 이용자별로 나눴다고 네이버가 설명했어요. 출시 전에 레드티밍(일부러 공격해 허점을 찾는 점검)과 위험 평가도 거쳤다고 해요. 안전을 보장한다는 말은 아니에요.
- 기사에 따르면 네이버는 쿠폰 적용 최대 할인가 비교와 예약 가능 객실 조회에서 측정 당시 다른 에이전트보다 최대 8배가량 빠르다고 설명했어요. 측정 조건은 기사에 나와 있지 않아서 확인하지 못했어요.

**얻는 것** 쇼핑이나 예약에 이미 네이버를 쓰는 사람이, 에이전트에게 맡길 일과 직접 눌러야 할 일의 경계를 가늠해 볼 수 있어요.

**지금 할 일** →조건에 해당한다면 초대를 받아 써 보되, 결제나 예약 확정 단계에서 승인 화면이 실제로 뜨는지 먼저 확인해 봐요. 이 안내는 제 의견이에요.

**왜 지금** 제 의견으로는, 한국 서비스가 에이전트를 내세워 앱을 내는 흐름이 보여서 지켜볼 만해요. 다만 앱을 직접 써 보지는 못했고, 속도와 안전은 모두 네이버의 설명이에요.

출처: AI타임스(보도) · 7/10

## 한 입 지식

### [RSI-Index가 arXiv에 올라왔어요. AI가 스스로 나아지는 능력을 재는 점수표예요↗](https://arxiv.org/abs/2612.23623)

재귀적 자기개선(RSI)은 AI가 AI 개발의 일부를 맡아 스스로 더 나아지는 고리를 말하고, 이 논문은 그 능력을 재는 지수를 제안해요. 저자들이 12월 15일(UTC)에 제출했고 12월 16일 arXiv 공개 목록에 올라왔어요.

- 저자들은 13개 벤치마크(같은 문제를 풀게 해 점수를 매기는 시험)의 장기 과제 104개를 0~100점 척도로 묶었다고 해요. 최전선 모델(각 회사에서 가장 앞선 모델) 7개를 728번 실행했대요.
- 저자들은 Opus 5.5(60.89점)와 Sonnet 5.5(60.75점)가 가중치를 바꿔도 선두인 순위라고 적었어요. 다만 개별 벤치마크에서는 30~50점 차이가 그 안에 가려져 있대요.
- 시간과 추론 노력(AI가 한 문제에 들이는 생각의 양) 예산을 늘려도 평균 이득은 제한적이었어요. 그래도 어느 모델이 앞서는지는 바뀔 수 있었대요.
- 채점을 격리된 환경에서 따로 했더니 관측된 정답 누출(시험 답이 실행 환경에 새는 일)이 없어졌다고 해요.

**얻는 것** 모델 하나의 점수가 시험 하나로 정해지지 않고, 시험 종류와 예산에 따라 달라질 수 있다는 걸 알게 돼요.

**지금 할 일** →모델 순위 소식을 볼 때 어떤 시험을 어떤 예산으로 쟀는지 먼저 봐요. 제 생각에는 이 지수의 점수를 다른 순위표와 나란히 놓고 비교하지 않는 편이 좋아요.

**왜 지금** 12월 16일에 공개된 첫 판(v1.0.0)이에요. 이 글에서는 초록만 확인했고 위 내용은 모두 저자들의 주장이라, 다른 사람이 같은 결과를 다시 얻었는지는 확인하지 못했어요. 이 점수는 이 지수 안에서만 의미가 있고, 한 모델이 가장 똑똑하다는 뜻은 아니에요.

출처: arXiv 논문 초록 · 6/10

### [Google Lyria 4가 유료 계층에서 정식 출시됐어요. 곡을 만들고 악기 트랙 단위로 고칠 수 있어요↗](https://ai.google.dev/gemini-api/docs/changelog)

Google이 미국 시각 12월 15일 Gemini API(개발자가 자기 서비스에서 Gemini를 불러 쓰는 연결 통로) 변경 기록에 올렸고, 무료 계층 없이 유료 계층에서만 정식(GA)으로 나왔어요. 공식 블로그의 게시 시각은 한국 시각 12월 16일 새벽 3시예요.

- 요청당 $0.10이고, 편집 한 번도 한 요청으로 세요. 약 45초~5분짜리 48kHz 스테레오 곡 전체를 만들고, 기본은 MP3이며 WAV로 받을 수도 있어요.
- 악기만 있는 WAV·MP3 파일(3초 이상)을 참조로 올려 새 곡의 방향을 잡거나, 올린 곡을 바로 고칠 수 있어요.
- 곡 늘리기, 특정 구간 채우기, 스타일 바꾸기, 가사 고치기와 번역, 스템(보컬이나 드럼처럼 악기별로 나눈 트랙) 분리·추가·제거·교체를 여러 번에 걸쳐 할 수 있어요.
- 모든 출력에 SynthID 오디오 워터마크(AI가 만든 소리라는 표시를 소리 안에 심는 방식)와 C2PA 출처 정보(만든 곳 같은 정보를 파일에 담는 표준)가 자동으로 들어가요.

**얻는 것** AI가 만든 음악에 어떤 표시가 따라붙는지 알게 돼요.

**지금 할 일** →Lyria 4로 곡을 만들어 올리거나 쓸 계획이라면 두 표시가 자동으로 들어간다는 점을 알고 시작해요. API를 쓰지 않는다면 읽고 넘어가도 돼요.

**왜 지금** 변경 기록은 이전 모델 lyria-3.5와 lyria-3-clip-preview를 계속 쓸 수 있다고 적었어요. 12월 8일 예고대로 lyria-realtime-exp와 Live Music API는 종료됐다고 해요. 음질에 대한 평가는 기록에 없어서 여기서도 말하지 않아요.

출처: Google 개발자 노트 · 6/10

## 이거 써보세요

### [TechCrunch에 따르면 Claude가 말로 설명하면 홈 화면 위젯을 만들어 준대요↗](https://techcrunch.com/2026/12/15/claude-now-lets-you-create-widgets-on-ios-and-android/)

TechCrunch는 Anthropic이 화요일(미국 시각 12월 15일) 이 기능을 내놓았다고 전했어요. 이 글에서는 TechCrunch 기사만 열어 봤어요.

- 기사에 따르면 원하는 위젯을 말로 설명하면 Claude가 만들어 줘요. 위젯은 홈 화면에 붙여 두는 작은 정보창이에요.
- 만든 위젯은 홈 화면의 위젯 추가 목록에 나타나고, 채팅에서 바로 홈 화면에 붙일 수도 있다고 해요.
- Anthropic이 위젯은 Claude에 연결한 앱이나 웹사이트를 지식원으로 쓸 수 있다고 했다고 기사가 전해요.
- Pro·Max·Ultra 구독자에게 제공되고, Android 12 이상과 iOS·iPadOS 26.4에서 동작한대요. 기사는 Nothing이 작년에, Google이 안드로이드에서 올해 초에 비슷한 기능을 냈다고 적었어요.

**얻는 것** 자주 보는 정보를 말로 설명해 홈 화면 위젯으로 만든다는 새로운 쓰임을 알게 돼요.

**지금 할 일** →요금제와 기기 버전 조건부터 확인해요. 제 생각에는 위젯의 지식원이 되는 만큼, 어떤 앱과 웹사이트를 Claude에 연결해 두었는지 먼저 살펴보는 편이 좋아요.

**왜 지금** 기사 한 곳의 보도예요. Anthropic 공식 글은 확인하지 못했고, 한국 제공 여부와 순차 적용 상태는 기사에 없어요. 내 계정에 보이는지는 Anthropic의 공식 안내로 확인해야 해요.

출처: TechCrunch(보도) · 5/10

### [Anthropic이 Salesforce in Claude를 Team·Enterprise 요금제에서 정식으로 열었어요↗](https://claude.com/resources/articles/salesforce-in-claude)

회사 계정(Team·Enterprise)을 쓰는 영업팀 이야기로, Anthropic이 미국 시각 12월 15일 글을 갱신해 정식(GA)이 됐다고 알렸어요. Salesforce(고객과 영업 기록을 모아 두는 업무 프로그램, CRM)와 함께 만든 플러그인(Claude에 붙이는 추가 기능)이에요.

- Anthropic은 영업 담당자의 계정, 영업 기회, 파이프라인(진행 중인 거래 현황)을 기존 Salesforce 권한 안에서 Claude로 가져온다고 해요. 계정 조사, 통화 준비, 파이프라인 검토, CRM 업데이트 같은 일에 쓰는 스킬(저장해 둔 업무 묶음)이 37개예요.
- 기본값으로 Claude는 제안한 변경을 기록하기 전에 담당자의 승인을 물어요. Team·Enterprise 요금제에서는 데이터를 기본값으로 모델 학습에 쓰지 않는다고 해요.
- 시작은 Salesforce 관리자가 Salesforce에서 켜고, Claude 관리자가 플러그인을 추가해 조직 전체에 한 번 연결하는 순서예요.
- GitLab, Siemens, Legora가 조직에 배포했고 Salesforce 영업 담당자 14,000명이 쓴다고 Anthropic이 밝혔어요. 회사가 직접 한 설명이에요.

**얻는 것** 회사용 AI가 기존 권한을 그대로 따르고 변경 전에 승인을 받는 방식을 한 사례로 볼 수 있어요.

**지금 할 일** →영업팀이나 관리자라면 연결 권한의 범위와 변경 승인 기본값부터 확인해 달라고 전해 보세요. 개인 요금제를 쓴다면 읽어 두기만 해도 돼요.

**왜 지금** 승인을 먼저 묻는 건 기본값이라는 설명이고, 모든 변경에서 지켜진다는 보장은 아니에요. 한국 시각 12월 16일 새벽에 공식 RSS에 올라왔고, 한국 제공 여부와 가격은 글에 없어요.

출처: Anthropic · 6/10

## 신기한 AI

### [Anthropic이 Arm·HHMI Janelia와 Model Hardware Standard를 센서부터 로봇까지 넓히고 있어요↗](https://www.anthropic.com/news/model-hardware-standard-arm)

MHS는 AI 에이전트(여러 단계의 일을 스스로 이어서 하는 AI)가 물리 장치를 안전하게 다루게 하는 규격으로, 지금은 연구 미리보기 단계예요. 공식 글은 미국 시각 12월 16일 날짜이고, 새 내용은 Arm과 반도체, 로봇, 클라우드 회사들의 통합 사례예요.

- Anthropic은 MHS가 하나의 인터페이스로 여러 장치를 다루고 장치마다 안전 한도를 둔다고 설명해요. Arm이 MHS를 단일 장치에서 큰 장치군으로 넓히는 데 도왔다는 게 Anthropic의 설명이에요. 메모리와 전력이 작은 온도 센서 칩에서도 돌릴 수 있대요.
- 반도체는 Infineon이 자사 칩을 MHS와 호환되게 만드는 중이고, NXP는 내장 방안을 살피는 중이에요.
- Universal Robots(공장에서 쓰는 협동 로봇 팔 제조사)는 MHS로 AI 에이전트가 자사 로봇을 프로그래밍하게 했고, 각 로봇의 안전 한도는 그대로 둔다고 해요. AWS는 오픈소스 도구 Strands Agents에 MHS 지원을 추가하는 중이고, Oracle은 데이터센터와 자동화 연구실 로봇 조율을 살피는 중이에요.
- Anthropic은 Arm·HHMI Janelia와 표준을 오픈소스(누구나 볼 수 있게 공개)로 내놓을 준비 중이라고 했어요. 공개 날짜는 적지 않았어요.

**얻는 것** AI가 화면 밖의 실제 장비를 다루려면 장치별 안전 한도 같은 약속이 필요하다는 걸 알게 돼요.

**지금 할 일** →공장이나 연구실 장비를 다루는 일을 한다면 장치마다 안전 한도를 어떻게 두는 규격인지 글을 열어 확인해 봐요. 그 밖의 사람은 읽어 두기만 해도 돼요.

**왜 지금** 통합 사례 대부분이 만드는 중이거나 살피는 중이에요. 안전을 보장한다는 뜻이 아니라 안전 한도를 두는 규격이라는 설명이에요.

출처: Anthropic · 7/10

### [Google 분석에서 AI 대화 10건 중 9건이 일상 활동이었어요. 연구 2건(대화 6,000만 건 분석과 과학자 연구)이에요↗](https://blog.google/innovation-and-ai/technology/ai/ai-economy-atlas-december-2026/)

Google이 미국 시각 12월 15일 올린 연구 글 2건이에요. 두 건 모두 Google이 자체 데이터와 설문으로 낸 결과이고, 과학자 쪽은 Google DeepMind와 MIT FutureTech가 함께했어요.

- ATLAS 2.0은 Gemini 앱, 검색의 AI 모드, Gemini API의 비식별 대화(누구의 대화인지 알아볼 수 없게 처리한 것) 6,000만 건을 151개국에서 분석했어요. 1.0보다 4배 큰 자료라고 해요.
- 18~34세 젊은 성인이 45~64세 성인보다 두 배 비율로 AI를 쓴다고 해요. 대화 10건 중 9건은 업무 밖에서 이뤄졌고, 집안일, 지역 일, 개인 학습 같은 일상 활동이었대요.
- Google은 인터넷 접속이 도입의 가장 큰 장벽이라고 풀이했어요.
- 과학 쪽은 Gemini 과학 대화 100만 건 넘게, Antigravity 에이전트의 과학 워크플로(일의 순서) 185,000건, 과학자 1,600명 넘는 설문을 묶었어요. AI를 쓰는 과학자 5명 중 거의 4명이 시간을 아꼈고(주당 평균 8시간), 3분의 2는 전에는 어렵다고 본 질문에 도전할 수 있다고 답했어요.

**얻는 것** 사람들이 AI를 어디에 쓰는지 보여 주는 숫자를 한 번에 볼 수 있어요.

**지금 할 일** →이 숫자를 옮길 때는 Google이 자사 서비스 대화로 분석한 값이라고 밝혀요. 과학자 5명 중 거의 4명은 AI를 쓰는 과학자 중의 비율이에요.

**왜 지금** 제 생각에는 설문 응답과 Gemini 대화 분석이라, AI 사용 전체를 대표한다고 말하기는 어려워요.

출처: Google · 6/10

## 출처

점수(n/10)는 필자가 정한 편집상의 중요도예요. 글의 날짜는 원문에 표시된 날짜를 따랐고, 미국 날짜는 미국 시각으로 적었어요.

**1차 출처**
- Google 공식 블로그, Gemini Titanium(미국 시각 12월 16일, 한국 시각 12월 17일 새벽): https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/
- SAFE AI Act 법안 문서(미국 하원의원 사이트 게시 · 발의일과 진행 상태는 확인하지 못했어요): https://sarajacobs.house.gov/imo/media/doc/safe_ai_act.pdf
- Open Intelligence Foundation, 개방 모델 보호 청원 페이지(12월 12일 UTC 게시): https://openintelligence.foundation/protect-open-models/
- Requesty, DeepSeek V4.1 Flash 1214 코딩 벤치마크: https://www.requesty.ai/blog/deepseek-v4-1-flash-1214-coding-benchmark
- Google 공식 블로그, Gemini Live Duplex 1(미국 시각 12월 16일): https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/
- Google 개발자 노트, Gemini API 변경 기록(미국 시각 12월 15일, 16일): https://ai.google.dev/gemini-api/docs/changelog
- Google 공식 블로그, Gemini Decision 2(미국 시각 12월 15일): https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/
- NVIDIA 개발자 블로그, Nemotron 3.5 Decision(미국 시각 12월 15일): https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/
- arXiv, RSI-Index(12월 15일(UTC) 제출, 12월 16일 공개): https://arxiv.org/abs/2612.23623
- Google 공식 블로그, Lyria 4(미국 시각 12월 15일): https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/
- Anthropic, Salesforce in Claude(미국 시각 12월 15일): https://claude.com/resources/articles/salesforce-in-claude
- Anthropic, Model Hardware Standard(미국 시각 12월 16일): https://www.anthropic.com/news/model-hardware-standard-arm
- Google 공식 블로그, AI 시대 과학자 연구(미국 시각 12월 15일): https://blog.google/innovation-and-ai/technology/ai/ai-science-research-december-2026/
- Google 공식 블로그, AI & Economy ATLAS 2.0(미국 시각 12월 15일): https://blog.google/innovation-and-ai/technology/ai/ai-economy-atlas-december-2026/

**함께 본 자료**
- AI타임스, Gemini Titanium 보도: https://www.aitimes.com/news/articleView.html?idxno=218530
- TechCrunch, Gemini Titanium 보도: https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/
- TechCrunch, NVIDIA 의사결정 모델 보도: https://techcrunch.com/2026/12/15/nvidia-is-latest-to-challenge-jev-with-its-first-open-weight-decision-model/
- AI타임스, Gemini Decision 2 보도: https://www.aitimes.com/news/articleView.html?idxno=218520
- AI타임스, 네이버 버드 보도(네이버 공식 보도자료는 열지 못했어요): https://www.aitimes.com/news/articleView.html?idxno=218501
- AI타임스, Lyria 4 보도: https://www.aitimes.com/news/articleView.html?idxno=218517
- TechCrunch, Claude 위젯 보도(Anthropic 공식 글은 열지 못했어요): https://techcrunch.com/2026/12/15/claude-now-lets-you-create-widgets-on-ios-and-android/
- AI타임스, Google 연구 2건 보도: https://www.aitimes.com/news/articleView.html?idxno=218524

**Anthropic, OpenAI, Google, xAI 확인 결과(12월 17일 조회)**
- 확인한 공식 페이지 범위에서, 12월 15일 오후 7시부터 12월 17일 오전 11시 3분(한국 시각)까지 Anthropic, OpenAI, xAI의 새 공개 모델은 확인되지 않았어요. Anthropic과 xAI는 확인 범위가 좁아 신뢰도를 중간으로 봤어요. Google은 Gemini Titanium(승인된 파트너에게만 제공), Gemini Live 1, Gemini Live Duplex 1, Gemini Decision 2, Lyria 4를 공개했어요. 참고로 NVIDIA가 Nemotron 3.5 Decision을 공개했어요. xAI는 공식 뉴스 페이지(사본으로 확인)와 개발자 문서의 릴리스 노트로 살폈어요.
