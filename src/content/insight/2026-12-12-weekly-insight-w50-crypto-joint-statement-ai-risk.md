---
title: "AI 시대통찰 — AI로 찾은 암호 약점 공동 성명, 다시 매긴 AI 위험 (12/4~12/11)"
description: "AI가 발견한 암호 약점에 대한 두 회사의 공동 성명, Anthropic의 위험 평가 상향, 일을 맡아 하는 AI 도구의 확대를 살펴봤습니다."
category: "시대분석"
pubDate: 2026-12-12T00:00:00+09:00
author: "최종학 | Kyle Choi"
tags: ["시대분석", "시대통찰", "주간", "AI뉴스", "양자내성암호", "AI안전", "AI에이전트", "Anthropic", "OpenAI", "Google"]
draft: false
disclaimerRequired: false
factChecked: true
heroImage:
  src: "/images/insight/hero_W50_2026-12-12.png"
  alt: "가게 앞 거리에서 두 사람이 나무문에 달린 톱니 잠금장치를 살피고, 안전모를 쓴 사람이 커다란 기계에 꼬리표를 달고, 노란 가판대에서 두 사람이 빨간 명찰과 파란 명찰을 받는 펜 선 그림"
---

# AI 시대통찰 — 2026년 12월 50주차(12/4~12/11)

**이번 주 키워드**: 암호 취약점, AI 위험 평가, 일을 맡는 AI

---

## 1. 이번 주 한 줄

### [확인한 것과 아직 모르는 것을 나눠 말하기 시작했습니다](https://www.anthropic.com/news/risk-report-updates)

필자가 보기에 이번 주에 눈에 띈 것은 AI 회사들이 자기 모델에 대해 불편한 이야기를 꺼냈다는 점입니다. Anthropic과 OpenAI는 시험 중인 모델이 암호의 약점을 찾았다고 함께 알렸습니다. Anthropic은 낮다고 평가했던 위험 하나를 두고 이제는 낮다고 자신할 수 없다고 고쳐 말했습니다. 같은 주에 사람 대신 일을 이어서 처리하는 도구는 더 넓게 풀렸습니다. 새 기능을 맡기기 전에 만든 쪽이 무엇을 모른다고 말하는지 읽어 두면, 어디까지 맡길지 정하기가 한결 쉬워집니다.

## 2. 사람들 반응

**이번 주 이슈**

### [두 회사가 AI로 찾은 암호 약점을 함께 알렸습니다](https://www.anthropic.com/news/joint-statement-cryptography)

