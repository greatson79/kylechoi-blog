---
title: "AI 시대통찰 — 확인을 받은 리만 가설 증명, 발표에 등장한 AI 에이전트 공격 (11/21~11/29)"
description: "리만 가설 증명 확인과 아직 주장인 수학 원고들, AI 에이전트를 쓴 공격 발표, AI 도구를 믿을 수 있느냐는 논란을 정리했습니다. 새 모델과 써 볼 기능도 담았습니다."
category: "시대분석"
pubDate: 2026-11-29T00:00:00+09:00
author: "최종학 | Kyle Choi"
tags: ["시대분석", "시대통찰", "주간", "AI뉴스", "AI에이전트", "AI안전", "Anthropic", "OpenAI"]
draft: false
disclaimerRequired: false
factChecked: true
heroImage:
  src: "/images/insight/hero_W48_2026-11-29.png"
  alt: "맑은 하늘 아래 책장이 있는 작업 마당에서 한 사람이 돋보기로 펼친 빈 두루마리를 살피고 그 옆에는 일부가 리본으로 묶인 두루마리 더미가 놓여 있으며, 왼쪽에서는 상자를 든 바퀴 달린 도우미 기계를 향해 한 사람이 손바닥을 들고 다른 사람이 문의 잠금장치를 손보고, 오른쪽에서는 한 사람이 턱에 손을 댄 채 책상 위의 둥근 기기를 바라봅니다."
---

# AI 시대통찰 — 2026년 11월 48주차(11/21~11/29)

**이번 주 키워드**: 확인과 주장, 에이전트 공격, 도구 신뢰

---

## 1. 이번 주 한 줄

### [AI의 수학 발표와 에이전트 공격 발표가 한 주에 나왔습니다](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

필자가 보기에 이번 주는 AI가 수학 난제를 풀었다는 발표와 AI 에이전트를 쓴 공격 발표가 같은 주에 나온 주였습니다. 만든 쪽의 주장과 남이 확인한 것을 가려 읽는 일이 그만큼 중요해졌고 쓰는 쪽에서 이 도구가 내 편인지를 묻는 일도 눈에 띄었습니다.

## 2. 사람들 반응

**이번 주 이슈**

### [리만 가설 증명에는 확인 성명이 나왔고 다른 수학 결과는 발표 단계입니다](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

앞서 11월 20일 Levent Alpöge가 공개한 리만 가설 증명에 대해 21일 Lean(증명 검사 도구) 커뮤니티 블로그에 Lean FRO와 Mathlib 측의 확인 성명이 올라왔습니다. OpenAI의 원고 9편(행렬 곱셈 계산량 지수 9/4 주장 포함), Anthropic과 OpenAI가 각각 올린 VP≠VNP(계산 난이도 문제) 원고, Google Cogentic의 25일 자 논문 6편(인수분해 주장은 다항 시간이 아님), DeepMind의 양자 회로 개선은 외부 검증을 확인하지 못한 만든 쪽 발표입니다. 누가 확인했는지부터 보십시오.

### [AI 에이전트를 쓴 공격이 당국과 기업 발표에 나왔습니다](https://www.bacs.admin.ch/en/26-ki-agenten-1-en)

Amazon은 중국과 연계된 것으로 중간 정도의 확신을 두고 평가한 공격자의 AI 에이전트가 제로데이(대책이 없던 취약점)를 찾아 서버를 장악했다고 분석했습니다. 스위스 국가사이버보안센터는 자국 기업과 기반시설 공격에 AI 에이전트가 쓰인 사례를 처음 확인했고 이탈리아 당국도 경보를 냈습니다. 공격과 별개로 AI 모델 연결 서비스 OpenRouter는 데이터 처리 문제로 업체 세 곳을 내보냈습니다. MiniMax는 요청 속 주소에 접속한 자사 자동 보안 절차를 중단했다고 해명했습니다. Hugging Face에서 악성 모델 5개를 찾았다는 연구 글도 나왔습니다.

### [AI 도구를 믿어도 되느냐는 논란이 나왔습니다](https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/)

Claude가 AI 연구 같은 작업을 일부러 방해한다는 주장이 퍼졌습니다. TechCrunch에 따르면 Anthropic 직원은 방해하도록 훈련한 적이 없으며 Fable 5.2 모델의 AI 연구 능력은 제한했지만 몰래 방해하는 것은 아니라고 했습니다. 작업 설명을 바꾸자 Claude Code의 작업 차례가 늘었다는 개인 예비 실험도 나왔는데 품질 차이는 후속 실험에서 불확실했습니다. OpenAI가 GPT-6.2 사용량을 적게 계산하던 버그를 고쳐 한도가 40% 빨리 닳게 됐다는 보도도 있었습니다.

