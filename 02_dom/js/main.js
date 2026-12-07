// console.log('success!');

// const mainTitle = document.getElementById('main-title');
// console.log(mainTitle);

// const title = document.querySelector('#main-title');
// console.dir(title);

// console.log(document.body);

// console.log(document.documentElement);

// const Intro = document.getElementById('intro');
// console.log(Intro);

// const btn = document.querySelector('#change-btn');
// console.log(btn);





// const mainTitle = document.getElementById('main-title');

// console.log(mainTitle.textContent);

// mainTitle.textContent = 'タイトルを書き換えました';

// const day = 12;
// const week = '月曜日';

// mainTitle.textContent = `今日は${day}日の${week}です。`;

// const introText = document.querySelector('#intro');

// console.log(introText.innerHTML);

// introText.innerHTML = `ようこそ！<strong>js</strong>`;

// console.log(document.body.textContent);

// console.log(document.body.innerHTML);

// introText.textContent = `ようこそ！<strong>js</strong>`;



// const mainTitle = document.getElementById('main-title');

// mainTitle.textContent = '井上';


// const introText = document.querySelector('#intro');

// introText.innerHTML = `改行<br>しました</br>`;

// const changeBtn = document.querySelector('#change-btn');

// changeBtn.innerHTML = `<strong>内容を変更</strong>`;




// let newSize = 50;
// mainTitle.style.fontSize = `${newSize}px`;




// changeBtn.addEventListener('click', () => {

//     introText.style.color = '#759478';

//     introText.style.marginTop = '60px';

//     introText.style.fontSize = '40px';

//     mainTitle.style.color = '#ff3366';

//     mainTitle.style.backgroundColor = '#f3e6c1';

// });





// 課題
const themeTitle = document.getElementById('theme-title');

const btnLight = document.getElementById('btn-light');

const btnDark = document.getElementById('btn-dark');

const btnCute = document.getElementById('btn-cute');

const Body = document.querySelector('body');



btnLight.addEventListener('click', () => {

    themeTitle.textContent = '今のテーマ：ライトモード';

    Body.style.color = '#252d26';

    Body.style.backgroundColor = '#eaffed';


});

btnDark.addEventListener('click', () => {

    themeTitle.textContent = '今のテーマ：ダークモード';

    Body.style.color = '#f6f4ff';
    Body.style.backgroundColor = '#253562';

});

btnCute.addEventListener('click', () => {

    themeTitle.textContent = '今のテーマ：キュートモード';
    Body.style.color = '#fffefe';
    Body.style.backgroundColor = '#ff9bca';

})
