// 저자 개체(schema.org Person) 정본 — home·about의 JSON-LD, 글의 author @id, 화면의 프로필 링크가 같은 값을 쓴다.
export const PROFILES = [
  { label: 'Threads', href: 'https://www.threads.com/@greatson79' },
  { label: 'Instagram', href: 'https://www.instagram.com/greatson79/' },
];

export const PERSON = {
  '@type': 'Person',
  '@id': 'https://kylechoi.com/#person',
  name: '최종학',
  alternateName: 'Kyle Choi',
  url: 'https://kylechoi.com/',
};

export const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  ...PERSON,
  description: '비개발자를 위한 AI 교육 설계자. AI를 일과 삶에 적용하는 법을 직접 만들고, 검증하고, 나눕니다.',
  sameAs: PROFILES.map((p) => p.href),
};