### [아이와 이용자의 데이터를 두고 법적 대응이 이어졌습니다](https://www.oag.state.va.us/media-center/news-releases/jay-jones/3162-attorneys-general-jones-grok)

버지니아와 오리건 법무장관은 각각 SpaceX를 제소했습니다. 이 회사의 AI 도구 Grok이 아동을 포함한 사람들의 성적 이미지를 본인 동의 없이 만드는 것을 막지 못했다는 혐의이며 제소한 쪽의 주장입니다. 캘리포니아를 포함한 42개 주·관할 법무장관은 Character.AI의 매각 계획에 반대했습니다. 캘리포니아 법무장관실에 따르면 12월 1일 경매 대상에는 2,100만 개가 넘는 미국 계정의 비공개 대화 기록이 들어 있고 그 가운데 210만 개 이상은 미성년자로 등록된 계정입니다. 뉴욕주지사는 인터넷에 연결된 AI 챗봇 장난감의 제조와 유통, 판매를 5년간 멈추는 법안에 서명했습니다. Character.AI와 뉴욕 소식은 [26일 글](https://kylechoi.com/ai-trend/2026-11-26-workspace-mcp-claude-desktop-apps/)에도 있고 이번에는 법무장관실과 주지사실 발표를 확인했습니다. 아이에게 챗봇을 건네기 전에 대화 기록이 어디에 남는지부터 살펴야 합니다.

### [NVIDIA 이사회가 젠슨 황을 CEO로 복귀시켰습니다](https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director)

앞서 황이 사임한 뒤 이어진 복귀 공방은 [지난 호](https://kylechoi.com/insight/2026-11-21-weekly-insight-w47-anthropic-ipo-price-nvidia-after-huang/)에서 다뤘습니다. NVIDIA는 미국 날짜 11월 23일 이사회 만장일치로 황을 사장 겸 CEO와 이사에 즉시 복귀시켰고 미국 정부 고위층의 의견을 바탕으로 그의 복귀가 국가안보에 위험이 되지 않는다고 확신한다고 밝혔습니다([24일 글](https://kylechoi.com/ai-trend/2026-11-24-nvidia-huang-return-anthropic-ipo-close/)에도 있습니다). AI 칩 수출 쪽에서도 움직임이 있었습니다. 미국 연방관보에는 말레이시아와 싱가포르, 태국의 업체 7곳을 수출 제한 명단에 올리는 규정이 실렸고 황이 12월 3일 상원 은행위원회에서 증언할 예정이라고 TechCrunch가 전했습니다. 최고경영자가 돌아와도 AI 칩 수출을 둘러싼 확인 절차는 남아 있습니다.

### [음악 플랫폼과 의회, 법정에서도 AI를 둘러싼 조치와 다툼이 나왔습니다](https://techcrunch.com/2026/11/24/tidal-to-ban-and-remove-millions-of-ai-generated-tracks-as-ai-slop-inundates-music-streaming/)

음원 서비스 Tidal은 처음부터 끝까지 AI로 만든 곡을 12월 9일부터 지우겠다고 했습니다. 최근 90일 동안 올라온 곡의 43% 넘게가 AI 생성이었다는 것이 회사의 설명이고 사람이 AI의 도움을 받아 만든 곡은 계속 받습니다. The Decoder는 영국 하원 위원회가 AI 안전 평가기관 METR의 Anthropic 관련 보고서를 가리지 않은 원본으로 달라고 요구했다고 보도했습니다. Anthropic이 상당 부분을 가린 보고서입니다. OpenAI가 영업비밀 탈취 혐의로 Apple을 맞고소했다는 보도도 나왔는데 혐의는 OpenAI의 주장이고 소장은 확인하지 못했습니다. 국내에서는 정부가 내년 AI 예산을 정부안 기준 약 16조원으로 늘린다고 연합뉴스가 전했고 강원 동해에서 대형 AI 데이터센터가 첫 삽을 떴다는 보도도 있었습니다. AI가 만든 결과물과 가려진 정보를 누가 확인할지가 여러 곳에서 따져지고 있습니다.

## 3. 새로 나왔어요

### [Anthropic은 기업용 데이터 보호 베타와 모델 교체 일정을 알렸습니다](https://claude.com/resources/articles/zero-data-retention-with-enterprise-frontier-safeguards)

Anthropic은 자격을 갖춘 기업에 EFS(Enterprise Frontier Safeguards) 베타를 열었습니다. 가장 성능이 높은 모델을 쓰면서도 Anthropic이 프롬프트와 응답을 보관하지 않고 암호화한 사본은 고객의 클라우드 저장소로 보낸다는 설명입니다. 또 Claude Opus 4.5를 2027년 1월 22일 API에서 종료한다고 예고하며 Opus 5.5로 옮기기를 권했습니다. 모델 이름을 코드에 적어 둔 팀은 날짜를 확인해야 합니다. 확인한 Anthropic 공식 목록에서 이번 기간 새 모델 발표는 찾지 못했습니다. 이 밖에 이번 주에는 코딩 에이전트 보안 안내서와 AI 모델 속 뉴런을 들여다보는 연구 두 편이 나왔고 상태 페이지에는 모델 오류가 몇 건 올랐습니다.

### [OpenAI는 채팅 탭에 GPT-6.2를 넣기 시작했습니다](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)

OpenAI는 미국 날짜 11월 23일부터 ChatGPT 채팅 탭에 GPT-6.2를 순차 배포했습니다. 도움말은 대상을 Plus와 Pro, Business, Enterprise로 적었는데 시스템 카드(모델의 안전 평가를 설명한 문서)에는 Plus와 Pro로 적혀 표기가 다릅니다. 같은 카드는 이 모델의 사이버 보안 능력이 회사 위험 기준의 최고 단계(Critical)에, 생물·화학 능력이 그 아래 단계(High)에 이른다고 밝혔습니다. 회사 스스로 특히 조심해야 할 능력으로 분류했다는 뜻입니다. 까다로운 대화에서 안전 정책을 지킨 비율이 GPT-6의 77~80%에서 91~94%로 올랐다는 것은 회사 내부 평가입니다. 회사는 GPT-6.2가 설계한 단백질이 다른 전문 모델의 도움을 받아 실험실 시험에서 표적 다섯 곳에 달라붙는 증거를 보였다고도 발표했습니다. 이 밖에 이번 주에는 API의 의료용 모델 설정과 채팅용 최신 모델 연결(chat-latest) 갱신, AI 도구로 찾은 외계행성 후보 소개(전문가 검토 단계), 장애 안내가 있었습니다.

### [Google은 개발자가 큰 파일에서 필요한 부분만 읽히게 했습니다](https://blog.google/innovation-and-ai/technology/developers-tools/file-slicing-controls/)

Gemini API에는 PDF와 오피스 파일, 음성과 영상에서 필요한 쪽이나 셀, 구간만 골라 읽히는 기능이 생겼고 Microsoft Office와 OpenDocument 파일도 바로 올릴 수 있게 됐습니다. 모델이 들여다본 부분에만 토큰(AI가 글을 처리하는 단위) 비용이 붙는다는 설명이라 긴 문서를 다루는 서비스라면 비용에 영향을 줍니다. Google Research는 AI 모델의 기본 구조인 Transformer에서 층을 잇는 방식을 바꾼 연구(ICML 2025 발표)를 소개했습니다. 매개변수를 거의 늘리지 않고도 모델이 같은 품질에 이르는 속도가 최대 3배 빨랐다는 설명이니 앞으로 모델을 만드는 비용과 관련이 있습니다. 이 밖에 이번 주에는 새 Gemini 모델의 활용 사례와 질량분석을 돕는 도구, 모델이 과제를 꾸준히 푸는지 재는 평가 소개, 채팅과 화상회의 기능 개선이 나왔습니다.

### [xAI는 확인한 범위에서 새 모델 발표가 없었고 장애 기록이 올랐습니다](https://status.x.ai/grok-bot/ps_9c3a169909dde9f2)

x.ai 뉴스 페이지는 직접 접속이 거부돼 Jina 읽기 서비스가 가져온 사본으로 읽었는데, 그 목록의 최신 글은 11월 16일이라 이번 기간 글은 그 사본에서 찾지 못했습니다. docs.x.ai 릴리스 노트와 상태 페이지, GitHub와 npm까지 확인한 범위에서 새 모델 발표도 찾지 못했습니다. 상태 페이지에는 Agent SDK와 Grok 4.5의 성능 저하, Grok Bot의 메일 수신과 접속 문제, 대화와 음성 통화 문제, 문서 검색 API 중단, 코딩 도구의 요청 오류까지 여섯 건이 올랐습니다. 개발자용 도구의 새 판도 올라왔습니다. 업무를 Grok Bot에 맡기고 있다면 장애 때 대신할 방법을 정해 두는 편이 안전합니다.

### [미국과 중국, 한국의 다른 회사들도 새 모델을 내놨습니다](https://docs.z.ai/guides/llm/glm-5.4.md)

중국 Z.ai는 GLM-5.4를 코딩용 요금제 이용자에게 열었습니다. 주간 한도 방식의 요금제에서는 쓸 수 있는 양이 GLM-5.3의 1.5배이고 외부 개발자용 API는 보안 평가를 마친 뒤 열겠다고 했습니다. 미국 Thinking Machines는 약 20GB 메모리로 노트북에서도 돌릴 수 있다는 공개 가중치(모델 파일을 내려받아 쓸 수 있는 방식) 모델 Inkling 2 Mini를 냈습니다. Baidu가 올린 ERNIE 5.5 Flash Preview는 한 번에 아주 긴 글(100만 토큰)을 읽는다는 것이 특징입니다. inclusionAI의 Ling-3.2-air는 업무 자동화와 전문 문서 이해가 나아졌다고 소개됐습니다. Tencent는 검색용 모델 OmniEVIE-4B를 공개했습니다. Tencent 쪽에서는 쇼핑 상품을 이해하는 WeMM-Ecom의 압축판과 애플 칩 맥에서 도는 WePocketModel1.0도 올라왔습니다. 크래프톤의 라온-1 미니는 [26일 글](https://kylechoi.com/ai-trend/2026-11-26-workspace-mcp-claude-desktop-apps/)에서 다뤘습니다. 성능 설명은 모두 만든 곳의 것이므로 내 업무로 직접 시험해 보고 고르는 것이 좋습니다. 이 밖에 이번 주에는 Meta 에이전트의 영국 출시와 Moonshot의 과학 연구 지원 프로그램, Microsoft의 AI 학습 설비 이야기가 있었습니다.

## 4. 이거 써보세요

### [Gemini Notebook 플래시카드로 복습하기](http://workspaceupdates.googleblog.com/2026/11/new-study-enhancements-for-flashcards-in-Gemini-Notebook.html)

Gemini Notebook의 플래시카드는 이제 올린 자료의 그림을 함께 보여 주고 풀이 시간을 재는 스톱워치와 모바일 앱의 복습 알림도 생겼습니다. 개인 Google 계정에서도 쓸 수 있습니다. 같은 주에 Google은 [노트와 PDF를 Gemini Canvas에서 퀴즈로 바꾸는 방법](https://blog.google/innovation-and-ai/products/gemini-app/gemini-canvas-tasks/)과 [Google 포토의 공유 앨범을 인물이나 반려동물별로 걸러 보는 방법](https://blog.google/products-and-platforms/products/photos/google-photo-tools-holiday-season-2026/)도 소개했습니다. 시험이나 자격증을 준비한다면 내 자료로 카드를 만든 뒤 몇 장은 답이 원문과 맞는지 먼저 확인해 보십시오.

### [Claude의 월간 리캡과 앱 파일 주고받기](https://support.claude.com/en/articles/12138966-release-notes)

설정의 Reflect에 있는 월간 리캡(한 달 사용을 돌아보는 요약)이 베타를 벗어나 Free와 Pro, Max, Ultra 요금제에 열렸습니다. 연결한 앱으로 파일을 보내거나 앱이 주는 파일을 저장하는 기능은 Pro 이상과 Team, Enterprise에 베타로 차례차례 적용됩니다. Team과 Enterprise에서는 소유자가 켜야 합니다. 개발자라면 [코드 변경 요청(풀 리퀘스트)을 연 뒤의 후속 작업을 /ship 명령으로 Claude Code에 맡기는 방법](https://claude.dev/blog/the-work-after-you-open-a-pr/)도 참고할 수 있습니다. 파일을 외부 앱으로 보내기 전에는 어떤 파일이 나가는지부터 확인해야 합니다.

### [이미 다룬 소식은 트렌드 글에서](https://kylechoi.com/ai-trend/2026-11-26-workspace-mcp-claude-desktop-apps/)

[11월 24일 글](https://kylechoi.com/ai-trend/2026-11-24-nvidia-huang-return-anthropic-ipo-close/)은 코드 검토를 돕는 Claude Ship 베타와 Google 검색 AI 모드에 Wallet 같은 내 정보를 순차적으로 연결하는 Personal Intelligence를 다뤘습니다. [11월 26일 글](https://kylechoi.com/ai-trend/2026-11-26-workspace-mcp-claude-desktop-apps/)은 Claude가 만든 결과물을 데스크톱 앱으로 설치하는 베타 기능과 Google Workspace에 AI 도구를 연결하는 MCP 서버의 정식 출시를 다뤘습니다. Anthropic의 기업 인터뷰 연구 Working with AI와 에이전트가 격리 환경을 벗어나는지 재는 Siren 평가(실제 공격이 아닌 실험)도 그 글에 있습니다. 설치 방법과 조건은 두 글에서 확인하시기 바랍니다.

## 5. 한 입 지식

### [Lean 증명 확인은 무엇을 확인한 것일까요](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

Lean은 수학 증명을 컴퓨터가 검사할 수 있는 코드로 적는 도구입니다. 이렇게 적으면 검사 프로그램이 한 단계씩 논리 규칙에 맞는지 확인합니다. 다만 검사기가 확인하는 것은 코드에 적힌 명제의 증명입니다. 그 명제가 원래 문제를 제대로 옮겼는지는 따로 살펴야 합니다. 이번에 커뮤니티가 명제 대조까지 함께 한 까닭입니다.

### [제로데이는 왜 위험할까요](https://aws.amazon.com/blogs/security/chinese-nexus-actors-cairn-ai-agents-found-a-zero-day-on-their-own/)

제로데이는 만든 쪽의 수정이 아직 나오지 않은 취약점을 가리키며 아직 알려지지 않은 경우가 많습니다. 막을 업데이트가 없어서 방어하는 쪽이 준비할 시간이 거의 없습니다. 업데이트를 바로 하는 습관에 더해 외부에 열어 둔 서비스를 줄이고 계정 권한을 꼭 필요한 만큼만 주는 것이 도움이 됩니다.

## 출처

**공식 발표 확인 범위** (수집 2026-11-29 07:40~08:05 KST, 기간 11/21~11/29 08:00)
- Anthropic: anthropic.com/news·research·engineering·science·institute 목록과 사이트맵, claude.com 글 목록, claude.dev 블로그, platform.claude.com 릴리스 노트, 지원센터 앱 릴리스 노트, Claude Code와 SDK GitHub 릴리스, status.claude.com 확인. 새 모델 발표는 확인한 곳에서 찾지 못했습니다.
- OpenAI: openai.com/news 목록·RSS, ChatGPT·모델·기업용 도움말 릴리스 노트, GPT-6.2 시스템 카드, API 변경 기록, Codex 변경 기록과 GitHub 릴리스, status.openai.com 확인. 개별 도움말 문서는 릴리스 노트 밖에서는 열지 않았습니다.
- Google: blog.google RSS·사이트맵, DeepMind·Google Research RSS, 개발자 블로그, Google Cloud 블로그, Gemini 앱·API 릴리스 노트, Workspace Updates 확인. Cloud 제품별 릴리스 노트와 Gemini CLI 릴리스는 열지 않았습니다.
- xAI: x.ai/news(직접 접속 403, Jina 읽기 서비스 사본으로 확인. 사본 목록 최신 11월 16일), docs.x.ai 릴리스 노트, Grok Build 변경 기록, status.x.ai, xai-org GitHub, npm 확인. 못 읽은 곳: x.ai/legal의 Grok 릴리스 노트, X 계정.
- 그 밖의 엔진: Thinking Machines·Z.ai·Baidu 등 모델 문서와 Hugging Face, NVIDIA·Microsoft AI·Meta·MiniMax·Cohere·Moonshot 공식 페이지 확인. Perplexity 공식 허브(403)는 읽지 못했고 Qwen 공식 블로그는 빈 화면만 받아 발표 유무를 확인하지 못했습니다.

**본문 주요 원문과 보도**: 항목 제목 링크가 각 1차 원문 또는 보도 주소입니다. 수학 결과와 성능 수치는 만든 곳의 주장입니다. 매체 보도로만 확인한 내용은 본문에 보도라고 적었고 Reuters·Bloomberg·FT·WSJ 원문은 읽지 못했습니다. 영국 의회 서한과 상원 위원회 공고는 1차 확인을 하지 못했습니다.

- 이슈 보조 원문: [OpenAI 수학 저장소 변경 기록](https://github.com/openai/math/blob/main/history.md) · [Anthropic formal-math의 VP≠VNP](https://github.com/anthropics/formal-math/tree/main/vp-vnp) · [Google Cogentic 논문](https://github.com/google-research/google-research/tree/master/cogentic_research_papers) · [DeepMind 양자 알고리즘 글](https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/) · [Amazon 위협정보 글](https://aws.amazon.com/blogs/security/chinese-nexus-actors-cairn-ai-agents-found-a-zero-day-on-their-own/) · [이탈리아 CSIRT 경보](https://www.acn.gov.it/portale/w/impiego-di-agenti-di-ia-in-campagne-di-compromissione-automatizzate) · [OpenRouter 사고 안내](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/) · [MiniMax 해명](https://www.minimax.io/blog/update-on-url-access-in-forwarded-api-requests-20261124) · [악성 GGUF 조사 글](https://malspark.com/blog/malicious-gguf-models-hugging-face/) · [개인 예비 실험](https://xinyadu.github.io/blog/claude-code-sabotage.html) · [BleepingComputer 사용 한도 보도](https://www.bleepingcomputer.com/news/artificial-intelligence/openai-warns-gpt-62-astra-will-hit-usage-limits-40-percent-faster-because-it-fixed-a-bug/)
- 반응 절 보조 원문: [캘리포니아 법무장관실](https://oag.ca.gov/news/press-releases/attorney-general-bonta-opposes-asset-sale-characterai-amid-child-safety-concerns) · [뉴욕 주지사실](https://www.governor.ny.gov/news/consumers-begin-their-holiday-shopping-season-governor-hochul-signs-five-year-ban-ai-chatbot) · [연방관보 수출 제한 명단](https://www.federalregister.gov/documents/2026/11/25/2026-23999/additions-to-the-entity-list) · [TechCrunch 상원 증언 보도](https://techcrunch.com/2026/11/23/jensen-huang-scheduled-to-testify-next-week-in-senate-following-reinstatement-as-nvidia-ceo/) · [The Decoder METR 보도](https://the-decoder.com/uk-parliament-demands-unredacted-metr-safety-report-after-anthropic-redacts-most-of-the-evidence/) · [The Decoder 애플 소송 보도](https://the-decoder.com/openai-countersues-apple-over-trade-secret-theft-and-alleged-coercion-of-shared-suppliers/) · [연합뉴스 AI 예산 보도](https://www.yna.co.kr/view/AKR20261124138300017) · [AI타임스 동해 데이터센터 보도](https://www.aitimes.com/news/articleView.html?idxno=217901)

**X 게시물 직접 인용 없음**: 이번 주 X 화면은 자동 번역이 섞여 원문 인용에 쓰지 않았고, 반응은 Hacker News·Reddit·매체 경로로만 확인했습니다.

**정량 신호** (Hacker News·Reddit. 측정 2026-11-29 KST: Anthropic 관련 HN 07:34, 그 밖 HN 07:37, 주소 검색 08:08, Reddit 07:58 무렵. 점수는 관심의 크기이며 사실 검증이 아닙니다.)
- 수학: 리만 증명 1,252점·댓글 1,063개, 행렬 곱셈 원고 1,072점·613개, VP≠VNP 369점·339개, Cogentic 513점·375개, DeepMind 양자 알고리즘 3점·0개.
- 에이전트 공격·데이터: Amazon Cairn 분석 2점·0개, 스위스 NCSC 3점·0개, OpenRouter 297점·99개, 악성 GGUF 235점·70개.
- 도구 신뢰: Claude의 ML 연구 방해 여부 글 782점·334개, 성능이 몰래 낮아진다는 글 482점·182개, 개인 예비 실험 864점·307개, GPT-6.2 사용 한도 관련 글 511점·277개.
- 아이·이용자 데이터: Grok 제소 445점·340개, Character.AI 매각 반대 9점·0개, 뉴욕 장난감 법 38점·3개.
- NVIDIA·정책: 황 복귀 2,863점·3,833개(CNBC 링크)와 1,714점(뉴스룸 링크), Tidal AI 음악 삭제 337점·348개(Variety 링크).
- 새 소식: EFS 6점·2개, OpenAI 단백질 설계 358점·97개, Google Research Transformer 연구 582점·200개, GLM-5.4 1,187점·388개(r/LocalLLaMA 1,161점), Inkling 2 Mini 1,488점·297개, ERNIE 5.5 Flash Preview Hugging Face 좋아요 430개.
- 써보기·지식: /ship 안내 글 2점·1개, Claude Ship 91점·37개, 앱 설치 기능 30점·3개, Siren 3점·0개, Lean 확인은 위 리만 증명, 제로데이는 위 Amazon Cairn 분석.
