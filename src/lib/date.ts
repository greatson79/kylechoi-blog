// 화면에 보이는 날짜는 언제나 한국 날짜 — 빌드 서버의 시간대(UTC)와 무관하게.
const KO = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: 'long', day: 'numeric' });

export const koDate = (date?: Date): string => (date ? KO.format(date) : '');
