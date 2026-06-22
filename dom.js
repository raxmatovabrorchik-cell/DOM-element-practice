// const h1 = document.createElement("h1");
// h1.textContent = "Привет, мир!";
// document.body.appendChild(h1);
//
// const p1 = document.createElement("p");
// p1.textContent = "Я изучаю DOM";
// p1.className = "text";
// document.body.appendChild(p1);
//
// const img1 = document.createElement("img");
// img1.src = "https://placehold.co/300x200";
// document.body.appendChild(img1);
//
// const ul = document.createElement("ul");
//
// const li1 = document.createElement("li");
// li1.textContent = "Яблоко";
//
// const li2 = document.createElement("li");
// li2.textContent = "Банан";
//
// const li3 = document.createElement("li");
// li3.textContent = "Апельсин";
//
// ul.appendChild(li1);
// ul.appendChild(li2);
// ul.appendChild(li3);
//
// document.body.appendChild(ul);
//
// const card = document.createElement("div");
//
// const title = document.createElement("h2");
// title.textContent = "Ноутбук";
//
// const img2 = document.createElement("img");
// img2.src = "https://placehold.co/200x150";
//
// const desc = document.createElement("p");
// desc.textContent = "Хороший ноутбук для учебы.";
//
// card.appendChild(title);
// card.appendChild(img2);
// card.appendChild(desc);
//
// document.body.appendChild(card);
//
// function showMessage() {
//     alert("Кнопка нажата!");
// }
//
// const button = document.createElement("button");
// button.textContent = "Нажми меня";
// button.onclick = showMessage;
//
// document.body.appendChild(button);
//
// const text = document.createElement("p");
// text.textContent = "Старый текст";
//
// const textBtn = document.createElement("button");
// textBtn.textContent = "Изменить текст";
//
// function changeText() {
//     text.textContent = "Новый текст";
// }
// 3
// textBtn.onclick = changeText;
//
// document.body.appendChild(text);
// document.body.appendChild(textBtn);
//
// const picture = document.createElement("img");
// picture.src = "https://placehold.co/200x150";
//
// const pictureBtn = document.createElement("button");
// pictureBtn.textContent = "Сменить картинку";
//
// function changeImage() {
//     picture.src = "https://placehold.co/300x200";
// }
//
// pictureBtn.onclick = changeImage;
//
// document.body.appendChild(picture);
// document.body.appendChild(pictureBtn);
//
// const addBtn = document.createElement("button");
// addBtn.textContent = "Добавить абзац";
//
// function addParagraph() {
//     const p = document.createElement("p");
//     p.textContent = "Новый абзац";
//     document.body.appendChild(p);
// }
//
// addBtn.onclick = addParagraph;
//
// document.body.appendChild(addBtn);
//
// const profile = document.createElement("div");
//
// const photo = document.createElement("img");
// photo.src = "https://placehold.co/150x150";
//
// const name = document.createElement("h2");
// name.textContent = "Abrorbek";
//
// const profileBtn = document.createElement("button");
// profileBtn.textContent = "Показать приветствие";
//
// function showProfileMessage() {
//     alert("Привет, меня зовут Abrorbek");
// }
//
// profileBtn.onclick = showProfileMessage;
//
// profile.appendChild(photo);
// profile.appendChild(name);
// profile.appendChild(profileBtn);
//
// document.body.appendChild(profile);
//
// const catBtn = document.createElement("button");
// catBtn.textContent = "Добавить котика";
//
// function addCat() {
//     const cat = document.createElement("img");
//     cat.src = "https://cataas.com/cat";
//     cat.width = 200;
//
//     document.body.appendChild(cat);
// }
//
// catBtn.onclick = addCat;
//
// document.body.appendChild(catBtn);

//
// const p = document.getElementById('p')
// const btn = document.getElementById("btn")
//
// function changer(){
//     p.textContent = 'Now hi JS'
// }
// btn.onclick = changer
//
// const btn2 = document.getElementById('btn2')
// function changer2(){
//     p.textContent = 'hello html'
// }
// btn2.onclick = changer2
//


