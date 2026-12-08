---
title: "Gemini 4 Live Translate 공개: 70개 넘는 언어를 실시간 음성으로 번역해요"
description: "12월 2일부터 8일 오전까지 확인한 AI 소식이에요. Google의 실시간 음성 번역, Claude Code 연구 결과, 새 음성 인식 모델, Anthropic과 OpenAI의 암호 성명을 담았어요."
category: AI트렌드
pubDate: 2026-12-08
author: "최종학 | Kyle Choi"
tags: ["AI트렌드", "생성형 AI", "AI 에이전트", "음성 AI"]
draft: false
disclaimerRequired: false
factChecked: true
heroImage:
  src: /images/ai-trend/gemini-4-live-translate-1208-og.png
  alt: "짙은 남색 바탕에 여러 언어의 인사말이 흩어져 있고 그 사이를 소리 물결 한 줄이 건너가는 그래픽, 제목 ‘말이 언어를 건너는 순간’"
---

## 오늘의 한 줄

Google이 미국 시각 12월 2일 실시간 음성 모델 두 가지, [Gemini 4 Live와 Gemini 4 Live Translate를 공개했어요↗](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/). Gemini 4 Live는 말로 주고받는 대화를 위한 모델이에요. 빠르게 대답하면서, 여러 단계를 거쳐야 하는 일은 뒤에서(백그라운드) 따로 추론해 처리해요. Gemini 4 Live Translate는 말하는 소리를 다른 언어의 말소리로 바로 옮기는 모델이고, 70개가 넘는 언어를 지원해요.

Google은 속도가 빨라진 점을 앞세웠어요. 자체 비교에서 Gemini 4 Live는 첫 소리가 나오기까지의 시간이 이전 모델인 Gemini 3.8 Live보다 3배 넘게 빨라졌고, Live Translate는 번역이 시작되기까지의 시간이 절반 가까이 줄었다고 밝혔어요. 회사가 직접 잰 값이라 실제 환경에서는 다를 수 있어요.

개발자는 Google AI Studio(브라우저에서 모델을 시험해 보는 Google의 개발 도구)와 Gemini Live API(내 프로그램에서 이 모델을 불러 쓰는 창구)에서 만날 수 있어요. 두 곳 모두 순차 적용 중이에요. 기업용 Gemini for business에는 곧 제공한다고 했으니 아직 예정이에요. 일반 이용자 쪽으로는, 발표 글에 따르면 Gemini 4 Live가 Gemini 앱의 Gemini Live와 Search Live에, Live Translate가 Google 번역 앱(Android·iOS)과 Google Meet(대상 구독자·고객)에 순차 적용 중이에요. 제 의견으로는, 번역과 음성 비서는 정확도만큼이나 기다리는 시간이 쓸모를 가르는 것 같아요. 아래는 한국 시각 12월 2일 오전부터 12월 8일 오전까지 확인한 소식이에요.

## 사람들 반응

### [연구자에게 Claude Code를 줬더니 새 연구 시작은 늘었지만 논문 수는 늘지 않았대요↗](https://www.anthropic.com/research/social-science-rct)

Anthropic이 미국 시각 12월 7일 자로 올린 연구예요. Claude Code는 말로 시키면 코드를 짜고 실행까지 하는 Anthropic의 도구라서, 회사가 자기 제품의 효과를 살핀 보고로 읽어야 해요. 아직 다른 곳에서 같은 결과를 재현하지는 않았어요.

- 코딩 에이전트(스스로 코드를 짜고 돌리는 AI)를 쓰지 않던 사회과학 연구자를 모은 뒤, 무작위로 400명에게 두 달간 Claude Code를 쓸 수 있게 했어요. 그리고 접근권을 받지 않은 대조군과 함께 여섯 달 동안 설문으로 따라갔어요.
- 접근권을 받은 쪽은 실증 연구(데이터를 모아 확인하는 연구) 프로젝트를 대조군보다 14% 더 시작했어요.
- 여섯 달 뒤 학술지에 내거나 공개한 논문 수는 뚜렷하게 늘지 않았어요. AI가 자동으로 매긴 연구 품질 점수도 대조군과 비슷했어요.
- 연구진은 여섯 달이 논문을 끝내기에는 짧았을 수 있고, 연구자들이 AI를 맡긴 일의 범위가 좁았을 수도 있다고 설명했어요. 참가자들은 더 큰 걸림돌로 코딩보다 데이터 구하기와 글쓰기를 꼽았어요.

