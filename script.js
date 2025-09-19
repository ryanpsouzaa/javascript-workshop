//for counter
let counter = 0;
const headingTwo = document.querySelector('h2');
function count(){
    counter += 1;
    headingTwo.innerHTML = counter
    if (counter % 10 === 0){
        alert(`Counter is ${counter}`)
    }
}

//for change the heading
const heading = document.querySelector('h1');
function hello(){
    if(heading.innerHTML === "Hello"){
        heading.innerHTML = "Goodbye";
    } else{
        heading.innerHTML = "Hello";
    }
}
