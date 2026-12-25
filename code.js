const photos = [
    '/project_motorsport/images/mainpic1.jpg',
    '/project_motorsport/images/mainpic2.jpg', 
    '/project_motorsport/images/mainpic3.jpg', 
    '/project_motorsport/images/mainpic4.jpg'];
const i = (Number(localStorage.getItem('photo')) || 0) % photos.length;
document.getElementById('photo').src = photos[i];
localStorage.setItem('photo', i + 1);


const texts = {
uk: [
    'Звичайний водій дивиться в навігатор, щоб знати, куди їхати. Пілот раллі слухає штурмана, щоб знати, де саме він зараз вилетить у кущі', 
    'У ралі немає невирішених технічних проблем — є лише брак армованого скотчу та стяжок на сервіс-парку', 
    'Кореспондент до пілота чия машина не доїхала до фінішу: «Ви не перемогли, але як вам сама гонка?»-«Самогонка дуже сподобалась,тому й не виграли»',
    'Чому на ралі їздять удвох? Один кермує, а другий молиться'
],
en: [
    'A regular driver checks the navigator to know where to drive. A rally driver listens to the co-driver to know where he will hit a tree',
    'In rally there are no unresolved tech issues - there only is the lack of tape at the service-park',
    'Rally fans are the only people who will stand two feet away from a 250 kph flying car just to get a slightly better photo',
    'Why are there two people in a rally car? One to drive and the other to pray'
],
};
const footers = texts[document.documentElement.lang] || texts.uk;
const j = (Number(localStorage.getItem('footer')) || 0) % footers.length;
document.getElementById('footer').textContent = footers[j];
localStorage.setItem('footer', j + 1);
