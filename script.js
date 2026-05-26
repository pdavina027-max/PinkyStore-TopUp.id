function showAlert(){
  alert(
    "Selamat datang di PinkyStore ✨"
  );
}

// DARK MODE
let darkMode = false;

function changeTheme(){
  if(darkMode == false){
    document.body.style.background =
    "#1f1f1f";

    document.body.style.color =
    "white";

    darkMode = true;

    alert("Dark mode aktif 🌙");
  }
  else{
    document.body.style.background =
    "linear-gradient(to bottom,#fff6f8,#ffeef4)";

    document.body.style.color =
    "#333";

    darkMode = false;

    alert("Dark mode dimatikan ☀️");
  }
}

// TOP UP
let selectedMenu = "";
let selectedNominal = "";

function pilihMenu(menu){
  selectedMenu = menu;

  document.getElementById("hasil").innerHTML =
  "Kamu memilih metode: " + menu;

  alert(
    "Metode " +
    menu +
    " dipilih 🎮"
  );
}

function pilihNominal(nominal){
  selectedNominal = nominal;

  alert(
    nominal +
    " berhasil dipilih 💎"
  );
}

// PAYMENT
function bayarSekarang(){
  let gameID =
  document.getElementById("gameID").value;

  let payment =
  document.getElementById("paymentMethod").value;

  if(selectedNominal == ""){
    alert(
      "Pilih nominal Robux terlebih dahulu 💎"
    );
    return;
  }

  if(selectedMenu == ""){
    alert(
      "Pilih metode top up terlebih dahulu ❌"
    );
    return;
  }

  if(gameID == "" || payment == ""){
    alert(
      "Lengkapi data pembayaran ❌"
    );

    document.getElementById("paymentStatus").innerHTML =
    "Data pembayaran belum lengkap ❌";
  }
  else{
    document.getElementById("paymentStatus").innerHTML =
    "Pembayaran berhasil menggunakan " +
    payment +
    " ✅";

    alert(
      "Pesanan berhasil dibuat 🎉\n\n" +
      "Nominal: " +
      selectedNominal +
      "\nMetode: " +
      selectedMenu +
      "\nUsername Roblox: " +
      gameID +
      "\nPembayaran: " +
      payment
    );
  }
}

// MEMBERSHIP
function loginMember(){
  let username =
  document.getElementById("username").value;

  let email =
  document.getElementById("email").value;

  let password =
  document.getElementById("password").value;

  if(username == "" || email == "" || password == ""){
    alert(
      "Lengkapi data login terlebih dahulu ❌"
    );
  }
  else{
    document.getElementById("memberStatus").innerHTML =
    "Login member berhasil ✅";

    alert(
      "Selamat datang kembali " +
      username +
      " 💖"
    );
  }
}

function daftarMember(){
  let username =
  document.getElementById("username").value;

  let email =
  document.getElementById("email").value;

  let password =
  document.getElementById("password").value;

  if(username == "" || email == "" || password == ""){
    alert(
      "Isi semua form pendaftaran ❌"
    );
  }
  else{
    document.getElementById("memberStatus").innerHTML =
    "Pendaftaran member berhasil 🎉";

    alert(
      "Selamat datang member baru PinkyStore ✨"
    );
  }
}

// ORDER
function prosesOrder(){
  document.getElementById("orderStatus").innerHTML =
  "Pesanan sedang diproses ⏳";

  alert(
    "Pesanan sedang diproses 🚀"
  );
}

function finishOrder(){
  document.getElementById("orderStatus").innerHTML =
  "Pesanan selesai ✅";

  alert(
    "Pesanan selesai ✅"
  );
}

function cekInvoice(){
  let invoice =
  document.getElementById("invoice").value;

  if(invoice == ""){
    alert(
      "Masukkan ID Invoice ❌"
    );
  }
  else{
    document.getElementById("orderStatus").innerHTML =
    "Pesanan dengan invoice " +
    invoice +
    " sedang diproses 🚀";
  }
}

// CONTACT
function hubungi(platform){
  alert(
    "Menghubungi admin lewat " +
    platform +
    " 💌"
  );
}