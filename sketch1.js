let video1;
let playing=false;
let song1;
let isPlaying=true;

function preload(){
    song1 =loadSound('liz.mp3');
}

function setup() {
    createCanvas(400,400);
    video1 = createVideo('MG01.mp4');
    video1.hide();
    video1.loop();
    video1.size(400,400); 

    song1.setVolume(0.5);
}

function draw() {

    background(220);
//    let img = video1.get();
 //   image(img,0,0);
    image(video1,0,0);
}

function mousePressed(){
    if(playing){
        video1.pause();
    }else {
        video1.play();
    }
    playing=!playing;

    if(isPlaying()){
        song1.pause();
    }else {
        song1.play();
    }
    isPlaying=!isPlaying;
    }