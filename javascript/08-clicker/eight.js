const body = document.querySelector('body');

body.addEventListener('click', (e) => {
    console.log(e.clientX, e.clientY);

    const circle = document.createElement('div');
    circle.classList.add('circle');

    const color = ['pink', 'green', 'purple', 'orange', 'yellow', 'red','chartuse'];
    circle.style.backgroundColor = color[Math.floor(Math.random() * 7)];

    circle.style.top = `${e.clientY - 25}px`;
    circle.style.left = `${e.clientX - 25}px`;

    body.append(circle);
    console.log(body);

    setTimeout(() => {
        circle.remove();
    }, 5000);
});