**얻는 것** 「일을 더 많이 시작했다」와 「결과물이 더 많이 나왔다」는 다른 이야기라는 점을 숫자로 볼 수 있어요.

**지금 할 일** →AI를 쓰면서 늘어난 것이 시작한 일인지 끝낸 일인지, 지난 한 달의 작업을 두 칸으로 나눠 세어 봐요.

**왜 지금** 코딩 에이전트의 효과를 말할 때 참고할 무작위 실험이 하나 나왔어요. 다만 사회과학 연구자를 대상으로 한 결과라서 모든 직장의 생산성으로 넓혀 말하기는 어려워요.

출처: Anthropic · 9/10

### [「AI 다루는 기술은 의미 없는 것 아닌가」라는 질문이 개발자 커뮤니티에 올라왔어요↗](https://news.ycombinator.com/item?id=50796504)

개발자들이 글과 질문을 올리는 커뮤니티 Hacker News에 한국 시각 12월 8일 0시 39분 올라온 글이에요. 제목은 「Ask HN: Is AI "Skill" Irrelevant?」이고, 한 이용자의 개인 의견이에요. 실험으로 확인한 결과는 아니에요.

- 글쓴이는 직장에서 서로의 AI 작업 방식을 나누는 모임을 한 뒤, AI를 다루는 「실력」은 의미가 없거나 아예 없는 것일 수 있다는 생각이 커졌다고 적었어요.
- 핵심 문장은 "the user's domain knowledge and the model's ability almost fully determine the quality of the work."예요. 결과물의 품질은 쓰는 사람의 분야 지식과 모델의 능력이 거의 다 정한다는 주장이에요.
- 기본 맥락도 주지 못할 만큼 AI 도구를 못 쓰는 경우는 있을 수 있다고 단서를 달았어요.
- 위키, 그래프 DB(정보를 점과 선의 관계로 저장하는 데이터베이스), 프로젝트 관리 틀, 스킬(AI에게 일하는 법을 적어 준 설명서) 같은 장치가 최종 결과를 크게 바꾸지는 않는다고 봤어요. 작업 방식은 각자의 취향이나 자주 반복하는 일에 맞춘 것이라는 설명이에요.

**얻는 것** AI 활용법을 배우는 데 쓰는 시간과 내 분야를 깊게 아는 데 쓰는 시간을 견주어 볼 질문을 얻어요.

**지금 할 일** →자주 맡기는 일 하나를 골라, 평소 쓰던 지시문과 배경 설명만 담은 짧은 지시문으로 각각 시켜 보고 결과를 비교해 봐요.

**왜 지금** 도구와 작업 방식이 계속 늘어나는 때라 무엇이 실제로 결과를 바꾸는지 따져 볼 만해요. 제 의견으로는, 한 사람의 주장만 보고 스킬이나 기록이 필요 없다고 결론 내리기는 일러요.

출처: Hacker News · 6/10

## 새로 나왔어요

### [Qwen4-35B-A3B가 공개됐어요. 글, 이미지, 영상을 함께 받는 공개 가중치 모델이에요↗](https://huggingface.co/blog/qwen4)

Hugging Face(AI 모델을 올리고 내려받는 플랫폼)가 12월 4일 자 글에서 Alibaba Qwen 팀의 새 모델을 소개했어요. 공개 가중치는 모델의 본체인 숫자 값을 내려받을 수 있게 풀어 놓았다는 뜻이고, 라이선스는 Apache-2.0이에요.

- 입력으로 글, 이미지, 영상을 받고 답은 글로 해요. 한 번에 읽을 수 있는 문맥은 1M(약 100만) 토큰이에요. 토큰은 모델이 글을 잘라 읽는 조각 단위예요.
- 여러 전문 부분 가운데 필요한 것만 골라 계산하는 MoE(전문가 혼합) 방식이에요. 소개 글에 따르면 주요 매개변수(모델 안의 조절값)는 약 35B(350억 개)이고, 토큰 하나를 처리할 때 쓰는 활성 매개변수는 약 3.8B예요.
- 여기에 PLE(층마다 찾아 읽는 단어 조각 표) 약 20.5B가 따로 있어서, 전체는 약 56B라고 설명해요. 이름의 35B만 보고 크기를 짐작하면 실제와 달라요.
- 공식 모델 카드는 생성 속도를 높이려고 MTP(다음 토큰을 여러 개 미리 짐작하는 부품)를 갱신했고 주요 모델 가중치는 그대로라고 적었어요. 속도 개선은 만든 쪽의 설명이에요.

