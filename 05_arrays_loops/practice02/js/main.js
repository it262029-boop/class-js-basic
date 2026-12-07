const colorBtns = document.querySelectorAll('.color-btn');
console.log(colorBtns[0]);
/*注意!NodeList（箱全体）に直接命令はできない
 colorBtns.addaEventLisner('click', () => {
     console.log(colorBtns);
 })エラーになる
 */
const colorPreview = document.getElementById('color-preview');
const colorCodes = ['#e74c3c', '#27ae60', '#2980b9', '#8e44ad'];
for (let i = 0; i < colorBtns.length; i++) {
    colorBtns[i].addEventListener('click', () => {
        for (let j = 0; j < colorBtns.length; j++) {
            colorBtns[j].classList.remove('is-active')
        }
        colorBtns[i].classList.add('is-active');

        const colorName = colorBtns[i].textContent;
        const colorCode = colorCodes[i];
        colorPreview.style.backgroundColor = colorCode;
        colorPreview.style.color = '#fff';
        colorPreview.textContent = `${colorName}（${colorCode}）`;
    });
}

/*
要素を取得する
ByClassName
ByTagName
*/

const externalLinks = document.querySelectorAll('a[href ^= "http"]');

for (i = 0; i < externalLinks.length; i++) {
    externalLinks[i].setAttribute('target', '_blank');
    externalLinks[i].setAttribute('rel', 'noopener noreferrer');
    externalLinks[i].textContent += ' ↗'
}

const tabBtn = document.querySelectorAll('.tab-btn');
const tabPanel = document.querySelectorAll('.tab-panel');
for (let i = 0; i < tabBtn.length; i++) {
    tabBtn[i].addEventListener('click', () => {
        for (let j = 0; j < tabBtn.length; j++) {
            tabBtn[j].classList.remove('is-active');
            tabPanel[j].classList.remove('is-active');
        }
        tabBtn[i].classList.add('is-active');
        tabPanel[i].classList.add('is-active');
    });
}
