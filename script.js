//==============================
// 要素取得
//==============================

const butterflies = document.querySelectorAll(".butterfly");
const fishes = document.querySelectorAll(".fish");

//==============================
// マウス
//==============================

const mouse = { x: -1000, y: -1000 };

document.addEventListener("mousemove", e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

//==============================
// 池（水槽）の範囲
// bg0.pngに合わせて必要なら調整
//==============================

const pond = {
    left: window.innerWidth * 0.48,
    top: window.innerHeight * 0.28,
    width: window.innerWidth * 0.30,
    height: window.innerHeight * 0.27
};

//==============================
// 初期化
//==============================

const butterflyData = [];
const fishData = [];

// 蝶
butterflies.forEach(() => {

    butterflyData.push({
        x: Math.random() * (window.innerWidth - 100),
        y: Math.random() * (window.innerHeight - 100),
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8
    });

});

// 魚
fishes.forEach(() => {

    fishData.push({
        x: pond.left + Math.random() * (pond.width - 60),
        y: pond.top + Math.random() * (pond.height - 60),
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15
    });

});

//==============================
// 蝶を動かす
//==============================

function moveButterflies(){

    butterflyData.forEach((b,i)=>{

        const dx = b.x - mouse.x;
        const dy = b.y - mouse.y;

        const d = Math.hypot(dx,dy);

        // マウスが近い
        if(d < 150){

            b.vx += dx * 0.03;
            b.vy += dy * 0.03;

        }else{

            // 普段はゆっくり漂う
            b.vx += (Math.random()-0.5)*0.03;
            b.vy += (Math.random()-0.5)*0.03;

        }

        // 速度制限
        const speed = Math.hypot(b.vx,b.vy);
        const max = (d < 150) ? 2.5 : 0.6;

        if(speed > max){

            b.vx = b.vx / speed * max;
            b.vy = b.vy / speed * max;

        }

        b.x += b.vx;
        b.y += b.vy;

        // 画面外へ出ない
        if(b.x < 0){
            b.x = 0;
            b.vx *= -1;
        }

        if(b.x > window.innerWidth-80){
            b.x = window.innerWidth-80;
            b.vx *= -1;
        }

        if(b.y < 0){
            b.y = 0;
            b.vy *= -1;
        }

        if(b.y > window.innerHeight-80){
            b.y = window.innerHeight-80;
            b.vy *= -1;
        }



        butterflies[i].style.left = b.x + "px";
        butterflies[i].style.top = b.y + "px";
        butterflies[i].style.transform =
            b.vx >= 0 ? "scaleX(1)" : "scaleX(-1)";

    });

}
//==============================
// 魚を動かす
//==============================

function moveFishes(){

    fishData.forEach((f,i)=>{

        const dx = f.x - mouse.x;
        const dy = f.y - mouse.y;

        const d = Math.hypot(dx,dy);

        // マウスが近いと逃げる
        if(d < 120){

            f.vx += dx * 0.01;
            f.vy += dy * 0.01;

        }else{

            // 普段はゆっくり泳ぐ
            f.vx += (Math.random()-0.5) * 0.003;
            f.vy += (Math.random()-0.5) * 0.003;

        }

        /// 最大速度
        const speed = Math.hypot(f.vx,f.vy);
        const max = (d < 120) ? 0.45 : 0.12;
        
        if(speed > max){

            f.vx = f.vx / speed * max;
            f.vy = f.vy / speed * max;

        }

        f.x += f.vx;
        f.y += f.vy;

        // 水槽内で反射
        if(f.x < pond.left){

            f.x = pond.left;
            f.vx = Math.abs(f.vx);

        }

        if(f.x > pond.left + pond.width - 60){

            f.x = pond.left + pond.width - 60;
            f.vx = -Math.abs(f.vx);

        }

        if(f.y < pond.top){

            f.y = pond.top;
            f.vy = Math.abs(f.vy);

        }

        if(f.y > pond.top + pond.height - 60){

            f.y = pond.top + pond.height - 60;
            f.vy = -Math.abs(f.vy);

        }

        fishes[i].style.left = f.x + "px";
        fishes[i].style.top = f.y + "px";
        fishes[i].style.transform =
            f.vx >= 0 ? "scaleX(1)" : "scaleX(-1)";

    });

}

//==============================
// メインループ
//==============================

function loop(){

    moveButterflies();
    moveFishes();

    requestAnimationFrame(loop);

}

loop();