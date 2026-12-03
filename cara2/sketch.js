function setup() {
  createCanvas(600, 600);//Crea un àrea de 600 píxels quadrats, 600 píxels d'amplada i 600 píxels d'alçada, canvas es l'area de dibuix. Setup és la configuració o carcterístiques del nostre codi
   // Create an Audio input
  mic = new p5.AudioIn();
   let s = sin(frameCount*0.05)*10;
  let boca = sin(frameCount*0.05)*10;
  text("sinus: "+s,20,20);

  // start the Audio Input.
  // By default, it does not .connect() (to the computer speakers)
  mic.start();
 
}
function draw() {//Draw significa dibuixar
  //mouseX=300;mouseY=300
  
background(0,mouseX-200,mouseY-200);//Fons de color gris perqué hi ha un número entre 0 i 255 i el 0 és negre i el 255 és blanc.
  let canvigran2= random(0,5)
  let canvisuau= noise(0.001*frameCount)*25;
  let canvisuau2= noise(0.001*frameCount+10000)*127
   let vol = mic.getLevel();
    let tremolor= random(0,10)
  let tremolorsuau= noise(0.001*frameCount)*12
   print(canvisuau)
  print(canvigran2)
   
  let h = map(vol, 0, 1, 0 , 200);
  let j = map(vol, 0, 1, 0 , 1001);
   print(vol);
  print(h);

  print("mouseX:"+mouseX)
    print("mouseY:"+mouseY)
  let canvipetit = sin(frameCount*0.05)*8;;//genera número de 20 a -20 sense parar i ordenats
   let canvimitja= cos(frameCount*0.05)*15//genera número de 15 a -15 sense parar i ordenats
   let canvigran= cos(frameCount*0.05)*20//genera número des de 8 a -8 sense parar i ordenats
  let canvimoltgran= cos(frameCount*0.05)*127//genera número des de 8 a -8 sense parar i ordenats
print("Canvi petit: "+canvipetit);
 print("Canvi mitja: "+canvimitja);
  print("Canvi gran: "+canvigran);
  print("Canvi molt gran: "+canvimoltgran);
  strokeWeight(canvigran2)
  fill(253+canvimoltgran,221+canvimoltgran,202+canvimoltgran);//Fill és omplir de color el que hi ha a continuació en aquest cas el·lipse. El primer número es el nivel de vermellor(R:red), e segon es el nivell de verdor(G:green) i el tercer número  es el nivell de blavor(B:blue). Podem fer 255·255·255=16.700.000 de colors diferents. He de posar el color que vulgui als ulls i a la cara canviant els 3 números, buscan a googlecolors RGB
  ellipse(mouseX,mouseY,mouseX/10-230+tremolor,mouseY/10-250+tremolor); //Es la cara sensera. El pimer número significa la posició x del centre de l'el·lipse. el segón número significa la posició y del centre de l'el·lipse. El tercer número significa  l'amlada de l'el·ipse, i el quart número alçada de l'el·lipse. Sempre els números són píxels contats desde la cantonada superior esquerra, és a dir, el punt 0,0 es troba diferent que a matemàtiques(cantonada inferior esquera.)
  fill(255,255,255);//Color de de l'ull 
  ellipse(mouseX-45,mouseY-50,50+h,45+h);// es l'ull dret perquè està a 350 píxels de x al centre.
    fill(mouseX-284+h,mouseY-196+h,mouseX-275+h);//color del iris
  ellipse(mouseX-45,mouseY-50,20+h,25+h);//iris esquerra
    fill(0,0,0);//color pupil·la
  ellipse(mouseX-45,mouseY-50,10+h,10+h);//pupil·la
  fill(255,255,255)
  ellipse(mouseX+50,mouseY-50,55+h,45+h);//És l'ull esquerre perqué està a 250 píxels de x al centre.
  fill(mouseX-284,mouseY-196,mouseX-275)
  ellipse(mouseX+50,mouseY-50,20+h,25+h)
    fill(0,0,0)
  ellipse(mouseX+50,mouseY-50,10+h,10+h)
  fill(255,mouseX-555,mouseY-249+canvigran);// es el color de la boca, es vermellós perqué té de vermell.
  arc(mouseX,mouseY+50,100+j,80+j,0,PI);//Boca
  noFill();//No omplir de color de la la cella
   strokeWeight(4);
  arc(mouseX-50,mouseY-70,88,35,PI,0);//Cella esquerra
  strokeWeight(4);
  line(mouseX+25,mouseY-85,mouseX+75,mouseY-75);//Cella dreta: els dos primers números són la x
}
