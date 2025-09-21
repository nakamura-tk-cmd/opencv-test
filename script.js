// HTML要素を取得
const imageInput = document.getElementById('image-input');
const srcImage = document.getElementById('src-image');
const outputCanvas = document.getElementById('output-canvas');

// ファイルが選択されたら、画像処理を開始する
imageInput.addEventListener('change', (e) => {
    // 選択された画像をimgタグに表示
    srcImage.src = URL.createObjectURL(e.target.files[0]);
    
    // imgタグの読み込みが完了したら、OpenCVの処理を実行
    srcImage.onload = function() {
        try {
            // 画像をOpenCVで扱える形式(Mat)に変換
            let src = cv.imread(srcImage);
            let gray = new cv.Mat();
            
            // ★★★今回のテストの核心部分★★★
            // 画像をグレースケールに変換するだけの単純な処理
            cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY, 0);
            
            // 結果をcanvasに表示
            cv.imshow(outputCanvas, gray);
            
            // メモリを解放
            src.delete();
            gray.delete();

        } catch (error) {
            console.error(error);
            alert("グレースケール変換中にエラーが発生しました。");
        }
    };
});