**얻는 것** 모델 이름의 숫자, 실제로 계산에 쓰는 크기, 전체 크기가 서로 다를 수 있다는 걸 알게 돼요.

**지금 할 일** →모델 카드를 열어 라이선스, 전체 매개변수, 지원하는 실행 도구를 먼저 확인해요. 내려받기는 그다음이에요.

**왜 지금** 소개 글은 transformers, llama.cpp, vLLM 같은 실행 도구가 공개 첫날부터 지원한다고 밝혔어요.

출처: Hugging Face, Qwen 모델 카드 · 8/10

### [Cohere가 한국어를 포함한 14개 언어 음성 인식 모델 두 가지를 공개했어요↗](https://docs.cohere.com/changelog/transcribe-2)

미국 시각 12월 7일 자 릴리스 노트에 올라온 Transcribe 2와 Transcribe 2 Nano예요. 음성 인식은 말소리를 글로 받아 적는 기술이에요. 매개변수는 각각 2B(20억 개)와 450M(4억 5천만 개)이고, 가중치는 Apache 2.0으로 공개했어요.

- 단어마다 시작과 끝 시각을 알려 주는 타임스탬프를 지원해요. 원문 표현으로는 "with no separate aligner", 곧 시각을 맞추는 별도 도구가 필요 없어요.
- 언어를 자동으로 알아내는 기능이 있어요.
- 말한 그대로 적을지, 「음」 같은 군말과 반복을 걷어낸 글로 적을지 고를 수 있어요.
- Cohere는 Transcribe 2가 이전 모델보다 영어 오류가 30% 적다고 밝혔어요. 회사가 직접 평가한 결과예요. OpenRouter(여러 회사의 모델을 한곳에서 불러 쓰는 서비스) 제공은 곧 시작할 예정이라고 했어요.

**얻는 것** 회의 녹음이나 영상 자막을 만들 때 시험해 볼 공개 모델이 늘었어요.

**지금 할 일** →공개해도 되는 1분짜리 한국어 녹음을 골라 받아 적게 하고, 이름과 숫자가 틀린 곳을 직접 세어 봐요.

**왜 지금** 지원 언어에 한국어가 들어 있어요. 영어 수치가 좋아졌다는 설명만으로 한국어 품질을 알 수는 없으니 내 녹음으로 확인해야 해요.

출처: Cohere 릴리스 노트 · 8/10

### [Google이 의료용 도구를 만드는 개발자를 위한 오픈 모델 MedGemma 2를 내놨어요↗](https://blog.google/innovation-and-ai/technology/health/medgemma-2/)

미국 시각 12월 3일 발표한, Gemma 4(Google의 공개 모델 계열) 기반 모델이에요. 원문에는 "Designed for clinician oversight"라는 말이 있어요. 의료진이 감독하는 것을 전제로 설계했다는 뜻이에요. 혼자서 진단하거나 치료하도록 승인받은 제품이 아니라, 검증하고 현장에 맞게 고쳐 쓰는 출발점이에요.

- 크기는 두 가지예요. 26B 모델은 MoE 방식이라 답을 만들 때 4B만 활성화하고, E4B 모델은 휴대전화, 태블릿, 노트북 같은 기기 안에서 실행하는 것을 겨냥했어요.
- 이 모델로 만든 도구는 권한을 받은 의료 기록을 조회해 의료진에게 필요한 병력을 보여 줄 수 있어요.
- 의학 문헌이나 병원 자체 지침을 찾아 근거 문장을 함께 제시하게 만들 수 있어요. 의료진이 답을 직접 확인할 수 있게 하려는 기능이에요.
- Google은 개발자가 자기 진료 환경에 맞게 조정하고 검증해야 한다고 설명했어요.

**얻는 것** 의료처럼 민감한 분야의 AI는 답보다 근거와 사람의 확인 절차를 함께 설계한다는 예를 볼 수 있어요.

**지금 할 일** →의료 분야 개발자나 연구자라면 발표 글의 사용 조건과 제한부터 읽어요. 개인의 건강 판단에 쓸 도구는 아니에요.

**왜 지금** 발표일부터 Hugging Face와 Ollama 같은 곳에서 내려받을 수 있게 됐어요.

출처: Google 공식 블로그 · 7/10

## 한 입 지식

### [Anthropic과 OpenAI가 미공개 모델 시험 중 암호의 약점을 찾았다고 함께 밝혔어요↗](https://www.anthropic.com/news/joint-statement-cryptography)

