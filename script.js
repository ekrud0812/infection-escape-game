let n=0;

const questions=[
{
q:"물과 비누 손위생은 20초 시행한다",
a:"O"
},

{
q:"접촉주의는 장갑만 착용한다",
a:"X"
}
];

showQuestion();

function showQuestion(){

document.getElementById("question").innerText=
questions[n].q;

}

function answer(choice){

if(choice==questions[n].a){

n++;

if(n==questions.length){

alert("탈출 성공!");
return;
}

showQuestion();

}

else{

alert("게임 오버");

}

}