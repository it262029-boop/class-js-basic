console.log('04_conditions ready!');

const score = `80`;


// 厳密に等しい（===） `80`の場合テキストと数字のため当てはまらない。
// ==だとデータ型は関係ないので当てはまる。
if (score === 80) {
    console.log(`合格`);
} else if (score >= 50) {
    console.log(`もうすこし`);
} else {
    console.log(`不合格`);
}

const age = 22;
const hastListcence = true;

// &&かつ||または

// trueは省略可能
// falseの場合 if (!hasLicense)と書く
if (age >= 18 || hastListcence) {
    console.log(`運転可能`);
} else {
    console.log(`運転不可`);
}

// 呼び出し
const btn = document.getElementById(`btn`);
const message = document.getElementById(`message`);
const countDisplay = document.getElementById(`count`);

let count = 0;
// addEventListenerの中にif文
btn.addEventListener(`click`, () => {
    count++;
    countDisplay.textContent = count;
    if (count >= 30) {
        message.textContent = `30回達成！ゲームクリアです！`;
        message.style.color = `#e74c3c`;

    }
    // 10の倍数の時：countを10でわった余りが0になる
    else if (count % 10 === 0) {
        // 動的な書き方${ count }覚える
        message.textContent = `${count}回達成！あと少し！`;
        message.style.color = `#0066cc`;
    } else {
        message.textContent = `ボタンをクリックしてカウントを増やそう！`;
        message.style.color = `#333333`;
    }

    // const isMember = true;
    // const total = 15000;
    // if (isMember && total >= 10000) {
    //     message.textContent = `【送料無料＋20%OFF】プレミアム会員特典が適用されました！`;
    //     message.style.color = `#0066cc`;
    // } else if (isMember && total >= 5000) {
    //     message.textContent = `【送料無料】会員特別割引が適用されました！`;
    //     message.style.color =`#27ae60`;
    // } else {
    //     message.textContent = `通常送料がかかります（会員登録＋5,000円以上で送料無料）。`;
    //     message.style.color = `#e74c3c`;
    // }
})


const pageTop = document.getElementById(`page-top`);

window.addEventListener(`scroll`, () => {
    if (window.scrollY >= 300) {
        pageTop.classList.add(`is-active`);
    } else {
        pageTop.classList.remove(`is-active`);
    }
});
