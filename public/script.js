const form = document.querySelector('#order-form');
const status = document.querySelector('#form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const summary = [
    '你好，我想訂購麥椰花海葡萄曲奇：',
    `姓名：${data.get('surname')} ${data.get('givenName')}`,
    `電子郵件：${data.get('email')}`,
    `電話：${data.get('phone')}`,
    `產品：${data.get('product')}`,
    `數量：${data.get('quantity')}`,
    `收貨地址：${data.get('address')}`,
    data.get('message') ? `留言：${data.get('message')}` : '',
    '',
    '請協助確認訂單與付款方式。'
  ].filter(Boolean).join('\n');

  const whatsappUrl = `https://wa.me/85291935371?text=${encodeURIComponent(summary)}`;
  status.replaceChildren();
  status.append('已開啟店家 WhatsApp 並填入訂購資料。請在 WhatsApp 檢查內容後按「傳送」，店家才會收到訊息。若未自動開啟，請使用： ');

  const link = document.createElement('a');
  link.href = whatsappUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = '重新開啟 WhatsApp';
  status.append(link);

  // 開啟預填訊息；使用者必須在 WhatsApp 再按一次「傳送」才會實際送出。
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});
