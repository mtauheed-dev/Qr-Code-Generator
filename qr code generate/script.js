let inputUrl = document.getElementById('inputUrl');
let insideForQr = document.getElementById('insideForQr');
let qrImage = document.getElementById('qrImage');

let butten = document.getElementsByTagName('button')[0].addEventListener('click', QrCodeGenerat);

function QrCodeGenerat() {
    if (inputUrl.value.length > 0) {
        qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="
            + inputUrl.value;
        insideForQr.classList.add('show-img')
    } else {
        alert('pease somthing to input');

    }
}