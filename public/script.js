const form = document.querySelector('#order-form');
const status = document.querySelector('#form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const summary = [
    '你好，我想訂購燕麥風味曲奇：',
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
  status.append('訂購資料已整理完成。請透過 WhatsApp 傳送資料，並傳送付款證明以便人工確認。 ');
  const link = document.createElement('a');
  link.href = whatsappUrl;
  link.target = '_blank';
  link.rel = 'noreferrer';
  link.textContent = '開啟 WhatsApp';
  status.append(link);
});