Anthropic과 OpenAI는 미공개 모델을 시험하다가 인터넷을 지키는 일부 암호의 약점을 각자 발견했다고 밝혔습니다. 성명에 따르면 양자컴퓨터에도 견디도록 만든 새 암호 표준(미국 NIST)에는 영향이 없고 대중에게 당장 닥친 위협도 아닙니다. 발견 방법은 공개하지 않았습니다. 두 회사는 자사 시스템의 암호 교체를 2027년 상반기로 앞당깁니다. Grok도 개발팀의 교체 작업을 돕는 도구를 내놨습니다. 앞서 [지난 호](https://kylechoi.com/insight/2026-12-05-weekly-insight-w49-pqc-transition-ai-assistants/)에서 전환 권고를 다뤘습니다.

### [AI의 위험을 낮다고만 말하기 어려워졌습니다](https://www.anthropic.com/news/risk-report-updates)

Anthropic은 AI에게 다음 AI를 만들게 하다가 큰 재앙이 날 위험을 낮음에서 불확실로 고쳐 평가했습니다. AI가 맨 처음 학습하는 자료 때문에 잘못된 행동이 버릇처럼 굳을 수 있다는 실험도 내놨습니다. OpenAI는 폭력 위험이 보이는 대화에 경고를 띄우거나 대화를 끝내는 장치를 알렸습니다. 영국 AI안전연구소는 모의 환경에서 Kimi 모델의 해킹 능력을 쟀습니다. Microsoft는 의회에 안전법 제정을 제안했습니다. 모두 각 기관의 자체 평가와 주장이고 따로 검증한 결과는 확인하지 못했습니다.

### [사람을 기다리지 않고 일하는 도구가 넓어졌습니다](https://claude.com/resources/articles/claude-duet-waitlist-lifted)

시키기 전에 일을 챙기는 Claude Duet이 150개국 이상의 유료 이용자에게 열렸습니다(유럽경제지역·영국·스위스는 추후 제공). AI가 한 작업이 끝나길 기다리지 않고 다른 일을 하는 기능, AI마다 신분과 권한을 따로 주는 방식(베타), 동료의 작업물을 찾아 쓰는 화면(베타)도 나왔습니다. Google은 회사용 AI 비서의 제공 범위를 넓혔습니다. 다만 Anthropic의 자체 실험에서 코딩 도구를 받은 연구자는 새 연구를 14% 더 시작했을 뿐 낸 논문은 늘지 않았습니다.

### [AI에게 한 번 묻는 데 드는 전기와 물의 추정치가 나왔습니다](https://openai.com/index/how-much-water-and-electricity-does-ai-use)

OpenAI는 올해 7월 ChatGPT와 Codex에 들어온 실제 요청을 바탕으로 전기와 물 사용량을 추정해 공개했습니다. 가운데값 기준으로 질문 하나에 드는 전기는 TV를 15초쯤 켜는 정도라고 합니다. 긴 코드를 고치는 요청은 요리법을 묻는 것보다 훨씬 많이 씁니다. 회사가 일부 설비의 기록으로 낸 추정입니다. 모델을 훈련하거나 데이터센터를 짓는 데 든 자원까지 합친 값은 아닙니다. AI가 물을 많이 먹는다는 말을 들으면 무엇까지 센 숫자인지부터 물어볼 만합니다. [AI 트렌드 17편](https://kylechoi.com/ai-trend/2026-12-10-nano-banana-3-image-layers/)에서도 다뤘습니다.

### [그림 속 물건 하나만 골라 고치는 모델에 관심이 몰렸습니다](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)

Google이 새 이미지 모델 Nano Banana 3를 내놓자 개발자 커뮤니티가 크게 반응했습니다. 회사 설명으로는 장면은 그대로 둔 채 물건 하나만 골라 바꿀 수 있습니다. 배경을 투명하게 빼거나 그림을 층으로 나눠 따로 손보는 것도 됩니다. Gemini 앱에서 써볼 수 있고 개발자용 연결은 유료입니다. 행사 안내문에서 날짜 한 줄 고치려다 그림 전체가 바뀌어 본 사람이라면 차이를 확인해 볼 만합니다. 자세한 내용은 [AI 트렌드 17편](https://kylechoi.com/ai-trend/2026-12-10-nano-banana-3-image-layers/)에 있습니다.

### [다른 AI의 속을 읽는 AI가 나왔습니다](https://weightspacelabs.ai/theta/)

Weight Space Labs는 Theta라는 모델을 소개했습니다. 글이나 사진 대신, 공개된 AI 모델 5만 개의 내부 수치(가중치)를 읽고 배운 모델입니다. 회사 설명으로는 이 모델로 다른 모델의 속을 읽고 성능을 끌어올릴 수 있습니다. 원하는 대로 뜯어고치거나 아예 새 모델을 만들어 내는 것은 아직 가능성이라고만 적었습니다. 지금의 AI 학습 방식이 필요 없어졌다는 뜻은 아닙니다. 그래도 AI를 만드는 일에 AI가 끼어드는 범위는 한 칸 넓어졌습니다. [AI 트렌드 17편](https://kylechoi.com/ai-trend/2026-12-10-nano-banana-3-image-layers/)에서도 짚었습니다.

## 3. 새로 나왔어요

### [OpenAI는 현미경 자료로 분자 모양을 복원한 결과를 냈습니다](https://openai.com/index/reconstructing-molecular-structures-with-ai)

아주 낮은 온도로 얼린 시료를 찍는 현미경 자료에서 단백질 같은 분자의 입체 모양을 되살리려면 전문가가 몇 주씩 붙들기도 합니다. OpenAI는 GPT-6.2 Astra가 이 분석의 상당 부분을 스스로 해냈고 일부에서는 전문가에 가까운 결과를 냈다고 발표했습니다. 전문가 수준의 결과는 주로 쉬운 구조에서 나왔다고 회사가 직접 적었습니다. 치료에 쓸 수 있다는 증명은 아닙니다. 지금은 신약 연구의 앞 단계가 빨라질 수 있다는 신호 정도로 읽으면 알맞습니다.

### [Google은 세포 안의 신호 지도를 넓히는 연구 모델을 내놨습니다](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)

우리 몸의 세포 안에서는 효소가 다른 단백질에 작은 표시를 붙여 신호를 전합니다. Google DeepMind의 AlphaFold Kinome은 어떤 효소가 어디에 표시를 붙이는지 예측하는 모델입니다. 사람을 포함한 여섯 생물의 예측 자료도 함께 공개됐습니다. 예측이므로 실험실 확인은 따로 필요합니다. Meta 연구진은 뇌파와 뇌 영상처럼 방식이 다른 다섯 가지 뇌 측정값을 한 모델로 다루는 [Universal Brain Model](https://github.com/facebookresearch/universal-brain) 저장소를 올렸습니다. 둘 다 병원에서 바로 쓰는 도구가 아니라 연구자를 위한 도구입니다.

### [받아쓰기 모델이 두 곳에서 새로 나왔습니다](https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/)

Google은 실시간 통화용 Gemini Transcribe Live 1과 녹음 파일용 Gemini Transcribe 1을 발표했습니다. 녹음 파일용은 여덟 시간 분량까지 받아 적습니다. 회사 설명으로는 약 이름처럼 틀리기 쉬운 낱말을 최대 1,000개까지 미리 알려 줄 수도 있습니다. Cohere도 한국어를 포함한 14개 언어를 받아 적는 [Transcribe 2와 작은 버전 Nano](https://docs.cohere.com/changelog/transcribe-2)를 가중치까지 공개했습니다. 정확도 비교는 Cohere가 직접 한 것입니다. 회의록을 손으로 정리해 온 사람이라면 짧은 우리말 녹음으로 사람 이름과 전문 용어를 제대로 적는지부터 확인해 보면 됩니다. Cohere 소식은 [AI 트렌드 16편](https://kylechoi.com/ai-trend/2026-12-08-gemini-4-live-translate/)에서도 다뤘습니다.

### [내려받아 쓰는 공개 모델의 자리가 커지고 있습니다](https://vercel.com/blog/the-state-of-production-ai-in-2026)

개발 서비스 회사 Vercel은 자사 연결 서비스를 지나간 AI 사용량 가운데 공개 가중치 모델의 몫이 작년 12월 7%에서 올해 11월 말 62%가 됐다고 밝혔습니다. 공개 가중치 모델은 누구나 내려받아 자기 장비에서 돌릴 수 있는 모델을 말합니다. 이 숫자는 Vercel을 거친 양만 센 것이라 시장 전체의 점유율은 아닙니다. 같은 주에 글과 사진, 영상을 함께 읽는 [Qwen4-35B-A3B](https://huggingface.co/blog/qwen4)가 공개됐고, Meta는 [Muse Ember 1.1](https://research.meta.ai/blog/muse-ember-1-1)을 내놓으며 AI에게 새로 입력하는 글과 AI가 써 주는 글의 이용료를 30% 내렸다고 알렸습니다. AI를 붙인 서비스를 운영한다면 모든 일에 가장 비싼 모델을 쓸 필요가 있는지 한 번 따져 볼 때입니다. Qwen은 [AI 트렌드 16편](https://kylechoi.com/ai-trend/2026-12-08-gemini-4-live-translate/), Vercel 집계는 [AI 트렌드 17편](https://kylechoi.com/ai-trend/2026-12-10-nano-banana-3-image-layers/)에서도 다뤘습니다.

### [Grok Build는 도입 효과를 숫자로 내세웠습니다](https://grok.com/news/the-total-economic-impact-of-grok-build)

Grok 공식 뉴스는 조사회사 Forrester에 맡긴 연구를 소개했습니다. 코딩 도구 Grok Build를 들이면 3년 동안 투자 수익률이 405%, 곧 들인 돈의 네 배쯤이 이익으로 남는다는 결과입니다. 다만 이 숫자는 회사가 돈을 내고 맡긴 조사에서 나왔습니다. 실제 한 회사의 성적이 아니라, 다섯 개 조직의 담당자 여덟 명을 인터뷰한 내용으로 가상의 회사를 만들어 계산한 값입니다. 별도로 조사회사 IDC의 평가에서 [선두 그룹에 뽑혔다는 발표](https://grok.com/news/idc-marketscape-leader-agentic-coding-software-engineering-technologies)도 나왔습니다. IDC 보고서 전문은 확인하지 못했습니다. 도입을 검토하는 팀이라면 남의 수익률보다 우리 팀의 작은 작업 하나를 맡겨 보고 걸린 시간을 재는 편이 믿을 만합니다.

## 4. 이거 써보세요

### [Gemini Notebook에서 웹 검색을 끄고 내 자료에만 물어보십시오](https://blog.google/innovation-and-ai/products/gemini-notebook/better-quality-speed-gemini-notebook/)

Google은 자료를 올려 두고 질문하는 Gemini Notebook에 웹 검색을 완전히 끄는 설정을 넣었습니다. 이 설정은 누구나 쓸 수 있습니다. 회의 자료나 강의 원고를 올린 뒤 검색을 끄고, 답을 이미 알고 있는 질문 세 개를 던져 보십시오. 답에 붙은 출처를 눌러 원문과 맞는지 확인하면 이 도구를 어디까지 믿어도 될지 감이 옵니다. 회사는 자체 평가에서 지어낸 답이 이전 모델보다 93% 줄었다고 하지만, 직접 확인하는 습관은 그대로 필요합니다. [AI 트렌드 17편](https://kylechoi.com/ai-trend/2026-12-10-nano-banana-3-image-layers/)에서도 다뤘습니다.

### [Gemini에 자주 쓰는 앱 하나를 연결해 보십시오](https://blog.google/innovation-and-ai/products/gemini-app/connected-apps/)

Gemini에 연결할 수 있는 앱이 70개를 넘었습니다. 일정과 할 일 관리, 회의 요약, 집 찾기 같은 새 앱도 차례로 들어오고 있습니다. 쓰는 앱이 목록에 있다면 설정에서 하나만 연결한 뒤 “이번 주 할 일을 정리해 줘”처럼 읽기만 하는 부탁부터 해 보십시오. 연결하기 전에 Gemini가 그 앱에서 어떤 정보를 가져가는지 확인하십시오. 써 본 뒤 필요 없으면 연결을 끊으면 됩니다.

### [개발자라면 구독 중인 요금제의 시범 혜택 조건을 확인해 보십시오](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/)

Google은 개인용 AI Ultra 구독자가 지정된 외부 코딩 도구에서도 자기 구독으로 Gemini를 쓰는 시범을 2027년 1월 9일까지 진행합니다. 회사 업무용 계정과 Pro, Plus 요금제는 대상이 아닙니다. 대상이라면 목록에 있는 앱 안의 Ultra 연결 메뉴로만 연결하십시오. Google의 코딩 도구 Antigravity 로그인을 다른 앱에 가져다 쓰거나 비공식 플러그인을 쓰는 것은 여전히 약관 위반입니다.

## 5. 한 입 지식

### [취약점 하나가 고쳐지는 데 왜 여러 회사가 필요할까요](https://openai.com/index/vulnerability-response-with-ai)

취약점은 프로그램에서 남이 비집고 들어올 수 있는 빈틈입니다. 비유하면 같은 부품을 쓴 문이 여러 건물에 달려 있는 것과 같아서, 한 건물에서 틈이 발견돼도 다른 건물이 위험한지는 문을 어떻게 달았는지에 따라 다릅니다. OpenAI는 이번 주에 Windows용 개발 기반(.NET)에서 발견된 심각한 취약점을 연구자, 개발사와 함께 추적한 사례를 소개했습니다. 회사 설명으로는 어느 제품이 영향을 받는지 따져 보는 손 많이 가는 일을 AI가 거들었습니다. 우리가 할 일은 단순합니다. 업데이트 알림이 오면 미루지 않고 설치하는 것입니다.

## 출처

**공식 발표 확인 범위** (2026년 12월 4일 03:44부터 12월 11일 12:50까지, 한국 시각)
- Anthropic: 공식 뉴스·연구, 정렬 연구 블로그, Claude 제품 소식과 릴리스 노트.
- OpenAI: 공식 뉴스·RSS와 도움말, 개발자 문서.
- Google: 공식 블로그·RSS, DeepMind, Gemini API 안내.
- xAI: Grok 공식 뉴스에서 세 건을 확인했습니다.
- 자료 범위: Ars Technica 기사 14건은 접속이 차단돼 본문을 읽지 못했고, AI타임스 목록은 12월 9일 오후까지만 확인했습니다. 날짜만 표기된 원문은 게시 시각을 적지 않았습니다.

**본문 주요 원문**
- 암호: [Anthropic·OpenAI 공동 성명](https://www.anthropic.com/news/joint-statement-cryptography), [Grok Build 전환 지원](https://grok.com/news/post-quantum-migration-with-grok-build).
- 위험과 검증: [Anthropic 위험 평가 갱신](https://www.anthropic.com/news/risk-report-updates), [사전학습 연구](https://alignment.anthropic.com/2026/pretraining-misalignment/), [OpenAI 조기 개입](https://openai.com/index/violence-interventions-in-chatgpt), [영국 AI안전연구소 평가](https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges), [Microsoft 제안](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/).
- 일을 맡는 도구: [Claude Duet](https://claude.com/resources/articles/claude-duet-waitlist-lifted), [비동기 도구](https://claude.com/resources/articles/async-tools), [에이전트 신분과 권한](https://claude.com/resources/articles/workload-authorization-grant), [Explore](https://claude.com/resources/articles/explore-artifacts), [Google 기업용 비서](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/), [연구자 비교 실험](https://www.anthropic.com/research/social-science-rct).

**X 게시물 직접 인용 없음**

**정량 신호** (Hacker News 점수와 댓글은 관심의 크기입니다. 2026년 12월 11일 12:39 한국 시각 기록)
- [암호 공동 성명](https://news.ycombinator.com/item?id=50775641) 1,261점·댓글 837개.
- [영국 AI안전연구소 평가](https://news.ycombinator.com/item?id=50826435) 451점·댓글 154개.
- [Claude Explore](https://news.ycombinator.com/item?id=50829443) 158점·댓글 117개.
- [전기와 물 사용 추정](https://news.ycombinator.com/item?id=50828791) 259점·댓글 279개.
- [Nano Banana 3](https://news.ycombinator.com/item?id=50810966) 1,309점·댓글 591개.
- [Theta](https://news.ycombinator.com/item?id=50823377) 596점·댓글 197개.
- [AlphaFold Kinome](https://news.ycombinator.com/item?id=50838361) 279점·댓글 43개.
- [Muse Ember 1.1](https://news.ycombinator.com/item?id=50809981) 57점·댓글 4개.
- [Google AI Ultra 시범](https://news.ycombinator.com/item?id=50830140) 94점·댓글 103개.
- 위험 평가 갱신, 사전학습 연구, 조기 개입, 분자 구조 복원, 받아쓰기 모델, 연결 앱, 취약점 사례에 대응하는 반응 지표는 확인하지 못했습니다.
