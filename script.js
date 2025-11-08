const words = [
  "buku","meja","kursi","pintu","jendela","rumah","sekolah","guru","murid","belajar","menulis","membaca","menggambar","berlari","bermain","memasak","mandi","tidur","bangun","makan","minum","menyapu","membersihkan","menyiram","berbicara","mendengarkan","melihat","berjalan","berdiri","duduk",
  "bola","mobil","motor","roda","jalan","atap","dinding","lantai","komputer","telepon","jam","lampu","tas","sepatu","baju","celana","topi","pena","penghapus","kaca",
  "air","api","tanah","angin","laut","gunung","hutan","sungai","danau","awan","matahari","bulan","bintang","bunga","daun","buah","pohon","rumput","hewan","ikan",
  "burung","ayam","sapi","kambing","kuda","kucing","anjing","ular","gajah","harimau","macan","monyet","bebek","kerbau","lebah","semut","labalaba","paus","jerapah","kelinci",
  "tangan","kaki","mata","hidung","mulut","telinga","rambut","kepala","leher","bahu","dada","punggung","perut","lutut","siku","jari","tulang","kulit","gigi","lidah",
  "mengetik","menggambar","menulis","membaca","memasak","memotong","menjahit","mendengar","melihat","berlari","berenang","menyanyi","menari","berbicara","berpikir","belajar","mengajar","mengangkat","mendorong","menarik",
  "membuka","menutup","menyapu","mengepel","mencuci","membeli","menjual","mengambil","menaruh","menyimpan","memegang","menunjuk","menggigit","menyentuh","mencium","menatap","mendaki","menurun","menimbang","menjahit",
  "mengecat","membangun","merusak","memperbaiki","mengemudi","menyetir","mengendarai","memandu","menunggu","mengantar","menyapa","mengundang","mengirim","menerima","menyusun","membongkar","menyambung","memutus","menghitung","mengedit",
  "merekam","memotret","melukis","merajut","membentuk","merancang","merakit","menggabung","membagi","mencampur","menyaring","menanak","menggoreng","merebus","membakar","mengupas","mengiris","menyendok","menuang","menyajikan",
  "menelan","mengunyah","meneguk","mengelap","menyeka","menyemprot","menyemai","menanam","memetik","menyimpan","membawa","memindah","menurunkan","menaikkan","menyebar","menggulung","melipat","mengemas","membungkus","mengeluarkan",
  "memasukkan","menaruh","mengambil","menggantung","kertas","rak","kalender","penggaris","spidol","papan","tisu","bendera","televisi","radio","handphone","tablet","laptop","printer","scanner","kamera","keyboard","mouse",
  "speaker","mikrofon","monitor","modem","proyektor","charger","kabel","colokan","stopkontak","kulkas","kompor","panci","wajan","pisau","sendok","garpu","piring","gelas","mangkuk","teko",
  "dispenser","sapu","pel","ember","gayung","kain","handuk","sabun","sikat","sampo","pasta","sisir","bedak","parfum","deodoran","krim","lipstik","airbersih","airpanas","airdingin",
  "busa","bajutidur","selimut","bantal","kasur","guling","sprei","lemari","weker","kipas","ac","remote","karpet","gorden","lukisan","vas","foto","bingkai","tanaman","mejamakan",
  "kursimakan","piringsaji","sendokmakan","garpumakan","gelasair","tekoair","nampan","berdoa","beribadah","mengaji","menghafal","bersyukur","berterimakasih","memintamaaf","memberimaaf","membantu","menolong","menemani","menghibur","menyemangati",
  "menguatkan","menasihati","mengajari","mengikuti","teman","saudara","ayah","ibu","adik","kakak","kakek","nenek","paman","bibi","sepupu","tetangga","rekan","bos","pelanggan","penjual",
  "pembeli","pengemudi","penumpang","penjaga","petugas","polisi","dokter","perawat","peneliti","pegawai","petani","nelayan","pedagang","pengrajin","seniman","penyanyi","penari","pelukis","penulis","penerjemah",
  "fotografer","wartawan","arsitek","desainer","teknisi","montir","sopir","pilot","pramugari","tentara","komandan","satpam","pemadam","relawan","kantor","kampus","puskesmas","pasar","toko","terminal",
  "stasiun","bandara","pelabuhan","kebun","sawah","ladang","desa","kota","balai","gedung","jalanraya","trotoar","jembatan","lapangan","halaman","lapak","kursus","kelas","laboratorium","perpustakaan",
  "bengkel","restoran","kantin","warung","kafe","bioskop","teater","museum","kuil","masjid","gereja","wihara","klenteng","kuburan","taman","pasir","pantai","bukit","lembah","guagua"
];
const wordBox=document.getElementById("word-box");
const input=document.getElementById("input");
const timerEl=document.getElementById("time");
const resultEl=document.getElementById("result");
const restartBtn=document.getElementById("restart");
let time=60,timer,index=0,correct=0,wrong=0,started=false;
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function renderWord(w){const s=document.createElement("span");s.classList.add("word");for(let c of w){const ch=document.createElement("span");ch.textContent=c;ch.classList.add("char");s.appendChild(ch)}return s}
function init(){const r=shuffle([...words,...words]).slice(0,100);wordBox.innerHTML="";r.forEach((w,i)=>{const s=renderWord(w);if(i===0)s.classList.add("active");wordBox.appendChild(s)});input.disabled=false;input.value="";input.focus();resultEl.textContent="";correct=0;wrong=0;index=0;time=60;started=false;timerEl.textContent=time;clearInterval(timer)}
function startTimer(){started=true;timer=setInterval(()=>{time--;timerEl.textContent=time;if(time<=0)endGame()},1000)}
function endGame(){clearInterval(timer);input.disabled=true;const t=correct+wrong;const wpm=correct;const acc=t?((correct/t)*100).toFixed(1):0;resultEl.innerHTML=`<b>WPM:</b> ${wpm} | <b>Akurasi:</b> ${acc}% | Benar: ${correct} | Salah: ${wrong}`}
input.addEventListener("input",e=>{if(!started)startTimer();const wordEls=document.querySelectorAll(".word");const current=wordEls[index];if(!current)return;const chars=current.querySelectorAll(".char");const typed=e.target.value.trim();const target=current.textContent;for(let i=0;i<chars.length;i++){if(i<typed.length){chars[i].style.color=typed[i]===target[i]?"#1a73e8":"#e63946"}else{chars[i].style.color="#888"}}if(e.target.value.endsWith(" ")){if(typed===target){current.classList.add("correct");correct++}else{current.classList.add("wrong");wrong++}current.classList.remove("active");index++;if(wordEls[index])wordEls[index].classList.add("active");e.target.value=""}})
restartBtn.addEventListener("click",init);
window.onload=init;