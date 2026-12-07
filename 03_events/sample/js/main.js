
const btn = document.getElementById('btn');
const mainTitle = document.getElementById('main-title');

btn.addEventListener('mouseout', () => {
    mainTitle.textContent = 'クリックされました';
    mainTitle.style.color = '#e67e22';
});

window.addEventListener('scroll', () => {
    console.log(`現在のスクロール量: ${window.scrollY}px`);
    btn.style.transform = `rotate(${window.scrollY}deg)`;
    document.body.style.backgroundImage = `linear-gradient(${window.scrollY}deg, #ff9a9e, #fad0c4)`;
});

window.addEventListener('load', () => {
    btn.style.transform = `rotate(${window.scrollY}deg)`;
    document.body.style.backgroundImage = `linear-gradient(${window.scrollY}deg, #ff9a9e, #fad0c4)`;

});

/*
window.addEventListener('DOMContentLoad', () => {});
domツリーが完成したら実行する（ブラウザにはまだ表示されていない）
*/


window.addEventListener('resize', () => {
    console.log(`現在のブラウザ幅: ${window.innerWidth}px`);
});

const windowWidthText = document.getElementById('window-width');
const windowHeightText = document.getElementById('window-height');

windowWidthText.textContent = window.innerWidth;
windowHeightText.textContent = window.innerHeight;

window.addEventListener('resize', () => {
    windowWidthText.textContent = window.innerWidth;
    windowHeightText.textContent = window.innerHeight;
});

mainTitle.style.fontSize = `${window.innerWidth / 25}px`;

window.addEventListener('resize', () => {
    mainTitle.style.fontSize = `${window.innerWidth / 25}px`;
});


btn.classList.add('is-active,is-open');
btn.classList.remove('is-active');

btn.addEventListener('click', () => {
    btn.classList.toggle('is-active');

    if (btn.classList.contains('is-active')) {
        btn.textContent = 'アクティブ';
    } else {
        btn.textContent = '通常';
    }
});
