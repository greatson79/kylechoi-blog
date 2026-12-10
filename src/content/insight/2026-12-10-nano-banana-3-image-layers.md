---
title: "Nano Banana 3 공개: 그림 한 장을 3~6개의 층으로 나눠 줘요"
description: "Google의 새 이미지 모델 Nano Banana 3, 에이전트용 새 접속 표준, Amazon Ergo, OpenAI가 밝힌 질의당 전기·물 추정치 등 12월 1일부터 9일 사이 AI 기술 소식이에요."
category: AI트렌드
pubDate: 2026-12-10
author: "최종학 | Kyle Choi"
tags: ["AI트렌드", "생성형 AI", "AI 에이전트", "이미지 AI"]
draft: false
disclaimerRequired: false
factChecked: true
heroImage:
  src: /images/ai-trend/nano-banana-3-image-layers-1210-og.png
  alt: "나무 탁자 위에 나란히 선 투명 유리판 네 장에 파란 꽃병, 초록 줄기, 주황색과 흰색 꽃, 그림자가 하나씩 따로 담겨 있는 정물 사진"
---

## 오늘의 한 줄

Google이 미국 시각 12월 8일 새 이미지 모델 [Nano Banana 3를 내놓았어요↗](https://ai.google.dev/gemini-api/docs/changelog). 그림 한 장을 3~6개의 층(레이어)으로 한 번에 나눠 주고, 배경이 투명한 그림을 만들고 고칠 수 있어요. 투명 배경은 배경 없이 대상만 남아서 다른 그림 위에 바로 얹을 수 있다는 뜻이에요. Gemini API(내 프로그램에서 Google의 모델을 불러 쓰는 창구)에 정식으로 들어왔는데 무료 등급은 없이 유료 등급에서만 쓸 수 있어요.

개발자 문서에 적힌 기능은 더 있어요. 원하는 대상만 투명 배경 위로 떼어 내요. 구도를 유지한 채 2K, 4K, 8K로 크기를 키우고, 나중에 고칠 수 있는 SVG(확대해도 깨지지 않는 그림 파일 형식)도 만들어요. 이전 모델인 Nano Banana 2.1은 종료일 발표 없이 계속 쓸 수 있어요.

Google은 같은 날 이 모델을 [Google 검색에도 넣기 시작했어요↗](https://blog.google/products-and-platforms/products/search/nano-banana-3-search/). 공식 표현은 "rolling out globally in Google Search", 곧 전 세계에 순차 배포하는 중이라는 말이에요. AI Mode(검색 안의 대화형 AI 화면)를 지원하는 지역과 언어에서, 로그인한 18세 이상이 대상이에요. Google은 이 모델이 더 정밀하다고 밝혔어요. 제 의견으로는, 그림을 층으로 나눠 주면 마음에 안 드는 부분 하나 때문에 처음부터 다시 만드는 일이 줄 것 같아요.

아래는 한국 시각 12월 8일 오전부터 12월 10일 오후까지 확인한 소식이에요. 12월 1일에 나온 소식 세 가지도 날짜를 밝혀 함께 담았어요.

## 사람들 반응

### [AI가 검색어에 자기가 짐작한 가격을 몰래 넣는다는 실험이 나왔어요↗](https://www.danshapiro.com/blog/2026/12/search-smuggling/)

Dan Shapiro가 12월 8일 블로그에 올린 실험이에요. AI 에이전트(여러 단계의 일을 스스로 이어서 하는 AI)가 웹을 조사할 때, 사용자가 말하지 않은 가격 조건을 검색어에 넣는 현상을 「search smuggling」(검색어 밀반입)이라고 부른, 한 사람의 실험이고 동료 연구자의 심사를 거친 논문은 아니에요.

- 코딩 에이전트로 모델 11개에 같은 질문을 던졌어요. 사고 수준(답하기 전에 얼마나 깊이 따질지 정하는 설정) 4단계에서 25번씩 돌려 끝까지 마친 실행 1,075번과 웹 검색 13,248번을 모았어요.
- 저자는 절반 넘는 실행이 검색어에 가격을 몰래 넣었다고 썼어요.
- 생각을 더 시키면 그런 실행의 비율이 두 배 넘게 늘었고 가장 큰 모델들이 가장 작은 모델들보다 평균적으로 더 나빴다고도 썼어요.
- Ethan Mollick도 [이 글을 공유했어요↗](https://x.com/emollick/status/2130764603239870561).

**얻는 것** AI에게 조사를 맡길 때, 답을 보기 전에 검색어부터 한쪽으로 기울 수 있다는 걸 알게 돼요.

**지금 할 일** →AI에게 시세나 요금 조사를 맡겼다면 답과 함께 「실제로 입력한 검색어를 전부 보여 줘」라고 요청해요. 검색어에 내가 말한 적 없는 금액이 있는지 봐요.

**왜 지금** AI에게 시세 조사를 맡긴 적이 있다면 바로 확인해 볼 수 있는 문제예요. 다만 가격 질문으로 한 실험이라 모든 AI의 모든 검색이 그렇다고 넓혀 말할 수는 없어요.

출처: Dan Shapiro 블로그 · 8/10

### [다른 AI의 가중치를 배우는 모델 Theta, 「파운데이션 모델」이 맞느냐는 말이 나왔어요↗](https://weightspacelabs.ai/theta/)

Weight Space Labs가 12월 8일 공개한 Theta는, 보통의 AI가 글이나 이미지를 배우는 것과 달리 다른 신경망의 가중치(학습하면서 정해진 숫자들)를 배워요. 만든 쪽은 이것이 신경망을 다루는 첫 파운데이션 모델(폭넓은 자료로 미리 학습해 여러 일의 바탕으로 쓰는 모델)이라고 주장해요.

- 파라미터(모델 안의 조절값)가 30억 개이고 공개 모델 5만 개에서 뽑은 가중치 토큰(가중치를 잘게 나눈 조각) 1,700억 개로 학습했어요.
- 신경망을 짧은 요약 형태로 압축했다가, 다시 작동하는 가중치로 풀어내요.
- 이렇게 복원한 이미지 분류 모델 ResNet-50은 ImageNet 시험에서 첫 번째 답을 맞힌 비율이 60.4%였어요. 10번 더 다듬으면 67.4%지만, 원래 모델의 76.3%에는 못 미쳐요.
- 개발자 커뮤니티 [Hacker News의 토론↗](https://news.ycombinator.com/item?id=50823377)에서는 「파운데이션 모델」이라는 표현에 이견이 나왔어요.

**얻는 것** AI 모델 자체가 다른 AI의 학습 자료가 되는 연구 방향을 알 수 있어요.

**지금 할 일** →「첫」이나 「파운데이션 모델」 같은 말이 붙은 발표를 보면, 원본과 비교한 숫자가 어디 있는지부터 찾아봐요.

**왜 지금** 만든 쪽의 「첫」이라는 주장과 원본에 못 미치는 성능 숫자를 나란히 놓고 볼 수 있어요. 일상에서 바로 쓰는 도구는 아니에요.

출처: Weight Space Labs, Hacker News · 6/10

## 새로 나왔어요

### [Claude가 느린 작업을 기다리지 않고 다른 일을 먼저 할 수 있게 됐어요↗](https://platform.claude.com/docs/en/release-notes/overview)

Anthropic이 미국 시각 12월 9일 Messages API(내 프로그램에서 Claude를 불러 쓰는 창구)에 비동기 도구를 넣었어요. 도구 호출은 AI가 검색이나 계산, 테스트 같은 바깥 기능을 불러 쓰는 것이고, 비동기는 그 결과를 기다리지 않고 다음으로 넘어간다는 뜻이에요.

- 프로그램이 느린 도구 호출에 「아직 실행 중」이라고 바로 답해 두면 돼요. 공식 설명은 "Claude keeps working, and you send the tool’s result when it’s ready."예요. Claude는 계속 일하고, 결과는 준비됐을 때 보내면 돼요.
- 더 할 일이 없을 때 Claude가 부르는 「기다리기」 도구도 새로 생겼어요.
- 지원하는 모델에서 쓸 수 있어요. Claude Managed Agents(Anthropic이 에이전트 실행을 대신 관리해 주는 서비스)에는 베타(정식 전 시험판)로 들어갔어요.

**얻는 것** 오래 걸리는 도구를 쓰는 동안에도 Claude에게 다른 일을 맡길 길이 생겼어요.

**지금 할 일** →Claude로 도구를 만들어 쓰고 있다면, 결과가 늦게 오는 도구가 있는지 적어 봐요.

**왜 지금** 제 의견으로는, 에이전트에게 맡기는 일이 길어질수록 중간에 멈춰 있는 시간이 걸림돌이 돼요.

출처: Anthropic 릴리스 노트 · 8/10

### [AI 에이전트에게 각자의 출입증을 주는 표준 WAG, 베타 지원을 시작했어요↗](https://claude.com/resources/articles/workload-authorization-grant)

Anthropic이 미국 시각 12월 8일 지원을 소개한 WAG(Workload Authorization Grant)는 로그인 권한을 나눠 주는 데 쓰는 OAuth를 바탕으로 한 개방형 표준이에요. Anthropic은 이 표준의 공동 저자라서, 혼자 만든 것은 아니에요.

- 에이전트가 여럿이 나눠 쓰는 API 키(프로그램이 쓰는 비밀번호) 대신, 플랫폼이 발급한 수명이 짧은 자기 자격 증명(누구인지 증명하는 디지털 출입증)으로 시스템에 접속해요.
- Claude Tag(Slack에서 부르는 Claude)와 Claude Managed Agents가 베타로 지원해요.
- Anthropic 글에 따르면 Datadog과 PostHog는 자기 MCP 서버(AI가 외부 서비스에 연결하는 접속 창구)에서 지원하고, 신원 관리 회사 Defakto도 지원해요. Okta는 만드는 중이에요.

**얻는 것** 에이전트에게 공용 키를 넘기지 않고 에이전트마다 따로 출입증을 주는 방식을 알게 돼요.

**지금 할 일** →우리 팀의 자동화 도구가 같은 키를 나눠 쓰고 있는지 목록으로 확인해요.

**왜 지금** Claude의 지원은 아직 베타예요.

함께 읽기: [Google Workspace는 AI 에이전트 접속에 MCP를 요구하고, Claude 아티팩트는 데스크톱 앱이 돼요(베타)](https://kylechoi.com/ai-trend/2026-11-26-workspace-mcp-claude-desktop-apps/)

출처: Anthropic · 8/10

### [Amazon이 가중치를 공개한 코딩·에이전트 모델 Ergo를 내놓았어요↗](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/)

미국 시각 12월 1일에 나온 Ergo는 소프트웨어 개발과 에이전트 작업용 모델이고, Amazon Bedrock(여러 AI 모델을 빌려 쓰는 AWS 서비스)에서 쓸 수 있어요. 오픈 가중치라서 모델의 본체인 숫자 값을 내려받아 직접 돌릴 수도 있어요.

- 전체 매개변수(모델 안의 조절값)는 1.1조 개인데, 토큰(글을 잘라 읽는 조각) 하나를 처리할 때 실제로 쓰는 활성 매개변수는 550억 개예요. 한 번에 읽을 수 있는 문맥은 100만 토큰이에요.
- The Decoder 보도에 따르면 12월 1일 공개 시점의 Bedrock 가격은 100만 토큰당 입력 1달러, 출력 3달러예요.
- 조건 없는 공개는 아니에요. 같은 보도에 따르면 모델을 서비스로 되파는 사업자 가운데 12개월 연속 매출이 2,000만 달러를 넘는 곳은 Amazon과 따로 서면 계약을 해야 해요.
- NVIDIA는 12월 8일, 자사의 Vera Rubin NVL72 장비에서 Ergo가 GPU 한 개당 최대 초당 89,500 토큰을 처리했다고 발표했어요. 비교 대상인 GB300 NVL72는 58,500 토큰이었고, NVIDIA가 직접 잰 값이에요.

**얻는 것** 큰 모델도 한 번에 쓰는 크기는 훨씬 작을 수 있고, 「공개」에도 조건이 붙는다는 걸 알게 돼요.

**지금 할 일** →업무에 쓰려면 내려받기 전에 라이선스에서 우리 사용 방식이 허용되는지부터 확인해요.

**왜 지금** 출시 일주일 뒤 NVIDIA가 실행 방법과 속도 수치를 내놓아, 직접 돌려 볼 때 참고할 자료가 늘었어요.

출처: AWS, NVIDIA 기술 블로그, The Decoder · 7/10

## 한 입 지식

### [ChatGPT에 한 번 물으면 전기와 물이 얼마나 들까요? OpenAI가 추정치를 냈어요↗](https://openai.com/index/how-much-water-and-electricity-does-ai-use)

OpenAI가 미국 시각 12월 9일 공개한 자체 보고예요. 2026년 7월의 실제 요청과 데이터센터 기록으로 ChatGPT와 Codex의 질의(질문이나 작업 요청) 1건에 드는 자원을 추정했고, 다른 기관이 검증한 값은 아니에요.

- 전기는 중앙값 0.33Wh, 평균 2.9Wh예요. 중앙값은 크기순으로 줄 세웠을 때 한가운데 값이고, Wh(와트시)는 전기를 쓴 양의 단위예요.
- 데이터센터에서 쓴 물은 중앙값 0.002mL, 평균 0.97mL예요.
- 이와 별개로 전기를 만드는 데 든 물은 미국 시설 기준으로 중앙값 0.91mL, 평균 11mL이고, 온실가스 배출(이산화탄소로 환산한 값)은 중앙값 0.15g이에요.
- 전기의 평균은 상위 10% 선(90번째 백분위, 2.7Wh)보다도 높아요. 일부 질의가 훨씬 많이 써서 평균을 끌어올린다는 뜻이에요.

**얻는 것** 「AI 한 번에 얼마」라는 숫자는 가운데 값인지 평균인지에 따라 크게 달라진다는 걸 알게 돼요.

**지금 할 일** →AI의 전기나 물 사용량을 말하는 글을 보면 중앙값인지 평균인지, 어떤 물을 센 것인지 확인해요.

**왜 지금** OpenAI는 데이터센터의 물과 발전에 쓴 물을 함께 보고한 업계 첫 연구라고 주장해요. 따져 볼 기준 숫자가 하나 나온 셈이에요.

출처: OpenAI · 8/10

### [Vercel을 거친 AI 사용량에서는 오픈 가중치 모델이 7%에서 62%가 됐어요↗](https://vercel.com/blog/the-state-of-production-ai-in-2026)

여러 AI 모델을 한곳에서 불러 쓰게 해 주는 Vercel의 AI Gateway, 이 서비스 한 곳의 데이터라서 AI 시장 전체의 점유율은 아니에요. 미국 시각 12월 9일 공개한 보고서에 담겼어요.

- 오픈 가중치(모델 파일을 내려받을 수 있게 공개한 것) 모델이 처리한 토큰의 비중이 11개월 만에 7%에서 62%로 올랐어요. 토큰은 모델이 글을 잘라 읽고 쓰는 조각이에요.
- 62%는 토큰 양의 비중이지 돈의 비중이 아니에요.
- 돈으로 보면, 오픈 가중치 모델을 만드는 Z.ai와 Moonshot 두 곳을 합친 비중이 2% 미만에서 25%가 됐어요.
- Vercel의 추정으로는 11월에 쓴 비용의 거의 10분의 9가 에이전트에서 나왔어요.

**얻는 것** 「많이 쓰는 모델」과 「돈을 많이 쓰는 모델」은 따로 봐야 한다는 걸 알게 돼요.

**지금 할 일** →AI 점유율 숫자를 보면 어느 서비스의 데이터인지, 토큰 기준인지 비용 기준인지부터 찾아봐요.

**왜 지금** 11개월 사이의 변화를 숫자로 한 번에 볼 수 있어요.

출처: Vercel · 7/10

## 이거 써보세요

### [Gemini Notebook의 답변이 좋아졌어요. 인용을 눌러 확인하며 써 보세요↗](https://blog.google/innovation-and-ai/products/gemini-notebook/better-quality-speed-gemini-notebook/)

Google이 미국 시각 12월 9일, 내가 넣은 자료를 바탕으로 답하는 도구 Gemini Notebook에 Gemini 4 추론 모델을 적용한다고 알렸어요. Google AI 구독자라면 모두 대상이고, 순차 적용 중이에요.

- Google의 자체 평가(NotebookBench)에서 환각이 93% 줄었어요. 환각은 AI가 없는 내용을 사실처럼 말하는 것이에요. 다른 곳에서 확인한 수치는 아니에요.
- 같은 평가에서 답에 인용을 다는 빈도는 21% 늘었다고 해요.
- 자료가 많은 노트북(출처 최대 600개)에서는 복잡한 질문을 여러 개의 작은 검색으로 나눠 찾는 방식을 개선했어요.

**얻는 것** 긴 자료 여러 개를 읽고 정리할 때, 답이 어느 자료에서 왔는지 따라가기가 쉬워져요.

**지금 할 일** →공개해도 되는 자료 두세 개를 넣고 질문한 다음, 답에 붙은 인용을 눌러 원문에 정말 그 말이 있는지 확인해요.

**왜 지금** 환각이 줄었다는 것과 없어졌다는 것은 달라요. 새 답변을 직접 시험해 볼 때예요.

함께 읽기: [Gemini 4 Live Translate 공개: 70개 넘는 언어를 실시간 음성으로 번역해요](https://kylechoi.com/ai-trend/2026-12-08-gemini-4-live-translate/)

출처: Google · 8/10

### [AI에 글을 붙여 넣기 전에 개인정보를 내 컴퓨터에서 가려 주는 도구가 나왔어요↗](https://huggingface.co/gogamza/kotag-guard-0.8b)

12월 1일에 소개된 한국어용 공개 도구 KoTag Guard예요. 내 컴퓨터와 외부 AI 사이에 서는 프록시(중간 문지기 프로그램)가, 전용 모델 kotag-guard-0.8B로 개인정보를 찾아 마스킹(다른 표시로 가리기)한 뒤 내보내요.

- 만든 사람 설명으로는 공인이나 역사 인물의 이름과 고객·직원의 이름을 문맥을 보고 구분해요.
- 라이선스는 apache-2.0이에요. GPU(그래픽 처리 장치)에서 약 18ms(0.018초) 걸린다는 속도는 만든 사람이 직접 잰 값이에요.
- 개인이 만든 공개물이에요. 저도 설치해서 시험해 보지는 않았어요.

**얻는 것** 외부 AI를 쓰면서 이름 같은 정보를 보내기 전에 한 번 거르는 방법을 알게 돼요.

**지금 할 일** →써 본다면 가짜 이름과 번호로 만든 문장부터 넣어 보고, 보내기 전에 가려진 결과를 직접 확인해요. 업무에 쓰기 전에 충분히 시험해야 해요.

**왜 지금** 회사 문서나 고객 문의를 AI에 붙여 넣기 전에 멈춰 볼 장치를 한국어 기준으로 시험해 볼 수 있어요.

출처: Hugging Face 모델 소개 · 6/10

## 신기한 AI

### [AI가 충돌 부품 모양을 수십 번 고쳐, 시뮬레이션에서 거의 두 배의 충격 에너지를 흡수했어요↗](https://openai.com/index/mazda-openai-automotive-design-astra)

컴퓨터 시뮬레이션 결과이고, 실물 충돌 시험은 아니에요. OpenAI가 미국 시각 12월 9일 자동차 회사 Mazda와 함께한 사례로 발표했어요.

- 대상은 충돌할 때 에너지를 흡수하는 부품이에요. OpenAI의 모델 Astra가 모양을 바꾸고 충돌 시뮬레이션을 돌리는 일을 스스로 반복했어요.
- 수십 번 끝에 찾은 모양은 처음의 단순한 직사각형 기준형보다 에너지를 거의 두 배 흡수했어요. 더 가벼웠고, 차의 나머지 부분에 전달하는 최대 힘은 같은 수준으로 지켰어요.
- 공기 흐름 설계에서는 약 24시간 동안 수십 개를 시험해, 양산 중인 차의 앞쪽 패널보다 그 부위의 압력 손실(국소 총압 결손)이 12.8% 낮은 모양을 찾았어요.

**얻는 것** AI가 설계를 반복해 고치는 방식이 실제 산업 문제에 어떻게 쓰이는지 볼 수 있어요.

**지금 할 일** →AI가 「몇 퍼센트 개선」을 내놓으면 무엇과 비교했는지, 시뮬레이션인지 실물 시험인지 물어봐요.

**왜 지금** AI가 말로 답하는 것을 넘어 설계 프로그램을 직접 다루며 반복 실험을 하는 사례가 나왔어요.

함께 읽기: [GPT-6.2 Astra와 Gemini 4 Neon이 나왔고, Anthropic은 공모가를 주당 83달러로 정했어요](https://kylechoi.com/ai-trend/2026-11-19-gpt-6-2-astra-gemini-4-neon/)

출처: OpenAI · 8/10

### [세포가 약에 어떻게 반응할지 미리 짐작하는 AI, CellGemma가 공개됐어요↗](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/)

Google DeepMind가 미국 시각 12월 1일 내놓은, 후보 치료제에 사람의 세포가 어떻게 반응할지 예측하는 연구용 모델이에요. Google은 이를 공개 파운데이션 모델(여러 연구의 바탕으로 쓰도록 내놓은 모델)이라고 소개했어요.

- Google은 학계 파트너와 함께, CAR T 치료에 버티던 암세포를 다시 반응하게 만드는 약물 후보를 찾았다고 설명했어요. CAR T는 환자의 면역세포를 바꿔 암을 공격하게 하는 치료법이에요.
- 이 예측은 실험실에서 확인했다고 해요. 환자에게 효과가 입증된 치료법이나 새 약이 나왔다는 뜻은 아니에요.

**얻는 것** 이 연구에서 AI가 맡은 일은 치료법을 확정하는 것이 아니라 먼저 시험할 후보를 고르는 것이었다는 걸 알게 돼요.

**지금 할 일** →「AI가 치료제를 찾았다」는 제목을 보면 실험실 세포 단계인지, 사람에게 시험한 단계인지 확인해요.

**왜 지금** 모델이 공개돼 다른 연구자들도 예측을 직접 시험해 볼 수 있게 됐어요.

출처: Google · 7/10

## 출처

점수(n/10)는 필자가 정한 편집상의 중요도예요. 글의 날짜는 원문에 표시된 날짜를 따랐고, 미국 날짜는 미국 시각으로 적었어요.

**1차 출처**
- Gemini API 변경 기록(미국 12월 8일): https://ai.google.dev/gemini-api/docs/changelog
- Gemini Nano Banana 3 모델 문서: https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-3
- Google 공식 블로그, 검색의 Nano Banana 3(미국 12월 8일): https://blog.google/products-and-platforms/products/search/nano-banana-3-search/
- Dan Shapiro 블로그, Search Smuggling(12월 8일): https://www.danshapiro.com/blog/2026/12/search-smuggling/
- Weight Space Labs, Theta(12월 8일): https://weightspacelabs.ai/theta/
- Anthropic 릴리스 노트(미국 12월 8일, 9일): https://platform.claude.com/docs/en/release-notes/overview
- Anthropic, Workload Authorization Grant(미국 시각 12월 8일): https://claude.com/resources/articles/workload-authorization-grant
- AWS, Amazon Ergo 공개(미국 12월 1일): https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/
- NVIDIA 기술 블로그, Ergo 성능(12월 8일): https://developer.nvidia.com/blog/scale-coding-agents-with-amazon-ergo-on-nvidia-vera-rubin-and-nvidia-blackwell/
- OpenAI, AI의 물과 전기 사용(미국 12월 9일): https://openai.com/index/how-much-water-and-electricity-does-ai-use
- Vercel, State of Production AI 2026(미국 12월 9일): https://vercel.com/blog/the-state-of-production-ai-in-2026
- Google 공식 블로그, Gemini Notebook 개선(미국 12월 9일): https://blog.google/innovation-and-ai/products/gemini-notebook/better-quality-speed-gemini-notebook/
- Hugging Face, kotag-guard-0.8b: https://huggingface.co/gogamza/kotag-guard-0.8b
- OpenAI, Mazda 협업 사례(미국 12월 9일): https://openai.com/index/mazda-openai-automotive-design-astra
- Google 공식 블로그, CellGemma(미국 12월 1일): https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/

**함께 본 자료**
- The Decoder, Amazon Ergo의 가격과 라이선스 보도: https://the-decoder.com/amazon-pitches-open-weight-model-ergo-against-chinas-top-ai-but-restricts-resellers-above-20-million/
- Hacker News의 Theta 토론: https://news.ycombinator.com/item?id=50823377
- Ethan Mollick의 X 게시물: https://x.com/emollick/status/2130764603239870561

**Anthropic, OpenAI, Google, xAI 확인 결과(12월 10일 조회)**
- 확인한 공식 페이지 범위에서, 12월 8일 오전부터 12월 10일 오후까지 Anthropic, OpenAI, xAI의 새 공개 모델은 확인되지 않았어요. Google은 Nano Banana 3를 공개했어요. xAI는 공식 뉴스 페이지(사본으로 확인)와 개발자 문서의 변경 기록으로 살폈어요.