// const img = document.getElementById('img')
// const btn = document.getElementById('btn')
// const btn2 = document.getElementById('btn2')
//
// function changer() {
//     img.src = 'https://img.magnific.com/premium-photo/scenic-view-landscape-against-sky_1048944-30544556.jpg?semt=ais_hybrid&w=740'
// }
// btn.onclick = changer
//
// function changer2() {
//     img.src = 'https://photowebexpo.ru/assets/uploads/images/PHOTOGRAPHY/COMPETITIONS/WNPA-World-Nature-Photography-Awards/25/Photowebexpo-19-Jake-Mosher-WNPA-25.jpeg'
// }
// btn2.onclick = changer2
//


// const btn = document.getElementById('btn')
// function create() {
// const p = document.createElement('p')
//     p.textContent = 'you created p'
//     document.body.appendChild(p)
// }
// btn.onclick = create
//


// const root = document.getElementById('root')
// const div = document.getElementById('div')
//
// const img = document.createElement('img')
// img.src = 'https://t4.ftcdn.net/jpg/00/37/23/27/360_F_37232774_L1FpYyznvseJiFwjEd2bSGYZu3CnW86i.jpg'
//
//
//
//     const h1 = document.createElement("h1")
//     h1.textContent = 'ivan zolo'
//
//     document.body.appendChild(h1)
//     document.body.appendChild(img)
//
// function info() {
//     const p = document.createElement('p')
//     p.textContent = 'ivan zolo xz kto streamer so sindromom dauna '
//     document.body.appendChild(p)
// }
//
// const btn = document.createElement('button')
// btn.textContent = 'show more info'
// document.body.appendChild(btn)
//
// btn.onclick = info
// root.body.appendChild(div)
//
//


// const p = document.createElement('p')
// p.textContent = 'change color p'
// const btn = document.createElement("button")
// btn.textContent = 'change color'
// function changer() {
//     p.style.color = 'red'
// }
// btn.onclick = changer
// document.body.appendChild(p)
// document.body.appendChild(btn)
//
//
//
// const btn2 = document.createElement('button')
// btn2.textContent = 'смотри фокус'
// const h1 = document.createElement('h1')
// h1.textContent = 'зыр сейчас текст увеличится'
// function changer2() {
//     h1.style.fontSize = '50px'
//     h1.textContent = 'видишь я фокусник'
// }
// btn2.onclick = changer2
// document.body.appendChild(h1)
// document.body.appendChild(btn2)
//
//
// const p3 = document.createElement('p')
// p3.textContent = 'история поиска'
// const btn3 = document.createElement("button")
// btn3.textContent = 'скрыть историю поиска'
// function changer3() {
//     p3.style.display = 'none'
// }
// btn3.onclick = changer3
// document.body.appendChild(p3)
// document.body.appendChild(btn3)


// const h1 = document.createElement('h1')
// const inp = document.createElement('input')
// const btn = document.createElement('button')
// const btn2 = document.createElement('button')
//
// inp.placeholder = 'enter your name.....'
// inp.type = 'text'
// btn.textContent = 'click'
// btn2.textContent = 'clear'
//
// btn.onclick = function(){
//     console.log(inp.value)
//     h1.textContent = 'hello ' + inp.value
// }
//
// btn2.onclick = function(){
//     inp.value = ''
//     h1.textContent = ''
// }
//
// document.body.appendChild(h1)
// document.body.appendChild(inp)
// document.body.appendChild(btn)
// document.body.appendChild(btn2)
//
// const root = document.getElementById('root')
//
//
// root.innerHTML = `
//      <div>
//      <img src="https://img.magnific.com/free-photo/colorful-sky-after-sunset_661209-461.jpg" alt="">
//      <h1>mountain<h1>
//      <p>mountain это mountain<p>
//      <div>
// `


const h1 = document.createElement('h1')
const btn = document.createElement('button')
h1.textContent = 'i wanna you change my color'
btn.textContent = 'change color'
function changer() {
    h1.style.background = 'red'
    h1.style.color = 'white'
}
btn.onclick = changer
document.body.appendChild(h1)
document.body.appendChild(btn)


const square = document.createElement('div')
square.style.width = "100px";
square.style.height = "100px";
square.style.backgroundColor = "blue";
const btn2 = document.createElement('button')
function block() {
    square.style.display = 'none'
}
btn2.textContent = 'hide square'
btn2.onclick = block
document.body.appendChild(square)
document.body.appendChild(btn2)


