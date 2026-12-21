// module aliases
let Engine = Matter.Engine,
    // Render = Matter.Render,
    Runner = Matter.Runner,
    Bodies = Matter.Bodies,
    Composite = Matter.Composite;

let engine;
let boxes = [];
let ground;
let hasSensorPermission = !(DeviceOrientationEvent.requestPermission || DeviceMotionEvent.requestPermission);

function begPermission(){
  if (DeviceOrientationEvent.requestPermission){
    DeviceOrientationEvent.requestPermission()
    .then(response => {
      if (response == 'granted') {
        if (DeviceMotionEvent.requestPermission){
          DeviceMotionEvent.requestPermission()
          .then(response => {
            if (response == 'granted') {
              hasSensorPermission = true;
            }
          })
          .catch(alert)
        }
      }
    })
    .catch(alert)
  }
}

function touchEnded() {
  if (!hasSensorPermission){
    begPermission();
  }
}

// 固定サイズをこのへんにまとめておこう
const TBW = 260;
const TH = 40;
let AR = 20;
const S = 10;
const GH = 20;

function setup() {
  // Create a Canvas
  //createCanvas(375, 667);
  createCanvas(375-15, 667-17);
  // iOS向けセンサ許可
  // if (
  //   typeof(DeviceOrientationEvent) !== 'undefined' &&
  //   typeof(DeviceOrientationEvent.requestPermission) === 'function'
  // ) {
  //   let permissionButton = createButton('センサを許可する');
  //   permissionButton.center();
  //   permissionButton.mousePressed(() => {
  //     DeviceOrientationEvent.requestPermission().then(response => {
  //       if (response === 'granted') {
  //         permissionButton.remove();
  //       }
  //     }).catch(console.error);
  //   });
  // }
  // if (!hasSensorPermission){
  //   begPermission();
  // }

  // create an engine
  engine = Engine.create();
  engine.gravity.y = -1.0;

  // 地面を追加する
  let AR = (width - TBW)/2;
  let mode = {isStatic: true};
  rectMode(CENTER);
  groundb = Bodies.rectangle(width/2, height-TH/2, width, TH, mode);
  Composite.add(engine.world, groundb);
  groundl = Bodies.rectangle(AR/2, height/2, AR, height, mode);
  Composite.add(engine.world, groundl);
  groundr = Bodies.rectangle(width-AR/2, height/2, AR, height, mode);
  Composite.add(engine.world, groundr);
  groundt = Bodies.rectangle(width/2, TH/2, width, TH, mode);
  Composite.add(engine.world, groundt);

  // 三角形の壁も追加しましょうかねえ
  const verticesl = [
    { x: AR, y: TH + GH },
    { x: AR, y: height - (TH + GH ) },
    { x: width/2-S/2, y: height / 2 }
  ];
  const centl = (2*AR+width/2-S/2)/3;
  const trianglel = Bodies.fromVertices(centl, height/2, [verticesl], mode);
  const verticesr = [
    { x: width-AR, y: height - (TH + GH)},
    { x: width-AR, y: TH + GH },
    { x: width/2+S/2, y: height / 2 }
  ];
  const centr = width - centl;
  const triangler = Bodies.fromVertices(centr, height/2, [verticesr], mode);
  Composite.add(engine.world, [trianglel, triangler]);

  // create a boxes
  //box1 = new Box(100, 100, 80, 80);
  for (let i=0; i<1600; i++) {
    boxes.push(new Box(random(150, 250), random(370-50,370+50), 2, 2));
  }

  // create runner
  let runner = Runner.create();

  // run the engine
  Runner.run(runner, engine);

}

function mouseDragged() {
  //boxes.push(new Box(mouseX, mouseY, 10, 10));
  const dx = -(width / 2.0 - mouseX) / width;
  const dy = -(height / 2.0 - mouseY) / height;
  engine.gravity.x = dx;
  engine.gravity.y = dy;
}

function draw() {
  // Set background color  
  background(51);

  // draw the box
  for (let i=0; i<boxes.length; i++) {
    boxes[i].show();
  }

  // noStroke();
  // fill(170);
  // rectMode(CENTER);
  // rect(200, height, width, 10);
//  text("rotationX = " + rotationX, 10, 120);

  angleMode(DEGREES);
  engine.gravity.x = -0.1*sin(-rotationY);
  engine.gravity.y = -0.5*sin(-rotationX);
}
