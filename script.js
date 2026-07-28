// Ambil parameter dari URL
const params = new URLSearchParams(window.location.search);

// Default ke Ciledug kalau tidak ada parameter
const branch = params.get("branch") || "ciledug";

// Ambil data cabang
const data = BRANCHES[branch];
document.getElementById("branchName").innerHTML = data.name;

document.getElementById("runningText").innerHTML = data.runningText;

// =======================
// Jam
// =======================

function updateClock() {

    const now = new Date();

    const hari = [
        "Minggu",
        "Senin",
        "Selasa",
        "Rabu",
        "Kamis",
        "Jumat",
        "Sabtu"
    ];

    document.getElementById("today").innerHTML =
        hari[now.getDay()];

    document.getElementById("clock").innerHTML =
        now.toLocaleTimeString("id-ID");

}

setInterval(updateClock,1000);

updateClock();

// =======================
// Playlist YouTube
// =======================

document.getElementById("youtubePlayer").src =
`https://www.youtube.com/embed/videoseries?list=${data.playlist}&autoplay=1&loop=1&playlist=${data.playlist}&controls=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&cc_load_policy=0&cc_lang_pref=id&fs=0&disablekb=1`;

// =======================
// Panel Kanan
// =======================

let panel = 0;

function showPanel(){

    const title = document.getElementById("cardTitle");

    const content = document.getElementById("cardContent");

    switch(panel){

        case 0:

            title.innerHTML="Promo Bulan Ini";

            let promoHTML="";

            data.promo.forEach(item=>{

                promoHTML+=`
                <p>
                <b>${item.title}</b><br>
                ${item.price}
                </p><br>
                `;

            });

            content.innerHTML=promoHTML;

        break;

        case 1:

           case 1:

    title.innerHTML = '<div style="text-align:center;">Google Review</div>';

    content.innerHTML = `
        <div id="qrCode" style="display:flex;justify-content:center;margin-bottom:20px;"></div>

        <div style="text-align:center;">
            <b>Scan QR Code</b><br><br>
            Berikan review terbaik Anda ⭐⭐⭐⭐⭐
        </div>
    `;

    new QRCode(document.getElementById("qrCode"), {
        text: data.review,
        width: 180,
        height: 180
    });

break;

        break;

        case 2:

    title.innerHTML = "";

    if (educationQueue.length === 0) {
        educationQueue = [...data.education];
        shuffleEducation();
    }

    const edu = educationQueue.shift();

    content.innerHTML = `
        <div style="text-align:center">

            <div style="font-size:30px;font-weight:bold;color:#0078D7;margin-bottom:25px;">
                ${edu.title}
            </div>

            <div style="font-size:24px;line-height:1.6;margin-bottom:30px;">
                ${edu.content}
            </div>

            <div style="font-size:22px;font-weight:bold;color:#2E7D32;">
                ✅ Solusinya
            </div>

            <div style="font-size:22px;margin-top:10px;">
                ${edu.solution}
            </div>

        </div>
    `;

break;

    }

    panel++;

    if(panel>2){

        panel=0;

    }

}

let educationQueue = [...data.education];

shuffleEducation();

function shuffleEducation() {
    for (let i = educationQueue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [educationQueue[i], educationQueue[j]] = [educationQueue[j], educationQueue[i]];
    }
}

showPanel();

function nextPanel(){

    let duration = 10000;

    // QR Code tampil lebih lama
    if(panel == 2){

        duration = 30000;

    }

    setTimeout(() => {

        showPanel();

        nextPanel();

    }, duration);

}

nextPanel();
