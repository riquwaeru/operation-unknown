//START GAMEボタンを取得する
const startButton = document.getElementById("start_button"); //HTMLの中から、start_buttonというIDが付いたボタンを探して、startButtonという名前で扱えるようにする
//ゲームタイトルを取得する
const gameTitle = document.querySelector(".game_header h1"); //HTMLの中から.game_header h1（※書き方はCSSと一緒）を探して、gameTitleという名前で扱えるようにする
//ゲームテキストを取得する
const gameText = document.querySelector(".game_text");
//画像エリアの文字を取得する
const missionText = document.querySelector(".game_image p"); 
//画像エリアを取得する
const gameImage = document.querySelector(".game_image");
//エフェクトを取得する
const effectButton = document.getElementById("effect_button");
//ミッション状態の文章を取得する
const missionStatus = document.getElementById("mission_status");
//ACCESS SYSTEMボタンを取得する(押すボタン)
const accessButton = document.getElementById("access_button");
//機密情報の箱を取得する(表示させたい情報)
const classifiedInfo = document.getElementById("classified_info");
//DEPLOYボタンを取得する
const deployButton = document.getElementById("deploy_button");
//敵の情報を取得する
const targetIntel = document.getElementById("target_intel");
//敵の危険度警告を取得する
const threatWarning = document.getElementById("threat_warning");
//分析ボタンを取得する
const analyzeButton = document.getElementById("analyze_button");
//レベル分析情報を取得する
const levelAnalysis = document.getElementById("level_analysis");
//分析結果の文章を取得する
const levelResult = document.getElementById("level_result");

//分析画面のプレイヤーと敵のレベル表示を取得する
const analysisPlayerLevel = document.getElementById("analysis_player_level");
const analysisEnemyLevel = document.getElementById("analysis_enemy_level");
                                                    

//プレイヤーと敵のレベルを取得する
const playerLevel = Number(document.getElementById("player_level").textContent);
const enemyLevel = Number(document.getElementById("enemy_level").textContent);
//レベルを計算する
const levelDifference = playerLevel - enemyLevel;

//追加通信のエリアを取得する
const nextTransmission = document.getElementById("next_transmission");

//暗号解読ボタンを取得する
const decodeButton = document.getElementById("decode_button");
//解読された情報エリアを取得する
const decodedMessage = document.getElementById("decoded_message");
//データ復元ボタンを取得する
const restoreButton = document.getElementById("restore_button");
//復元されたデータを取得する
const restoredData = document.getElementById("restored_data");
//最終情報のロック解除ボタンを取得する
const finalAccessButton = document.getElementById("final_access_button");
//最終情報のエリアを取得する
const finalIntel = document.getElementById("final_intel");
//秘密の通信画面へ進むボタンを取得する
const secretMessageButton = document.getElementById("secret_transmission_button");
//秘密の通信画面を取得する
const secretScreen = document.querySelector(".secret_screen");
//報酬画面を取得する
const rewardScreen = document.querySelector(".reward_screen");
//暗号解析ボタンを取得する
const decryptButton = document.getElementById("decrypt_button");
const secretRepoet = document.getElementById("secret_report");
const finalMessage = document.getElementById("final_message");
//秘密の文字をすべて取得する
const secretChars = document.querySelectorAll(".secret_char");


//画面切り替え
const screenContainer = document.querySelector(".screen_container");
const missionProgress = document.querySelector("#mission_progress");


const startScreen = document.querySelector(".start_screen");
const missionScreen =document.querySelector(".mission");
const mission02Screen = document.querySelector(".mission_02");
const analysisScreen = document.querySelector(".analysis_screen");
const transmissionScreen = document.querySelector(".transmission_screen");
const restoredScreen = document.querySelector(".restored_screen");
const transmissionButton = document.getElementById("transmission_button");

const systemError = document.getElementById("system_error");

//MISSION PROGRESSの要素を取得
const progressFill = document.getElementById("progress_fill");
const progressText  = document.getElementById("progress_text");
const completeMessage = document.getElementById("complete_message");


//MISSION PROGRESSを更新する関数
function updateProgress(value) {
    progressFill.style.width = value + "%";
    progressText.textContent = value + "%";

    if(value === 100) {
        completeMessage.style.display = "block";
    }
}

//画面全体を見える位置にスクロール
function scrollToMission() { //指定した要素が見える位置までスクロール
    missionProgress.scrollIntoView({
        behavior: "smooth", //滑らかに移動
        block: "start" //要素の上端を画面の上端に合わせる
    });
}


