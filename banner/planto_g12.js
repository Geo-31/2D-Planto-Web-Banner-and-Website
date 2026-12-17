(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"planto_g12_atlas_1", frames: [[802,309,43,18],[802,287,39,20],[843,287,34,20],[0,0,800,300],[0,302,800,300],[0,604,800,300],[0,906,800,300],[802,329,27,27],[802,386,26,26],[802,414,26,26],[802,358,27,26],[802,442,33,20],[802,0,244,259],[0,1208,800,300],[802,261,196,24]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.AHealthierYou = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.AdjusttoYourLight = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.AutoWatering = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.Backgroundnamalupit = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.L1 = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.L2 = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.L4 = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.Layer2 = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.Layer3 = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.Layer4 = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.Layer5 = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.MoodBoosting = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.planto = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.Rectangle1 = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.Shadow = function() {
	this.initialize(ss["planto_g12_atlas_1"]);
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Symbol2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.planto();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,0,244,259), null);


(lib.Symbol1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.L1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(0,0,800,300), null);


(lib.Scene_2_Shadow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Shadow
	this.instance = new lib.Shadow();
	this.instance.setTransform(523,252);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(180));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_Rectangle_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Rectangle_1
	this.instance = new lib.Rectangle1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(180));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_Mood_Boosting = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Mood_Boosting
	this.instance = new lib.MoodBoosting();
	this.instance.setTransform(142.2,228.4,0.18,0.18);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(143).to({scaleX:0.3126,scaleY:0.3126,y:228.2},0).wait(1).to({scaleX:0.4238,scaleY:0.4238,y:227.75},0).wait(1).to({scaleX:0.5155,scaleY:0.5155,y:227},0).wait(1).to({scaleX:0.5892,scaleY:0.5892,y:226},0).wait(1).to({scaleX:0.6468,scaleY:0.6468,y:224.85},0).wait(1).to({scaleX:0.6899,scaleY:0.6899,y:223.5},0).wait(1).to({scaleX:0.7202,scaleY:0.7202,y:222.1},0).wait(1).to({scaleX:0.7395,scaleY:0.7395,y:220.65},0).wait(1).to({scaleX:0.7495,scaleY:0.7495,y:219.15},0).wait(1).to({scaleX:0.7519,scaleY:0.7519,y:217.65},0).wait(1).to({scaleX:0.7485,scaleY:0.7485,y:216.25},0).wait(1).to({scaleX:0.7408,scaleY:0.7408,y:214.95},0).wait(1).to({scaleX:0.7307,scaleY:0.7307,y:213.75},0).wait(1).to({scaleX:0.7198,scaleY:0.7198,y:212.8},0).wait(1).to({scaleX:0.7099,scaleY:0.7099,y:212.05},0).wait(1).to({scaleX:0.7028,scaleY:0.7028,y:211.55},0).wait(1).to({scaleX:0.7,scaleY:0.7,y:211.4},0).wait(21));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_L2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L2
	this.instance = new lib.L2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(71).to({rotation:-0.4179},0).wait(1).to({rotation:-0.8306},0).wait(1).to({rotation:-1.2354},0).wait(1).to({rotation:-1.6264},0).wait(1).to({rotation:-1.9999},0).wait(1).to({rotation:-2.3507},0).wait(1).to({rotation:-2.6762},0).wait(1).to({rotation:-2.9721},0).wait(1).to({rotation:-3.2356},0).wait(1).to({rotation:-3.4633},0).wait(1).to({rotation:-3.6534},0).wait(1).to({rotation:-3.8041},0).wait(1).to({rotation:-3.9119},0).wait(1).to({rotation:-3.9776},0).wait(1).to({rotation:-3.9995},0).wait(1).to({rotation:-3.9776},0).wait(1).to({rotation:-3.9119},0).wait(1).to({rotation:-3.8041},0).wait(1).to({rotation:-3.6534},0).wait(1).to({rotation:-3.4633},0).wait(1).to({rotation:-3.2356},0).wait(1).to({rotation:-2.9721},0).wait(1).to({rotation:-2.6762},0).wait(1).to({rotation:-2.3507},0).wait(1).to({rotation:-1.9999},0).wait(1).to({rotation:-1.6264},0).wait(1).to({rotation:-1.2354},0).wait(1).to({rotation:-0.8306},0).wait(1).to({rotation:-0.4179},0).wait(1).to({rotation:0},0).wait(1).to({rotation:0.4179},0).wait(1).to({rotation:0.8306},0).wait(1).to({rotation:1.2354},0).wait(1).to({rotation:1.6264},0).wait(1).to({rotation:1.9999},0).wait(1).to({rotation:2.3507},0).wait(1).to({rotation:2.6762},0).wait(1).to({rotation:2.9721},0).wait(1).to({rotation:3.2356},0).wait(1).to({rotation:3.4633},0).wait(1).to({rotation:3.6534},0).wait(1).to({rotation:3.8041},0).wait(1).to({rotation:3.9119},0).wait(1).to({rotation:3.9776},0).wait(1).to({rotation:3.9995},0).wait(1).to({rotation:3.9776},0).wait(1).to({rotation:3.9119},0).wait(1).to({rotation:3.8041},0).wait(1).to({rotation:3.6534},0).wait(1).to({rotation:3.4633},0).wait(1).to({rotation:3.2356},0).wait(1).to({rotation:2.9721},0).wait(1).to({rotation:2.6762},0).wait(1).to({rotation:2.3507},0).wait(1).to({rotation:1.9999},0).wait(1).to({rotation:1.6264},0).wait(1).to({rotation:1.2354},0).wait(1).to({rotation:0.8306},0).wait(1).to({rotation:0.4179},0).wait(1).to({rotation:0},0).wait(50));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_circle4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// circle4
	this.instance = new lib.Layer5();
	this.instance.setTransform(185,175);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(180));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_circle3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// circle3
	this.instance = new lib.Layer4();
	this.instance.setTransform(138,175);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(180));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_circle2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// circle2
	this.instance = new lib.Layer3();
	this.instance.setTransform(91,176);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(180));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_circle1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// circle1
	this.instance = new lib.Layer2();
	this.instance.setTransform(43,175);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(180));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_Background_na_malupit = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Background_na_malupit
	this.instance = new lib.Backgroundnamalupit();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(180));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_Auto_Watering = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Auto_Watering
	this.instance = new lib.AutoWatering();
	this.instance.setTransform(43.2,227.4,0.18,0.18);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(113).to({scaleX:0.3126,scaleY:0.3126,y:227.2},0).wait(1).to({scaleX:0.4238,scaleY:0.4238,y:226.75},0).wait(1).to({scaleX:0.5155,scaleY:0.5155,y:226},0).wait(1).to({scaleX:0.5892,scaleY:0.5892,y:225},0).wait(1).to({scaleX:0.6468,scaleY:0.6468,y:223.85},0).wait(1).to({scaleX:0.6899,scaleY:0.6899,y:222.5},0).wait(1).to({scaleX:0.7202,scaleY:0.7202,y:221.1},0).wait(1).to({scaleX:0.7395,scaleY:0.7395,y:219.65},0).wait(1).to({scaleX:0.7495,scaleY:0.7495,y:218.15},0).wait(1).to({scaleX:0.7519,scaleY:0.7519,y:216.65},0).wait(1).to({scaleX:0.7485,scaleY:0.7485,y:215.25},0).wait(1).to({scaleX:0.7408,scaleY:0.7408,y:213.95},0).wait(1).to({scaleX:0.7307,scaleY:0.7307,y:212.75},0).wait(1).to({scaleX:0.7198,scaleY:0.7198,y:211.8},0).wait(1).to({scaleX:0.7099,scaleY:0.7099,y:211.05},0).wait(1).to({scaleX:0.7028,scaleY:0.7028,y:210.55},0).wait(1).to({scaleX:0.7,scaleY:0.7,y:210.4},0).wait(51));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_Adjust_to_Your_Light = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Adjust_to_Your_Light
	this.instance = new lib.AdjusttoYourLight();
	this.instance.setTransform(91.2,228.4,0.18,0.18);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(128).to({scaleX:0.3126,scaleY:0.3126,y:228.2},0).wait(1).to({scaleX:0.4238,scaleY:0.4238,y:227.75},0).wait(1).to({scaleX:0.5155,scaleY:0.5155,y:227},0).wait(1).to({scaleX:0.5892,scaleY:0.5892,y:226},0).wait(1).to({scaleX:0.6468,scaleY:0.6468,y:224.85},0).wait(1).to({scaleX:0.6899,scaleY:0.6899,y:223.5},0).wait(1).to({scaleX:0.7202,scaleY:0.7202,y:222.1},0).wait(1).to({scaleX:0.7395,scaleY:0.7395,y:220.65},0).wait(1).to({scaleX:0.7495,scaleY:0.7495,y:219.15},0).wait(1).to({scaleX:0.7519,scaleY:0.7519,y:217.65},0).wait(1).to({scaleX:0.7485,scaleY:0.7485,y:216.25},0).wait(1).to({scaleX:0.7408,scaleY:0.7408,y:214.95},0).wait(1).to({scaleX:0.7307,scaleY:0.7307,y:213.75},0).wait(1).to({scaleX:0.7198,scaleY:0.7198,y:212.8},0).wait(1).to({scaleX:0.7099,scaleY:0.7099,y:212.05},0).wait(1).to({scaleX:0.7028,scaleY:0.7028,y:211.55},0).wait(1).to({scaleX:0.7,scaleY:0.7,y:211.4},0).wait(36));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_A_Healthier_You = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// A_Healthier_You
	this.instance = new lib.AHealthierYou();
	this.instance.setTransform(185.2,228.4,0.18,0.18);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(158).to({scaleX:0.3126,scaleY:0.3126,y:228.2},0).wait(1).to({scaleX:0.4238,scaleY:0.4238,y:227.75},0).wait(1).to({scaleX:0.5155,scaleY:0.5155,y:227},0).wait(1).to({scaleX:0.5892,scaleY:0.5892,y:226},0).wait(1).to({scaleX:0.6468,scaleY:0.6468,y:224.85},0).wait(1).to({scaleX:0.6899,scaleY:0.6899,y:223.5},0).wait(1).to({scaleX:0.7202,scaleY:0.7202,y:222.1},0).wait(1).to({scaleX:0.7395,scaleY:0.7395,y:220.65},0).wait(1).to({scaleX:0.7495,scaleY:0.7495,y:219.15},0).wait(1).to({scaleX:0.7519,scaleY:0.7519,y:217.65},0).wait(1).to({scaleX:0.7485,scaleY:0.7485,y:216.25},0).wait(1).to({scaleX:0.7408,scaleY:0.7408,y:214.95},0).wait(1).to({scaleX:0.7307,scaleY:0.7307,y:213.75},0).wait(1).to({scaleX:0.7198,scaleY:0.7198,y:212.8},0).wait(1).to({scaleX:0.7099,scaleY:0.7099,y:212.05},0).wait(1).to({scaleX:0.7028,scaleY:0.7028,y:211.55},0).wait(1).to({scaleX:0.7,scaleY:0.7,y:211.4},0).wait(6));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.CTA_btn_symbol = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.L4();
	this.instance.setTransform(8.1,0,1,1,1.5441);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,807.8,321.5);


