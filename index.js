document.addEventListener("DOMContentLoaded", () => { 
  //定数に画像情報を代入して定義
  const menuButton = document.querySelector(".headerlist img");
  const nav = document.querySelector("aside");

  menuButton.addEventListener("click", () => { //リストアイコンがクリックされたら
    nav.classList.toggle("show");//リストを表示

    // リストアイコンの切り替え
    if (nav.classList.contains("show")) { //リストが表示されたら
      menuButton.src = "images/X.svg"; // × アイコン
    } else {
      menuButton.src = "images/list.svg"; 
    }
  });
});
