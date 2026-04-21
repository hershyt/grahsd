class Car {


    constructor(tempC, tempXpos, tempYpos, tempXspeed, tempYspeed, tempXdegree, tempDegreechange) {
      this.C =tempC;
      this.xpos = tempXpos;
      this.ypos = tempYpos;
      this.xspeed = tempXspeed;
      this.yspeed = tempYspeed;
      this.xdegree = tempXdegree;
      this.degreechange = tempDegreechange;
    }
     display() {
      push();
      stroke(0);
      fill(this.C);
      translate(this.xpos,this.ypos);
      rotate(radians(this.xdegree));
      rectMode(CENTER);
      rect(0,0,20,10);
      pop();
    }
    drive() {
      this.xpos = this.xpos + this.xspeed;
      this.ypos = this.ypos + this.yspeed;
      if(this.xpos > width) {
        this.xpos=0;
      }
      if (this.ypos > height) {
        this.ypos = 0;
      }
    }
    flip(){
      this.xdegree += random(-10,10);
    }
    }