(lib.___Camera___ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.visible = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// cameraBoundary
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0)").ss(2,1,1,3,true).p("EAq+AfQMhV7AAAMAAAg+fMBV7AAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-401,-151,802,302);


(lib.Scene_2_Planto_Title = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Planto_Title
	this.instance = new lib.Symbol1();
	this.instance.setTransform(86.8,143,0.92,0.92,0,0,0,400,150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.9201,scaleY:0.9201,x:118.05},0).wait(1).to({scaleX:0.9205,scaleY:0.9205,x:147.25,y:143.1},0).wait(1).to({scaleX:0.9212,scaleY:0.9212,x:174.6},0).wait(1).to({scaleX:0.922,scaleY:0.922,x:200.1,y:143.2},0).wait(1).to({scaleX:0.9231,scaleY:0.9231,x:223.8,y:143.25},0).wait(1).to({scaleX:0.9244,scaleY:0.9244,x:245.75,y:143.4},0).wait(1).to({scaleX:0.9259,scaleY:0.9259,x:266.05,y:143.55},0).wait(1).to({scaleX:0.9276,scaleY:0.9276,x:284.8,y:143.7},0).wait(1).to({scaleX:0.9294,scaleY:0.9294,x:301.95,y:143.85},0).wait(1).to({scaleX:0.9314,scaleY:0.9314,x:317.6,y:144},0).wait(1).to({scaleX:0.9336,scaleY:0.9336,x:331.85,y:144.2},0).wait(1).to({scaleX:0.9359,scaleY:0.9359,x:344.75,y:144.45},0).wait(1).to({scaleX:0.9382,scaleY:0.9382,x:356.3,y:144.65},0).wait(1).to({scaleX:0.9407,scaleY:0.9407,x:366.65,y:144.8},0).wait(1).to({scaleX:0.9433,scaleY:0.9433,x:375.8,y:145.05},0).wait(1).to({scaleX:0.946,scaleY:0.946,x:383.85,y:145.3},0).wait(1).to({scaleX:0.9487,scaleY:0.9487,x:390.8,y:145.55},0).wait(1).to({scaleX:0.9515,scaleY:0.9515,x:396.85,y:145.75},0).wait(1).to({scaleX:0.9543,scaleY:0.9543,x:401.85,y:146.05},0).wait(1).to({scaleX:0.9571,scaleY:0.9571,x:406.05,y:146.25},0).wait(1).to({scaleX:0.96,scaleY:0.96,x:409.45,y:146.5},0).wait(1).to({scaleX:0.9628,scaleY:0.9628,x:412.05,y:146.8},0).wait(1).to({scaleX:0.9657,scaleY:0.9657,x:413.95,y:147},0).wait(1).to({scaleX:0.9685,scaleY:0.9685,x:415.25,y:147.3},0).wait(1).to({scaleX:0.9713,scaleY:0.9713,x:416,y:147.5},0).wait(1).to({scaleX:0.974,scaleY:0.974,x:416.2,y:147.75},0).wait(1).to({scaleX:0.9767,scaleY:0.9767,x:415.95,y:148},0).wait(1).to({scaleX:0.9792,scaleY:0.9792,x:415.35,y:148.2},0).wait(1).to({scaleX:0.9817,scaleY:0.9817,x:414.4,y:148.4},0).wait(1).to({scaleX:0.9841,scaleY:0.9841,x:413.2,y:148.6},0).wait(1).to({scaleX:0.9864,scaleY:0.9864,x:411.75,y:148.8},0).wait(1).to({scaleX:0.9885,scaleY:0.9885,x:410.2,y:149.05},0).wait(1).to({scaleX:0.9905,scaleY:0.9905,x:408.55,y:149.2},0).wait(1).to({scaleX:0.9924,scaleY:0.9924,x:406.9,y:149.35},0).wait(1).to({scaleX:0.9941,scaleY:0.9941,x:405.25,y:149.5},0).wait(1).to({scaleX:0.9956,scaleY:0.9956,x:403.7,y:149.65},0).wait(1).to({scaleX:0.9969,scaleY:0.9969,x:402.4,y:149.75},0).wait(1).to({scaleX:0.998,scaleY:0.998,x:401.25,y:149.85},0).wait(1).to({scaleX:0.9988,scaleY:0.9988,x:400.35,y:149.9},0).wait(1).to({scaleX:0.9995,scaleY:0.9995,x:399.85,y:149.95},0).wait(1).to({scaleX:0.9999,scaleY:0.9999,x:399.75,y:150.05},0).wait(139));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_planto = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// planto
	this.instance = new lib.Symbol2();
	this.instance.setTransform(927.35,171.5,0.88,1,0,0,0,122,129.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(62).to({y:154.5},0).wait(1).to({scaleX:0.8864,y:152.95},0).wait(1).to({scaleX:0.8927,x:925.85,y:151.5},0).wait(1).to({scaleX:0.8989,x:922.9,y:150.25},0).wait(1).to({scaleX:0.9047,x:918.65,y:149.2},0).wait(1).to({scaleX:0.9101,x:913.1,y:148.4},0).wait(1).to({scaleX:0.9149,x:906.3,y:147.9},0).wait(1).to({scaleX:0.9191,x:898.45,y:147.65},0).wait(1).to({scaleX:0.9227,x:889.5,y:147.6},0).wait(1).to({scaleX:0.9257,x:879.7,y:147.8},0).wait(1).to({scaleX:0.9281,x:869,y:148.2},0).wait(1).to({scaleX:0.9302,x:857.6,y:148.7},0).wait(1).to({scaleX:0.9318,x:845.55,y:149.2},0).wait(1).to({scaleX:0.9333,x:832.95,y:149.75},0).wait(1).to({scaleX:0.9346,x:819.95,y:150.25},0).wait(1).to({scaleX:0.9359,x:806.65,y:150.65},0).wait(1).to({scaleX:0.9373,x:793.1,y:150.9},0).wait(1).to({scaleX:0.939,x:779.45,y:151},0).wait(1).to({scaleX:0.941,x:765.85,y:150.9},0).wait(1).to({scaleX:0.9434,x:752.3,y:150.6},0).wait(1).to({scaleX:0.9463,x:738.95,y:150.15},0).wait(1).to({scaleX:0.9495,x:725.9,y:149.5},0).wait(1).to({scaleX:0.9532,x:713.15,y:148.75},0).wait(1).to({scaleX:0.9573,x:700.9,y:147.9},0).wait(1).to({scaleX:0.9618,x:689.2,y:147},0).wait(1).to({scaleX:0.9664,x:678.1,y:146.1},0).wait(1).to({scaleX:0.9713,x:667.75,y:145.25},0).wait(1).to({scaleX:0.9761,x:658.1,y:144.45},0).wait(1).to({scaleX:0.9809,x:649.35,y:143.75},0).wait(1).to({scaleX:0.9853,x:641.5,y:143.15},0).wait(1).to({scaleX:0.9894,x:634.65,y:142.7},0).wait(1).to({scaleX:0.993,x:628.85,y:142.4},0).wait(1).to({scaleX:0.996,x:624.2,y:142.25},0).wait(1).to({scaleX:0.9982,x:620.85},0).wait(1).to({scaleX:0.9995,x:618.7,y:142.3},0).wait(1).to({scaleX:1,x:618,y:142.5},0).wait(2).to({scaleX:0.9958,x:617.5,y:143.2},0).wait(1).to({scaleX:0.992,x:617,y:143.85},0).wait(1).to({scaleX:0.9886,x:616.6,y:144.4},0).wait(1).to({scaleX:0.9858,x:616.25,y:144.9},0).wait(1).to({scaleX:0.9835,x:616,y:145.3},0).wait(1).to({scaleX:0.9818,x:615.8,y:145.6},0).wait(1).to({scaleX:0.9806,x:615.65,y:145.8},0).wait(1).to({scaleX:0.9799,x:615.55,y:145.9},0).wait(1).to({scaleX:0.9797,y:145.95},0).wait(1).to({scaleX:0.98,y:145.9},0).wait(1).to({scaleX:0.9807,x:615.65,y:145.8},0).wait(1).to({scaleX:0.9818,x:615.8,y:145.6},0).wait(1).to({scaleX:0.9832,x:615.95,y:145.35},0).wait(1).to({scaleX:0.9849,x:616.15,y:145.05},0).wait(1).to({scaleX:0.9867,x:616.35,y:144.75},0).wait(1).to({scaleX:0.9886,x:616.6,y:144.45},0).wait(1).to({scaleX:0.9905,x:616.85,y:144.1},0).wait(1).to({scaleX:0.9924,x:617.1,y:143.75},0).wait(1).to({scaleX:0.9942,x:617.3,y:143.45},0).wait(1).to({scaleX:0.9959,x:617.5,y:143.2},0).wait(1).to({scaleX:0.9973,x:617.65,y:142.95},0).wait(1).to({scaleX:0.9984,x:617.8,y:142.75},0).wait(1).to({scaleX:0.9993,x:617.9,y:142.6},0).wait(1).to({scaleX:0.9998,x:618,y:142.5},0).wait(1).to({scaleX:1},0).wait(2).to({scaleX:1.0001},0).wait(1).to({scaleX:1.0002,x:618.05},0).wait(1).to({scaleX:1.0004},0).wait(1).to({scaleX:1.0005},0).wait(1).to({scaleX:1.0006},0).wait(1).to({scaleX:1.0007,x:618.1},0).wait(1).to({scaleX:1.0008},0).wait(1).to({scaleX:1.001},0).wait(1).to({scaleX:1.0011,x:618.15},0).wait(1).to({scaleX:1.0012},0).wait(1).to({scaleX:1.0013},0).wait(1).to({scaleX:1.0014},0).wait(1).to({scaleX:1.0015,x:618.2},0).wait(1).to({scaleX:1.0016},0).wait(1).to({scaleX:1.0018},0).wait(1).to({scaleX:1.0019,x:618.25},0).wait(1).to({scaleX:1.002},0).wait(1).to({scaleX:1.0021},0).wait(1).to({scaleX:1.0022},0).wait(1).to({scaleX:1.0023,x:618.3},0).wait(1).to({scaleX:1.0024},0).wait(1).to({scaleX:1.0025},0).wait(1).to({scaleX:1.0026},0).wait(1).to({scaleX:1.0027,x:618.35},0).wait(1).to({scaleX:1.0028},0).wait(1).to({scaleX:1.0029},0).wait(2).to({scaleX:1.003},0).wait(1).to({scaleX:1.0031,x:618.4},0).wait(1).to({scaleX:1.0032},0).wait(2).to({scaleX:1.0033},0).wait(1).to({scaleX:1.0034},0).wait(2).to({scaleX:1.0035,x:618.45},0).wait(1).to({scaleX:1.0036},0).wait(2).to({scaleX:1.0037},0).wait(2).to({scaleX:1.0038},0).wait(3).to({scaleX:1.0039},0).wait(2).to({x:618.5},0).wait(2).to({scaleX:1.004},0).wait(9));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


