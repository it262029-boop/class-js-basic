// practice02
// ⚠️途中で保存すると無限ループになりクラッシュする可能性があるので注意
let count = 0;

while (count < 3) {
    console.log(count);
    count++;
}
// *条件は必ず終わるように（無限ループ防止）
console.log('ループ終了');

let dice = 0;

while (dice !== 6) {
    // 6でない限り繰り返す
    dice = Math.floor(Math.random() * 6 + 1)
    console.log(`出た目:${dice}`);
}
console.log('6がでたので終了しました');

const omikujiList = ['大吉', '中吉', '小吉', '凶'];

const drawUntilBtn = document.getElementById('draw-until-btn');
const drawLog = document.getElementById('draw-log');

drawUntilBtn.addEventListener('click', () => {
    let count = 0;
    // count...何回目かを数えるための変数
    let resultIndex = -1;
    // 最初はどの運勢でもない状態にするため、存在しない数にする。
    let times = '';
    // テキストの場合、'';
    while (resultIndex !== 0) {
        count++;
        resultIndex = Math.floor(Math.random() * omikujiList.length);
        console.log(`${omikujiList[resultIndex]}`)
        times += `${count}回目：${omikujiList[resultIndex]}<br>`;
        // 改行をしたいので<br>
    }
    times += `<strong>${count}回目で大吉が出ました。</strong>`;
    drawLog.innerHTML = times;
});

const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const quoteBtn = document.getElementById('quote-btn');

// 名言リスト
const quotes = [
    'シンプルであることは、複雑であることよりもむずかしい。',
    '失敗したことがない人間というのは、新しいことに挑戦したことがない人間だ。',
    '今日できることを明日に延ばすな。',
    '情熱を持て。さもなければ、どんな簡単な仕事もやり遂げられない。'
];

// 発言者リスト
const authors = [
    'スティーブ・ジョブズ',
    'アルベルト・アインシュタイン',
    'ベンジャミン・フランクリン',
    'ラルフ・ウォルド・エマーソン'
];

let lastIndex = -1;
quoteBtn.addEventListener('click', () => {
    let newIndex = Math.floor(Math.random() * quotes.length);

    while (newIndex === lastIndex) {
        newIndex = Math.floor(Math.random() * quotes.length);
    }
    // 同じだったら、引き直す
    quoteText.textContent = `${quotes[newIndex]}`;
    quoteAuthor.textContent = `- ${authors[newIndex]}`;
    // ↓代入を忘れずに！！！
    lastIndex = newIndex;
});

const fruits = ['りんご', 'ばなな', 'みかん'];
const removed = fruits.splice(1, 1);// 何個目から,何個
// なくてもエラーにはならず、空として出てくる
console.log(fruits);
console.log(removed);// 切り取ったものを取り出す

// 候補者の配列
const members = ['佐藤さん', '鈴木さん', '高橋さん', '田中さん'];

const presenterResult = document.getElementById('presenter-result');
const remainingCount = document.getElementById('remaining-count');
const presenterBtn = document.getElementById('presenter-btn');

remainingCount.textContent = `残りの候補：${members.length}人`;
presenterBtn.addEventListener('click', () => {
    if (members.length > 0) {
        const randomIndex = Math.floor(Math.random() * members.length);
        // 配列の一個目の値
        const picked = members.splice(randomIndex, 1)[0];
        console.log(`${picked}が選ばれました`);
        console.log(picked);

        presenterResult.textContent = picked;

        remainingCount.textContent = `残りの候補：${members.length}人`;

        // 残りのカウント
        if (members.length === 0) {
            remainingCount.textContent = '全員の発表順が決まりました。お疲れ様でした。';
            presenterBtn.setAttribute('disabled', 'true');
            // ボタンを押せないようにする処理
        }
    }
});
