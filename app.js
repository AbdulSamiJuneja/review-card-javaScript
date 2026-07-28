console.log('===>>> JavaScript Is Running');

let prevBtn = document.querySelector('#prev-btn')
let nextBtn = document.querySelector('#next-btn')
let profileImage = document.querySelector('#profile-image')
let userName = document.querySelector('#name')
let field = document.querySelector('#field')
let info = document.querySelector('#info')
let starRating = document.querySelector('#star-rating');


let defaultPersonCount = 0;
let person1 = {
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60',
    personName: 'john smith',
    field: 'frontend developer',
    info: 'Passionate about crafting clean UI, responsive layouts, and smooth interactive web experiences using modern JavaScript and web technologies.',
    rating: '⭐⭐⭐ (3.0)'
};

let person2 = {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60',
    personName: 'david lee',
    field: 'web development student',
    info: 'Enthusiastic web developer constantly learning new JavaScript features, building DOM applications, and solving real-world coding problems.',
    rating: '⭐⭐⭐⭐ (4.0)'
};

let person3 = {
    src: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=500&auto=format&fit=crop&q=60',
    personName: 'jack brown',
    field: 'ui/ux designer',
    info: 'Focused on designing user-friendly interfaces, wireframes, and modern layouts to ensure every user enjoys a seamless visual experience.',
    rating: '⭐⭐⭐ (3.0)'
};

let person4 = {
    src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=60',
    personName: 'tom wilson',
    field: 'full stack developer',
    info: 'Specializes in connecting client-side logic with backend databases, building scalable APIs, and crafting end-to-end web applications.',
    rating: '⭐⭐⭐⭐⭐ (5.0)'
};
let person5 = {
    src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop&q=60',
    personName: 'mark taylor',
    field: 'senior software engineer',
    info: 'Experienced developer leading tech teams, architecting scalable web applications, and writing high-performance, clean JavaScript code.',
    rating: '⭐⭐⭐⭐⭐ (5.0)'
};
let peoples = [person1, person2, person3, person4, person5]

function changeEveryDetails(indexNum) {
    let person = peoples[indexNum]

    profileImage.src = person.src
    userName.innerText = person.personName
    field.innerText = person.field
    info.innerText = person.info
    starRating.innerText = person.rating;

}

nextBtn.addEventListener('click', (e) => {
    defaultPersonCount++

    if (defaultPersonCount > peoples.length - 1) {
        defaultPersonCount = 0;
    }

    changeEveryDetails(defaultPersonCount)
})

prevBtn.addEventListener('click', (e) => {
    defaultPersonCount--

    if (defaultPersonCount < 0) {
        defaultPersonCount = peoples.length - 1;
    }

    changeEveryDetails(defaultPersonCount)
})