(lib.Scene_2_cta_btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// cta_btn
	this.instance = new lib.L4();
	this.instance.setTransform(1.1,6);
	this.instance._off = true;

	this.CTA_btn = new lib.CTA_btn_symbol();
	this.CTA_btn.name = "CTA_btn";
	this.CTA_btn.setTransform(396.9,166.7,1,1,0,0,0,403.9,160.7);
	new cjs.ButtonHelper(this.CTA_btn, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},37).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.CTA_btn}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).wait(112));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(37).to({_off:false},0).wait(1).to({rotation:0.522},0).wait(1).to({rotation:1.0387},0).wait(1).to({rotation:1.5441},0).wait(1).to({rotation:2.0331},0).wait(1).to({rotation:2.4995},0).wait(1).to({rotation:2.9389},0).wait(1).to({rotation:3.3451},0).wait(1).to({rotation:3.7156},0).wait(1).to({rotation:4.0443},0).wait(1).to({rotation:4.3292},0).wait(1).to({rotation:4.5677},0).wait(1).to({rotation:4.7545},0).wait(1).to({rotation:4.8906},0).wait(1).to({rotation:4.9722},0).wait(1).to({rotation:5.0002},0).wait(1).to({rotation:4.9722},0).wait(1).to({rotation:4.8906},0).wait(1).to({rotation:4.7545},0).wait(1).to({rotation:4.5677},0).wait(1).to({rotation:4.3292},0).wait(1).to({rotation:4.0443},0).wait(1).to({rotation:3.7156},0).wait(1).to({rotation:3.3451},0).wait(1).to({rotation:2.9389},0).wait(1).to({rotation:2.4995},0).wait(1).to({rotation:2.0331},0).to({_off:true},1).wait(1).to({_off:false,rotation:1.0387},0).wait(1).to({rotation:0.522},0).wait(1).to({rotation:0},0).wait(1).to({x:1},0).wait(112));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();


