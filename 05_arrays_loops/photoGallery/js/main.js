const mainImg = document.getElementById('main-img');
const captionText = document.getElementById('caption-text');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const thumbImg = document.querySelectorAll('.thumb-img');

let currentIndex = 0;

for (let i = 0; i < thumbImg.length; i++) {
    thumbImg[i].addEventListener('click', () => {
        currentIndex = i;
        const currentSrc = thumbImg[currentIndex].getAttribute('src');
        const currentAlt = thumbImg[currentIndex].getAttribute('alt');
        mainImg.setAttribute('src', currentSrc)
        captionText.textContent = `${currentIndex + 1}/${thumbImg.length}:${currentAlt}`;

        for (let j = 0; j < thumbImg.length; j++) {
            thumbImg[j].classList.remove('is-active')
        }
        thumbImg[i].classList.add('is-active');

    })
}

// nextBtn.addEventListener('click', () => {
//     currentIndex++;
//     if (currentIndex >= thumbImg.length) {
//         currentIndex = 0;
//     }
// })

// 課題解けなかったところ
// =====================================================
// B. 「次の写真 ▶」ボタンの処理（発展）
// =====================================================
nextBtn.addEventListener('click', () => {
    currentIndex++;

    // 最後の枚数を超えたら先頭（0）に戻ります
    if (currentIndex >= thumbImg.length) {
        currentIndex = 0;
    }

    const newSrc = thumbImg[currentIndex].getAttribute('src');
    const newAlt = thumbImg[currentIndex].getAttribute('alt');
    mainImg.setAttribute('src', newSrc);
    mainImg.setAttribute('alt', newAlt);
    captionText.textContent = `${currentIndex + 1} / ${thumbImg.length} : ${newAlt}`;

    for (let j = 0; j < thumbImg.length; j++) {
        thumbImg[j].classList.remove('is-active');
    }
    thumbImg[currentIndex].classList.add('is-active');
});

// =====================================================
// C. 「◀ 前の写真」ボタンの処理（発展）
// =====================================================
prevBtn.addEventListener('click', () => {
    currentIndex--;

    // 0より小さくなったら一番最後のインデックス（長さ - 1）にする
    if (currentIndex < 0) {
        currentIndex = thumbImg.length - 1;
    }

    const newSrc = thumbImg[currentIndex].getAttribute('src');
    const newAlt = thumbImg[currentIndex].getAttribute('alt');
    mainImg.setAttribute('src', newSrc);
    mainImg.setAttribute('alt', newAlt);
    captionText.textContent = `${currentIndex + 1} / ${thumbImg.length} : ${newAlt}`;

    for (let j = 0; j < thumbImg.length; j++) {
        thumbImg[j].classList.remove('is-active');
    }
    thumbImg[currentIndex].classList.add('is-active');
});
