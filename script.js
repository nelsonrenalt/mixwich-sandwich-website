document.getElementById('form').addEventListener('submit', function(event){

    // supaya form tidak terkirim otomatis (cegah data hilang)
    event.preventDefault();

    // trigger semua event listener
    // box kosong/tidak sesuai bisa langsung ada alert dan tanda
    name.dispatchEvent(new Event('input'));
    phone.dispatchEvent(new Event('input'));
    email.dispatchEvent(new Event('input'));
    password.dispatchEvent(new Event('input'));
    product.dispatchEvent(new Event('change'));
    address.dispatchEvent(new Event('input'));
    checkBox.dispatchEvent(new Event('change'));

    // cek ada kotak yang masih invalid atau tidak
    const error1=document.querySelectorAll('.inputInvalid').length>0;
    // memastikan checkbox sudah tercentang
    const error2=!checkBox.checked;

    if(error1 || error2){ // tidak lolos validasi
        alert('Please fill all required data correctly.');
    } 
    else{ // lolos semua validasi
        alert('Registration Successful!');

        document.getElementById('form').reset();

        const inputs = document.querySelectorAll('.inputValid, .inputInvalid');
        inputs.forEach(function(el){
            el.classList.remove('inputValid');
            el.classList.remove('inputInvalid');
        });

        const errors = document.querySelectorAll('.showError');
        errors.forEach(function(el){
            el.textContent = "";
            el.classList.remove('showError');
        });

        box.classList.remove('termValid');
        box.classList.remove('termInvalid');
    }

});

// tanda supaya warna kotak berubah (input benar atau salah)
function validation(el, errorId, valid, message){
    const errorSpan=document.getElementById(errorId);
    if(valid==true){
        el.classList.add('inputValid');
        el.classList.remove('inputInvalid');
        if(errorSpan){
            errorSpan.textContent="";
            errorSpan.classList.remove('showError');
        }
    }
    else{
        el.classList.add('inputInvalid');
        el.classList.remove('inputValid');
        if(errorSpan){
            errorSpan.textContent=message;
            errorSpan.classList.add('showError');
        }
    }
}

// mengambil inputan user
const name=document.getElementById('name');
// validasi supaya nama tidak terlalu pendek (minimal 3 karakter)
name.addEventListener('input', function(){
    const valid=name.value.trim().length>=3;
    validation(name, 'namaError', valid, "Name must be at least 3 characters.");
});

// mengambil inputan user
const phone=document.getElementById('phone');
// validasi nomor telepon
phone.addEventListener('input', function(){
    const val=phone.value;
    let valid=true;
    // validasi supaya nomor telp minimal 10 angka
    if(val.length<10){
        valid=false;
    } 
    else{
        // validasi supaya nomor telp harus angka semua
        for(let i=0; i<val.length; i++){
            if(val[i]<'0' || val[i]>'9'){
                valid=false;
                break;
            }
        }
    }
    validation(phone, 'phoneError', valid, "Phone must be at least 10 digits and numbers only.");
});

// mengambil inputan user
const email=document.getElementById('email');
// validasi supaya email harus ada @ dan .
email.addEventListener('input', function(){
    const val=email.value;
    let adaAt=false;
    let adaTitik=false;
    for(let i=0; i<val.length; i++){
        if(val[i]==='@') adaAt=true;
        if(val[i]==='.')adaTitik=true;
    }
    validation(email, 'emailError', (adaAt && adaTitik), "Email must contain '@' and '.'.");
});

// mengambil inputan user
const password=document.getElementById('password');
// validasi password harus kuat
password.addEventListener('input', function(){
    const valuee=password.value;
    let hurufBesar=false;
    let hurufKecil=false;
    let adaAngka=false;
    let adaSimbol=false;
    const simbol = "`~!@#$%^&*()_+-=[]{}|;':\",./<>?";
    // validasi panjang password minimal 8 karakter
    if(valuee.length>=8){
        for(let i=0; i<valuee.length; i++){
            // cek huruf besar
            if(valuee[i]>='A' && valuee[i]<='Z'){
                hurufBesar=true;
            }
            // cek huruf kecil
            else if(valuee[i]>='a' && valuee[i]<='z'){
                hurufKecil=true;
            }
            // cek ada angka
            else if(valuee[i]>='0' && valuee[i]<='9'){
                adaAngka=true;
            }
            // cek ada simbol
            else if(simbol.indexOf(valuee[i])!==-1){
                adaSimbol=true;
            }
        }
    }
    const strongPw=(valuee.length>=8 && hurufBesar && hurufKecil && adaAngka && adaSimbol);
    validation(password, 'passwordError', strongPw, "Password must be at least 8 characters and contain uppercase, lowercase, number, and symbol.");
});

// mengambil inputan user
const product=document.getElementById('product');
// validasi produk sudah dipilih
product.addEventListener('change', function(){
    const valid=product.value!=="Select Your Favourite Sandwich";
    validation(product, '', valid, "");
});

// mengambil inputan user
const address=document.getElementById('address');
// validasi supaya alamat minimal 10 karakter
address.addEventListener('input', function(){
    const valid=address.value.trim().length>=10;
    validation(address, 'addressError', valid, "Address must be at least 10 characters.");
});

// validasi apakah checkbox sudah di centang
const checkBox=document.getElementById('agree');
const box=document.getElementById('termBox');

checkBox.addEventListener('change', function(){
    const sudahCek=checkBox.checked;

    if(sudahCek==true){
        box.classList.add('termValid');
        box.classList.remove('termInvalid');
    }
    else{
        box.classList.add('termInvalid');
        box.classList.remove('termValid');
    }
});