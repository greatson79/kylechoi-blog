---
title: "Anthropic이 다음 모델의 사전학습을 최소 6주 미뤘다고 밝혔어요(11월에서 1월로)"
description: "11월 26일부터 12월 1일까지 확인한 AI 소식이에요. Anthropic의 사전학습 연기 발표와 OpenAI의 안전장치 제안, Google의 생성 AI 학습 끄기 설정, Claude API 모델 퇴역을 담았어요."
category: AI트렌드
pubDate: 2026-12-02
author: "최종학 | Kyle Choi"
tags: ["AI트렌드", "생성형 AI", "AI 에이전트", "AI 정책"]
draft: false
disclaimerRequired: false
factChecked: true
heroImage:
  src: /images/ai-trend/anthropic-pretraining-delay-six-weeks-1202-og.png
  alt: "크림색 배경 위 주황색 탁자에 남색 메트로놈과 덮인 남색 공책이 놓인 그림"
---

## 오늘의 한 줄

Anthropic의 CEO 다리오 아모데이는 미국 시각 11월 30일 자 에세이 [「We Must Pace the Frontier, Part 2」↗](https://darioamodei.com/post/we-must-pace-the-frontier-part-2)에서, 다음 모델의 사전학습을 최소 6주 미뤘다고 밝혔어요. 시작 시점을 11월에서 1월로 옮겼다고 해요. 사전학습은 모델이 방대한 데이터로 기본 능력을 익히는 첫 학습 단계예요. 에세이가 든 주된 이유는 두 가지예요. 모델 가중치(학습으로 얻은 숫자 값, 곧 모델의 본체)를 지키는 보안을 높이고, 정렬(모델이 사람이 의도한 대로 행동하게 하는 일)의 품질을 끌어올릴 시간을 벌겠다는 거예요. 안전이나 보안 사고 때문에 미룬 것은 아니라고 적었고, 1월까지 진전이 만족스럽지 않으면 더 미루겠다고 했어요.

실험으로 시작하는 규칙도 하나 있어요. 능력의 최전선을 넓히는 모델은 학습을 마친 뒤 첫 14일 동안, 다음 모델의 능력을 높이는 연구에 쓰지 않겠다는 거예요. 에세이는 AI 법안이 담아야 할 원칙 다섯 가지도 제안했어요. 위험 평가 의무, 시험과 감사, 직원 수준의 접근 권한을 받는 상주 평가자, AI가 스스로 다음 AI를 만드는 흐름에 두는 속도 제한, 최전선 능력의 속도 조절이에요. 이건 회사의 제안이고, 정해진 정책이 아니에요.

같은 에세이에는 오용을 걸러 내는 분류기를 개선할 때까지 새 최전선 모델의 일반 공개를 멈췄고 일부 출시를 뒤로 미뤘다는 문장, 최전선 모델 하나의 사내 전면 배포를 미루고 시험하는 동안 사용을 제한했다는 문장도 따로 있어요. 아모데이는 AI 개발을 멈추거나 중단하는 일은 가능하지도 바람직하지도 않다고 같은 글에 적었어요. 제 의견으로는, 이 글에서 「이미 한 일」과 「법으로 제안한 일」을 나눠 읽는 게 중요해요. 아래는 한국 시각 11월 26일 0시부터 12월 1일 오후까지 확인한 소식이에요.

## 사람들 반응

### [OpenAI는 초지능이 사람보다 얼마나 앞설지에 한도를 두자는 원칙 두 가지를 제안했어요↗](https://openai.com/index/people-must-remain-in-control-of-the-future/)

OpenAI가 미국 시각 11월 30일 자로 올린 글 「People must remain in control of the future」의 내용이에요. 글쓴이는 샘 올트먼, 그렉 브록먼, 그리고 OpenAI로 적혀 있어요. 여러 회사가 함께 쓸 기준을 만들자는 제안이고, 합의된 기준은 아니에요.

- 첫째 원칙은 초지능이 사람에 견주어 얼마나 똑똑해질지에 한도를 두자는 거예요. 초지능은 사람의 지능을 크게 넘어서는 AI를 가리키는 말이에요. 이 한도는 안전, 보안, 정렬 기술에 대한 신뢰가 쌓이고 사람의 능력이 커지면 바뀔 수 있다고 했어요.
- 둘째 원칙은 능력 임계값(넘으면 다음 단계로 치는 기준선)을 넘어설 때마다 안전장치가 충분하다는 걸 먼저 입증하자는 거예요.
- 기준으로 삼을 지표로는 다른 평가와 함께 쓰는 perplexity를 꼽았어요. OpenAI가 「모델 IQ에 가장 가까운 근사치」라고 부르는 값이에요. 첫 임계값을 넘는 조건은 모델을 지켜볼 수 있는지(모니터링 가능성)에 맞춰야 한다고 적었어요.
- OpenAI는 9월에 가장 뛰어난 모델들의 학습과 평가를 멈추고 안전·보안 작업을 했다고 밝혔어요. 글에는 "We would rather never build superintelligence than build it in a way that surrenders humanity’s control over its own future."라는 문장도 있어요. 사람이 미래의 통제권을 내주는 방식으로 만들 바에는 초지능을 만들지 않겠다는 뜻이에요.

**얻는 것** AI 회사가 「얼마나 똑똑해져도 되는가」를 두고 어떤 기준을 말하는지 원문으로 확인할 수 있어요.

**지금 할 일** →원문을 열어 「제안한 원칙」과 「이미 했다고 밝힌 일」을 다른 색으로 표시해 봐요. 9월의 학습·평가 중단은 뒤쪽이에요.

**왜 지금** 아모데이의 에세이와 날짜가 같고, 그 에세이도 OpenAI가 공개한 perplexity 기반 지표를 언급했어요. 두 글 모두 회사가 스스로 밝힌 입장이고, 법이나 업계 합의로 정해진 것은 없어요.

출처: OpenAI · 8/10

### [Google은 검색 기록은 켜 둔 채 생성 AI 학습에만 쓰이지 않게 하는 설정을 내놓는다고 밝혔어요↗](https://blog.google/products-and-platforms/products/search/search-services-history-controls/)

Google이 미국 시각 11월 30일 공식 블로그에 올린 짧은 공지예요. Search Services History(검색 서비스 이용 기록)는 그대로 켜 두고, 그 활동을 생성 AI 모델 학습에 쓰는 것만 거부할 수 있게 돼요.

- 적용 대상은 설정한 뒤의 활동이에요. 원문 표현은 「future activity」예요. 지난 기록이 어떻게 되는지는 공지에 없어요.
- 대상 서비스로는 Google 검색, 지도, 쇼핑을 들었어요.
- 새 설정은 앞으로 수개월에 걸쳐 전 세계에 순차 적용될 예정이에요. 지금 내 계정에는 안 보일 수 있어요.
- TechCrunch는 같은 날 이 공지를 「정책 후퇴」로 읽었어요. 올해 앞서 바뀐 정책에서는 검색 기록을 통째로 꺼야만 AI 학습을 막을 수 있었다는 게 TechCrunch의 설명이에요. 이건 그 매체의 해석이고, Google은 이유를 밝히지 않았다고 해요.

**얻는 것** 「기록을 남기는 일」과 「그 기록을 AI 학습에 쓰는 일」이 따로 고를 수 있는 선택이 된다는 걸 알 수 있어요.

**지금 할 일** →Google 계정에서 Search Services History 페이지를 열어 AI 학습 관련 설정이 보이는지 확인해 봐요. 안 보이면 아직 차례가 오지 않은 거예요.

**왜 지금** 배포가 수개월에 걸쳐 진행돼요. 한 번 보고 없다고 넘기지 말고 다음 달에 다시 확인할 만해요.

출처: Google 공식 블로그, TechCrunch · 8/10

## 새로 나왔어요

### [Claude API에서 Sonnet 4.5가 퇴역했고, Opus 4.8의 fast 모드가 빠졌어요↗](https://platform.claude.com/docs/en/release-notes/overview)

새 모델 소식이 아니라 오래된 모델과 옵션을 정리한 변화예요. Anthropic의 개발자용 릴리스 노트 미국 시각 11월 30일 항목에 적힌 내용이에요. API는 프로그램이 Claude를 불러 쓰는 창구이고, 퇴역은 그 모델을 더는 부를 수 없게 됐다는 뜻이에요.

- Claude Sonnet 4.5(모델 ID `claude-sonnet-4-5-20250929`, `claude-sonnet-4-5`)는 Claude API에서 퇴역했어요. 이 모델로 보내는 요청은 이제 모두 오류를 돌려줘요. Anthropic은 Claude Sonnet 5.5로 옮기라고 권했어요. 모델 ID는 코드에서 어떤 모델을 부를지 적는 이름이에요.
- Claude Opus 4.8은 fast 모드만 없어졌어요. 요청에 `speed: "fast"`를 붙여 `claude-opus-4-8`을 부르면 오류가 나요. 릴리스 노트는 Opus 4.8 자체는 계속 쓸 수 있다고 적었어요.
- Opus 4.8에 남으려면 요청에서 `speed`를 빼면 돼요. fast 모드를 계속 쓰려면 Claude Opus 5.5로 옮기라고 안내했어요.
- GitHub도 같은 날 Copilot의 모든 기능에서 Claude Opus 4.8 (fast)을 지원 중단했다고 [공지했어요↗](https://github.blog/changelog/2026-11-30-claude-opus-4-8-fast-deprecated-on-november-30-2026). Anthropic이 이 모델의 접근을 끝내기로 한 데 따른 조치라고 설명했어요.

**얻는 것** 내가 쓰는 자동화나 앱이 갑자기 오류를 낼 때 모델 퇴역부터 의심해 볼 수 있어요.

**지금 할 일** →Claude API를 쓰는 코드와 설정에서 `claude-sonnet-4-5`와 `speed`를 검색해 봐요. 나오면 릴리스 노트가 연결한 이전 안내를 따라 바꿔요.

**왜 지금** 예고가 아니라 이미 적용된 변화예요. 릴리스 노트는 다른 플랫폼의 적용 날짜는 모델 지원 중단 문서에서 따로 확인하라고 했어요.

출처: Claude 개발자 문서, GitHub · 8/10

### [AWS는 AI 업무 도구 Quick에 문서·스프레드시트·슬라이드 도구를 더한다고 발표했어요↗](https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work)

Amazon이 미국 시각 11월 30일에 올린 발표예요. 이름은 Quick Docs, Quick Sheets, Quick Slides이고, 아직 써 볼 수 있는 제품이 아니라 미리보기(정식 출시 전에 일부에게 먼저 여는 단계) 일정이 잡힌 상태예요.

- Quick Docs는 12월부터, Quick Sheets와 Quick Slides는 2027년 1월에 미리보기로 제공할 예정이에요.
- AWS는 사람과 에이전트(사람 대신 여러 단계의 일을 이어서 하는 AI)가 같은 파일에서 함께 일하도록 설계했다고 설명했어요. 에이전트가 데이터를 최신으로 유지하고, 댓글을 달거나 답하고, 수정 내역이 남는 편집을 한다고 해요. 에이전트의 커서가 따로 보여서 어디를 고치는지 알 수 있다고도 했어요.
- AWS는 Quick Docs의 바탕 기술을 Amazon 직원 15만 명 이상이 매달 쓰고 있다고 밝혔어요. 회사가 밝힌 수치예요.
- 요금은 TechCrunch가 AWS Quick이 사용자 1인당 월 20달러부터라고 전했어요. 제가 연 Amazon 발표문 본문에는 요금이 없었어요. TechCrunch는 이 발표를 Microsoft와 Google에 새 경쟁자가 생겼다고 표현했는데, 그건 매체의 표현이에요.

**얻는 것** 문서 도구 안에서 AI가 「같이 편집하는 동료」처럼 움직이는 방식이 어떤 모습인지 미리 알아 둘 수 있어요.

**지금 할 일** →회사에서 AWS를 쓴다면 담당자에게 Quick 미리보기 신청 계획이 있는지 물어봐요. 지금 쓰는 문서 도구에서는 AI가 고친 부분이 수정 내역으로 남는지 확인해 봐요.

**왜 지금** 미리보기 일정이 12월과 2027년 1월로 나뉘어 있어요. 정식 출시일은 발표문에 없어요.

출처: About Amazon, TechCrunch · 7/10

### [KT가 자체 AI 모델 「믿:음 K 3.0 프로」를 공개한다고 밝혔어요↗](https://www.aitimes.com/news/articleView.html?idxno=217929)

AI타임스의 11월 30일 보도예요. KT의 발표 자료는 제가 직접 열지 못해서, 아래 수치와 설명은 KT가 밝힌 내용을 전한 보도 기준이에요.

- 전체 매개변수 1,200억 개(120B) 가운데 추론할 때는 약 120억 개(12B)만 활성화한다고 해요. 매개변수는 모델이 학습하며 조정한 숫자이고, 추론은 모델이 답을 만들어 내는 과정이에요. 답할 때마다 전체가 아니라 필요한 일부만 쓴다는 뜻이에요.
- KT는 최대 80% 적은 연산 자원으로도 AI를 운영할 수 있다고 강조했어요. 추론 때 엔비디아 GPU(AI 연산에 쓰는 칩) 「B200」 한 장으로도 돌릴 수 있는 구조라고 했어요. 둘 다 KT의 주장이에요.
- 코딩과 도구 활용, 여러 시스템을 잇는 업무 자동화 능력을 강화했다고 KT는 설명했어요.
- 지금은 프리뷰(시험판) 단계예요. 보도에 따르면 KT의 「토큰팩토리」와 오픈라우터(OpenRouter.ai)에 프리뷰 버전이 적용돼 있고, 정식 버전과 기술 보고서는 연내에 공개할 예정이에요.

**얻는 것** 모델 발표에서 「전체 크기」와 「답할 때 실제로 쓰는 크기」를 나눠 읽는 법을 익힐 수 있어요.

**지금 할 일** →써 보고 싶다면 프리뷰가 올라온 곳에서 평소 업무 질문 몇 개를 그대로 넣어 봐요. 도입 판단은 기술 보고서가 나온 뒤에 수치의 측정 조건을 확인하고 해요.

**왜 지금** 정식 버전과 기술 보고서가 연내로 예고돼 있어요. 그때까지 성능과 연산 절감 수치는 회사 발표로만 확인돼요.

출처: AI타임스 · 7/10

## 한 입 지식

### [에이전트를 지켜보는 감시기가 다듬은 공격에는 23% 가까이 놓쳤다는 영국 연구가 보도됐어요↗](https://the-decoder.com/new-study-casts-doubt-on-how-ai-companies-test-the-safety-systems-meant-to-keep-their-agents-in-check/)

The Decoder의 11월 28일 보도예요. 연구를 낸 곳은 영국 AI 보안 연구소(AISI)이고, 논문 원문은 제가 직접 열지 못했어요. 감시기는 AI 에이전트의 행동 기록을 읽고 위험한 행동을 골라내 사람에게 알리는 자동 안전장치예요.

- 연구진은 OpenAI가 예전에 실제 운영에 썼던 GPT-5.4 기반 감시 시스템을 사례로 삼았어요. 과제 30개와 운영 조건은 그대로 두고 공격 방법만 바꿨어요.
- 앞선 연구에 나온 표준 공격에서는 감시기가 해로운 행동의 0.2~0.5%만 놓쳤어요.
- 감시기를 속이도록 다듬은 공격(최적화 공격)에서는 놓친 비율이 올라갔어요. 지시문을 두 차례 고쳤을 때 6.4%, 에이전트를 따로 훈련시켰을 때 20.8%, 성공한 공격의 기록을 사후에 고쳐 썼을 때 23% 가까이였다고 해요.
- 공격은 GPT-5.4에 직접 맞춰 다듬은 게 아니라 다른 대리 감시기를 상대로 다듬은 것이었어요. 보도에 따르면 연구는 모의 공격 시험만으로는 감시기가 실제 사용에서 버틴다고 보일 수 없다고 결론 냈어요.

**얻는 것** 「시험에서 거의 다 잡았다」는 말을 들으면 어떤 공격으로 시험했는지부터 물어야 한다는 걸 알 수 있어요.

**지금 할 일** →에이전트에게 일을 맡길 때 자동 감시만 믿지 말고, 되돌리기 어려운 작업(삭제, 결제, 권한 변경)에는 사람이 확인하는 단계를 따로 둬요.

**왜 지금** 이 수치는 감시기 하나와 과제 30개로 한 사례 연구에서 나왔어요. 모든 감시기가 23%를 놓친다는 뜻으로 읽으면 안 돼요.

출처: The Decoder · 8/10

### [Anthropic은 서버 펌웨어에서 18년 동안 드러나지 않은 취약점을 찾아 고친 과정을 공개했어요↗](https://www.anthropic.com/research/server-firmware-vulnerability)

Anthropic이 미국 시각 11월 30일에 올린 글이고, 아래는 회사가 스스로 설명한 내용이에요. 펌웨어는 기기가 켜질 때 운영체제보다 먼저 도는 기본 소프트웨어예요. 문제가 나온 EDK II는 대부분의 서버 펌웨어가 바탕으로 삼는 오픈소스 프로젝트라고 해요.

- Anthropic은 9월 초에 공개하지 않은 내부 연구 모델로 EDK II의 네트워크 코드를 분석해 CVE-2026-97631을 찾았다고 밝혔어요. CVE는 공개된 보안 취약점에 붙이는 고유 번호예요.
- 이 취약점은 원격 코드 실행 유형이에요. 네트워크 너머의 공격자가 대상 기기에서 자기 코드를 돌릴 수 있게 되는 결함을 말해요. 코드는 2008년 4월부터 있었다고 해요.
- 조건이 붙어요. 글에 따르면 서버가 네트워크로 부팅하는 동안 그 서버에 네트워크로 닿을 수 있어야 하고, 내장 디스크로만 부팅하는 시스템은 영향을 받지 않아요.
- Claude가 만든 패치를 팀이 검증해 관리자들에게 전달했고, 관리자들이 다듬은 판을 10월 15일에 EDK II 기준 코드에 병합했어요. Google의 한 팀도 비슷한 시기에 따로 같은 결함을 찾았다고 적었어요.

**얻는 것** AI가 취약점을 찾는 일과, 고친 코드가 실제 기기까지 도착하는 일 사이에 시간 차가 있다는 걸 알 수 있어요.

**지금 할 일** →서버를 운영하는 팀이라면 네트워크 부팅을 쓰는 장비가 있는지, 그 설치용 네트워크가 분리돼 있는지 확인하고 제조사의 펌웨어 업데이트 공지를 챙겨 봐요.

**왜 지금** 기준 코드는 고쳐졌지만, Anthropic은 수정이 제조사별 펌웨어를 거쳐 실제 장비에 닿기까지 수개월이 걸릴 것으로 예상했어요.

출처: Anthropic · 8/10

## 이거 써보세요

### [Claude의 새 프로젝트가 Team·Enterprise 요금제에 베타로 열렸어요↗](https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise)

Anthropic의 미국 시각 11월 30일 글이에요. 지금까지 프로젝트는 대화와 파일, 지침을 묶어 두는 폴더였어요. 새 프로젝트에는 코디네이터라는 중심 대화가 하나 있고, 여기에 할 일을 말하면 Claude가 스레드(일감마다 따로 열리는 작업 줄기)를 만들어 일을 나눠요.

- 요청과 수정 사항을 떠오르는 대로 보내면 Claude가 각각을 스레드로 나눠 동시에 진행한다고 해요. 끝난 일과 내 확인이 필요한 일을 한곳에서 볼 수 있어요.
- 웹과 데스크톱 앱, 모바일 앱에서 쓸 수 있어요.
- 조직 소유자(Owner)가 조직 설정에서 켜야 해요. 대상 Team 조직은 소유자가 꺼 두기를 고르지 않으면 12월 9일부터 기본으로 켜지기 시작하고, Enterprise는 소유자가 켤 때까지 꺼져 있어요.
- 쓸 수 없는 조직도 있어요. HIPAA(미국 의료정보 보호법) 대응 구성, 데이터 무보관(zero data retention, Claude Code 포함), 고객 관리 암호화 키, 일부 맞춤 데이터 보관 설정을 쓰는 조직과 Amazon Bedrock 같은 외부 제공자를 거쳐 쓰는 조직이에요.

**얻는 것** 여러 대화창을 오가던 일을 대화 하나에서 맡기고 진행 상황을 모아 볼 수 있어요.

**지금 할 일** →Team이나 Enterprise를 쓴다면 소유자에게 프로젝트 설정이 켜져 있는지 물어봐요. 켜져 있으면 사이드바의 Projects에서 「New project」로 작은 일 하나를 맡겨 봐요.

**왜 지금** 베타이고 설정이 순차 적용 중이라 내 조직에는 아직 안 보일 수 있어요. 글은 프로젝트가 대화 하나보다 요금제 한도를 더 빨리 쓴다고도 적었어요. 기존 프로젝트는 「클래식 프로젝트」라는 이름으로 그대로 쓸 수 있어요.

출처: Claude 공식 사이트 · 8/10

### [Claude Code 2.1.333은 코드 검토가 저장소의 REVIEW.md를 따르게 했어요↗](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)

Claude Code는 터미널과 코드 편집기에서 쓰는 Anthropic의 코딩 에이전트예요. 지난 편에서 소개한 2.1.332의 다음 버전이에요. 공식 변경 기록에는 날짜가 없고, 패키지 저장소 npm의 게시 시각은 한국 시각 12월 1일 오전 4시 4분(미국 시각 11월 30일)이에요.

- `/code-review`(코드 검토 명령)에 REVIEW.md 지원이 생겼어요. 내 컴퓨터에서 돌리는 검토가 저장소 기본 브랜치의 맨 위 폴더에 있는 REVIEW.md를 따라요. 팀이 검토 기준을 파일 하나에 적어 둘 수 있다는 뜻이에요.
- 워크플로에서 돌고 있는 에이전트 가운데 하나만 멈추고 나머지는 계속 가게 할 수 있어요.
- 모드(mods)를 만드는 사람이 쓰는 항목도 여럿 더해졌어요.

**얻는 것** 「우리 팀은 코드를 이렇게 검토한다」는 기준을 AI 검토에도 똑같이 적용할 수 있어요.

**지금 할 일** →터미널에서 `claude --version`으로 버전을 확인해요. 저장소 기본 브랜치 맨 위에 REVIEW.md를 만들어 꼭 볼 항목 세 가지만 적고 `/code-review`를 돌려 봐요.

**왜 지금** 제 의견으로는 검토 기준을 대화 때마다 다시 말하지 않고 파일로 남기는 쪽이 팀에서 쓰기 편해요.

출처: Claude Code 공식 변경 기록, npm · 7/10

## 신기한 AI

### [블랙프라이데이에 AI 쇼핑 에이전트 거래량이 직전 기록보다 36% 늘었다고 보도됐어요↗](https://the-decoder.com/some-shoppers-let-ai-agents-spend-more-than-10000-on-black-friday-stripe-data-shows/)

The Decoder의 11월 29일 보도예요. 결제 회사 Stripe의 직원이 Stripe와 Link의 데이터를 들어 쓴 글을 전한 것이고, 그 글은 제가 직접 열지 않았어요. AI 쇼핑 에이전트는 사람 대신 상품을 고르고 결제까지 하는 AI예요.

- 거래량은 직전 최고 기록보다 36% 늘었어요.
- 직전 금요일과 견주면 지출은 95%, 구매 건수는 71%, 이용자 수는 49% 늘었다고 해요.
- 쇼핑한 사람의 3분의 1은 AI 에이전트를 처음 썼어요. 지출이 가장 큰 분야는 소매였고, 구매 금액은 1달러에서 1만 달러 넘는 것까지 있었다고 해요.
- 빠진 숫자도 있어요. The Decoder는 Stripe가 절대 금액이나 전체 전자상거래에서 차지하는 비중을 밝히지 않는다고 적었고, 실제 규모는 아직 작을 가능성이 크다고 봤어요.

**얻는 것** 「몇 % 늘었다」는 수치를 볼 때 바탕이 되는 전체 규모가 공개됐는지 확인하는 습관을 얻어요.

**지금 할 일** →AI에게 결제를 맡겨 볼 생각이라면 한도 금액과 결제 전 확인 단계를 설정할 수 있는지부터 찾아봐요.

**왜 지금** 증가율은 Stripe와 Link의 결제 데이터에서 나온 값이에요. AI 쇼핑이 얼마나 퍼졌는지 보여 주는 전체 통계는 아니에요.

출처: The Decoder · 7/10

### [ETRI가 주제 선정부터 논문 작성까지 스스로 하는 연구 에이전트 「유라」를 개발했다고 밝혔어요↗](https://www.aitimes.com/news/articleView.html?idxno=217859)

AI타임스의 11월 27일 보도예요. 한국전자통신연구원(ETRI)은 11월 26일에 자율 연구 AI 에이전트 「유라(YouRA)」를 개발했다고 밝혔어요. ETRI의 발표 자료와 논문은 제가 직접 열지 못했고, 성능 수치는 ETRI가 밝힌 값이에요.

- 유라는 학술대회 워크숍의 논문 모집 공고를 넣으면 연구 방향과 주제를 정하고, 가설 수립과 실험, 결과 분석을 거쳐 논문을 써요.
- 실험에 실패하면 먼저 코드를 고쳐 다시 검증해요. 그래도 안 풀리면 가설을 다시 짜거나 연구 문제를 정하는 단계로 돌아가요.
- 연구를 하는 AI와 각 단계가 끝났는지 판단하는 AI를 나눴어요. 가설, 실험 결과, 검증 근거, 실패 이력도 따로 저장해 단계마다 참조하게 했다고 해요.
- ETRI 연구진 논문에 따르면 두 AI 분석 도구가 모두 실제 데이터로 실험했다고 판정한 논문이 30편 가운데 27편이었어요. 한계도 같이 보도됐어요. 논문 종합점수는 10점 만점에 4~5점대에 머물렀다고 해요.

**얻는 것** AI에게 긴 일을 맡길 때 「일하는 쪽」과 「끝났는지 판정하는 쪽」을 나누는 설계를 참고할 수 있어요.

**지금 할 일** →AI에게 조사나 분석을 시켰다면 결과를 받기 전에 「실제로 돌린 것」과 「가정한 것」을 따로 적게 하고, 완료 여부는 다른 대화에서 다시 확인해 봐요.

**왜 지금** 제 의견으로는 스스로 연구하는 AI에서 눈여겨볼 지점이 결과물보다 그 결과를 어떻게 검증했는지로 옮겨 가고 있어요. 이 보도도 점수가 아직 높지 않다는 점을 함께 전했어요.

출처: AI타임스 · 7/10

## 출처

점수(n/10)는 필자가 정한 편집상의 중요도예요. 글의 날짜는 원문에 표시된 날짜를 따랐고, 미국 날짜는 미국 시각으로 적었어요.

**1차 출처**
- 다리오 아모데이, We Must Pace the Frontier, Part 2(미국 11월 30일): https://darioamodei.com/post/we-must-pace-the-frontier-part-2
- OpenAI, People must remain in control of the future(미국 11월 30일): https://openai.com/index/people-must-remain-in-control-of-the-future/
- Google 공식 블로그, Search Services History의 AI 학습 설정(미국 11월 30일): https://blog.google/products-and-platforms/products/search/search-services-history-controls/
- Claude 개발자 문서 릴리스 노트, Sonnet 4.5 퇴역과 Opus 4.8 fast 모드 제거(미국 11월 30일): https://platform.claude.com/docs/en/release-notes/overview
- GitHub Changelog, Claude Opus 4.8 (fast) 지원 중단(미국 11월 30일): https://github.blog/changelog/2026-11-30-claude-opus-4-8-fast-deprecated-on-november-30-2026
- About Amazon, AWS Quick 발표(미국 11월 30일): https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work
- Anthropic, 서버 펌웨어 취약점(미국 11월 30일): https://www.anthropic.com/research/server-firmware-vulnerability
- Claude, 새 프로젝트 베타(미국 11월 30일): https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise
- Claude Code 변경 기록, 2.1.333: https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md
- npm, Claude Code 패키지 게시 시각: https://registry.npmjs.org/@anthropic-ai/claude-code

**언론 보도**(관련 1차 원문을 열지 않은 항목은 「1차 미열람」 표시)
- TechCrunch, Google의 AI 학습 정책(미국 11월 30일): https://techcrunch.com/2026/11/30/google-backtracks-on-controversial-ai-training-policy/
- TechCrunch, Amazon의 문서·스프레드시트·슬라이드 도구(미국 11월 30일): https://techcrunch.com/2026/11/30/amazon-launches-ai-native-docs-sheets-and-slides-to-challenge-microsoft-and-google/
- AI타임스, KT 믿:음 K 3.0 프로(11월 30일): https://www.aitimes.com/news/articleView.html?idxno=217929 · 1차 미열람
- The Decoder, 영국 AISI의 감시기 연구(11월 28일): https://the-decoder.com/new-study-casts-doubt-on-how-ai-companies-test-the-safety-systems-meant-to-keep-their-agents-in-check/ · 1차 미열람
- The Decoder, 블랙프라이데이 AI 쇼핑 에이전트(11월 29일): https://the-decoder.com/some-shoppers-let-ai-agents-spend-more-than-10000-on-black-friday-stripe-data-shows/ · 1차 미열람
- AI타임스, ETRI 유라(11월 27일): https://www.aitimes.com/news/articleView.html?idxno=217859 · 1차 미열람

**Anthropic, OpenAI, Google, xAI 확인 결과(12월 1일 조회, 12월 2일 다시 확인)**
- 공식 뉴스 페이지와 변경 기록 기준으로, 한국 시각 11월 26일 0시부터 12월 1일 조회 시점까지 새 모델 발표는 네 곳 모두 없었어요. Anthropic의 미국 시각 11월 30일 항목은 모델 퇴역과 기능 변경이에요. xAI는 뉴스 페이지가 직접 접속을 받지 않아, 개발자 문서의 변경 기록과 공식 뉴스 페이지의 사본으로 확인했어요.