startButton.addEventListener("click",function(){ //startButtonがクリックされたら、以下に変更
  startButton.style.animation = "none";  
  updateProgress(10);

  gameTitle.textContent = "MISSION IN PROGRESS"; //探した箇所を指定した単語に書き換える
  missionText.textContent = "DEPLOYMENT CONFIRMED"; 
  startButton.textContent = "MISSION ACTIVE";

  gameText.textContent = "※報  告※";
  gameText.style.color = "#8b3a32";

  gameImage.style.backgroundColor = "#8b3a32"; //背景色を変更
  gameImage.classList.add("mission_active"); //mission_activeというCSSクラスを追加

  startButton.disabled = true; //ボタンが持ってる設定項目＝無効にする

  const screenPosition = startScreen.getBoundingClientRect();
  const screenCenter = screenPosition.top + screenPosition.height / 2;

  window.scrollTo({
    top: window.scrollY + screenCenter - window.innerHeight /2,
    behavior: "smooth"
  });


  //画面を切り替える
  setTimeout(function(){
    startScreen.style.display = "none"; //START SCREENを隠す
    missionScreen.style.display = "block"; //MISSION 01を表示する
    missionScreen.classList.add("screen_active");
    accessButton.style.display = "block";

  window.scrollTo({
    top: missionProgress.getBoundingClientRect(). top + window.scrollY,
    behavior: "smooth"
  });


  },1500);

});



//ACCESS SYSTEMを押したときの処理
accessButton.addEventListener("click",function(){

    accessButton.style.animation = "none";

    updateProgress(30);
    classifiedInfo.style.display = "block";

    accessButton.textContent = "ACCESS GRANTED";
    accessButton.disabled = true;

    document.getElementById("next_mission").style.display = "block";

    scrollToMission();
});

//DEPLOYボタンを押したときの処理
deployButton.addEventListener("click",function(){
    updateProgress(50);
    deployButton.textContent = "DEPLOYMENT CONFIRMED";
    deployButton.disabled = true;

    //画面を切り替える
    missionScreen.style.display = "none";
    mission02Screen.classList.add("screen_active");
    mission02Screen.style.display = "block";


    targetIntel.style.display = "block";
    threatWarning.style.display = "block";

    scrollToMission();
});