const p2 = document.createElement('p')
const btn3 = document.createElement('button')
btn3.textContent = 'увеличеть текст'
p2.textContent = 'ну честно так сложно что то прочитать'
function fontsize() {
    p2.textContent = 'а вот так легко'
    p2.style.fontSize = '24px'
}
btn3.onclick = fontsize
document.body.appendChild(p2)
document.body.appendChild(btn3)


const btn5 = document.createElement('button')
const btn4 = document.createElement('button')
btn5.textContent = 'change theme <white>'
btn4.textContent = 'change theme <black>'
function theme() {
     document.body.style.backgroundColor = 'black'
     p2.style.color = 'white'
    h1.style.color = 'white'
}
function theme2() {
     document.body.style.backgroundColor = 'white'
    p2.style.color = 'black '
    h1.style.color = 'black'
}
btn4.onclick = theme
btn5.onclick = theme2
document.body.appendChild(btn4)
document.body.appendChild(btn5)


const p67 = document.createElement('p')
p67.style.display = 'none'
const btn6 = document.createElement('button')
btn6.textContent = 'нажми чтобы увидеть сюрпиз'
function surpise() {
    p67.style.display = 'block'
    p67.textContent = 'это сюрпиз'
}
btn6.onclick = surpise
document.body.appendChild(btn6)
document.body.appendChild(p67)


const krug = document.createElement("div")
krug.style.width = "100px"
krug.style.height = "100px"
krug.style.backgroundColor = "red"
krug.style.borderRadius = "50%"
const btn7 = document.createElement('button')
btn7.textContent = 'нажми чтобы круг увеличелся'
function bigkrug() {
    krug.style.width = '200px'
    krug.style.height = '200px'
    krug.style.borderRadius = '70%'
}
btn7.onclick = bigkrug
document.body.appendChild(krug);
document.body.appendChild(btn7);


const circle = document.createElement('div')
circle.style.width = "100px"
circle.style.height = "100px"
circle.style.backgroundColor = "gray"
circle.style.borderRadius = "50%"
const btn8 = document.createElement('button')
btn8.textContent = 'click to on'
function lamo() {
    circle.style.backgroundColor = 'green'
}
btn8.onclick = lamo
document.body.appendChild(btn8)
document.body.appendChild(circle)

const img = document.createElement('img')
img.src = 'https://storage.myseldon.com/news-pict-4c/4C577B566249F12B1F6679FC9140DF26'
const btn9 = document.createElement('button')
btn9.textContent = 'dog'
const btn0 = document.createElement('button')
btn0.textContent = 'cat'
function photo() {
    img.src = 'https://img.magnific.com/free-photo/cute-puppy-playing-outdoors-sitting-grass-looking-camera-generated-by-artificial-intelligence_188544-129243.jpg?semt=ais_hybrid'
}
function photo2() {
    img.src = 'https://storage.myseldon.com/news-pict-4c/4C577B566249F12B1F6679FC9140DF26'
}
btn9.onclick = photo
btn0.onclick = photo2
document.body.appendChild(btn0)
document.body.appendChild(btn9)
document.body.appendChild(img)


const btn10 = document.createElement('button')
btn10.textContent = 'нажми на меня'
function dontclick() {
    btn10.textContent = 'больше не нажимай'
}
btn10.onclick = dontclick
document.body.appendChild(btn10)


const img2 = document.createElement('img')
const  btn11 = document.createElement('button')
const  btn12 = document.createElement('button')
img2.src  = 'https://i.pinimg.com/originals/5c/d7/ee/5cd7ee08695f0bf26007d3add5352843.jpg?nii=t'
btn11.textContent = 'add border'
btn12.textContent = 'hide border'
 function show() {
    img2.style.border = '5px solid blue'
 }
 function hide() {
    img2.style.border = 'none'
 }
 btn11.onclick = show
btn12.onclick = hide
document.body.appendChild(img2)
document.body.appendChild(btn11)
document.body.appendChild(btn12)
img2.style.height = '300px'
img2.style.width = '500px'
