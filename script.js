// script.js - kontrol pemain, kamera, dan interaksi
const player = document.getElementById('player');
const gamearea = document.getElementById('gamearea');
const message = document.getElementById('messege');
const atas = document.getElementById('atas');
const bawah = document.getElementById('bawah');
const kanan = document.getElementById('kanan');
const kiri = document.getElementById('kiri');
const A = document.getElementById('A');
const menuPakaian = document.getElementById("toko");
const pakaianku = document.getElementById("lemari");
const tutupPakaian = document.getElementById("tutupPakaian");
const bajuList = document.querySelectorAll(".baju");
const bajukuList = document.querySelectorAll(".bajuku");
const makanan = document.querySelectorAll(".makan");
const fitness = document.querySelectorAll(".olahraga");
const kelasku = document.querySelectorAll(".kelas");

//popup
const rumahmakanpop = document.getElementById('rumahmakanpop');
const tutuprmkn = document.getElementById('tutuprmkn');
const gympop = document.getElementById('gympop');
const tutupgym = document.getElementById('tutupgym');
const sekolahpop = document.getElementById('sekolahpop');
const tutupkelas = document.getElementById('tutupkelas');

//bangunan
const pabrik = document.getElementById('pabrik');
const rmkn = document.getElementById('rumahmakan');
const skh = document.getElementById('sekolah');
const gym = document.getElementById('gym');
const pkn = document.getElementById('pakaian');
const rumah = document.getElementById('home');

//isibox
let darahisi = document.getElementById("darahisi");
let uangangka = document.getElementById("uangangka");
let cerdas = document.getElementById("iqisi");
let ototisi = document.getElementById("ototisi");

let darah = 100
let uang = 100
let kecerdasan = 10
let otot = 10
let pakaianPlayer = null; // belum punya
let hargaBaju = 50;
let lemariBaju = [];

posY = 150;
posX = 450;

function updatecerdas() {
  cerdas.textContent = kecerdasan;
}

function updateotot() {
  ototisi.textContent = otot;
}

function updatedarah() {
  darahisi.style.width = darah + "%";
}

function updateuang() {
  uangangka.textContent = uang;
}

function iscolliding(obj1, obj2) {
  const p = obj1.getBoundingClientRect();
  const h = obj2.getBoundingClientRect();

  return !(
    p.right < h.left ||
    p.left > h.right ||
    p.bottom < h.top ||
    p.top > h.bottom
  );
}

//control
atas.addEventListener("click",function(){
  posY -= 10;
  player.style.top = posY + "px";
  gamearea.style.transform = "translateY(" + (-posY + 200) + "px)";
})
bawah.addEventListener("click",function(){
  posY += 10;
  player.style.top = posY + "px";
  gamearea.style.transform = "translateY(" + (-posY + 0) + "px)";
})
kanan.addEventListener("click",function(){
  posX += 10;
  player.style.left = posX + "px";
})
kiri.addEventListener("click",function(){
  posX -= 10;
  player.style.left = posX + "px";
})

 //tombol interaksi tambah uang (pabrik)
A.addEventListener("click",function(){
  if (iscolliding(player,pabrik)) {
    uang += 5;
    updateuang();
  }
})

//tombol interaksi tambah darah, kurang uang (rumahmakan)
A.addEventListener("click",function(){
  if (iscolliding(player,rmkn)) {
    if (uang <= 10 || darah >= 100) { 
      return;
  } else {

    rumahmakanpop.style.display = "flex";

  }
}
})

tutuprmkn.addEventListener("click", () => {
  rumahmakanpop.style.display = "none";
});

//tombol interaksi tambah kecerdasan, kurang uang,kurang darah(sekolah)
A.addEventListener("click",function(){
  if (iscolliding(player,skh)) {
    if (kecerdasan >= 100 || uang <= 100 || darah <= 20) {
      return;
    } else {

      sekolahpop.style.display = "flex";

  }
}
})

tutupkelas.addEventListener("click", () => {
  sekolahpop.style.display = "none";
});

//tombol interaksi tambah otot, kurang uang, kurang darah (gym)
A.addEventListener("click",function(){
  if (iscolliding(player,gym)) {
    if (otot >= 100 || uang <= 50 || darah <= 10) {
      return;
    } else {

      gympop.style.display = "flex";

  }
}
})

tutupgym.addEventListener("click", () => {
  gympop.style.display = "none";
});

//tombol interaksi beli pakaian (pakaian)
A.addEventListener("click", function() {
  if (iscolliding(player, pkn)) {
    menuPakaian.style.display = "flex";
  }
});

tutupPakaian.addEventListener("click", () => {
  menuPakaian.style.display = "none";
});

//tombol interaksi rumah lemari (rumah)
A.addEventListener("click", function() {
  if (iscolliding(player, rumah)) {
    pakaianku.style.display = "flex";
  }
});

tutupPakaiandua.addEventListener("click", () => {
  pakaianku.style.display = "none";
});

//popup toko pakaian
bajuList.forEach(baju => {
  baju.addEventListener("click", function() {
    let id = this.dataset.id;

    if (pakaianPlayer !== id) {
      if (uang < hargaBaju) {
        return;
      }

      if (!lemariBaju.includes(id)) {
      lemariBaju.push(id);
      }

      uang -= hargaBaju;
      updateuang();
    }

    pakaianPlayer = id;
    document.querySelector("#player img").src = `aset/${id}.png`;

    menuPakaian.style.display = "none";
  });
});

//pop up lemari rumah
bajukuList.forEach(bajuku => {
  bajuku.addEventListener("click", function() {

    let id = this.dataset.id;

    if (!lemariBaju.includes(id)) {
      alert("Belum beli baju ini!");
      return;
    }

    pakaianPlayer = id;
    document.querySelector("#player img").src = `aset/${id}.png`;
    pakaianku.style.display = "none";
  });
});

//popup rumah makan
makanan.forEach(makan => {
  makan.addEventListener("click", function() {

    let idmkn = this.dataset.id;

  if (idmkn === "mkn1") {
  
    alert("id 1");
    darah += 5;
    updatedarah();
  
    uang -= 5;
    updateuang();

  } else {

    alert("id 2");
    darah += 10;
    updatedarah();
  
    uang -= 10;
    updateuang();
  }
    rumahmakanpop.style.display = "none";
  });
});

//popupgym
fitness.forEach(olahraga => {
  olahraga.addEventListener("click", function() {

    let idolah = this.dataset.id;

      if (idolah === "olah1") {
  
    alert("id 1");
    otot += 5;
    updateotot();
    uang -= 25 ;
    updateuang();
    darah -= 5;
    updatedarah();

  } else {

    alert("id 2");
    otot += 10;
    updateotot();
    uang -= 50 ;
    updateuang();
    darah -= 10;
    updatedarah();

  }
    gympop.style.display = "none";
  });
});

//popup sekolah
kelasku.forEach(kelas => {
  kelas.addEventListener("click", function() {

    let idkls = this.dataset.id;

      if (idkls === "kelas1") {
  
    alert("id 1");
    kecerdasan += 5;
    updatecerdas();
    darah -= 10;
    updatedarah();
    uang -= 50;
    updateuang();

  } else {

    alert("id 2");
    kecerdasan += 10;
    updatecerdas();
    darah -= 20;
    updatedarah();
    uang -= 100;
    updateuang();
  }
    sekolahpop.style.display = "none";
  });
});

