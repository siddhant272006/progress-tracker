let profile = JSON.parse(localStorage.getItem("profile")) || {

name:"",
weight:"",
exercises:[]

};


// Fix old data

profile.exercises = profile.exercises.map(exercise=>({

name: exercise.name || "Exercise",

value: Number(exercise.value) || 0,

goal: Number(exercise.goal) || 10,

type: exercise.type || "reps"

}));


saveData();



window.onload = function(){

if(profile.name){

showDashboard();

}

};





function startTracking(){

document.body.innerHTML = `

<div class="card">

<h1>Setup Profile</h1>


<p>Name</p>

<input id="name">


<p>Weight</p>

<input id="weight">


<br><br>


<button onclick="saveProfile()">

Continue

</button>


</div>

`;

}







function saveProfile(){


profile.name =
document.getElementById("name").value;


profile.weight =
document.getElementById("weight").value;


save();


showAddExercise();


}








function showAddExercise(){


document.body.innerHTML = `

<div class="card">


<h1>Add Exercise</h1>


<p>Exercise</p>

<input id="exercise">


<p>Starting Value</p>

<input id="value" type="number">


<p>Goal</p>

<input id="goal" type="number">


<select id="type">


<option value="reps">Reps</option>

<option value="seconds">Seconds</option>

<option value="kg">Kg</option>


</select>


<br><br>


<button onclick="addExercise()">

Add

</button>


</div>

`;

}








function addExercise(){


profile.exercises.push({

name:
document.getElementById("exercise").value,


value:
Number(document.getElementById("value").value),


goal:
Number(document.getElementById("goal").value),


type:
document.getElementById("type").value


});


save();


}








function increaseProgress(index){


let exercise = profile.exercises[index];


if(exercise.value < exercise.goal){


exercise.value++;


updateExercise(index);


saveData();



if(exercise.value === exercise.goal){

showGoal(index);

}


}


}








function decreaseProgress(index){


let exercise = profile.exercises[index];


if(exercise.value > 0){


exercise.value--;


updateExercise(index);


saveData();


}


}








function updateExercise(index){


let exercise = profile.exercises[index];


let text =
document.getElementById("value-"+index);


let bar =
document.querySelectorAll(".progress")[index];



if(text){


text.innerHTML =

`${exercise.value} / ${exercise.goal}

${exercise.type}`;

}



if(bar){


let percent =

(exercise.value / exercise.goal)*100;


if(percent > 100)

percent = 100;


bar.style.width = percent+"%";


}


}








function showGoal(index){


let card =
document.querySelectorAll(".goal")[index];


let msg =
document.createElement("h3");


msg.innerHTML="🎯 Goal Complete!";


msg.className="goalMessage";


card.appendChild(msg);



setTimeout(()=>{

msg.remove();

},2000);


}








function deleteExercise(index){


profile.exercises.splice(index,1);


save();


}








function editExercise(index){


let exercise =
profile.exercises[index];


let name =
prompt("Exercise name",exercise.name);


let goal =
prompt("Goal",exercise.goal);



if(name)

exercise.name=name;



if(goal)

exercise.goal=Number(goal);



save();


}








function editProfile(){


let name =
prompt("Name",profile.name);


let weight =
prompt("Weight",profile.weight);



if(name)

profile.name=name;



if(weight)

profile.weight=weight;



save();


}








function resetProfile(){


if(confirm("Delete all progress?")){


localStorage.removeItem("profile");


profile={

name:"",
weight:"",
exercises:[]

};


startTracking();


}


}








function saveData(){


localStorage.setItem(

"profile",

JSON.stringify(profile)

);


}








function save(){


saveData();

showDashboard();


}








function showDashboard(){


let html = `

<div class="card">


<h1>${profile.name}'s Progress</h1>


<p>

Weight: ${profile.weight} kg

</p>


<button onclick="editProfile()">

✏️ Edit Profile

</button>


<button onclick="resetProfile()">

🗑️ Reset

</button>


`;





profile.exercises.forEach((exercise,index)=>{


let percent =

(exercise.value/exercise.goal)*100;


if(percent>100)

percent=100;



html += `


<div class="goal">


<h2>${exercise.name}</h2>


<p id="value-${index}">

${exercise.value} / ${exercise.goal}

${exercise.type}

</p>



<div class="bar">

<div class="progress"

style="width:${percent}%">

</div>

</div>



<br>


<button onclick="increaseProgress(${index})">

+

</button>


<button onclick="decreaseProgress(${index})">

-

</button>


<button onclick="editExercise(${index})">

✏️ Edit

</button>


<button onclick="deleteExercise(${index})">

Delete

</button>


</div>


`;

});




html += `


<br>


<button onclick="showAddExercise()">

Add Exercise

</button>


</div>


`;



document.body.innerHTML = html;


}









// instant tap jiggle

document.addEventListener("click",e=>{


if(e.target.tagName==="BUTTON"){


let btn=e.target;


btn.classList.remove("jiggle");


void btn.offsetWidth;


btn.classList.add("jiggle");



setTimeout(()=>{

btn.classList.remove("jiggle");


},350);


}


});