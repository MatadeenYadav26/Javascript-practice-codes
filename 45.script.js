// console.log("Hello1");
// setTimeout(function(){
//     console.log("Hello2");
    
// },3000)
// console.log("Hello3");

// var user = 'Aman'

// var btn =   document.querySelector('button');
// var h1 =   document.querySelector('h1');

// btn.addEventListener('click',function(){
//     console.log("Button is clicked");
    
//     setTimeout(function(){
//         console.log('Hello');
//         h1.innerHTML="Hello i am Matadeen"
        
//     },2000)

// })


// setInterval:

// var user = 'Aman'

// var btn =   document.querySelector('button');
// var h1 =   document.querySelector('h1');

// btn.addEventListener('click',function(){
//     console.log("Button is clicked");
    
//     setInterval(function(){
//         console.log('Hello');
        
//     },2000)

// })


// var a = 0;

// setInterval(function(){
//     a++;
//     // console.log(a);
// },3000)


var a  = 0;

var int = setInterval(() => {
    a++;
    console.log(a);
    
}, 100);

setTimeout(()=>{
    clearInterval(int) 
},5000);