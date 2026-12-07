// 関数を作る
// *関数宣言
function showWelcome() {
    console.log('いらっしゃいませ。');
}
// 関数の実行(実行は定義前に書いてもエラーはでない。)
showWelcome();

// *関数式
const greet = function () {
    console.log('こんにちは');
};

greet();

// *アロー関数(主流)
const showGreet = () => {
    console.log('こんにちは');
};

// (実行は定義後のみ)
showGreet();

const printLog = () => {
    console.log('-- システムチェック開始 ---');
    console.log('異常はありませんでした。');
}

printLog();
printLog();

const cartDisplay = document.getElementById('cart-display');
const addCartBtn = document.getElementById('add-cart-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');

let itemCount = 0;

const clearCart = () => {
    itemCount = 0;
    cartDisplay.textContent = 'カートに商品はありません（0点）';
    cartDisplay.classList.remove('has-item');
};
// 初期化
clearCart();

addCartBtn.addEventListener('click', () => {
    itemCount++;
    cartDisplay.textContent = `現在カートに ${itemCount}点 の商品が入っています`;
    cartDisplay.classList.add('has-item');
});

clearCartBtn.addEventListener('click', () => {
    clearCart();
});

// 引数
const greetUser = (userName = 'ゲスト', count = 0) => {
    console.log(`こんにちは、${userName}さん。${count}回目の訪問です。`);
};

greetUser();

const orderDrink = (drink, size = 'M') => {
    console.log(`注文：${drink}（${size}サイズ）`);
};

orderDrink('アイスコーヒー', 'L');
orderDrink('オレンジジュース');
// *第一引数は必ず入れる。よく変わるものを第一引数にする。




const alertBanner = document.getElementById('alert-banner');
const successBtn = document.getElementById('success-btn');
const warningBtn = document.getElementById('warning-btn');
const errorBtn = document.getElementById('error-btn');

const updateBanner = (message = 'データの保存が完了しました。', typeClass = 'is-success') => {
    alertBanner.textContent = message;
    alertBanner.classList.remove('is-success', 'is-warning', 'is-error');

    // typeClassは''で囲まない。
    alertBanner.classList.add(typeClass);
};

successBtn.addEventListener('click', () => {
    updateBanner('データの保存が完了しました。', 'is-success');
});

warningBtn.addEventListener('click', () => {
    updateBanner('ストレージの残り容量が少なくなっています', 'is-warning');
});

errorBtn.addEventListener('click', () => {
    updateBanner('通信エラーが発生しました。再試行してください。', 'is-error');
});


const addNumbers = (a, b) => {
    const sum = a + b;
    // 結果
    return sum;
};

console.log(addNumbers(10, 20));

const buyTicket = (age) => {
    if (age < 18) {
        console.log('18歳未満の方は購入できません。');
        // 早期リターン
        return;
    }

    console.log('チケットの購入手続きを進めます。');
    let num = 100;
};

buyTicket(15);

//ローカル変数のエラー console.log(num);

const calcTaxPrice = (price) => {
    const taxed = Math.floor(price * 1.1);
    return taxed;
};

// 関数を呼び出して戻り値を受け取る
const coffeeTotal = calcTaxPrice(500);
console.log(`500円の税込価格：${coffeeTotal}円`);

// 身長（センチ）と体重（キロ）BMI
const calcBmi = (height, bodyWeight) => {
    // センチをメートルに直す
    const heightM = height / 100;
    return bodyWeight / (heightM * heightM);
}

console.log(calcBmi(175, 60));


const priceResult = document.getElementById('price-result');
const coffeeBtn = document.getElementById('coffee-btn');
const lunchBtn = document.getElementById('lunch-btn');

coffeeBtn.addEventListener('click', () => {
    const total = calcTaxPrice(500);
    priceResult.textContent = `ブレンドコーヒー：税込 ${total}円`;
});

lunchBtn.addEventListener('click', () => {
    const total = calcTaxPrice(1200);
    priceResult.textContent = `ランチセット：税込 ${total}円`;
});
