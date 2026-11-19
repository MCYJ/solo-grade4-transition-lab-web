'use strict';
// Website copy only. No account, tracking, storage, or external API.
const english = {};
document.querySelectorAll('[data-i18n]').forEach(node => { english[node.dataset.i18n] = node.textContent.trim(); });
english.evidenceTitle = 'Record what you know.\nKeep the rest open.';
english.localTitle = 'Save the context.\nReturn to it later.';
const korean = {
  skip:'본문으로 건너뛰기', eyebrow:'춤의 전환을 비교하는 학습 노트', hero1:'전환의 변화를,', hero2:'맥락과 함께.',
  intro:'전후 비교 뒤에 있는 맥락을 남겨 보세요. 세 춤의 이름과 출처, 서로 다른 포트폴리오 버전을 보관하고, 계획한 내용과 실제 관찰 기록을 구분할 수 있어요.',
  explore:'노트의 구조 살펴보기 ↗', soon:'App Store · 출시 준비 중', release:'정기구독 없는 유료 다운로드 앱으로 준비하고 있습니다. 출시 후 다운로드 링크를 안내할게요.',
  heroFoot:'내가 입력한 기록과 맥락을 위한 도구입니다. 실기를 자동 평가하지 않아요.',
  illustrationLabel:'기능 설명용 그림 · 실제 앱 화면이 아닙니다',
  diagramTitle:'세 춤의 출처, 서로 다른 버전과 전후 관찰의 구조',
  diagramDesc:'개념 설명 그림입니다. 춤 P, Q, R을 모은 포트폴리오 버전에 전후 비교 기록이 연결됩니다. 아직 계획 중인 관찰은 알 수 없는 상태로 남습니다.',
  sourceLabel:'이름과 출처', historyLabel:'이전 버전 보존', pairLabel:'이 버전에 연결된 비교', recordedLabel:'이전 · 관찰 기록', plannedLabel:'이후 · 계획', unknownLabel:'모르는 것은 모르는 상태로.',
  conceptNote:'노트의 구조를 설명하는 그림입니다. 앱 인터페이스나 실기 평가 결과를 보여 주는 화면이 아닙니다.',
  strip1:'이름을 붙이는 세 춤 슬롯', strip2:'따로 보관하는 포트폴리오 버전', strip3:'내 기기에 저장하는 개인 메모',
  howKicker:'출처와 관찰을 함께 보관하기', howTitle:'각 비교가 속한 자리를 남겨요.',
  howBody:'새로운 아이디어가 이전 기록을 덮어쓰지 않도록 해 보세요. 각 전환 비교를 작성 당시의 포트폴리오 버전과 춤 슬롯에 연결할 수 있어요.',
  step1Title:'P, Q, R의 이름부터.', step1Body:'각 춤에 나만의 이름을 붙이고 출처를 적으세요. 모르는 출처는 모르는 상태로 남깁니다. 출처를 적었다고 승인을 받은 것은 아닙니다.',
  step2Title:'하나의 버전으로 보관하기.', step2Body:'세 춤으로 구성한 포트폴리오 버전을 추가하세요. 다음 버전을 만들더라도 이전 버전과 그 비교 기록은 따로 보관됩니다.',
  step3Title:'전후 기록을 연결하기.', step3Body:'춤 슬롯을 고르고 관찰 기준, 유지할 조건, 의도한 변화와 그대로 두었던 조건을 적으세요.',
  evidenceKicker:'계획은 관찰 결과가 아닙니다', evidenceTitle:'아는 것은 기록하고,\n나머지는 열린 상태로.',
  evidenceBody:'예측, 실제 관찰 메모와 다음에 해 볼 확인은 역할이 다릅니다. 노트에서 이 차이를 구분해 남길 수 있어요.',
  recordedTitle:'실제로 관찰한 기록.', recordedBody:'각 샘플에서 실제로 관찰한 조건과 결과를 입력하세요. 같은 기준의 기록된 두 결과가 있어야 비교할 수 있습니다.',
  plannedTitle:'계획은 계획으로.', plannedBody:'계획 단계의 샘플에 실제로 관찰했다고 주장하는 결과를 넣을 수 없습니다. 예측을 적었더라도 알 수 없는 부분은 그대로 남깁니다.',
  evidenceFoot:'입력한 결과 표시가 바뀌었다고 원인이 입증되거나, 실기 점수가 매겨지거나, 응시 준비가 끝났다고 판단되는 것은 아닙니다.',
  localKicker:'내 작업 공간, 내 기기 안에', localTitle:'맥락을 저장하고,\n나중에 다시 살펴보기.',
  localBody:'이름이 다른 작업 공간을 보관하세요. 저장된 항목을 고른 뒤 직접 불러오기를 실행하면, 그때 저장한 버전과 비교 기록으로 돌아갈 수 있어요. 학습 메모는 내 기기에 로컬로 저장됩니다.',
  localCaution:'독립적으로 만든 서면 학습 도구입니다. 공식 안무나 동영상을 제공하거나, 실기를 평가하거나, 등급을 부여하거나, 시험을 접수하지 않습니다.',
  languageNote:'웹사이트: 영어·한국어. 앱 인터페이스: 영어. 여기는 앱 화면이 아닌 기능 설명용 그림을 사용했습니다.',
  privacyLink:'앱 개인정보 안내 읽기 ↗', supportTitle:'Transition Lab이 궁금한가요?', supportBody:'앱 전용 지원 페이지에서 문의 방법과 개인정보 안내를 확인하세요.',supportLink:'앱 지원 페이지 ↗',
  independent:'RushLabs가 독립적으로 만든 학습 도구입니다. Royal Academy of Dance(RAD) 또는 어떠한 자격 부여 기관과도 제휴하거나 승인을 받은 앱이 아닙니다. 공식 요건과 이용 허가는 별도로 확인해야 합니다.',
  privacy:'앱 개인정보 안내',supportShort:'지원'
};
function setLanguage(language) {
  const locale = language === 'ko' ? 'ko' : 'en';
  const copy = locale === 'ko' ? korean : english;
  document.documentElement.lang = locale;
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = copy[node.dataset.i18n] || english[node.dataset.i18n]; });
  document.querySelectorAll('[data-lang]').forEach(node => { node.setAttribute('aria-pressed',String(node.dataset.lang === locale)); });
  document.title = locale === 'ko' ? 'Solo Grade 4 Transition Lab — 전환을 맥락과 함께 기록하기' : 'Solo Grade 4 Transition Lab — Compare dance transitions';
}
document.querySelectorAll('[data-lang]').forEach(button => { button.addEventListener('click',() => setLanguage(button.dataset.lang)); });
setLanguage(new URLSearchParams(location.search).get('lang'));