// stage content:
(lib.planto_g12_HTML5Canvas_Scene2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {cta_btn:0,"cta_btn":37,"cta_btn":38,"cta_btn":39,"cta_btn":40,"cta_btn":41,"cta_btn":42,"cta_btn":43,"cta_btn":44,"cta_btn":45,"cta_btn":46,"cta_btn":47,"cta_btn":48,"cta_btn":49,"cta_btn":50,"cta_btn":51,"cta_btn":52,"cta_btn":53,"cta_btn":54,"cta_btn":55,"cta_btn":56,"cta_btn":57,"cta_btn":58,"cta_btn":59,"cta_btn":60,"cta_btn":61,"cta_btn":62,"cta_btn":63,"cta_btn":64,"cta_btn":65,"cta_btn":66,"cta_btn":67,"cta_btn":68};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [64,65,68,179];
	this.___GetDepth___ = function(obj) {
		var depth = obj.depth;
		var cameraObj = this.___camera___instance;
		if(cameraObj && cameraObj.depth && obj.isAttachedToCamera)
		{
			depth += depth + cameraObj.depth;
		}
		return depth;
		}
	this.___needSorting___ = function() {
		for (var i = 0; i < this.numChildren - 1; i++)
		{
			var prevDepth = this.___GetDepth___(this.getChildAt(i));
			var nextDepth = this.___GetDepth___(this.getChildAt(i + 1));
			if (prevDepth < nextDepth)
				return true;
		}
		return false;
	}
	this.___sortFunction___ = function(obj1, obj2) {
		return (this.exportRoot.___GetDepth___(obj2) - this.exportRoot.___GetDepth___(obj1));
	}
	this.on('tick', function (event){
		var curTimeline = event.currentTarget;
		if (curTimeline.___needSorting___()){
			this.sortChildren(curTimeline.___sortFunction___);
		}
	});

	// timeline functions:
	this.frame_64 = function() {
		this.CTA_btn = this.cta_btn.CTA_btn;
	}
	this.frame_65 = function() {
		this.CTA_btn = undefined;
	}
	this.frame_68 = function() {
		this.addEventListener("click", function () {
		  var url = "https://geo-31.github.io/2D-Planto-Web-Banner-and-Website/";
		  try {
		    if (window.parent !== window && window.parent.plantoGoToOrder) {
		      window.parent.plantoGoToOrder();
		      return;
		    }
		  } catch (e) {}
		  window.open(url, "_blank");
		});
	}
	this.frame_179 = function() {
		this.___loopingOver___ = true;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(1).call(this.frame_65).wait(3).call(this.frame_68).wait(111).call(this.frame_179).wait(1));

	// Camera
	this.___camera___instance = new lib.___Camera___();
	this.___camera___instance.name = "___camera___instance";
	this.___camera___instance.setTransform(400,150);
	this.___camera___instance.depth = 0;
	this.___camera___instance.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.___camera___instance).wait(180));

	// cta_btn_obj_
	this.cta_btn = new lib.Scene_2_cta_btn();
	this.cta_btn.name = "cta_btn";
	this.cta_btn.depth = 0;
	this.cta_btn.isAttachedToCamera = 0
	this.cta_btn.isAttachedToMask = 0
	this.cta_btn.layerDepth = 0
	this.cta_btn.layerIndex = 0
	this.cta_btn.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.cta_btn).wait(180));

	// Auto_Watering_obj_
	this.Auto_Watering = new lib.Scene_2_Auto_Watering();
	this.Auto_Watering.name = "Auto_Watering";
	this.Auto_Watering.setTransform(46.2,229.2,1,1,0,0,0,46.2,229.2);
	this.Auto_Watering.depth = 0;
	this.Auto_Watering.isAttachedToCamera = 0
	this.Auto_Watering.isAttachedToMask = 0
	this.Auto_Watering.layerDepth = 0
	this.Auto_Watering.layerIndex = 1
	this.Auto_Watering.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Auto_Watering).wait(180));

	// Adjust_to_Your_Light_obj_
	this.Adjust_to_Your_Light = new lib.Scene_2_Adjust_to_Your_Light();
	this.Adjust_to_Your_Light.name = "Adjust_to_Your_Light";
	this.Adjust_to_Your_Light.setTransform(94.7,230.2,1,1,0,0,0,94.7,230.2);
	this.Adjust_to_Your_Light.depth = 0;
	this.Adjust_to_Your_Light.isAttachedToCamera = 0
	this.Adjust_to_Your_Light.isAttachedToMask = 0
	this.Adjust_to_Your_Light.layerDepth = 0
	this.Adjust_to_Your_Light.layerIndex = 2
	this.Adjust_to_Your_Light.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Adjust_to_Your_Light).wait(180));

	// Mood_Boosting_obj_
	this.Mood_Boosting = new lib.Scene_2_Mood_Boosting();
	this.Mood_Boosting.name = "Mood_Boosting";
	this.Mood_Boosting.setTransform(145.2,230.2,1,1,0,0,0,145.2,230.2);
	this.Mood_Boosting.depth = 0;
	this.Mood_Boosting.isAttachedToCamera = 0
	this.Mood_Boosting.isAttachedToMask = 0
	this.Mood_Boosting.layerDepth = 0
	this.Mood_Boosting.layerIndex = 3
	this.Mood_Boosting.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Mood_Boosting).wait(180));

	// A_Healthier_You_obj_
	this.A_Healthier_You = new lib.Scene_2_A_Healthier_You();
	this.A_Healthier_You.name = "A_Healthier_You";
	this.A_Healthier_You.setTransform(189.1,230,1,1,0,0,0,189.1,230);
	this.A_Healthier_You.depth = 0;
	this.A_Healthier_You.isAttachedToCamera = 0
	this.A_Healthier_You.isAttachedToMask = 0
	this.A_Healthier_You.layerDepth = 0
	this.A_Healthier_You.layerIndex = 4
	this.A_Healthier_You.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.A_Healthier_You).wait(180));

	// circle2_obj_
	this.circle2 = new lib.Scene_2_circle2();
	this.circle2.name = "circle2";
	this.circle2.setTransform(104,189,1,1,0,0,0,104,189);
	this.circle2.depth = 0;
	this.circle2.isAttachedToCamera = 0
	this.circle2.isAttachedToMask = 0
	this.circle2.layerDepth = 0
	this.circle2.layerIndex = 5
	this.circle2.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.circle2).wait(180));

	// circle4_obj_
	this.circle4 = new lib.Scene_2_circle4();
	this.circle4.name = "circle4";
	this.circle4.setTransform(198.5,188,1,1,0,0,0,198.5,188);
	this.circle4.depth = 0;
	this.circle4.isAttachedToCamera = 0
	this.circle4.isAttachedToMask = 0
	this.circle4.layerDepth = 0
	this.circle4.layerIndex = 6
	this.circle4.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.circle4).wait(180));

	// circle3_obj_
	this.circle3 = new lib.Scene_2_circle3();
	this.circle3.name = "circle3";
	this.circle3.setTransform(151,188,1,1,0,0,0,151,188);
	this.circle3.depth = 0;
	this.circle3.isAttachedToCamera = 0
	this.circle3.isAttachedToMask = 0
	this.circle3.layerDepth = 0
	this.circle3.layerIndex = 7
	this.circle3.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.circle3).wait(180));

	// circle1_obj_
	this.circle1 = new lib.Scene_2_circle1();
	this.circle1.name = "circle1";
	this.circle1.setTransform(56.5,188.5,1,1,0,0,0,56.5,188.5);
	this.circle1.depth = 0;
	this.circle1.isAttachedToCamera = 0
	this.circle1.isAttachedToMask = 0
	this.circle1.layerDepth = 0
	this.circle1.layerIndex = 8
	this.circle1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.circle1).wait(180));

	// planto_obj_
	this.planto = new lib.Scene_2_planto();
	this.planto.name = "planto";
	this.planto.setTransform(927.4,171.5,1,1,0,0,0,927.4,171.5);
	this.planto.depth = 0;
	this.planto.isAttachedToCamera = 0
	this.planto.isAttachedToMask = 0
	this.planto.layerDepth = 0
	this.planto.layerIndex = 9
	this.planto.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.planto).wait(180));

	// Shadow_obj_
	this.Shadow = new lib.Scene_2_Shadow();
	this.Shadow.name = "Shadow";
	this.Shadow.setTransform(621,264,1,1,0,0,0,621,264);
	this.Shadow.depth = 0;
	this.Shadow.isAttachedToCamera = 0
	this.Shadow.isAttachedToMask = 0
	this.Shadow.layerDepth = 0
	this.Shadow.layerIndex = 10
	this.Shadow.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Shadow).wait(180));

	// L2_obj_
	this.L2 = new lib.Scene_2_L2();
	this.L2.name = "L2";
	this.L2.setTransform(400,150,1,1,0,0,0,400,150);
	this.L2.depth = 0;
	this.L2.isAttachedToCamera = 0
	this.L2.isAttachedToMask = 0
	this.L2.layerDepth = 0
	this.L2.layerIndex = 11
	this.L2.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.L2).wait(180));

	// Planto_Title_obj_
	this.Planto_Title = new lib.Scene_2_Planto_Title();
	this.Planto_Title.name = "Planto_Title";
	this.Planto_Title.setTransform(86.8,143,1,1,0,0,0,86.8,143);
	this.Planto_Title.depth = 0;
	this.Planto_Title.isAttachedToCamera = 0
	this.Planto_Title.isAttachedToMask = 0
	this.Planto_Title.layerDepth = 0
	this.Planto_Title.layerIndex = 12
	this.Planto_Title.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Planto_Title).wait(180));

	// Background_na_malupit_obj_
	this.Background_na_malupit = new lib.Scene_2_Background_na_malupit();
	this.Background_na_malupit.name = "Background_na_malupit";
	this.Background_na_malupit.setTransform(400,150,1,1,0,0,0,400,150);
	this.Background_na_malupit.depth = 0;
	this.Background_na_malupit.isAttachedToCamera = 0
	this.Background_na_malupit.isAttachedToMask = 0
	this.Background_na_malupit.layerDepth = 0
	this.Background_na_malupit.layerIndex = 13
	this.Background_na_malupit.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Background_na_malupit).wait(180));

	// Rectangle_1_obj_
	this.Rectangle_1 = new lib.Scene_2_Rectangle_1();
	this.Rectangle_1.name = "Rectangle_1";
	this.Rectangle_1.setTransform(400,150,1,1,0,0,0,400,150);
	this.Rectangle_1.depth = 0;
	this.Rectangle_1.isAttachedToCamera = 0
	this.Rectangle_1.isAttachedToMask = 0
	this.Rectangle_1.layerDepth = 0
	this.Rectangle_1.layerIndex = 14
	this.Rectangle_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Rectangle_1).wait(180));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(118.8,94.2,916.7,280.40000000000003);