미국 시각 12월 5일 자 공동 성명이에요. 두 회사 연구진이 인터넷을 지키는 암호 기술 일부에서 수학적 약점을 각각 발견했다고 해요. 성명의 문장을 그대로 옮기면 "These findings do not affect NIST’s post-quantum standards and they aren’t an immediate threat to the public."이에요. NIST(미국 국립표준기술연구소)의 양자내성암호 표준에는 영향이 없고, 대중에게 당장의 위협은 아니라는 뜻이에요.

- 양자내성암호는 강력한 양자컴퓨터가 나와도 풀기 어렵도록 설계한 새 방식의 암호예요.
- 성명은 약점이 바탕이 되는 수학에 있고 예전부터 있던 것이라고 설명했어요. 두 회사는 이를 미국 정부에 알렸다고 했어요.
- 어떤 방법으로 찾았는지와 정확한 발견 시점은 공개하지 않았어요.
- 두 회사는 자기 시스템을 양자내성암호로 바꾸는 일정을 몇 년 뒤에서 2027년 상반기로 앞당기겠다고 했어요. 핵심 시스템은 더 먼저 끝내겠다는 계획이에요. 업계 전체의 일정은 아니에요.

**얻는 것** AI의 능력 소식을 읽을 때 「무엇이 영향을 받고 무엇은 아닌지」를 원문에서 가려 보는 연습이 돼요.

**지금 할 일** →원문의 첫 문단을 읽어요. 시스템을 맡고 있다면 우리 서비스의 암호 방식을 정리한 목록이 있는지 확인해 둬요.

**왜 지금** 두 회사가 한 문서로 함께 발표했고, 다른 곳에서 재현한 결과는 아직 아니에요.

출처: Anthropic · 9/10

### [Gemini API에서 대화 중간에 지침을 바꾸고, 캐시를 더 오래 두는 기능이 나왔어요↗](https://ai.google.dev/gemini-api/docs/changelog)

미국 시각 12월 3일과 4일 변경 기록에 하나씩 올라왔어요. 프롬프트 캐시는 매번 똑같이 보내는 앞부분을 서버가 잠시 기억해 두고 다시 쓰는 방식이에요.

- 3일: Interactions API(Gemini와 대화를 주고받는 개발용 창구)의 공개 미리보기(v1beta)에서 `system_input` 단계가 생겼어요. 대화 도중에 시스템 지침(모델이 따를 기본 규칙)을 새로 보내거나 쓸 도구를 더하고 뺄 수 있어요.
- 원문은 이 방식이 "without invalidating the prompt cache", 곧 프롬프트 캐시를 무효로 만들지 않고 된다고 설명해요. 이 기능에 관한 설명이고, 어떤 설정을 바꿔도 캐시가 남는다는 뜻은 아니에요.
- 4일: Gemini 4 모델이 메모리에서 밀려난 앞부분(암묵적 캐시)을 암호화한 SSD 저장장치에 최대 12시간 보관할 수 있게 됐어요. 추가 저장 요금은 없다고 적었어요.
- 데이터를 남기지 않는 예외(ZDR)를 승인받은 프로젝트는 지금처럼 메모리 캐시만 써요.

**얻는 것** 긴 대화를 다루는 앱에서 지침을 바꾸는 일과 비용·속도 관리를 함께 설계할 수 있어요.

**지금 할 일** →Gemini API를 쓴다면 변경 기록에 연결된 안내를 읽고, 미리보기 기능은 시험용 프로젝트에서 먼저 써 봐요.

**왜 지금** 캐시 보관 방식이 달라졌으니 데이터 보관 조건을 따지는 서비스라면 한 번 확인할 만해요.

출처: Google Gemini API 변경 기록 · 7/10

## 이거 써보세요

### [파일 정리 에이전트를 직접 만들며 안전장치를 배우는 짧은 강의가 나왔어요↗](https://www.deeplearning.ai/courses/agent-harness-engineering)

DeepLearning.AI의 「Agent Harness Engineering」 강의로, 공식 커뮤니티에는 미국 시각 12월 2일에 공지됐어요. 에이전트 하네스는 AI 모델을 감싸서, 모델이 도구를 골라 쓰고 다음 행동을 정하며 일하게 하는 코드예요. 제가 직접 수강해 본 것은 아니에요.