//ANALYZE TARGETを押したときの処理
analyzeButton.addEventListener("click",function(){

    analyzeButton.style.animation = "none";

    systemError.style.display = "block";
    updateProgress(70);

    //SYSTEM ERRORを画面中央に表示
    systemError.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    setTimeout(function(){
    mission02Screen.style.display= "none";
    analysisScreen.style.display = "block";
    analysisScreen.classList.add("screen_active");
    levelAnalysis.style.display = "block";

    //MISSION PROGRESSとLEVEL ANALYSISを画面に表示
    requestAnimationFrame(function(){
        missionProgress.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    //分析画面のレベルを更新する
    analysisPlayerLevel.textContent = playerLevel;
    analysisEnemyLevel.textContent = enemyLevel;


    levelResult.textContent = "LEVEL DIFFERENCE : " + levelDifference;

    if(levelDifference >= 3){
        levelResult.textContent += " / ADVANTAGE CONFIRMED";
    }else if(levelDifference < 0){
        levelResult.textContent += " / WARNING: ENEMY STRONGER";
    }else{
        levelResult.textContent += " / COMBAT RISK DETECTED";
    }

    analyzeButton.textContent = "ANALYSIS COMPLETE";
    analyzeButton.disabled =true;
    
    }, 2000);

});

//DECODE MESSAGEを押したときの処理
decodeButton.addEventListener("click",function(){

    decodeButton.style.animation = "none";

    decodedMessage.style.display = "block";

    decodeButton.textContent = "MESSAGE DECODED";
    decodeButton.disabled = true;
});

//通信画面へ移動
transmissionButton.addEventListener("click",function(){
    updateProgress(80);
    analysisScreen.style.display = "none";
    transmissionScreen.style.display = "block";
    transmissionScreen.classList.add("screen_active");
    nextTransmission.style.display = "block";

    requestAnimationFrame(function(){
        missionProgress.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

//RESTORE DATAを押したときの処理
restoreButton.addEventListener("click",function(){
    updateProgress(90);
    transmissionScreen.style.display = "none";
    restoredScreen.style.display = "block";
    restoredScreen.classList.add("screen_active");
    restoredData.style.display = "block";

    requestAnimationFrame(function(){
        missionProgress.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    restoreButton.textContent = "DATA RESTORED";
    restoreButton.disabled = true;
});

//UNLOCK DATAを押したときの処理
finalAccessButton.addEventListener("click",function(){

    finalAccessButton.style.animation = "none";

    updateProgress(100);
     
    //最終情報を表示する
    finalIntel.style.display = "block";

    requestAnimationFrame(function(){
        finalIntel.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
    //ボタンの表示を変更する
    finalAccessButton.textContent = "ACCESS GRANTED";
    //ボタンを無効にする
    finalAccessButton.disabled = true;
});

//OPEN TRANSMISSIONを押したときの処理
secretMessageButton.addEventListener("click",function(){

    //FINAL INTELの画面を非表示にする
    restoredScreen.style.display = "none";

    //秘密の通信画面を表示する
    secretScreen.style.display = "block";

    requestAnimationFrame(function(){
        missionProgress.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });


});

//DECRYPT MESSAGEを押したときの処理
decryptButton.addEventListener("click",function(){

    decryptButton.style.animation = "none";

    requestAnimationFrame(function(){
        secretRepoet.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    //すべての文字が解読された後に文章を消す
    const fadeOutTime = (secretChars.length - 1) * 500 + 3500;

    setTimeout(function(){
        secretScreen.classList.add("decrypted");
    },fadeOutTime);

    //文章が消えた後に集合メッセージを表示
    setTimeout(function(){

        //完成したメッセージを表示
        finalMessage.style.visibility = "visible";

        //文字を集合場所へ移動させる
        requestAnimationFrame(function(){

            targetSpans.forEach(function(span){
                span.style.transform = "translate(0, 0)";
            });
        });

    }, fadeOutTime + 2000);

    //すべての秘密の文字を順番に解読する
    secretChars.forEach(function(char,index){ //forEach 文字を1つずつ処理

        //文字ごとに表示タイミングをずらす
        setTimeout(function (){ //setTimeout 文字の変換と色の変更を遅らせる

            //保存しておいたひらがなを取得する
            char.textContent = char.dataset.secret;
            //revealedクラスを追加する
            char.classList.add("revealed");

        },index * 500); //0.5秒ずつタイミングをずらす
    
    });

    document.querySelectorAll(".secret_char_suffix").forEach(function(char){
        char.classList.add("revealed");
    });


    //秘密の文字が元々あった位置を記録
    const originalPositions = Array.from(secretChars).map(function(char){
        return char.getBoundingClientRect();
    });

    //秘密の文字を集合エリアに移す
    secretChars.forEach(function(char){  //秘密の文字をひとつずつ取り出す
        const span = document.createElement("span"); //文字を入れる箱をつくる

        span.textContent = char.dataset.secret; //[textContent] 箱に解読後の文字を入れる
        finalMessage.appendChild(span); //[appendChild] 集合エリアに順番に並べる

    });

    //集合先の文字の位置を記録
    const targetSpans = finalMessage.querySelectorAll("span");

    const targetPositions = Array.from(targetSpans).map(function(span){
        return span.getBoundingClientRect();
    });

    //文字の元の位置からスタートさせる
    targetSpans.forEach(function(span,index){

        const moveX = originalPositions[index].left - targetPositions[index].left;
        const moveY = originalPositions[index].top - targetPositions[index].top;

        span.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });



    //すべての文字が解読されるまで待つ
    const revealTime = fadeOutTime + 8000;

    setTimeout(function(){

        //秘密の通信画面を非表示にする
        secretScreen.style.display = "none";

        //報酬画面を表示する
        rewardScreen.style.display = "block";



        //PLAYER ・ ENEMYの数字を発光させる
        document.querySelectorAll(".status_level span").forEach(function(number){
            number.classList.add("level_glow");
        });

        //桜吹雪を発生させる
        createSakura();

    },revealTime);
});

//桜吹雪を発生させる
function createSakura(){

    //桜吹雪を入れるエリアを作成
    const container = document.createElement("div");
    container.classList.add("sakura_container");
    document.body.appendChild(container);

    //花びらを30枚作る
    for(let i = 0; i < 30; i++){

        const petal = document.createElement("div");
        petal.classList.add("sakura_petal");

        //花びらの横位置をランダムにする
        petal.style.left = Math.random() * 100 + "vw";

        //落ち始めるタイミングをずらす
        petal.style.animationDelay = Math.random() * 3 + "s";

        //落ちる速さに変化をつける
        petal.style.animationDuration = (4 + Math.random() * 3) + "s";

        //横に揺れる距離をランダムにする
        petal.style.setProperty("--sway", (Math.random() * 200 - 100) + "px");

        container.append(petal);
    }

    //演出終了後にエリアを削除
    setTimeout(function(){
        container.remove();
    },8000);
}