// library properties:
lib.properties = {
	id: '4A82CFC63BA0724A894B672ABA724148',
	width: 800,
	height: 300,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/planto_g12_atlas_1.png", id:"planto_g12_atlas_1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['4A82CFC63BA0724A894B672ABA724148'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}

p._getProjectionMatrix = function(container, totalDepth) {	var focalLength = 528.25;
	var projectionCenter = { x : lib.properties.width/2, y : lib.properties.height/2 };
	var scale = (totalDepth + focalLength)/focalLength;
	var scaleMat = new createjs.Matrix2D;
	scaleMat.a = 1/scale;
	scaleMat.d = 1/scale;
	var projMat = new createjs.Matrix2D;
	projMat.tx = -projectionCenter.x;
	projMat.ty = -projectionCenter.y;
	projMat = projMat.prependMatrix(scaleMat);
	projMat.tx += projectionCenter.x;
	projMat.ty += projectionCenter.y;
	return projMat;
}
p._handleTick = function(event) {
	var cameraInstance = exportRoot.___camera___instance;
	if(cameraInstance !== undefined && cameraInstance.pinToObject !== undefined)
	{
		cameraInstance.x = cameraInstance.pinToObject.x + cameraInstance.pinToObject.pinOffsetX;
		cameraInstance.y = cameraInstance.pinToObject.y + cameraInstance.pinToObject.pinOffsetY;
		if(cameraInstance.pinToObject.parent !== undefined && cameraInstance.pinToObject.parent.depth !== undefined)
		cameraInstance.depth = cameraInstance.pinToObject.parent.depth + cameraInstance.pinToObject.pinOffsetZ;
	}
	stage._applyLayerZDepth(exportRoot);
}
p._applyLayerZDepth = function(parent)
{
	var cameraInstance = parent.___camera___instance;
	var focalLength = 528.25;
	var projectionCenter = { 'x' : 0, 'y' : 0};
	if(parent === exportRoot)
	{
		var stageCenter = { 'x' : lib.properties.width/2, 'y' : lib.properties.height/2 };
		projectionCenter.x = stageCenter.x;
		projectionCenter.y = stageCenter.y;
	}
	for(child in parent.children)
	{
		var layerObj = parent.children[child];
		if(layerObj == cameraInstance)
			continue;
		stage._applyLayerZDepth(layerObj, cameraInstance);
		if(layerObj.layerDepth === undefined)
			continue;
		if(layerObj.currentFrame != layerObj.parent.currentFrame)
		{
			layerObj.gotoAndPlay(layerObj.parent.currentFrame);
		}
		var matToApply = new createjs.Matrix2D;
		var cameraMat = new createjs.Matrix2D;
		var totalDepth = layerObj.layerDepth ? layerObj.layerDepth : 0;
		var cameraDepth = 0;
		if(cameraInstance && !layerObj.isAttachedToCamera)
		{
			var mat = cameraInstance.getMatrix();
			mat.tx -= projectionCenter.x;
			mat.ty -= projectionCenter.y;
			cameraMat = mat.invert();
			cameraMat.prependTransform(projectionCenter.x, projectionCenter.y, 1, 1, 0, 0, 0, 0, 0);
			cameraMat.appendTransform(-projectionCenter.x, -projectionCenter.y, 1, 1, 0, 0, 0, 0, 0);
			if(cameraInstance.depth)
				cameraDepth = cameraInstance.depth;
		}
		if(layerObj.depth)
		{
			totalDepth = layerObj.depth;
		}
		//Offset by camera depth
		totalDepth -= cameraDepth;
		if(totalDepth < -focalLength)
		{
			matToApply.a = 0;
			matToApply.d = 0;
		}
		else
		{
			if(layerObj.layerDepth)
			{
				var sizeLockedMat = stage._getProjectionMatrix(parent, layerObj.layerDepth);
				if(sizeLockedMat)
				{
					sizeLockedMat.invert();
					matToApply.prependMatrix(sizeLockedMat);
				}
			}
			matToApply.prependMatrix(cameraMat);
			var projMat = stage._getProjectionMatrix(parent, totalDepth);
			if(projMat)
			{
				matToApply.prependMatrix(projMat);
			}
		}
		layerObj.transformMatrix = matToApply;
	}
}
an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}

