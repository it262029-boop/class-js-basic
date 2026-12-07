const fruits = ['りんご', 'ばなな', 'みかん'];
fruits[3] = 'いちご';
// []値を飛ばすと空になる
fruits.push('ぶどう');
// push...最後に値を追加する
console.log(fruits);

// fruits = ['いちご'];.....変数の値自体を変更するとエラーになる
/*
[1]...インデックス番号(0からはじまる)
 length...要素の数
fruits[fruits.length - 1]...配列の最後の要素を取り出すことができる
 []角カッコ・ブラケット,()丸かっこ,
*/
const stepIndicator = document.getElementById('step-indicator');
const stepMessage = document.getElementById('step-message');
const nextBtn = document.getElementById('next-btn');

const steps = [
    'ようこそ！まずはアカウント登録を始めましょう。',
    'お名前とメールアドレスを入力してください。',
    '入力内容を確認し、利用規約に同意してください。',
    '登録が完了しました！サービスをお楽しみください🎉'
];

let currentIndex = 0;

stepMessage.textContent = steps[currentIndex];
nextBtn.addEventListener('click', () => {
    currentIndex++;
    stepMessage.textContent = steps[currentIndex];
    if (currentIndex >= steps.length) {
        currentIndex = 0;
    }
    stepMessage.textContent = steps[currentIndex];
    stepIndicator.textContent = `STEP ${currentIndex + 1} /  ${steps.length}`;
})

const newStepInput = document.getElementById('new-step-input');
const addBtn = document.getElementById('add-btn');

addBtn.addEventListener('click', () => {
    steps.push(newStepInput.value);
    stepMessage.textContent = steps[currentIndex];
    stepIndicator.textContent = `STEP ${currentIndex + 1} /  ${steps.length}`;
    // 入力欄を空にする
    newStepInput.value = '';

    /*答え合わせif文
   別の条件 (newStepInput.value.length)>0
    if (newStepInput.value!== '') {
        steps.push(newStepText);
        stepIndicator.textContent = `STEP ${currentIndex + 1} / ${steps.length}`;
        newStepInput.value = '';

        console.log(steps);
    }
    */
})


// ステップ削除ボタンの追加
const removeBtn = document.getElementById('remove-btn');

removeBtn.addEventListener('click', () => {
    steps.pop()
    stepIndicator.textContent = `STEP ${currentIndex + 1} /  ${steps.length}`;

})

for (let i = 0; i < 5; i++) {
    console.log(`${i}回目の処理です`);
}


for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

let total = 0;
for (let i = 1; i <= 10; i++) {
    total += i;
}
console.log(`合計は ${total} です`);

for (let i = 0; i < fruits.length; i++) {
    console.log(`${i}番目:${fruits[i]}`);
}
// .length...データの個数が変わっても対応可能


const menuList = document.getElementById('menu-list');

const menus = ['ホーム', 'サービス紹介', '制作実績', '会社概要', 'お問い合わせ'];

let text = '';

for (i = 0; i < menus.length; i++) {
    text += `<li>${menus[i]}</li>`
}

menuList.innerHTML = text;