- OpenWorker Harness SDK(하네스를 만드는 개발 꾸러미)로, 어질러진 다운로드 폴더를 하위 폴더로 정리하는 에이전트를 만들어요.
- 강의 소개의 한 줄은 "Add guardrails that block reads of sensitive files"예요. 민감한 파일은 읽지 못하게 막는 장치를 더한다는 뜻이에요.
- API 키(서비스를 쓰는 비밀 열쇠)는 모델이 보기 전에 가리고, 기밀 파일을 옮기기 전에는 사람의 승인을 받게 해요.
- 정리 취향을 한 번 물어 기억하는 기능을 더하고, 마지막 Practice Build 실습에서는 안내를 받으며 직접 처음부터 만들어 봐요. 코딩 에이전트와 함께 만들기 때문에 코드를 손으로 칠 필요는 없다고 소개해요.

**얻는 것** AI에게 내 파일을 맡길 때 어떤 잠금장치가 필요한지 실습 순서로 배울 수 있어요.

**지금 할 일** →강의 페이지에서 수업 목록을 훑어봐요. 따라 할 때는 중요한 자료가 없는 연습용 폴더를 써요.

**왜 지금** 에이전트가 파일을 직접 옮기고 지우는 일을 맡기 시작하면, 막을 것과 물어볼 것을 먼저 정해 두는 편이 안전해요.

출처: DeepLearning.AI · 7/10

### [Microsoft가 전문용어 목록을 함께 넣을 수 있는 음성 인식 모델을 공개했어요↗](https://microsoft.ai/news/mai-transcribe-2-5/)

미국 시각 12월 3일 발표한 MAI Transcribe 2.5예요. 녹음을 글로 받아 적는 모델이고 65개 언어를 지원해요.

- 키워드를 최대 10,000개까지 함께 넣어 전문용어를 알아듣도록 도울 수 있어요. 제품 목록이나 법률 용어집 같은 것이 예로 나와요. 그래도 고유명사가 늘 맞게 적힌다고 기대하지는 말고 확인해야 해요.
- 누가 말했는지 가르는 화자 구분과, 단어마다 시작·끝 시각을 붙이는 타임스탬프를 개선했어요.
- 발표한 요금은 오디오 1시간당 $0.10이에요. Microsoft Foundry, OpenRouter, Microsoft Labs, Vercel에서 지금 쓸 수 있다고 안내해요.
- Microsoft는 이전 모델보다 빠르고 정확해졌다고 밝혔어요. 회사가 제시한 평가예요.

**얻는 것** 이름과 전문용어가 자주 틀리는 받아쓰기를 키워드 목록으로 줄일 수 있는지 시험해 볼 수 있어요.

**지금 할 일** →발표 글에서 지원 언어에 내가 쓸 언어가 있는지 먼저 확인하고, 자주 틀리는 용어 10개를 적어 둔 뒤 공개해도 되는 녹음으로 비교해 봐요.

**왜 지금** 요금이 시간 단위로 공개돼 있어 한 달 녹음 분량으로 비용을 미리 계산할 수 있어요.

출처: Microsoft AI · 7/10

## 신기한 AI

### [자동차 정면충돌에서 차체가 어떻게 찌그러질지 예측하는 AI가 미리보기로 나왔어요↗](https://mistral.ai/news/mistral-crash-dynamics/)

Mistral이 미국 시각 12월 3일 소개한 Mistral Crash Dynamics, 줄여서 Crashtral이에요. 물리 파운데이션 모델이라고 부르는데, 차 한 종류마다 처음부터 새로 배우는 대신, 충돌의 물리를 미리 폭넓게 학습해 여러 차량에 옮겨 쓰는 바탕 모델이라는 뜻이에요.

- 정면충돌에서 차량 구조가 변형되는 모습과 시간에 따라 전개되는 과정을 예측해요.
- Mistral은 몇 초 만에 예측하고, 변형을 밀리미터 수준의 정확도로 맞힌다고 밝혔어요. 회사의 평가예요.
- 지금은 초기 미리보기예요. 가중치는 2027년 1월에 공개할 예정이에요.
- 발표 글은 이 모델로 설계안을 많이 살펴본 뒤, 유망한 안은 정밀 시뮬레이션과 실물 시험으로 검증하는 흐름을 설명해요.

**얻는 것** AI가 글과 그림을 넘어 공학 계산의 앞단계에 쓰이는 모습을 볼 수 있어요.

**지금 할 일** →발표 글의 시연 화면에서 시간에 따라 변형이 퍼지는 모습을 살펴봐요.

**왜 지금** 가중치 공개 예정 시점이 정해져 있어, 관심 있는 팀은 그 전에 적용 조건을 살펴볼 수 있어요.

출처: Mistral AI · 6/10