// Virtual camera API : 

an.VirtualCamera = new function() {
var _camera = new Object();
function VC(timeline) {
	this.timeline = timeline;
	this.camera = timeline.___camera___instance;
	this.centerX = lib.properties.width / 2;
	this.centerY = lib.properties.height / 2;
	this.camAxisX = this.camera.x;
	this.camAxisY = this.camera.y;
	if(timeline.___camera___instance == null || timeline.___camera___instance == undefined ) {
		timeline.___camera___instance = new cjs.MovieClip();
		timeline.___camera___instance.visible = false;
		timeline.___camera___instance.parent = timeline;
		timeline.___camera___instance.setTransform(this.centerX, this.centerY);
	}
	this.camera = timeline.___camera___instance;
}

VC.prototype.moveBy = function(x, y, z) {
z = typeof z !== 'undefined' ? z : 0;
	var position = this.___getCamPosition___();
	var rotAngle = this.getRotation()*Math.PI/180;
	var sinTheta = Math.sin(rotAngle);
	var cosTheta = Math.cos(rotAngle);
	var offX= x*cosTheta + y*sinTheta;
	var offY = y*cosTheta - x*sinTheta;
	this.camAxisX = this.camAxisX - x;
	this.camAxisY = this.camAxisY - y;
	var posX = position.x + offX;
	var posY = position.y + offY;
	this.camera.x = this.centerX - posX;
	this.camera.y = this.centerY - posY;
	this.camera.depth += z;
};

VC.prototype.setPosition = function(x, y, z) {
	z = typeof z !== 'undefined' ? z : 0;

	const MAX_X = 10000;
	const MIN_X = -10000;
	const MAX_Y = 10000;
	const MIN_Y = -10000;
	const MAX_Z = 10000;
	const MIN_Z = -5000;

	if(x > MAX_X)
	  x = MAX_X;
	else if(x < MIN_X)
	  x = MIN_X;
	if(y > MAX_Y)
	  y = MAX_Y;
	else if(y < MIN_Y)
	  y = MIN_Y;
	if(z > MAX_Z)
	  z = MAX_Z;
	else if(z < MIN_Z)
	  z = MIN_Z;

	var rotAngle = this.getRotation()*Math.PI/180;
	var sinTheta = Math.sin(rotAngle);
	var cosTheta = Math.cos(rotAngle);
	var offX= x*cosTheta + y*sinTheta;
	var offY = y*cosTheta - x*sinTheta;
	
	this.camAxisX = this.centerX - x;
	this.camAxisY = this.centerY - y;
	this.camera.x = this.centerX - offX;
	this.camera.y = this.centerY - offY;
	this.camera.depth = z;
};

VC.prototype.getPosition = function() {
	var loc = new Object();
	loc['x'] = this.centerX - this.camAxisX;
	loc['y'] = this.centerY - this.camAxisY;
	loc['z'] = this.camera.depth;
	return loc;
};

VC.prototype.resetPosition = function() {
	this.setPosition(0, 0);
};

VC.prototype.zoomBy = function(zoom) {
	this.setZoom( (this.getZoom() * zoom) / 100);
};

VC.prototype.setZoom = function(zoom) {
	const MAX_zoom = 10000;
	const MIN_zoom = 1;
	if(zoom > MAX_zoom)
	zoom = MAX_zoom;
	else if(zoom < MIN_zoom)
	zoom = MIN_zoom;
	this.camera.scaleX = 100 / zoom;
	this.camera.scaleY = 100 / zoom;
};

VC.prototype.getZoom = function() {
	return 100 / this.camera.scaleX;
};

VC.prototype.resetZoom = function() {
	this.setZoom(100);
};

VC.prototype.rotateBy = function(angle) {
	this.setRotation( this.getRotation() + angle );
};

VC.prototype.setRotation = function(angle) {
	const MAX_angle = 180;
	const MIN_angle = -179;
	if(angle > MAX_angle)
		angle = MAX_angle;
	else if(angle < MIN_angle)
		angle = MIN_angle;
	this.camera.rotation = -angle;
};

VC.prototype.getRotation = function() {
	return -this.camera.rotation;
};

VC.prototype.resetRotation = function() {
	this.setRotation(0);
};

VC.prototype.reset = function() {
	this.resetPosition();
	this.resetZoom();
	this.resetRotation();
	this.unpinCamera();
};
VC.prototype.setZDepth = function(zDepth) {
	const MAX_zDepth = 10000;
	const MIN_zDepth = -5000;
	if(zDepth > MAX_zDepth)
		zDepth = MAX_zDepth;
	else if(zDepth < MIN_zDepth)
		zDepth = MIN_zDepth;
	this.camera.depth = zDepth;
}
VC.prototype.getZDepth = function() {
	return this.camera.depth;
}
VC.prototype.resetZDepth = function() {
	this.camera.depth = 0;
}

VC.prototype.pinCameraToObject = function(obj, offsetX, offsetY, offsetZ) {

	offsetX = typeof offsetX !== 'undefined' ? offsetX : 0;

	offsetY = typeof offsetY !== 'undefined' ? offsetY : 0;

	offsetZ = typeof offsetZ !== 'undefined' ? offsetZ : 0;
	if(obj === undefined)
		return;
	this.camera.pinToObject = obj;
	this.camera.pinToObject.pinOffsetX = offsetX;
	this.camera.pinToObject.pinOffsetY = offsetY;
	this.camera.pinToObject.pinOffsetZ = offsetZ;
};

VC.prototype.setPinOffset = function(offsetX, offsetY, offsetZ) {
	if(this.camera.pinToObject != undefined) {
	this.camera.pinToObject.pinOffsetX = offsetX;
	this.camera.pinToObject.pinOffsetY = offsetY;
	this.camera.pinToObject.pinOffsetZ = offsetZ;
	}
};

VC.prototype.unpinCamera = function() {
	this.camera.pinToObject = undefined;
};
VC.prototype.___getCamPosition___ = function() {
	var loc = new Object();
	loc['x'] = this.centerX - this.camera.x;
	loc['y'] = this.centerY - this.camera.y;
	loc['z'] = this.depth;
	return loc;
};

this.getCamera = function(timeline) {
	timeline = typeof timeline !== 'undefined' ? timeline : null;
	if(timeline === null) timeline = exportRoot;
	if(_camera[timeline] == undefined)
	_camera[timeline] = new VC(timeline);
	return _camera[timeline];
}

this.getCameraAsMovieClip = function(timeline) {
	timeline = typeof timeline !== 'undefined' ? timeline : null;
	if(timeline === null) timeline = exportRoot;
	return this.getCamera(timeline).camera;
}
}


