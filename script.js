document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copy-email-btn');
  const feedback = document.getElementById('copy-feedback');

  if (!copyBtn || !feedback) return;

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || '';
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      feedback.textContent = '이메일 주소(smkang62@naver.com)가 복사되었습니다.';
    } catch {
      feedback.textContent = '자동 복사가 지원되지 않는 환경입니다. 주소: smkang62@naver.com';
    }
  });
});