### [외국인 민원을 28개 언어로 돕는 AI를 안산시청에서 실증하고 있어요↗](https://www.msit.go.kr/bbs/view.do?sCode=user&bbsSeqNo=94&nttSeqNo=3188054)

과학기술정보통신부가 12월 7일 GovTech(정부의 일에 새 기술을 접목하는 분야) 창업기업 성과공유회에서 발표한 사례예요. 세 곳 모두 실증, 곧 현장에서 시험하는 단계예요.

- 헬로프렌즈는 안산시청과 28개 언어를 지원하는 RAG 기반 민원 솔루션을 실증해요. RAG는 AI가 답하기 전에 관련 문서를 찾아 읽고 그 내용을 바탕으로 답하는 방식이에요.
- 정부 발표에 따르면 약 15분 걸리던 체류지 변경 신고서 작성이 약 3~4분으로 줄었어요. 독립 기관이 검증한 수치는 아니에요.
- 한국딥러닝은 중소기업은행과 함께 보이스피싱 같은 금융사기 피해구제 서류를 처리하는 솔루션을 실증해요.
- 루모스는 지원사업 찾기부터 사업계획서 작성, 사업비 집행·정산까지 돕는 AI 에이전트를 실증해요.

**얻는 것** 공공 현장에서 AI가 어떤 서류 일부터 시험되는지 알 수 있어요.

**지금 할 일** →내가 자주 하는 민원이나 서류 일 가운데 언어나 양식 때문에 오래 걸리는 것 하나를 적어 봐요.

**왜 지금** 안산시청과는 도입을 협의하는 중이라고 해요. 전국에 도입됐다는 이야기는 아니에요.

출처: 과학기술정보통신부 보도자료 · 7/10

## 출처

점수(n/10)는 필자가 정한 편집상의 중요도예요. 글의 날짜는 원문에 표시된 날짜를 따랐고, 미국 날짜는 미국 시각으로 적었어요.

**1차 출처**
- Google 공식 블로그, Gemini 4 Live와 Gemini 4 Live Translate(미국 12월 2일): https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/
- Anthropic, 코딩 에이전트와 사회과학 연구(미국 12월 7일): https://www.anthropic.com/research/social-science-rct
- Hacker News, Ask HN: Is AI "Skill" Irrelevant?(한국 시각 12월 8일): https://news.ycombinator.com/item?id=50796504
- Hugging Face, Qwen4 소개 글(12월 4일): https://huggingface.co/blog/qwen4
- Qwen4-35B-A3B 공식 모델 카드: https://huggingface.co/Qwen/Qwen4-35B-A3B
- Cohere 릴리스 노트, Transcribe 2(미국 12월 7일): https://docs.cohere.com/changelog/transcribe-2
- Google 공식 블로그, MedGemma 2(미국 12월 3일): https://blog.google/innovation-and-ai/technology/health/medgemma-2/
- Anthropic, Anthropic·OpenAI 암호 관련 공동 성명(미국 12월 5일): https://www.anthropic.com/news/joint-statement-cryptography
- Gemini API 변경 기록(미국 12월 3일, 4일): https://ai.google.dev/gemini-api/docs/changelog
- DeepLearning.AI, Agent Harness Engineering 강의: https://www.deeplearning.ai/courses/agent-harness-engineering
- DeepLearning.AI 커뮤니티, 강의 공지(미국 12월 2일): https://community.deeplearning.ai/t/new-course-agent-harness-engineering-build-an-agent-by-wrapping-an-llm-with-a-harness/896782
- Microsoft AI, MAI Transcribe 2.5(미국 12월 3일): https://microsoft.ai/news/mai-transcribe-2-5/
- Mistral AI, Mistral Crash Dynamics(미국 12월 3일): https://mistral.ai/news/mistral-crash-dynamics/
- 과학기술정보통신부, GovTech 성과공유회 보도자료(12월 7일): https://www.msit.go.kr/bbs/view.do?sCode=user&bbsSeqNo=94&nttSeqNo=3188054

**Anthropic, OpenAI, Google, xAI 확인 결과(12월 8일 조회)**
- 확인한 공식 페이지 범위에서, 위 기간에 Anthropic, OpenAI, xAI의 새 공개 모델은 확인되지 않았어요. Google은 Gemini 4 Live, Gemini 4 Live Translate, MedGemma 2를 공개했어요. xAI는 공식 뉴스 페이지 기준(사본으로 확인)과 개발자 문서의 변경 기록으로 살폈어요.
