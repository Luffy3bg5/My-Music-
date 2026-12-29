
const audio = document.getElementById("audio");
const fileInput = document.getElementById("file-input");
const playlist = document.getElementById("playlist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const title = document.getElementById("song-title");
const artist = document.getElementById("artist-name");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");
const volume = document.getElementById("volume");

let  songs =[] ;
let  currentIndex =  -1 ;

// format seconds into  minutes and seconds 
function formatTime(seconds) {
  if(!Number.isFinite(seconds)) return  "0:00" ;
  
  const  mins = Math.floor(seconds / 60 ) ;
  const secs =  Math.floor(seconds % 60) ;
  
  return  `${mins}:${String(secs).padStart(2,"0")}` ;
}

//Add songs 
fileInput.addEventListener("change" ,(event)=>{
  const files = Array.from(event.target.files) ;
  
  files.forEach(file => {
    if(!file.type.startsWith("audio/")) return ;
    
    songs.push({
      name :file.name.replace(/\.[^/.]+$/,""),
      url :URL.createObjectURL(file)
    });
  });
  
  renderPlaylist() ;
  fileInput.value = "" ;
});

//Display playlist , render songs 
function renderPlaylist() {
  playlist.innerHTML = "" ;
  
  songs.forEach((song,index)=>{
    const li =  document.createElement("li") ;
    
    li.textContent = `♫ ${song.name}` ;
    
    if(index ===  currentIndex) {
      li.classList.add("active") ;
    }
    
    li.addEventListener("click" , () => {
      playSong(index) ;
    }) ;
    
    playlist.appendChild(li) ;
  });
}

// Play selected song
function playSong(index) {
    if (index < 0 || index >= songs.length) return;

    currentIndex = index;

    audio.src = songs[index].url;
    title.textContent = songs[index].name;
    artist.textContent = "Your Music Library";

    audio.play().then(() => {
        playBtn.textContent = "Ⅱ";
    }).catch(error => {
        console.error("Playback error:", error);
        playBtn.textContent = "▶";
    });

    renderPlaylist();
}

// play / pause 
playBtn.addEventListener("click",()=>{
  if(currentIndex === -1){
    if(songs.length > 0) playSong(0) ;
    return  ;
  }
  
  if(audio.paused){
    audio.play() ;
    playBtn.textContent = "Ⅱ" ;
  }
  else {
    audio.pause() ;
    playBtn.textContent = "▶" ;
  }
}) ;

//Next Song
nextBtn.addEventListener("click", ()=>{
  if(songs.length === 0) return  ;
  
  playSong((currentIndex +1)%songs.length) ;
  
});

//Previous  Song  
prevBtn.addEventListener("click" ,()=>{
  if(songs.length === 0) return  ;
  
  if(currentIndex == 0) currentIndex = songs.length ;
  
  playSong(currentIndex -1) ;
});

//Update  progress bar  
audio.addEventListener("timeupdate" , ()=>{
  if(!audio.duration) return ;
  
  progress.value =  (audio.currentTime / audio.duration) * 100 ;
  
  currentTime.textContent  =  formatTime(audio.currentTime) ;

  updateDuration() ;
}) ;


//update duration  
function  updateDuration(){
  if(Number.isFinite(audio.duration)) {
    duration.textContent =  formatTime(audio.duration) ;
  }else{
    duration.textXontent = "--:--" ;
  }
}
audio.addEventListener("loadedmetadata",updateDuration) ;
audio.addEventListener("durationchange",updateDuration) ;


//seek through song 
progress.addEventListener("input" , ()=>{
  if(!audio.duration) return ;
  
  audio.currentTime = (progress.value / 100)*audio.duration ;
}) ;

//volume control 
volume.addEventListener("input" , ()=>{
  audio.volume = Number(volume.value) ;
}) ;

audio.volume = 0.7 ;

//Automatically play  next  song 
audio.addEventListener("ended" , ()=>{
  if(songs.length > 0 ){
    playSong((currentIndex + 1)% songs.length) ;
  }
});