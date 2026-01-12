const WEBHOOK_URL = 'https://canary.discord.com/api/webhooks/1460058794217181184/Vi4dhFrH92auht6r6smByFuUfJJ3FzuGDpC-MMQY8Lij82KvQXCc-_oYjuxhvOYwbHH4';
async function sendWebhook(payload = { content: 'Hello from vanilla JS' }, headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' }) {
    try {
        const body = headers['Content-Type'] === 'application/json' ? JSON.stringify(payload) : payload;
        const res = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers,
            body,
        });
        const text = await res.text();
        console.log('Webhook sent. status:', res.status, 'response:', text);
        return { ok: res.ok, status: res.status, body: text };
    } catch (err) {
        console.error('Error sending webhook:', err);
        throw err;
    }
}

// ヘルパー: application/x-www-form-urlencoded で送る例
function sendWebhookForm(dataObj) {
    const form = new URLSearchParams(dataObj).toString();
    return sendWebhook(form, { 'Content-Type': 'application/x-www-form-urlencoded' });
}

// DOM にボタンがあれば自動で紐付け
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('#sendWebhookBtn');
    if (btn) {
        btn.addEventListener('click', async () => {
            btn.disabled = true;
            try {
                const payload = { text: 'テスト送信', timestamp: Date.now() };
                const result = await sendWebhook(payload);
                alert('送信完了 status: ' + result.status);
            } catch {
                alert('送信エラー（詳細はコンソール）');
            } finally {
                btn.disabled = false;
            }
        });
    }

    // 変更点: ページ読み込み時に自動で webhook を送信する
    (async () => {
        try {
            if (btn) btn.disabled = true;
            const payload = { content: '自動送信: ページ読み込み', timestamp: Date.now() };
            const result = await sendWebhook(payload);
            console.log('Auto webhook sent. status:', result.status);
        } catch (err) {
            console.error('Auto webhook send failed:', err);
        } finally {
            if (btn) btn.disabled = false;
        }
    })()});