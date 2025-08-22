const mine = document.getElementById("mine");
const leaderBoard = document.getElementById("leaderBoard");
const upgrade = document.getElementById("upgrade");
const profile = document.getElementById("profile");
const body1 = document.getElementById("body1");
const body2 = document.querySelector(".body2");
const profileBody = document.querySelector(".profileBody");
// profile.style.display = 'none';



// functions for surfing between pages

function showUpgrade(){
    body2.style.display = 'block';
}
function hideUpgrage(){
    body2.style.display = 'none';
}


function showMining(){
    body1.style.display = 'block';
}
function hideMining(){
    body1.style.display = 'none';
}

function showProfile(){
    profileBody.style.display = 'block';
}
function hideProfile(){
    profileBody.style.display = 'none';
}
function hideProfile(){
    profileBody.style.display = 'none';
}
function showProfile(){
    profileBody.style.display = 'block';
}
function hideProfileBody(){
    profileBody.style.display = 'none';
}
// eventn listeners 

mine.addEventListener('click', ()=>{
    mine.style.background = "linear-gradient(to right,  #c0782f, #f18006)";
    leaderBoard.style.background = 'none';
    upgrade.style.background = 'none';
    profile.style.background = 'none';
    mine.style.borderRadius = '8px';
    hideUpgrage();
    showMining();
    hideProfile()
});

leaderBoard.addEventListener('click', ()=>{
    leaderBoard.style.background = "linear-gradient(to right,  #c0782f, #f18006)";
    mine.style.background = 'none';
    upgrade.style.background = 'none';
    profile.style.background = 'none';
    leaderBoard.style.borderRadius = '8px';
    hideUpgrage();
    hideMining();
    showProfile();
});

upgrade.addEventListener('click', ()=>{
    upgrade.style.background = "linear-gradient(to right,  #c0782f, #f18006)";
    mine.style.background = 'none';
    leaderBoard.style.background = 'none';
    profile.style.background = 'none';
    upgrade.style.borderRadius = '8px';
    showUpgrade();
    hideMining();
    hideProfile();
});

profile.addEventListener('click', ()=>{
    profile.style.background = "linear-gradient(to right,  #c0782f, #f18006)";
    leaderBoard.style.background = 'none';
    upgrade.style.background = 'none';
    mine.style.background = 'none';
    profile.style.borderRadius = '8px';
    hideUpgrage();
    hideMining();
    hideProfile()
    
});