// Layer depth API : 

an.Layer = new function() {
	this.getLayerZDepth = function(timeline, layerName)
	{
		if(layerName === "Camera")
		layerName = "___camera___instance";
		var script = "if(timeline." + layerName + ") timeline." + layerName + ".depth; else 0;";
		return eval(script);
	}
	this.setLayerZDepth = function(timeline, layerName, zDepth)
	{
		const MAX_zDepth = 10000;
		const MIN_zDepth = -5000;
		if(zDepth > MAX_zDepth)
			zDepth = MAX_zDepth;
		else if(zDepth < MIN_zDepth)
			zDepth = MIN_zDepth;
		if(layerName === "Camera")
		layerName = "___camera___instance";
		var script = "if(timeline." + layerName + ") timeline." + layerName + ".depth = " + zDepth + ";";
		eval(script);
	}
	this.removeLayer = function(timeline, layerName)
	{
		if(layerName === "Camera")
		layerName = "___camera___instance";
		var script = "if(timeline." + layerName + ") timeline.removeChild(timeline." + layerName + ");";
		eval(script);
	}
	this.addNewLayer = function(timeline, layerName, zDepth)
	{
		if(layerName === "Camera")
		layerName = "___camera___instance";
		zDepth = typeof zDepth !== 'undefined' ? zDepth : 0;
		var layer = new createjs.MovieClip();
		layer.name = layerName;
		layer.depth = zDepth;
		layer.layerIndex = 0;
		timeline.addChild(layer);
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;