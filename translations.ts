
export const translations = {
  ko: {
    // Header
    appName: 'Eureka Labs: LLM101n',
    appDescription: 'AI 네이티브 스쿨 학습 어드벤처',
    help: '학습 가이드',

    // Main Menu
    continueGame: '학습 계속하기',
    newGame: '새로운 과정 시작',
    generateSceneImage: '강의실/실습실 이미지 생성',
    unsolvedCases: '진행 중인 모듈',
    solvedCases: '수료한 모듈',
    solved: '수료',
    generateSummary: '강의 요약 생성',
    generateNovel: '학습 스토리 생성',
    dataManagement: '학습 데이터 관리',
    exportSave: '진행 상황 내보내기',
    importSave: '진행 상황 불러오기',
    gameDescription: 'Eureka Labs에 오신 것을 환영합니다. 우리는 AI 네이티브 학교를 만들고 있습니다. \nLLM101n 과정에 참여하여 AI 조교와 함께 성장하세요.',
    developer: '개발자',
    developerChannel: 'Eureka Labs 채널',

    // Game Screen
    turn: '진행도',
    profilingManual: 'AI 조교에게 질문',
    generatingImage: '학습 환경 시각화 중...',
    enterAction: '질문하거나 코드를 입력하세요...',
    submit: '전송',
    tabCaseFile: '커리큘럼',
    tabClues: '핵심 개념',
    tabSuspects: '멘토 / 강사',
    tabLog: '학습 로그',
    returnToMenu: '로비로 돌아가기',
    
    // Game Screen Tabs
    noClues: '아직 발견된 핵심 개념이 없습니다.',
    noLog: '학습 기록이 없습니다.',
    foundLocation: '관련 주제',
    currentDisposition: '교육 스타일',
    myChoice: '나의 행동:',

    // Game Over
    caseClosed: '과정 종료',

    // Modals & Alerts
    loadingGame: '강의실 입장 중...',
    creatingCase: '새로운 커리큘럼을 생성 중입니다...',
    generatingResponse: 'AI 조교가 답변을 생각 중입니다...',
    profilingTip: 'AI 조교의 팁',
    caseSummary: '과정 요약',
    webNovel: '학습 회고록',
    error: '오류',
    close: '닫기',
    noDataToExport: '내보낼 데이터가 없습니다.',
    exportError: '데이터를 내보내는 중 오류가 발생했습니다.',
    importSuccess: '학습 데이터를 성공적으로 불러왔습니다.',
    importError: '데이터를 가져오는 중 오류가 발생했습니다: {message}',
    invalidSaveFile: '유효하지 않은 파일 형식입니다.',
    newGameFailed: '새 과정을 시작할 수 없습니다. 잠시 후 다시 시도해주세요.',
    storyAdvanceFailed: '학습 진행 중 오류가 발생했습니다. 이전 상태로 돌아갑니다.',
    tipFailed: '팁을 가져올 수 없습니다.',
    contentGenFailed: '콘텐츠 생성에 실패했습니다.',
    imageGenFailed: '이미지 생성에 실패했습니다.',
    imageGenQuotaExceeded: '이미지 생성 한도를 초과했습니다.',
    firstImageGenFailed: '초기 이미지 생성에 실패했습니다.',

    // Help Modal Content
    helpTitle: 'Eureka Labs 가이드',
    helpContent: `
<b>Eureka Labs에 오신 것을 환영합니다</b>
우리는 AI 네이티브 학교입니다. 여러분의 목표는 세계 최고의 AI 코스인 LLM101n을 수료하는 것입니다.

<b>학습 방법</b>
1.  <b>상호작용:</b> AI 튜터, 멘토들과 대화하며 학습 자료를 진행하세요. 선택지를 고르거나 직접 질문/답변을 입력할 수 있습니다.
2.  <b>정보 확인:</b> 우측 패널에서 커리큘럼(목표), 핵심 개념(단서), 멘토(용의자) 정보를 확인할 수 있습니다.
3.  <b>도움 요청:</b> 막힐 때는 'AI 조교에게 질문' 버튼을 눌러 힌트를 얻으세요.
4.  <b>수료:</b> 주어진 커리큘럼을 모두 이해하고 과제를 완수하면 과정을 수료하게 됩니다.
`
  },
  en: {
    // Header
    appName: 'Eureka Labs: LLM101n',
    appDescription: 'AI Native School Adventure',
    help: 'Guide',

    // Main Menu
    continueGame: 'Continue Learning',
    newGame: 'Start New Course',
    generateSceneImage: 'Visualize Environment',
    unsolvedCases: 'Active Modules',
    solvedCases: 'Completed Modules',
    solved: 'Completed',
    generateSummary: 'Course Summary',
    generateNovel: 'Learning Story',
    dataManagement: 'Data Management',
    exportSave: 'Export Progress',
    importSave: 'Import Progress',
    gameDescription: 'Welcome to Eureka Labs. We are building a new kind of school that is AI native. \nJoin LLM101n and learn with your AI Teaching Assistant.',
    developer: 'Developer',
    developerChannel: 'Eureka Labs Channel',

    // Game Screen
    turn: 'Progress',
    profilingManual: 'Ask AI TA',
    generatingImage: 'Visualizing environment...',
    enterAction: 'Ask a question or enter code...',
    submit: 'Submit',
    tabCaseFile: 'Curriculum',
    tabClues: 'Key Insights',
    tabSuspects: 'Mentors',
    tabLog: 'Learning Log',
    returnToMenu: 'Return to Lobby',
    
    // Game Screen Tabs
    noClues: 'No key insights discovered yet.',
    noLog: 'No learning log entries yet.',
    foundLocation: 'Topic',
    currentDisposition: 'Teaching Style',
    myChoice: 'My Action:',

    // Game Over
    caseClosed: 'Module Ended',

    // Modals & Alerts
    loadingGame: 'Entering classroom...',
    creatingCase: 'Generating new curriculum...',
    generatingResponse: 'AI TA is thinking...',
    profilingTip: 'Teaching Assistant Tip',
    caseSummary: 'Course Summary',
    webNovel: 'Learning Memoir',
    error: 'Error',
    close: 'Close',
    noDataToExport: 'No data to export.',
    exportError: 'Error exporting data.',
    importSuccess: 'Progress loaded successfully.',
    importError: 'Error importing data: {message}',
    invalidSaveFile: 'Invalid file format.',
    newGameFailed: 'Failed to start. Please try again.',
    storyAdvanceFailed: 'Error advancing the session. Returning to previous state.',
    tipFailed: 'Failed to get a tip.',
    contentGenFailed: 'Failed to generate content.',
    imageGenFailed: 'Failed to generate image.',
    imageGenQuotaExceeded: 'Image generation quota exceeded.',
    firstImageGenFailed: 'Failed to generate initial image.',

    // Help Modal Content
    helpTitle: 'Eureka Labs Guide',
    helpContent: `
<b>Welcome to Eureka Labs</b>
We are an AI native school. Your goal is to complete the LLM101n course, guided by expert AI Teaching Assistants.

<b>How to Learn</b>
1.  <b>Interact:</b> Engage with course materials and mentors. Choose options or type your own code/questions.
2.  <b>Review:</b> Check the 'Curriculum' (Case File), 'Key Insights' (Clues), and 'Mentors' (Suspects) tabs to track your knowledge.
3.  <b>Ask for Help:</b> Use the 'Ask AI TA' button if you get stuck on a concept.
4.  <b>Graduate:</b> Master the material to complete the module.
`
  }
};
