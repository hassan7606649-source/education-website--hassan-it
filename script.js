function toggleTheme(){
document.body.classList.toggle('dark');
localStorage.setItem('theme',document.body.classList.contains('dark'));
}

window.onload=function(){
if(localStorage.getItem('theme')==='true'){
document.body.classList.add('dark');
}

let c=JSON.parse(localStorage.getItem('courses'))||[];
let d=document.getElementById('selectedCourses');

if(d){
d.innerHTML="<tr><th>المواد</th></tr>";
c.forEach(x=>{
d.innerHTML+=`<tr><td>${x}</td></tr>`;
});
}
}

document.getElementById('courseForm')?.addEventListener('submit',e=>{
e.preventDefault();
let s=[...document.querySelectorAll('input:checked')];
if(s.length>6)return alert('اختار 6 مواد فقط');

localStorage.setItem('courses',JSON.stringify(s.map(x=>x.value)));
alert('تم التسجيل');
});

document.getElementById('contactForm')?.addEventListener('submit',e=>{
e.preventDefault();
alert('تم ارسال الرسالة');
});

function login(e){
e.preventDefault();
localStorage.setItem('user',user.value);
alert('تم تسجيل الدخول');
}