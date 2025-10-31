(function(cjs, an) {

    var p; // shortcut to reference prototypes
    var lib = {};
    var ss = {};
    var img = {};
    lib.ssMetadata = [];


    // symbols:



    (lib.arm_1 = function() {
        this.initialize(img.arm_1);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 94, 163);


    (lib.arm_2 = function() {
        this.initialize(img.arm_2);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 81, 204);


    (lib.bg_img_1 = function() {
        this.initialize(img.bg_img_1);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 255, 90);


    (lib.bimg_18 = function() {
        this.initialize(img.bimg_18);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 89, 127);


    (lib.bimg_28 = function() {
        this.initialize(img.bimg_28);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 88, 125);


    (lib.bimg_36 = function() {
        this.initialize(img.bimg_36);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 87, 125);


    (lib.bimg_44 = function() {
        this.initialize(img.bimg_44);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 88, 126);


    (lib.bimg_53 = function() {
        this.initialize(img.bimg_53);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 89, 125);


    (lib.bimg_60 = function() {
        this.initialize(img.bimg_60);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 85, 123);


    (lib.Bitmap1 = function() {
        this.initialize(img.Bitmap1);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 1489, 665);


    (lib.Bitmap3 = function() {
        this.initialize(img.Bitmap3);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 1489, 2301);


    (lib.light_1 = function() {
        this.initialize(img.light_1);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 141, 53);


    (lib.light_2 = function() {
        this.initialize(img.light_2);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 139, 53);


    (lib.light_3 = function() {
        this.initialize(img.light_3);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 134, 39);


    (lib.light_4 = function() {
        this.initialize(img.light_4);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 134, 45);


    (lib.light_5 = function() {
        this.initialize(img.light_5);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 144, 58);


    (lib.rob_1 = function() {
        this.initialize(img.rob_1);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 164, 308);


    (lib.robo_1 = function() {
        this.initialize(img.robo_1);
    }).prototype = p = new cjs.Bitmap();
    p.nominalBounds = new cjs.Rectangle(0, 0, 244, 329); // helper functions:

    function mc_symbol_clone() {
        var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop));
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


    (lib.verbs_mccopy2 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 2
        this.shape = new cjs.Shape();
        this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A11BxIAAjgMArrAAAIAADgg");
        this.shape.setTransform(68.65, 0.8);

        this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

        // Layer 1
        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#EFEF03").s().p("AiNAGQAOg3AzgbIAOgGIAOgFIARgDIgKAhIgvAoIDnAOIgBAUIjTgDQAtAMAeAhIAHAIIAHAIIgJAQg");
        this.shape_1.setTransform(-58.3, -0.15);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#EFEF03").s().p("AgOBCIAAiEIAdAAIAACEg");
        this.shape_2.setTransform(189.7, -0.15);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#EFEF03").s().p("AAQAsQgGgGAAgJQgEAIgGAGQgHAGgNgBQgOABgHgHQgIgGAAgMQAAgNAKgGQALgFARAAIAKAAIAIABIAAgKQABgJgEgFQgDgGgHABQgGgBgDADQgEADAAAFIABAHIgaAIIgCgIIgBgIQAAgNALgIQALgIAVABQAVAAAKAKQALALgBATIAAAeQAAAEACACQACADAFAAIACgBIACgBIAAANQgDADgEABQgEABgFAAQgMAAgGgEgAgKAMQgGADgCACQgCADAAAEQAAAEADACQACACAFAAQAJAAAEgGQAEgGAAgJIAAgBIgRACg");
        this.shape_3.setTransform(181.525, 1.85);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#EFEF03").s().p("AgOBCIAAhbIAdAAIAABbgAgOgmIAAgcIAdAAIAAAcg");
        this.shape_4.setTransform(172.75, -0.15);

        this.shape_5 = new cjs.Shape();
        this.shape_5.graphics.f("#EFEF03").s().p("AgkAvIAAhbIATAAIAIAnQAAgMADgJQADgKAFgGQAFgEAJAAQAKAAAGAFQAFAHAAAJIgBAMIgGANIgSAAIADgGIABgHQAAgEgCgCQgCgDgDAAQgGAAgDAGQgDAIgCAJQgBALgBAOIAAAVg");
        this.shape_5.setTransform(166, 1.75);

        this.shape_6 = new cjs.Shape();
        this.shape_6.graphics.f("#EFEF03").s().p("AgYArQgMgHgGgKQgHgLAAgPQAAgOAHgLQAGgLAMgGQALgFANAAQAOAAAMAFQALAGAGALQAHALAAAOQAAAPgHALQgGAKgLAHQgMAFgOAAQgNAAgLgFgAgNgUQgGAIAAAMQAAANAGAHQAFAJAIgBQAJABAGgJQAFgHAAgNQAAgMgFgIQgGgHgJAAQgIAAgFAHg");
        this.shape_6.setTransform(155.375, 1.85);

        this.shape_7 = new cjs.Shape();
        this.shape_7.graphics.f("#EFEF03").s().p("AgLA2QgHgIAAgOIAAgxIgPAAIAAgPIAPAAIAAgaIAdgDIAAAdIAWAAIAAAPIgWAAIAAAyQAAAEACAEQABADAGAAIAHAAIAHgBIAAAOQgFADgGABQgGABgHAAQgOAAgHgIg");
        this.shape_7.setTransform(145.95, 0.475);

        this.shape_8 = new cjs.Shape();
        this.shape_8.graphics.f("#EFEF03").s().p("AgnAkQgHgKAAgTIAAg1IAeAAIAAA1QAAAHADAEQADAFAGAAQAHAAAFgGQAEgHACgKQADgJAAgLIAAgaIAeAAIAABbIgUAAIgHgjQgDASgJAJQgIAKgOAAQgQAAgJgLg");
        this.shape_8.setTransform(136.45, 1.95);

        this.shape_9 = new cjs.Shape();
        this.shape_9.graphics.f("#EFEF03").s().p("AgPBCIAAhtIgsAAIAAgXIB3AAIAAAXIgsAAIAABtg");
        this.shape_9.setTransform(124.25, -0.15);

        this.shape_10 = new cjs.Shape();
        this.shape_10.graphics.f("#EFEF03").s().p("AARBCIAAg2QAAgHgDgFQgDgEgHAAQgGABgFAFQgFAGgCAKQgCALAAALIAAAaIgeAAIAAiEIAeAAIAABHQADgPAIgIQAIgJAMAAQAQAAAIAKQAIALAAASIAAA2g");
        this.shape_10.setTransform(107.75, -0.15);

        this.shape_11 = new cjs.Shape();
        this.shape_11.graphics.f("#EFEF03").s().p("AgWArQgLgHgFgKQgGgLAAgPQAAgOAGgLQAGgLAKgGQALgFAPAAQATAAAJAJQAKAIACAQIgXAFQAAgIgEgFQgDgFgJAAQgIAAgGAHQgFAIAAAMQAAAMAFAIQAGAIAJAAQAIAAAEgFQAEgFAAgIIAXAGQgCAQgKAJQgKAHgRAAQgRAAgLgFg");
        this.shape_11.setTransform(96.7, 1.85);

        this.shape_12 = new cjs.Shape();
        this.shape_12.graphics.f("#EFEF03").s().p("AgVAqQgMgHgFgLQgFgLAAgNQAAgMAFgMQAGgKAKgHQALgHAPABQATAAAKAKQAKALAAASIAAAHIgBAHIg3AAQABALAFAHQAFAGAJAAQAGAAAFgDQAEgEABgIIAVAFQAAALgFAFQgGAHgIACQgIADgLAAQgQAAgLgGgAgHgYQgEAFgCAKIAfAAIAAgBIAAgDQAAgIgDgEQgDgFgHABQgHgBgFAGg");
        this.shape_12.setTransform(86.425, 1.85);

        this.shape_13 = new cjs.Shape();
        this.shape_13.graphics.f("#EFEF03").s().p("AgVAqQgMgHgFgLQgFgLAAgNQAAgMAFgMQAGgKAKgHQALgHAPABQATAAAKAKQAKALAAASIAAAHIgBAHIg3AAQABALAFAHQAFAGAJAAQAGAAAFgDQAEgEABgIIAVAFQAAALgFAFQgGAHgIACQgIADgLAAQgQAAgLgGgAgHgYQgEAFgCAKIAfAAIAAgBIAAgDQAAgIgDgEQgDgFgHABQgHgBgFAGg");
        this.shape_13.setTransform(76.225, 1.85);

        this.shape_14 = new cjs.Shape();
        this.shape_14.graphics.f("#EFEF03").s().p("AgwBAIAAh9IASAAIAGAeQACgIAEgIQAEgGAHgFQAHgFAKAAQANAAAIAHQAJAFAFAMQAEALAAAOQAAAOgEAJQgFALgIAGQgJAHgMAAQgIAAgFgDQgGgDgDgFQgEgGgDgFIAAA1gAgMgkQgGAIAAAOQAAANAGAHQAFAHAHAAQAKAAAEgIQAFgHAAgMQAAgOgFgHQgEgIgKAAQgHAAgFAHg");
        this.shape_14.setTransform(65.725, 3.4);

        this.shape_15 = new cjs.Shape();
        this.shape_15.graphics.f("#EFEF03").s().p("AgfA+QgQgIgLgNIAQgTQAKAMAMAGQAMAGAOABQALgBAFgDQAGgDAAgIQAAgHgHgEQgHgFgNgCQgRgEgMgGQgMgEgGgIQgGgJAAgOQAAgKAGgJQAHgIAMgFQAMgFARAAQARAAAOAGQAPAFALAMIgOARQgKgJgKgEQgLgFgNAAQgJAAgGADQgHAEAAAHQAAAFADADQACAEAHADQAHACALADQAQAEAMAFQALAEAFAJQAGAHAAALQAAAMgGAJQgGAJgMAGQgMAEgSABQgTgBgRgGg");
        this.shape_15.setTransform(52.875, -0.15);

        this.shape_16 = new cjs.Shape();
        this.shape_16.graphics.f("#EFEF03").s().p("AgTBDIAAhNIgOAAIAAgOIAOAAIgCgIIAAgHQAAgNAIgHQAHgIAOAAQAJAAAGACQAFADAGAEIgJAOIgEgDQgCgBgDgBQgFABgDADQgCADAAAEIABAGIACAIIAUAAIAAAOIgSAAIAABNg");
        this.shape_16.setTransform(38.7, -0.25);

        this.shape_17 = new cjs.Shape();
        this.shape_17.graphics.f("#EFEF03").s().p("AgdBAQgNgGgIgKQgKgJgEgMQgFgNABgOQgBgNAFgMQAEgNAKgKQAIgJANgFQANgGAQAAQAQAAAOAGQANAFAIAJQAJAKAFANQAEAMAAANQAAAOgEANQgFAMgJAJQgIAKgNAGQgOAEgQABQgQgBgNgEgAgUgnQgIAHgEAKQgFALAAALQAAAMAFALQAEAKAIAGQAJAHALAAQAMAAAJgHQAIgGAEgKQAFgLAAgMQAAgLgFgLQgEgKgIgHQgJgGgMAAQgLAAgJAGg");
        this.shape_17.setTransform(27.45, -0.15);

        this.shape_18 = new cjs.Shape();
        this.shape_18.graphics.f("#EFEF03").s().p("AgXArQgLgHgHgIIAOgOQAGAIAIAFQAIADAHAAQAGAAACgCQACgCABgDQgBgEgDgCQgEgDgHgDQgNgEgHgFQgIgEgDgFQgDgGAAgIQABgJAEgGQAFgGAIgDQAJgCAKAAQAMAAALADQAKAFAIAHIgLAPQgFgGgJgDQgHgEgIAAQgDAAgDACQgCABAAAEQAAADACACQACADADABIALAFQAKADAGAEQAGADAFAGQADAFAAAHQAAAOgLAIQgKAHgSAAQgPAAgLgFg");
        this.shape_18.setTransform(10.7, 1.85);

        this.shape_19 = new cjs.Shape();
        this.shape_19.graphics.f("#EFEF03").s().p("AgLA2QgHgIAAgOIAAgxIgOAAIAAgPIAOAAIAAgaIAdgDIAAAdIAWAAIAAAPIgWAAIAAAyQAAAEACAEQABADAHAAIAGAAIAGgBIAAAOQgEADgGABQgGABgGAAQgQAAgGgIg");
        this.shape_19.setTransform(2.15, 0.475);

        this.shape_20 = new cjs.Shape();
        this.shape_20.graphics.f("#EFEF03").s().p("AglAvIAAhbIAUAAIAIAnQAAgMAEgJQADgKAEgGQAGgEAHAAQALAAAGAFQAFAHABAJIgCAMIgGANIgSAAIACgGIABgHQAAgEgBgCQgBgDgEAAQgGAAgDAGQgDAIgCAJQgCALABAOIAAAVg");
        this.shape_20.setTransform(-5.3, 1.75);

        this.shape_21 = new cjs.Shape();
        this.shape_21.graphics.f("#EFEF03").s().p("AAQAsQgGgGAAgJQgEAIgGAGQgHAGgNgBQgOABgHgHQgIgGAAgMQAAgNAKgGQALgFARAAIAKAAIAIABIAAgKQABgJgEgFQgDgGgHABQgGgBgDADQgEADAAAFIABAHIgaAIIgCgIIgBgIQAAgNALgIQALgIAVABQAVAAAKAKQALALgBATIAAAeQAAAEACACQACADAFAAIACgBIACgBIAAANQgDADgEABQgEABgFAAQgMAAgGgEgAgKAMQgGADgCACQgCADAAAEQAAAEADACQACACAFAAQAJAAAEgGQAEgGAAgJIAAgBIgRACg");
        this.shape_21.setTransform(-15.725, 1.85);

        this.shape_22 = new cjs.Shape();
        this.shape_22.graphics.f("#EFEF03").s().p("Ag5BCIAAiEIA/AAQARAAAMAGQALAFAGAKQAGAIAAANQAAAMgGAJQgFAJgMAFQgLAGgRAAIghAAIAAAxgAgagDIAcAAQANAAAGgFQAGgGAAgJQAAgIgGgFQgHgGgMAAIgcAAg");
        this.shape_22.setTransform(-27.7, -0.15);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_22
            }, {
                t: this.shape_21
            }, {
                t: this.shape_20
            }, {
                t: this.shape_19
            }, {
                t: this.shape_18
            }, {
                t: this.shape_17
            }, {
                t: this.shape_16
            }, {
                t: this.shape_15
            }, {
                t: this.shape_14
            }, {
                t: this.shape_13
            }, {
                t: this.shape_12
            }, {
                t: this.shape_11
            }, {
                t: this.shape_10
            }, {
                t: this.shape_9
            }, {
                t: this.shape_8
            }, {
                t: this.shape_7
            }, {
                t: this.shape_6
            }, {
                t: this.shape_5
            }, {
                t: this.shape_4
            }, {
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.verbs_mccopy2, new cjs.Rectangle(-72.5, -13.5, 280.9, 27), null);


    (lib.verbs_mccopy = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 2
        this.shape = new cjs.Shape();
        this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AzOBxIAAjgMAmdAAAIAADgg");
        this.shape.setTransform(50.725, 0.8);

        this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

        // Layer 1
        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#EFEF03").s().p("AiNAGQAOg3AzgbIAOgGIAOgFIARgDIgKAhIgvAoIDnAOIgBAUIjTgDQAtAMAeAhIAHAIIAHAIIgJAQg");
        this.shape_1.setTransform(-58.3, -0.15);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#EFEF03").s().p("AgVAqQgMgHgFgLQgFgLAAgNQAAgMAFgMQAGgKAKgHQALgHAPABQATAAAKAKQAKALAAASIAAAHIgBAHIg3AAQABALAFAHQAFAGAJAAQAGAAAFgDQAEgEABgIIAVAFQAAALgFAFQgGAHgIACQgIADgLAAQgQAAgLgGgAgHgYQgEAFgCAKIAfAAIAAgBIAAgDQAAgIgDgEQgDgFgHABQgHgBgFAGg");
        this.shape_2.setTransform(162.325, 1.85);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#EFEF03").s().p("AAxAvIAAg1QAAgHgDgFQgDgFgHAAQgGAAgEAFQgEADgCAHQgDAHgBAHIgBAPIAAAaIgdAAIAAg1QAAgHgDgFQgDgFgHAAQgHABgFAGQgFAGgCAKQgCAJAAAMIAAAaIgeAAIAAhbIAVAAIAGAjQADgRAJgKQAJgKAOAAQAPAAAHAJQAIAIABASQADgSAIgIQAIgJANAAQAQAAAIAKQAIALAAATIAAA1g");
        this.shape_3.setTransform(148.225, 1.75);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#EFEF03").s().p("AAQAsQgGgGAAgJQgEAIgGAGQgHAGgNgBQgOABgHgHQgIgGAAgMQAAgNAKgGQALgFARAAIAKAAIAIABIAAgKQABgJgEgFQgDgGgHABQgGgBgDADQgEADAAAFIABAHIgaAIIgCgIIgBgIQAAgNALgIQALgIAVABQAVAAAKAKQALALgBATIAAAeQAAAEACACQACADAFAAIACgBIACgBIAAANQgDADgEABQgEABgFAAQgMAAgGgEgAgKAMQgGADgCACQgCADAAAEQAAAEADACQACACAFAAQAJAAAEgGQAEgGAAgJIAAgBIgRACg");
        this.shape_4.setTransform(133.675, 1.85);

        this.shape_5 = new cjs.Shape();
        this.shape_5.graphics.f("#EFEF03").s().p("AgbA/QgMgGgIgJQgJgKgFgMQgDgNAAgNQAAgUAIgPQAIgQAQgIQAPgJAWAAQAYAAAOAKQAPALAEATIgaAKQgBgHgFgHQgDgFgHgEQgGgEgJAAQgMAAgIAGQgIAHgEAKQgFALAAALQAAAOAFAJQAEALAIAGQAJAFALABQAJgBAHgDQAHgEAFgHQADgHAAgIIgWAAIAAgTIAzAAIAABFIgSAAIgDgaQgCAIgGAHQgFAGgJAEQgJAEgMAAQgQAAgMgGg");
        this.shape_5.setTransform(119.75, -0.15);

        this.shape_6 = new cjs.Shape();
        this.shape_6.graphics.f("#EFEF03").s().p("AARBCIAAg2QAAgHgDgFQgDgEgGAAQgIABgEAFQgFAGgCAKQgCALAAALIAAAaIgeAAIAAiEIAeAAIAABHQADgPAJgIQAGgJANAAQARAAAHAKQAIALAAASIAAA2g");
        this.shape_6.setTransform(102.3, -0.15);

        this.shape_7 = new cjs.Shape();
        this.shape_7.graphics.f("#EFEF03").s().p("AgWArQgLgHgGgKQgFgLAAgPQAAgOAGgLQAFgLAMgGQALgFAPAAQASAAAJAJQAKAIACAQIgXAFQAAgIgEgFQgDgFgJAAQgIAAgGAHQgFAIAAAMQAAAMAFAIQAFAIAJAAQAJAAAEgFQAEgFABgIIAWAGQgCAQgKAJQgKAHgSAAQgPAAgMgFg");
        this.shape_7.setTransform(91.25, 1.85);

        this.shape_8 = new cjs.Shape();
        this.shape_8.graphics.f("#EFEF03").s().p("AgVAqQgMgHgFgLQgFgLAAgNQAAgMAFgMQAGgKAKgHQALgHAPABQATAAAKAKQAKALAAASIAAAHIgBAHIg3AAQABALAFAHQAFAGAJAAQAGAAAFgDQAEgEABgIIAVAFQAAALgFAFQgGAHgIACQgIADgLAAQgQAAgLgGgAgHgYQgEAFgCAKIAfAAIAAgBIAAgDQAAgIgDgEQgDgFgHABQgHgBgFAGg");
        this.shape_8.setTransform(80.975, 1.85);

        this.shape_9 = new cjs.Shape();
        this.shape_9.graphics.f("#EFEF03").s().p("AgVAqQgMgHgFgLQgFgLAAgNQAAgMAFgMQAGgKAKgHQALgHAPABQATAAAKAKQAKALAAASIAAAHIgBAHIg3AAQABALAFAHQAFAGAJAAQAGAAAFgDQAEgEABgIIAVAFQAAALgFAFQgGAHgIACQgIADgLAAQgQAAgLgGgAgHgYQgEAFgCAKIAfAAIAAgBIAAgDQAAgIgDgEQgDgFgHABQgHgBgFAGg");
        this.shape_9.setTransform(70.775, 1.85);

        this.shape_10 = new cjs.Shape();
        this.shape_10.graphics.f("#EFEF03").s().p("AgwBAIAAh9IASAAIAGAeQACgIAEgIQAEgGAHgFQAHgFAKAAQANAAAIAHQAJAFAFAMQAEALAAAOQAAAOgEAJQgFALgIAGQgJAHgMAAQgIAAgFgDQgGgDgDgFQgEgGgDgFIAAA1gAgMgkQgGAIAAAOQAAANAGAHQAFAHAHAAQAKAAAEgIQAFgHAAgMQAAgOgFgHQgEgIgKAAQgHAAgFAHg");
        this.shape_10.setTransform(60.275, 3.4);

        this.shape_11 = new cjs.Shape();
        this.shape_11.graphics.f("#EFEF03").s().p("AgfA+QgQgIgLgNIAQgTQAKAMAMAGQAMAGAOABQALgBAFgDQAGgDAAgIQAAgHgHgEQgHgFgNgCQgRgEgMgGQgMgEgGgIQgGgJAAgOQAAgKAGgJQAHgIAMgFQAMgFARAAQARAAAOAGQAPAFALAMIgOARQgKgJgKgEQgLgFgNAAQgJAAgGADQgHAEAAAHQAAAFADADQACAEAHADQAHACALADQAQAEAMAFQALAEAFAJQAGAHAAALQAAAMgGAJQgGAJgMAGQgMAEgSABQgTgBgRgGg");
        this.shape_11.setTransform(47.425, -0.15);

        this.shape_12 = new cjs.Shape();
        this.shape_12.graphics.f("#EFEF03").s().p("AgSBDIAAhNIgPAAIAAgOIAOAAIgBgIIgBgHQAAgNAHgHQAJgIAOAAQAHAAAGACQAHADAFAEIgIAOIgFgDQgCgBgDgBQgFABgCADQgCADAAAEIAAAGIACAIIAUAAIAAAOIgTAAIAABNg");
        this.shape_12.setTransform(33.25, -0.25);

        this.shape_13 = new cjs.Shape();
        this.shape_13.graphics.f("#EFEF03").s().p("AgdBAQgNgGgJgKQgIgJgFgMQgEgNgBgOQABgNAEgMQAFgNAIgKQAJgJANgFQANgGAQAAQARAAAMAGQANAFAKAJQAIAKAEANQAFAMABANQgBAOgFANQgEAMgIAJQgKAKgNAGQgMAEgRABQgQgBgNgEgAgTgnQgJAHgFAKQgEALAAALQAAAMAEALQAFAKAJAGQAIAHALAAQAMAAAIgHQAJgGAEgKQAEgLAAgMQAAgLgEgLQgEgKgJgHQgIgGgMAAQgLAAgIAGg");
        this.shape_13.setTransform(22, -0.15);

        this.shape_14 = new cjs.Shape();
        this.shape_14.graphics.f("#EFEF03").s().p("AgXArQgLgHgHgIIAOgOQAGAIAIAFQAHADAIAAQAFAAADgCQADgCgBgDQABgEgEgCQgDgDgIgDQgNgEgIgFQgHgEgDgFQgDgGAAgIQAAgJAFgGQAFgGAJgDQAIgCAKAAQAMAAAKADQALAFAIAHIgLAPQgGgGgHgDQgIgEgIAAQgEAAgCACQgCABgBAEQAAADACACQACADAEABIALAFQAJADAHAEQAHADADAGQAEAFAAAHQAAAOgLAIQgKAHgSAAQgQAAgKgFg");
        this.shape_14.setTransform(5.25, 1.85);

        this.shape_15 = new cjs.Shape();
        this.shape_15.graphics.f("#EFEF03").s().p("AgLA2QgHgIAAgOIAAgxIgPAAIAAgPIAPAAIAAgaIAdgDIAAAdIAWAAIAAAPIgWAAIAAAyQAAAEACAEQACADAFAAIAHAAIAHgBIAAAOQgFADgGABQgGABgHAAQgPAAgGgIg");
        this.shape_15.setTransform(-3.3, 0.475);

        this.shape_16 = new cjs.Shape();
        this.shape_16.graphics.f("#EFEF03").s().p("AgkAvIAAhbIATAAIAIAnQAAgMADgJQAEgKAEgGQAFgEAJAAQALAAAFAFQAGAHgBAJIgBAMIgGANIgSAAIADgGIABgHQgBgEgBgCQgCgDgEAAQgFAAgDAGQgDAIgCAJQgBALgBAOIAAAVg");
        this.shape_16.setTransform(-10.75, 1.75);

        this.shape_17 = new cjs.Shape();
        this.shape_17.graphics.f("#EFEF03").s().p("AAQAsQgGgGAAgJQgEAIgGAGQgHAGgNgBQgOABgHgHQgIgGAAgMQAAgNAKgGQALgFARAAIAKAAIAIABIAAgKQABgJgEgFQgDgGgHABQgGgBgDADQgEADAAAFIABAHIgaAIIgCgIIgBgIQAAgNALgIQALgIAVABQAVAAAKAKQALALgBATIAAAeQAAAEACACQACADAFAAIACgBIACgBIAAANQgDADgEABQgEABgFAAQgMAAgGgEgAgKAMQgGADgCACQgCADAAAEQAAAEADACQACACAFAAQAJAAAEgGQAEgGAAgJIAAgBIgRACg");
        this.shape_17.setTransform(-21.175, 1.85);

        this.shape_18 = new cjs.Shape();
        this.shape_18.graphics.f("#EFEF03").s().p("Ag5BCIAAiEIBAAAQAQAAALAGQAMAFAGAKQAGAIAAANQAAAMgGAJQgGAJgLAFQgLAGgRAAIghAAIAAAxgAgagDIAcAAQANAAAGgFQAGgGAAgJQAAgIgGgFQgGgGgNAAIgcAAg");
        this.shape_18.setTransform(-33.15, -0.15);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_18
            }, {
                t: this.shape_17
            }, {
                t: this.shape_16
            }, {
                t: this.shape_15
            }, {
                t: this.shape_14
            }, {
                t: this.shape_13
            }, {
                t: this.shape_12
            }, {
                t: this.shape_11
            }, {
                t: this.shape_10
            }, {
                t: this.shape_9
            }, {
                t: this.shape_8
            }, {
                t: this.shape_7
            }, {
                t: this.shape_6
            }, {
                t: this.shape_5
            }, {
                t: this.shape_4
            }, {
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.verbs_mccopy, new cjs.Rectangle(-72.5, -13.5, 246.3, 27), null);


    (lib.verbs_mc = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#EFEF03").s().p("AiNAGQAOg3AzgbIAOgGIAOgFIARgDIgKAhIgvAoIDnAOIgBAUIjTgDQAtAMAeAhIAHAIIAHAIIgJAQg");
        this.shape.setTransform(-58.3, -0.15);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#EFEF03").s().p("AgVAqQgMgHgFgLQgFgLAAgNQAAgMAFgMQAGgKAKgHQALgHAPABQATAAAKAKQAKALAAASIAAAHIgBAHIg3AAQABALAFAHQAFAGAJAAQAGAAAFgDQAEgEABgIIAVAFQAAALgFAFQgGAHgIACQgIADgLAAQgQAAgLgGgAgHgYQgEAFgCAKIAfAAIAAgBIAAgDQAAgIgDgEQgDgFgHABQgHgBgFAGg");
        this.shape_1.setTransform(106.925, 1.85);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#EFEF03").s().p("AAxAvIAAg1QAAgHgDgFQgDgFgHAAQgGAAgEAFQgEADgCAHQgDAHgBAHIgBAPIAAAaIgdAAIAAg1QAAgHgDgFQgDgFgHAAQgHABgFAGQgFAGgCAKQgCAJAAAMIAAAaIgeAAIAAhbIAVAAIAGAjQADgRAJgKQAJgKAOAAQAPAAAHAJQAIAIABASQADgSAIgIQAIgJANAAQAQAAAIAKQAIALAAATIAAA1g");
        this.shape_2.setTransform(92.825, 1.75);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#EFEF03").s().p("AAQAsQgGgGAAgJQgEAIgGAGQgHAGgNgBQgOABgHgHQgIgGAAgMQAAgNAKgGQALgFARAAIAKAAIAIABIAAgKQABgJgEgFQgDgGgHABQgGgBgDADQgEADAAAFIABAHIgaAIIgCgIIgBgIQAAgNALgIQALgIAVABQAVAAAKAKQALALgBATIAAAeQAAAEACACQACADAFAAIACgBIACgBIAAANQgDADgEABQgEABgFAAQgMAAgGgEgAgKAMQgGADgCACQgCADAAAEQAAAEADACQACACAFAAQAJAAAEgGQAEgGAAgJIAAgBIgRACg");
        this.shape_3.setTransform(78.275, 1.85);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#EFEF03").s().p("AgbA/QgMgGgJgJQgIgKgEgMQgFgNAAgNQAAgUAJgPQAIgQAQgIQAPgJAWAAQAXAAAPAKQAPALADATIgYAKQgDgHgDgHQgEgFgGgEQgHgEgKAAQgKAAgJAGQgIAHgEAKQgEALAAALQAAAOAEAJQAEALAJAGQAHAFALABQAKgBAHgDQAHgEAEgHQAEgHABgIIgYAAIAAgTIA1AAIAABFIgSAAIgFgaQgCAIgFAHQgFAGgJAEQgJAEgMAAQgPAAgNgGg");
        this.shape_4.setTransform(64.35, -0.15);

        this.shape_5 = new cjs.Shape();
        this.shape_5.graphics.f("#EFEF03").s().p("AgXArQgLgHgHgIIAOgOQAGAIAIAFQAHADAHAAQAGAAADgCQADgCgBgDQABgEgEgCQgDgDgIgDQgNgEgIgFQgHgEgDgFQgDgGAAgIQAAgJAFgGQAFgGAJgDQAIgCAKAAQAMAAAKADQALAFAIAHIgLAPQgGgGgHgDQgIgEgIAAQgEAAgCACQgCABgBAEQABADABACQACADAEABIALAFQAJADAHAEQAHADADAGQAEAFAAAHQAAAOgLAIQgKAHgSAAQgQAAgKgFg");
        this.shape_5.setTransform(48, 1.85);

        this.shape_6 = new cjs.Shape();
        this.shape_6.graphics.f("#EFEF03").s().p("AgVAqQgMgHgFgLQgFgLAAgNQAAgMAFgMQAGgKAKgHQALgHAPABQATAAAKAKQAKALAAASIAAAHIgBAHIg3AAQABALAFAHQAFAGAJAAQAGAAAFgDQAEgEABgIIAVAFQAAALgFAFQgGAHgIACQgIADgLAAQgQAAgLgGgAgHgYQgEAFgCAKIAfAAIAAgBIAAgDQAAgIgDgEQgDgFgHABQgHgBgFAGg");
        this.shape_6.setTransform(38.125, 1.85);

        this.shape_7 = new cjs.Shape();
        this.shape_7.graphics.f("#EFEF03").s().p("AgNAuIgmhbIAfAAIAWBCIAWhCIAcAAIgkBbg");
        this.shape_7.setTransform(27.975, 1.85);

        this.shape_8 = new cjs.Shape();
        this.shape_8.graphics.f("#EFEF03").s().p("AgOBCIAAhbIAdAAIAABbgAgOgmIAAgcIAdAAIAAAcg");
        this.shape_8.setTransform(19.85, -0.15);

        this.shape_9 = new cjs.Shape();
        this.shape_9.graphics.f("#EFEF03").s().p("AgLA2QgHgIAAgOIAAgxIgPAAIAAgPIAPAAIAAgaIAdgDIAAAdIAWAAIAAAPIgWAAIAAAyQAAAEACAEQABADAGAAIAHAAIAHgBIAAAOQgFADgGABQgGABgHAAQgOAAgHgIg");
        this.shape_9.setTransform(13.2, 0.475);

        this.shape_10 = new cjs.Shape();
        this.shape_10.graphics.f("#EFEF03").s().p("AgWArQgLgHgFgKQgGgLAAgPQAAgOAGgLQAGgLALgGQAKgFAQAAQASAAAJAJQAKAIACAQIgXAFQAAgIgEgFQgEgFgIAAQgIAAgGAHQgFAIAAAMQAAAMAFAIQAFAIAKAAQAIAAAEgFQAEgFABgIIAWAGQgBAQgLAJQgKAHgRAAQgQAAgMgFg");
        this.shape_10.setTransform(4.65, 1.85);

        this.shape_11 = new cjs.Shape();
        this.shape_11.graphics.f("#EFEF03").s().p("AgVAqQgMgHgFgLQgFgLAAgNQAAgMAFgMQAGgKAKgHQALgHAPABQATAAAKAKQAKALAAASIAAAHIgBAHIg3AAQABALAFAHQAFAGAJAAQAGAAAFgDQAEgEABgIIAVAFQAAALgFAFQgGAHgIACQgIADgLAAQgQAAgLgGgAgHgYQgEAFgCAKIAfAAIAAgBIAAgDQAAgIgDgEQgDgFgHABQgHgBgFAGg");
        this.shape_11.setTransform(-5.625, 1.85);

        this.shape_12 = new cjs.Shape();
        this.shape_12.graphics.f("#EFEF03").s().p("AgNBTIgJgDIAAgOIAEAAIAEAAQAFAAABgCQACgDAAgEIAAhkIAdAAIAABiQAAAOgGAHQgGAIgOAAIgKgBgAgGg4IAAgbIAdAAIAAAbg");
        this.shape_12.setTransform(-14.225, 1.6);

        this.shape_13 = new cjs.Shape();
        this.shape_13.graphics.f("#EFEF03").s().p("AgfA9QgIgGgEgLQgFgLAAgOQAAgOAFgKQAEgLAIgGQAJgHAMABQAJAAAEACQAGAEADAFQAEAFADAFIAAg8IAeAAIAACEIgSAAIgGgdQgBAHgEAIQgFAHgGAFQgIAEgKAAQgMABgKgHgAgOAAQgEAGAAANQAAAMAEAIQAFAIAJAAQAIAAAFgHQAFgIABgNQgBgNgFgHQgFgHgIAAQgJgBgFAJg");
        this.shape_13.setTransform(-22.4, -0.05);

        this.shape_14 = new cjs.Shape();
        this.shape_14.graphics.f("#EFEF03").s().p("AAkBCIgIgZIg6AAIgJAZIgdAAIAziEIAkAAIAyCEgAAUATIgVg9IgVA9IAqAAg");
        this.shape_14.setTransform(-35.175, -0.15);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_14
            }, {
                t: this.shape_13
            }, {
                t: this.shape_12
            }, {
                t: this.shape_11
            }, {
                t: this.shape_10
            }, {
                t: this.shape_9
            }, {
                t: this.shape_8
            }, {
                t: this.shape_7
            }, {
                t: this.shape_6
            }, {
                t: this.shape_5
            }, {
                t: this.shape_4
            }, {
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

        // Layer_2
        this.shape_15 = new cjs.Shape();
        this.shape_15.graphics.f("rgba(102,102,102,0.008)").s().p("Au6BxIAAjgId1AAIAADgg");
        this.shape_15.setTransform(22.975, 0.8);

        this.timeline.addTween(cjs.Tween.get(this.shape_15).wait(1));

    }).prototype = getMCSymbolPrototype(lib.verbs_mc, new cjs.Rectangle(-72.5, -13.5, 191, 27), null);


    (lib.Tween9 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("ADBAfImBAAIAAg9IGBAAg");
        this.shape.setTransform(0, -0.025);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#000000").s().p("AjAAfIAAg9IGBAAIAAA9g");
        this.shape_1.setTransform(0, -0.025);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-20.3, -4.1, 40.6, 8.2);


    (lib.Tween8 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("ADBAfImBAAIAAg9IGBAAg");
        this.shape.setTransform(0, -0.025);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#000000").s().p("AjAAfIAAg9IGBAAIAAA9g");
        this.shape_1.setTransform(0, -0.025);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-20.3, -4.1, 40.6, 8.2);


    (lib.Tween7 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("ADBAfImBAAIAAg9IGBAAg");
        this.shape.setTransform(0, 0.025);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#000000").s().p("AjAAfIAAg9IGBAAIAAA9g");
        this.shape_1.setTransform(0, 0.025);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-20.3, -4, 40.6, 8.1);


    (lib.Tween4 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.instance = new lib.robo_1();
        this.instance.parent = this;
        this.instance.setTransform(-84, -112, 0.6854, 0.6854);

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-84, -112, 167.3, 225.5);


    (lib.Tween3 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_2
        this.instance = new lib.robo_1();
        this.instance.parent = this;
        this.instance.setTransform(-84, -112, 0.6854, 0.6854);

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-84, -112, 167.3, 225.5);


    (lib.toth = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AgsgsIBZAAIAABZIhZAAg");
        this.shape.setTransform(0.025, 0.025);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFFFF").s().p("AgsAtIAAhZIBZAAIAABZg");
        this.shape_1.setTransform(0.025, 0.025);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.toth, new cjs.Rectangle(-5.4, -5.4, 10.9, 10.9), null);


    (lib.text = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 2
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FFFFFF").s().p("AgfBmIAAg2IA9AAIAAA2gAgOAKQAMgHAFgHQAHgHACgIQACgIAAgIQAAgJgEgFQgFgGgIAAQgKAAgEAFQgFAFAAAIIABAHIACAIIgrANQgGgKgDgJQgEgKAAgJQAAgPAKgMQAIgNARgHQARgHAXAAQAZAAARAIQARAIAIANQAJAOAAASQAAAdgTARQgSASgnAKg");
        this.shape.setTransform(-207.475, 65.975);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFFFF").s().p("AgdBfIgTgBQgJgBgHgEIABgZIAGABIAHAAQALAAAGgFQAFgFADgKIg5iMIA7AAIAaBeIAYheIA4AAIgDAKIgKAaIgNAjIgNAkIgMAgQgHATgJAMQgJALgKAFQgLAFgNAAIgCgBg");
        this.shape_1.setTransform(-224.275, 71.7523);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#FFFFFF").s().p("AAZBGQgIgFgEgGQgFgFgBgHQgGANgLAHQgNAGgQAAQgUAAgMgKQgLgKAAgRQAAgUAPgHQAOgJAZABIARAAIAQACIAAgYQAAgJgEgEQgCgEgHAAQgHAAgDAEQgCADAAAFQAAAEABAFIg3ANIgFgMIgBgLQAAgVATgMQAUgMAkAAQAjAAATAOQARAPAAAcIAAAvQAAAFACADQACADAGAAIADAAIAEgCIAAAWQgGAEgJAEQgIACgNAAQgOAAgIgDgAgPAYQgGADAAAIQAAAEACADQADACAFABQAHgBADgDQADgDACgGQABgFAAgFIAAgDQgMACgIADg");
        this.shape_2.setTransform(-241.05, 69.15);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#FFFFFF").s().p("AgeBkIAAjHIA9AAIAADHg");
        this.shape_3.setTransform(-255.15, 66.15);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#FFFFFF").s().p("AhQBgIAAi8IAjAAIAPAnQADgLAGgKQAIgJAKgGQAKgGANAAQAWABANAKQAOAKAGARQAGARAAASQAAAUgGAPQgGARgNAKQgMAKgTAAQgQAAgKgJQgMgJgFgOIAABOgAgNgwQgFAJAAARQAAASAFAIQAFAKAIAAQAJAAAGgKQAEgIAAgSQAAgRgFgKQgFgJgJAAQgJAAgEAKg");
        this.shape_4.setTransform(-268.6, 71.45);

        this.shape_5 = new cjs.Shape();
        this.shape_5.graphics.f("#FFFFFF").s().p("AgfBkIAAjHIA/AAIAADHg");
        this.shape_5.setTransform(-289.675, 66.15);

        this.shape_6 = new cjs.Shape();
        this.shape_6.graphics.f("#FFFFFF").s().p("AgqBAQgSgJgLgQQgKgRAAgWQAAgVAKgQQALgRASgIQATgKAXAAQAYAAATAKQASAIALARQAKAQAAAVQAAAWgKARQgLAQgSAJQgTAJgYAAQgXAAgTgJgAgOgbQgFAJAAASQAAAUAFAIQAGAJAIAAQAJAAAGgJQAFgIAAgUQAAgSgFgJQgGgIgJAAIAAAAQgJAAgFAIg");
        this.shape_6.setTransform(-309.825, 69.15);

        this.shape_7 = new cjs.Shape();
        this.shape_7.graphics.f("#FFFFFF").s().p("Ag4BaQgMgKgHgRQgFgQAAgTQAAgSAGgRQAGgPAMgLQANgKATgBQARABAKAJQALAIAFAOIAAhYIA+AAIAADGIgjAAIgOgnQgHAUgNALQgMAMgVgBQgVAAgOgLgAgNABQgFAKAAARQAAATAFAIQAFAKAIAAQAJAAAFgKQAFgJAAgSQAAgQgFgKQgEgJgJAAQgJABgFAHg");
        this.shape_7.setTransform(-328.4, 66.3);

        this.shape_8 = new cjs.Shape();
        this.shape_8.graphics.f("#FFFFFF").s().p("AAXBGIgXhRIgVBRIg6AAIguiLIA7AAIASBWIAZhWIAwAAIAYBWIAShWIA7AAIguCLg");
        this.shape_8.setTransform(-355.675, 69.175);

        this.shape_9 = new cjs.Shape();
        this.shape_9.graphics.f("#FFFFFF").s().p("AgqBAQgSgJgLgQQgKgRAAgWQAAgVAKgQQALgRASgIQATgKAXAAQAYAAATAKQASAIALARQAKAQAAAVQAAAWgKARQgLAQgSAJQgTAJgYAAQgXAAgTgJgAgOgbQgFAJAAASQAAAUAFAIQAGAJAIAAQAJAAAGgJQAFgIAAgUQAAgSgFgJQgGgIgJAAIAAAAQgJAAgFAIg");
        this.shape_9.setTransform(-376.875, 69.15);

        this.shape_10 = new cjs.Shape();
        this.shape_10.graphics.f("#FFFFFF").s().p("AAjBkIAAhNIhFAAIAABNIhAAAIAAjHIBAAAIAABMIBFAAIAAhMIBAAAIAADHg");
        this.shape_10.setTransform(-397.325, 66.15);

        this.shape_11 = new cjs.Shape();
        this.shape_11.graphics.f("#2492FF").s().p("AgIA/IAAgWIASAAIAAAWgAgBAeIgIgyIAAgqIATAAIAAAqIgIAyg");
        this.shape_11.setTransform(-40.875, 100.775);

        this.shape_12 = new cjs.Shape();
        this.shape_12.graphics.f("#2492FF").s().p("AgHA0QgFgIAAgLIAAg0IgQAAIAAgLIAQAAIAAgZIARgDIAAAcIAXAAIAAALIgXAAIAAA0QgBAFACADQADADAFAAIAIAAIAHgBIgBAMQgDACgFABIgJABQgNgBgFgGg");
        this.shape_12.setTransform(-46.9, 101.4);

        this.shape_13 = new cjs.Shape();
        this.shape_13.graphics.f("#2492FF").s().p("AgIA/IAAhXIARAAIAABXgAgIgnIAAgXIARAAIAAAXg");
        this.shape_13.setTransform(-52.375, 100.775);

        this.shape_14 = new cjs.Shape();
        this.shape_14.graphics.f("#2492FF").s().p("AATA/IgZgrIgOAQIAAAbIgTAAIAAh9IATAAIAABMIAlgmIAWAAIgiAhIAjA2g");
        this.shape_14.setTransform(-63.275, 100.775);

        this.shape_15 = new cjs.Shape();
        this.shape_15.graphics.f("#2492FF").s().p("AgTAoQgKgGgFgKQgFgKAAgOQAAgNAFgKQAFgKAJgGQAKgGANAAQAPAAAJAHQAJAIACAMIgQAFQgBgIgFgFQgFgFgJAAQgHAAgFAEQgFAFgDAHQgDAHAAAIQAAAJAEAHQADAHAGAFQAFAEAIAAQAJAAAFgFQAEgFACgJIAPAFQgCAOgJAHQgJAHgQAAQgNAAgKgGg");
        this.shape_15.setTransform(-73.425, 102.675);

        this.shape_16 = new cjs.Shape();
        this.shape_16.graphics.f("#2492FF").s().p("AgjAoQgIgGABgLQAAgOAKgGQALgFASAAIAHAAIAIABIAAgKQAAgKgEgFQgEgFgJAAQgJAAgGADQgFADAAAGIABADIABAEIgRAHIgCgHIAAgGQAAgIAEgGQAFgGAJgDQAHgEAMAAQANAAAIAFQAIAEADAIQADAJAAAKIAAAgQABAEABADQABADAGAAIACAAIADgBIAAAKIgEACQgDACgDAAQgKAAgEgFQgFgFgBgJQgEAKgHAEQgGAFgMAAQgNAAgHgGgAgKAJQgIADgEADQgCADAAAFQAAAFACADQADACAGABQAMgBAGgGQAHgHAAgMIAAgBQgNAAgJACg");
        this.shape_16.setTransform(-83.05, 102.675);

        this.shape_17 = new cjs.Shape();
        this.shape_17.graphics.f("#2492FF").s().p("AAVA/IAAg2QAAgJgFgFQgEgFgIAAQgGAAgGAGQgGAFgDAKQgDAKAAAOIAAAcIgTAAIAAh9IATAAIAAA+QACgLAIgHQAHgIAMAAQAPAAAHAJQAJAKgBAPIAAA3g");
        this.shape_17.setTransform(-93.95, 100.775);

        this.shape_18 = new cjs.Shape();
        this.shape_18.graphics.f("#2492FF").s().p("AAWAsIgWhHIgVBHIgOAAIgfhXIARAAIAUBBIAVhBIAQAAIAWBBIAUhBIARAAIgfBXg");
        this.shape_18.setTransform(-106.225, 102.675);

        this.shape_19 = new cjs.Shape();
        this.shape_19.graphics.f("#2492FF").s().p("AgUAoQgKgGgGgKQgGgKAAgOQAAgNAGgKQAGgKAKgGQAKgGAKAAQAMAAAKAGQAJAGAGAKQAGAKAAANQAAAOgGAKQgGAKgJAGQgKAGgMAAQgKAAgKgGgAgLgaQgHAEgCAHQgDAHgBAIQABAJADAHQACAHAHAEQAFAFAGAAQAHAAAGgFQAGgEADgHQADgHAAgJQAAgIgDgHQgDgHgGgEQgGgFgHAAQgGAAgFAFg");
        this.shape_19.setTransform(-122.25, 102.675);

        this.shape_20 = new cjs.Shape();
        this.shape_20.graphics.f("#2492FF").s().p("AgHA0QgGgIABgLIAAg0IgQAAIAAgLIAQAAIAAgZIARgDIAAAcIAXAAIAAALIgXAAIAAA0QgBAFACADQACADAHAAIAHAAIAGgBIAAAMQgDACgFABIgKABQgMgBgFgGg");
        this.shape_20.setTransform(-130.7, 101.4);

        this.shape_21 = new cjs.Shape();
        this.shape_21.graphics.f("#2492FF").s().p("AgMA7QgFgEgEgGQgDgHgCgFIgEAZIgKAAIAAh9IASAAIAAA6QABgGAEgFQAFgFAGgDQAFgDAHAAQALAAAIAGQAIAGAFALQADAJAAANQAAANgEAKQgFALgIAGQgJAGgMAAQgIAAgHgFgAgLgIQgFADgDAGQgDAHAAAKQAAAKADAHQADAHAFADQAFAEAGAAQALAAAFgIQAHgJAAgOQAAgOgHgIQgFgIgLAAQgGAAgFAEg");
        this.shape_21.setTransform(-142.75, 100.875);

        this.shape_22 = new cjs.Shape();
        this.shape_22.graphics.f("#2492FF").s().p("AgeAtIAAhXIALAAIAFAkQABgTAHgJQAGgKALAAQAKAAAFAGQAFAFAAAKIgBAJIgEAKIgQABIADgIIABgJQAAgEgBgCQgCgDgFAAQgFAAgCAFQgEAFgCAIQgDAJgBAIIgBATIAAAUg");
        this.shape_22.setTransform(-151.825, 102.575);

        this.shape_23 = new cjs.Shape();
        this.shape_23.graphics.f("#2492FF").s().p("AgRApQgKgFgGgLQgFgKAAgPQAAgNAFgKQAGgLAJgFQAKgGALAAQAQAAAKAJQAJAKAAARIgBAHIgBAHIg2AAQgBANAIAHQAGAIALAAQAIAAAEgFQAFgEABgJIAPAFQAAAJgFAGQgFAGgIACQgHADgKAAQgMAAgJgFgAgIgdQgEAEgDAFQgDAGAAAHIAmAAIAAgDIABgDQAAgIgEgGQgGgFgIAAQgGAAgFADg");
        this.shape_23.setTransform(-161.15, 102.675);

        this.shape_24 = new cjs.Shape();
        this.shape_24.graphics.f("#2492FF").s().p("AgGAsIglhXIASAAIAZBCIAZhCIATAAIglBXg");
        this.shape_24.setTransform(-170.25, 102.675);

        this.shape_25 = new cjs.Shape();
        this.shape_25.graphics.f("#2492FF").s().p("AgkAoQgHgGAAgLQAAgOALgGQALgFATAAIAGAAIAIABIAAgKQABgKgFgFQgEgFgJAAQgKAAgEADQgGADAAAGIAAADIACAEIgQAHIgDgHIAAgGQAAgIAFgGQAEgGAIgDQAJgEALAAQANAAAIAFQAHAEAEAIQADAJAAAKIAAAgQAAAEACADQABADAGAAIADAAIACgBIAAAKIgEACQgCACgEAAQgJAAgGgFQgEgFAAgJQgFAKgHAEQgHAFgMAAQgMAAgIgGgAgKAJQgIADgDADQgEADAAAFQAAAFAEADQACACAHABQALgBAGgGQAHgHAAgMIAAgBQgOAAgIACg");
        this.shape_25.setTransform(-183.55, 102.675);

        this.shape_26 = new cjs.Shape();
        this.shape_26.graphics.f("#2492FF").s().p("AgXBGQgLgDgGgFQgGgFAAgIQAAgIAHgFQAGgFANAAQgKgCgGgEQgFgEAAgGQAAgHAFgDQAFgDAHgCQgGgDgDgGQgDgFAAgHQAAgIAFgHQAFgHAIgDQAJgEAKAAIAKABIAIACIACgDIABgEQAAAAAAgBQAAgBgBAAQAAgBAAAAQAAgBgBAAQgBgDgDgBIAMgJQAEACACADQADACAAAFQAAAEgDAEQgDAEgGADQAHAEADAGQAEAGAAAHQAAAHgFAHQgEAHgIADQgJAEgMAAIgJAAIgKgDIgEADQgCABAAADQAAAFAEABQAFACAGAAIASAAQAUAAAJAHQAJAGAAAMQAAAJgGAHQgHAFgKAEQgLADgNAAQgNAAgKgCgAgVAlQgGADAAAHQAAAHAIAEQAHADAMAAQAOAAAHgEQAHgEAAgIQAAgFgEgDQgFgDgJAAIgNAAQgMAAgGADgAgJgkQgEACgCAFQgCAEAAAEQAAAFACAEQACAEAEACQAFADAFAAQAGAAAEgDQAFgCACgEQACgEAAgFQAAgEgCgEQgCgFgFgCQgEgDgGABQgFgBgFADg");
        this.shape_26.setTransform(-198.075, 103.2);

        this.shape_27 = new cjs.Shape();
        this.shape_27.graphics.f("#2492FF").s().p("AAVAtIAAg1QAAgKgFgFQgEgFgHAAQgHABgHAGQgFAGgDALQgDAJAAANIAAAbIgSAAIAAhXIAKAAIAFAhQABgKAEgIQAEgIAHgEQAHgFAIAAQAQAAAIAJQAHAKABAQIAAA2g");
        this.shape_27.setTransform(-208.65, 102.575);

        this.shape_28 = new cjs.Shape();
        this.shape_28.graphics.f("#2492FF").s().p("AgIA/IAAhXIARAAIAABXgAgIgnIAAgXIARAAIAAAXg");
        this.shape_28.setTransform(-216.525, 100.775);

        this.shape_29 = new cjs.Shape();
        this.shape_29.graphics.f("#2492FF").s().p("AgYA6QgIgGgEgLQgFgKAAgNQAAgNAFgJQAEgLAHgGQAJgGALAAQAGAAAHADQAGADAEAFQADAFACAGIAAg6IATAAIAAB9IgMAAIgEgZQgBAFgDAHQgDAGgIAEQgGAFgIAAQgNAAgIgGgAgQgEQgGAIAAAOQAAAOAGAJQAGAIAKAAQAFAAAGgEQAFgDADgHQAEgHAAgKQAAgJgEgHQgDgGgFgEQgFgEgGAAQgKAAgGAIg");
        this.shape_29.setTransform(-224.6, 100.875);

        this.shape_30 = new cjs.Shape();
        this.shape_30.graphics.f("#2492FF").s().p("AgIA/IAAh9IARAAIAAB9g");
        this.shape_30.setTransform(-231.925, 100.775);

        this.shape_31 = new cjs.Shape();
        this.shape_31.graphics.f("#2492FF").s().p("AgVAoQgJgGgGgKQgGgKAAgOQAAgNAGgKQAGgKAJgGQALgGAKAAQAMAAAKAGQAJAGAGAKQAGAKAAANQAAAOgGAKQgGAKgJAGQgKAGgMAAQgKAAgLgGgAgMgaQgFAEgEAHQgCAHAAAIQAAAJACAHQAEAHAFAEQAGAFAGAAQAIAAAFgFQAGgEADgHQACgHAAgJQAAgIgCgHQgDgHgGgEQgFgFgIAAQgGAAgGAFg");
        this.shape_31.setTransform(-239.4, 102.675);

        this.shape_32 = new cjs.Shape();
        this.shape_32.graphics.f("#2492FF").s().p("AAVA/IAAg2QAAgJgEgFQgFgFgIAAQgGAAgGAGQgGAFgDAKQgDAKAAAOIAAAcIgSAAIAAh9IASAAIAAA+QADgLAHgHQAIgIALAAQAPAAAHAJQAIAKAAAPIAAA3g");
        this.shape_32.setTransform(-249.8, 100.775);

        this.shape_33 = new cjs.Shape();
        this.shape_33.graphics.f("#2492FF").s().p("AgHA0QgGgIABgLIAAg0IgPAAIAAgLIAPAAIAAgZIARgDIAAAcIAXAAIAAALIgXAAIAAA0QAAAFACADQABADAHAAIAGAAIAHgBIAAAMQgDACgFABIgKABQgMgBgFgGg");
        this.shape_33.setTransform(-262.75, 101.4);

        this.shape_34 = new cjs.Shape();
        this.shape_34.graphics.f("#2492FF").s().p("AgUAoQgKgGgGgKQgFgKgBgOQABgNAFgKQAGgKAKgGQAJgGALAAQAMAAAJAGQAKAGAGAKQAGAKAAANQAAAOgGAKQgGAKgKAGQgJAGgMAAQgLAAgJgGgAgLgaQgHAEgCAHQgEAHAAAIQAAAJAEAHQACAHAHAEQAFAFAGAAQAIAAAFgFQAFgEADgHQAEgHAAgJQAAgIgEgHQgDgHgFgEQgFgFgIAAQgGAAgFAFg");
        this.shape_34.setTransform(-270.85, 102.675);

        this.shape_35 = new cjs.Shape();
        this.shape_35.graphics.f("#2492FF").s().p("AgMA7QgFgEgEgGQgEgHAAgFIgFAZIgKAAIAAh9IASAAIAAA6QACgGAEgFQADgFAHgDQAFgDAHAAQAMAAAHAGQAIAGAFALQADAJAAANQAAANgEAKQgFALgIAGQgJAGgMAAQgIAAgHgFgAgLgIQgFADgDAGQgDAHAAAKQAAAKADAHQADAHAFADQAGAEAFAAQALAAAFgIQAHgJAAgOQAAgOgHgIQgFgIgLAAQgFAAgGAEg");
        this.shape_35.setTransform(-280.8, 100.875);

        this.shape_36 = new cjs.Shape();
        this.shape_36.graphics.f("#2492FF").s().p("AgVAoQgJgGgGgKQgFgKgBgOQABgNAFgKQAGgKAJgGQAKgGALAAQAMAAAJAGQAKAGAGAKQAGAKAAANQAAAOgGAKQgGAKgKAGQgJAGgMAAQgLAAgKgGgAgMgaQgGAEgDAHQgCAHAAAIQAAAJACAHQADAHAGAEQAGAFAGAAQAIAAAFgFQAGgEACgHQADgHAAgJQAAgIgDgHQgCgHgGgEQgFgFgIAAQgGAAgGAFg");
        this.shape_36.setTransform(-291.5, 102.675);

        this.shape_37 = new cjs.Shape();
        this.shape_37.graphics.f("#2492FF").s().p("AgeAtIAAhXIALAAIAFAkQABgTAHgJQAGgKALAAQAKAAAFAGQAFAFAAAKIgBAJIgEAKIgQABIADgIIABgJQAAgEgBgCQgCgDgFAAQgFAAgCAFQgEAFgCAIQgDAJgBAIIgBATIAAAUg");
        this.shape_37.setTransform(-299.975, 102.575);

        this.shape_38 = new cjs.Shape();
        this.shape_38.graphics.f("#2492FF").s().p("AgSApQgJgFgFgLQgGgKAAgPQAAgNAGgKQAEgLAKgFQAJgGAMAAQAQAAAKAJQAJAKAAARIgBAHIgBAHIg3AAQAAANAIAHQAGAIALAAQAJAAADgFQAFgEABgJIAPAFQgBAJgFAGQgEAGgHACQgIADgJAAQgMAAgLgFgAgIgdQgFAEgCAFQgDAGgBAHIAoAAIAAgDIAAgDQAAgIgFgGQgEgFgJAAQgGAAgFADg");
        this.shape_38.setTransform(-313.4, 102.675);

        this.shape_39 = new cjs.Shape();
        this.shape_39.graphics.f("#2492FF").s().p("AAVA/IAAg2QAAgJgFgFQgEgFgIAAQgGAAgGAGQgGAFgDAKQgDAKAAAOIAAAcIgTAAIAAh9IATAAIAAA+QACgLAIgHQAHgIAMAAQAPAAAHAJQAJAKgBAPIAAA3g");
        this.shape_39.setTransform(-323.45, 100.775);

        this.shape_40 = new cjs.Shape();
        this.shape_40.graphics.f("#2492FF").s().p("AgHA0QgGgIABgLIAAg0IgQAAIAAgLIAQAAIAAgZIARgDIAAAcIAXAAIAAALIgXAAIAAA0QgBAFACADQACADAHAAIAHAAIAGgBIAAAMQgDACgFABIgKABQgMgBgFgGg");
        this.shape_40.setTransform(-332.3, 101.4);

        this.shape_41 = new cjs.Shape();
        this.shape_41.graphics.f("#2492FF").s().p("AAVAtIAAg1QAAgKgFgFQgEgFgHAAQgIABgGAGQgFAGgDALQgDAJAAANIAAAbIgTAAIAAhXIALAAIAFAhQABgKAEgIQAFgIAGgEQAHgFAIAAQAQAAAIAJQAHAKABAQIAAA2g");
        this.shape_41.setTransform(-344.8, 102.575);

        this.shape_42 = new cjs.Shape();
        this.shape_42.graphics.f("#2492FF").s().p("AgVAoQgJgGgGgKQgGgKAAgOQAAgNAGgKQAGgKAJgGQAKgGALAAQAMAAAJAGQAKAGAGAKQAGAKAAANQAAAOgGAKQgGAKgKAGQgJAGgMAAQgLAAgKgGgAgMgaQgFAEgEAHQgDAHAAAIQAAAJADAHQAEAHAFAEQAGAFAGAAQAHAAAGgFQAFgEADgHQADgHAAgJQAAgIgDgHQgDgHgFgEQgGgFgHAAQgGAAgGAFg");
        this.shape_42.setTransform(-355.3, 102.675);

        this.shape_43 = new cjs.Shape();
        this.shape_43.graphics.f("#2492FF").s().p("AATA/IgZgrIgOAQIAAAbIgTAAIAAh9IATAAIAABMIAlgmIAWAAIgiAhIAjA2g");
        this.shape_43.setTransform(-368.825, 100.775);

        this.shape_44 = new cjs.Shape();
        this.shape_44.graphics.f("#2492FF").s().p("AgTAoQgKgGgFgKQgFgKAAgOQAAgNAFgKQAFgKAJgGQAKgGANAAQAPAAAJAHQAJAIACAMIgQAFQgBgIgFgFQgFgFgJAAQgHAAgFAEQgFAFgDAHQgDAHAAAIQAAAJAEAHQADAHAGAFQAFAEAIAAQAJAAAFgFQAEgFACgJIAPAFQgCAOgJAHQgJAHgQAAQgNAAgKgGg");
        this.shape_44.setTransform(-378.975, 102.675);

        this.shape_45 = new cjs.Shape();
        this.shape_45.graphics.f("#2492FF").s().p("AgIA/IAAhXIARAAIAABXgAgIgnIAAgXIARAAIAAAXg");
        this.shape_45.setTransform(-386.225, 100.775);

        this.shape_46 = new cjs.Shape();
        this.shape_46.graphics.f("#2492FF").s().p("AgIA/IAAh9IARAAIAAB9g");
        this.shape_46.setTransform(-391.075, 100.775);

        this.shape_47 = new cjs.Shape();
        this.shape_47.graphics.f("#2492FF").s().p("AgdA4QgOgIgHgPQgHgPAAgSQAAgRAHgPQAHgOAOgJQANgJAUAAQAOAAAKAEQAKAFAHAIQAGAHADAMIgSAGQgCgGgEgGQgEgGgHgEQgGgEgJAAQgMAAgKAGQgJAGgFALQgFALgBAOQABAPAFALQAFALAKAHQAKAFANAAQAQAAAIgIQAIgJADgNIARAHQgCAKgGAJQgGAJgLAGQgLAFgQAAQgVABgOgKg");
        this.shape_47.setTransform(-400.175, 100.75);

        this.shape_48 = new cjs.Shape();
        this.shape_48.graphics.f("#FFFFFF").s().p("AgZA0IAAgqIAzAAIAAAqgAgZgJIAAgqIAzAAIAAAqg");
        this.shape_48.setTransform(-184.525, -17.475);

        this.shape_49 = new cjs.Shape();
        this.shape_49.graphics.f("#FFFFFF").s().p("AghA1QgNgIgHgOQgGgNgBgSQABgPAHgOQAIgOAOgIQAOgJAVAAQAbAAAOAOQAOANAAAXIAAAJIgCAIIhBAAQgBALAFAHQAEAIAIAAQAHAAACgDQACgEAAgEIAAgDIAAgCIAnAEIAAADIAAADQAAAMgGAIQgIAHgMAEQgNADgQAAQgWAAgPgIgAAAgbQgDADgDAFIgBAKIAYAAIABgIQAAgGgDgEQgCgDgFAAQgGAAgCADg");
        this.shape_49.setTransform(-195.1, -18.125);

        this.shape_50 = new cjs.Shape();
        this.shape_50.graphics.f("#FFFFFF").s().p("AgZBTIAAilIAzAAIAAClg");
        this.shape_50.setTransform(-205.575, -20.625);

        this.shape_51 = new cjs.Shape();
        this.shape_51.graphics.f("#FFFFFF").s().p("AhDBQIAAicIAeAAIAMAhQACgLAGgHQAGgJAIgEQAIgFALAAQATAAALAJQALAJAGANQAEAPAAAPQAAAQgEANQgGAOgKAIQgKAIgQAAQgNAAgJgHQgKgHgEgMIAABBgAgLgoQgEAIAAAOQAAAPAEAGQAEAIAHAAQAIAAAEgIQAEgGAAgPQAAgPgEgIQgFgHgHgBQgHABgEAIg");
        this.shape_51.setTransform(-216.8, -16.2);

        this.shape_52 = new cjs.Shape();
        this.shape_52.graphics.f("#FFFFFF").s().p("AA2A7IAAhCQAAgGgCgDQgDgDgFgBQgKAAgEANQgEALAAAUIAAAjIgzAAIAAhCQAAgGgCgDQgDgDgFgBQgKAAgEANQgFALABAUIAAAjIg0AAIAAhzIAlAAIAKApQAEgWALgLQAKgKASgBQARABALAKQAKALACAWQACgMAFgKQAFgKAIgFQAIgHALAAQAVAAALAPQAKAOAAAaIAAA/g");
        this.shape_52.setTransform(-236.825, -18.25);

        this.shape_53 = new cjs.Shape();
        this.shape_53.graphics.f("#FFFFFF").s().p("AAVA6QgHgEgDgEQgFgFgBgGQgFALgIAGQgLAFgOAAQgQAAgKgJQgJgIAAgPQAAgPAMgHQAMgHAVAAIANABIANABIAAgUQAAgGgCgEQgCgEgFAAQgGABgCACQgDADAAAEIACAIIguALIgFgLIgBgJQABgRAQgKQAPgKAfAAQAdAAAPAMQAPAMAAAYIAAAnQAAAEACACQABADAFAAIADgBIADAAIAAARQgFAEgHACQgHADgLAAQgLAAgHgDgAgMAUQgGADABAGQAAAEACACQACACAEAAQAFAAADgDQADgDABgEIABgJIAAgCQgKABgGADg");
        this.shape_53.setTransform(-255.95, -18.125);

        this.shape_54 = new cjs.Shape();
        this.shape_54.graphics.f("#FFFFFF").s().p("AAUA6IgUgmIgTAmIgwAAIAlg6Igjg5IAwAAIARAlIATglIAvAAIgjA5IAlA6g");
        this.shape_54.setTransform(-270.725, -18.125);

        this.shape_55 = new cjs.Shape();
        this.shape_55.graphics.f("#FFFFFF").s().p("AghA1QgOgIgGgOQgHgNAAgSQAAgPAIgOQAHgOAPgIQAPgJAUAAQAbAAAOAOQAPANAAAXIgBAJIgBAIIhDAAQABALAEAHQAEAIAIAAQAGAAADgDQADgEgBgEIAAgDIgBgCIAoAEIABADIAAADQAAAMgIAIQgHAHgMAEQgNADgQAAQgWAAgPgIgAAAgbQgDADgDAFIgCAKIAZAAIABgIQAAgGgCgEQgDgDgGAAQgFAAgCADg");
        this.shape_55.setTransform(-284.25, -18.125);

        this.shape_56 = new cjs.Shape();
        this.shape_56.graphics.f("#FFFFFF").s().p("AAOA7IAAhCQAAgGgCgDQgDgDgFgBQgJAAgEANQgFALABAUIAAAjIg0AAIAAhzIAlAAIAKApQAEgWALgLQAJgKASgBQAVAAAKAPQALAOAAAaIAAA/g");
        this.shape_56.setTransform(-303.875, -18.25);

        this.shape_57 = new cjs.Shape();
        this.shape_57.graphics.f("#FFFFFF").s().p("AAVA6QgHgEgEgEQgDgFgBgGQgGALgJAGQgKAFgOAAQgQAAgKgJQgJgIAAgPQAAgPAMgHQAMgHAVAAIAOABIAMABIAAgUQAAgGgDgEQgBgEgGAAQgFABgDACQgCADAAAEIABAIIguALIgDgLIgBgJQAAgRAPgKQARgKAeAAQAdAAAPAMQAPAMAAAYIAAAnQAAAEABACQACADAEAAIAEgBIADAAIAAARQgFAEgHACQgIADgKAAQgLAAgHgDgAgMAUQgFADgBAGQAAAEACACQADACAEAAQAGAAADgDQABgDABgEIACgJIAAgCQgKABgGADg");
        this.shape_57.setTransform(-319, -18.125);

        this.shape_58 = new cjs.Shape();
        this.shape_58.graphics.f("#FFFFFF").s().p("AgTA6QgLgCgKgEQgKgEgGgGIAOgYQAIAHAKAEQAKAEAKAAQAFAAADgCQACgBAAgDQAAgDgCgCQgDgDgHgCQgTgGgJgGQgKgFgEgHQgDgIABgJQgBgQAOgKQAOgKAZAAQAOAAAOAEQAOADANAJIgNAYQgJgFgJgDQgJgEgJAAQgFAAgCACQgBAAAAAAQAAABAAAAQAAABAAAAQgBABAAABQAAAAAAABQAAAAAAABQABAAAAABQAAAAAAABIAFADIAOAEQATAFAKAJQAJAIAAAPQAAALgHAJQgGAJgMAFQgLAFgSAAQgLAAgLgDg");
        this.shape_58.setTransform(-338.3, -18.125);

        this.shape_59 = new cjs.Shape();
        this.shape_59.graphics.f("#FFFFFF").s().p("AgRAkIAAhHIAjAAIAABHg");
        this.shape_59.setTransform(-347.475, -25.375);

        this.shape_60 = new cjs.Shape();
        this.shape_60.graphics.f("#FFFFFF").s().p("AghA1QgNgIgHgOQgGgNgBgSQABgPAHgOQAIgOAOgIQAOgJAVAAQAbAAAOAOQAOANAAAXIAAAJIgCAIIhBAAQgBALAFAHQAEAIAIAAQAHAAACgDQACgEAAgEIAAgDIAAgCIAnAEIAAADIAAADQAAAMgGAIQgIAHgMAEQgNADgQAAQgWAAgPgIgAAAgbQgDADgDAFIgBAKIAYAAIABgIQAAgGgDgEQgCgDgFAAQgGAAgCADg");
        this.shape_60.setTransform(-357.1, -18.125);

        this.shape_61 = new cjs.Shape();
        this.shape_61.graphics.f("#FFFFFF").s().p("Ag0A7IAAhzIAlAAIAJAxQAAgQAEgLQAEgMAIgGQAHgGAJgBQAPAAAGAIQAHAJgBAMQAAAJgDAJQgDALgGAJIgXgCIACgGIAAgGQAAgEgCgEQgBgDgFAAQgIAAgDANQgDAMABAWIAAAdg");
        this.shape_61.setTransform(-369, -18.25);

        this.shape_62 = new cjs.Shape();
        this.shape_62.graphics.f("#FFFFFF").s().p("AghA1QgOgIgGgOQgHgNAAgSQAAgPAIgOQAHgOAPgIQAPgJAUAAQAbAAAOAOQAPANAAAXIgBAJIgBAIIhDAAQAAALAFAHQAEAIAIAAQAGAAADgDQADgEgBgEIAAgDIgBgCIAoAEIABADIAAADQAAAMgIAIQgHAHgMAEQgNADgQAAQgWAAgPgIgAAAgbQgDADgDAFIgCAKIAZAAIABgIQAAgGgCgEQgDgDgGAAQgFAAgCADg");
        this.shape_62.setTransform(-382.35, -18.125);

        this.shape_63 = new cjs.Shape();
        this.shape_63.graphics.f("#FFFFFF").s().p("AAdBTIAAhAIg5AAIAABAIg1AAIAAilIA1AAIAAA/IA5AAIAAg/IA1AAIAAClg");
        this.shape_63.setTransform(-398.675, -20.625);

        this.shape_64 = new cjs.Shape();
        this.shape_64.graphics.f("#2492FF").s().p("AgJALIAAgVIASAAIAAAVg");
        this.shape_64.setTransform(-24.4, 18.325);

        this.shape_65 = new cjs.Shape();
        this.shape_65.graphics.f("#2492FF").s().p("AATA/IgZgrIgOAQIAAAbIgTAAIAAh9IATAAIAABMIAlgmIAWAAIgiAhIAjA2g");
        this.shape_65.setTransform(-31.325, 13.125);

        this.shape_66 = new cjs.Shape();
        this.shape_66.graphics.f("#2492FF").s().p("AgeAtIAAhXIALAAIAFAkQABgTAHgJQAGgKALAAQAKAAAFAGQAFAFAAAKIgBAJIgEAKIgQABIADgIIABgJQAAgEgBgCQgCgDgFAAQgFAAgCAFQgEAFgCAIQgDAJgBAIIgBATIAAAUg");
        this.shape_66.setTransform(-40.225, 14.925);

        this.shape_67 = new cjs.Shape();
        this.shape_67.graphics.f("#2492FF").s().p("AgjAoQgIgGAAgLQAAgOALgGQALgFASAAIAHAAIAIABIAAgKQABgKgFgFQgEgFgJAAQgKAAgEADQgGADAAAGIAAADIACAEIgRAHIgCgHIAAgGQAAgIAFgGQAEgGAIgDQAJgEALAAQANAAAIAFQAIAEADAIQAEAJgBAKIAAAgQABAEABADQABADAGAAIACAAIADgBIAAAKIgEACQgDACgDAAQgKAAgFgFQgEgFgBgJQgEAKgHAEQgHAFgMAAQgMAAgHgGgAgKAJQgIADgEADQgDADAAAFQAAAFADADQAEACAFABQAMgBAGgGQAHgHAAgMIAAgBQgNAAgJACg");
        this.shape_67.setTransform(-49.65, 15.025);

        this.shape_68 = new cjs.Shape();
        this.shape_68.graphics.f("#2492FF").s().p("AgpA9IAAh3IALAAIAFAaQABgGADgGQAEgGAGgFQAHgEAIgBQAMABAJAGQAIAGAEAKQAFALgBAMQAAANgDAKQgEAKgIAGQgIAGgMABQgHAAgFgEQgHgDgDgFQgFgFgBgFIAAAzgAgKgpQgFAEgDAHQgEAHAAAJQAAAJAEAGQADAHAFAEQAFAFAGAAQAKAAAGgJQAGgIAAgOQAAgOgGgIQgFgJgLAAQgGAAgFAEg");
        this.shape_68.setTransform(-60.1, 16.475);

        this.shape_69 = new cjs.Shape();
        this.shape_69.graphics.f("#2492FF").s().p("AgSApQgJgFgGgLQgFgKAAgPQAAgNAFgKQAGgLAJgFQAJgGAMAAQAQAAAKAJQAJAKAAARIgBAHIgBAHIg3AAQAAANAIAHQAGAIALAAQAIAAAEgFQAFgEABgJIAPAFQgBAJgEAGQgFAGgHACQgIADgJAAQgMAAgLgFgAgIgdQgEAEgDAFQgDAGgBAHIAnAAIAAgDIABgDQAAgIgFgGQgEgFgJAAQgGAAgFADg");
        this.shape_69.setTransform(-74.55, 15.025);

        this.shape_70 = new cjs.Shape();
        this.shape_70.graphics.f("#2492FF").s().p("AAVA/IAAg2QAAgJgFgFQgEgFgIAAQgHAAgFAGQgGAFgDAKQgDAKAAAOIAAAcIgTAAIAAh9IATAAIAAA+QACgLAIgHQAIgIAKAAQAQAAAHAJQAJAKAAAPIAAA3g");
        this.shape_70.setTransform(-84.6, 13.125);

        this.shape_71 = new cjs.Shape();
        this.shape_71.graphics.f("#2492FF").s().p("AgHAzQgGgHABgLIAAg0IgQAAIAAgLIAQAAIAAgaIARgCIAAAcIAXAAIAAALIgXAAIAAA0QAAAFACADQABAEAHgBIAHAAIAGgBIAAAMQgDACgFABIgKABQgMAAgFgIg");
        this.shape_71.setTransform(-93.45, 13.75);

        this.shape_72 = new cjs.Shape();
        this.shape_72.graphics.f("#2492FF").s().p("AAVA/IAAg2QAAgJgFgFQgEgFgHAAQgIAAgFAGQgGAFgDAKQgDAKAAAOIAAAcIgSAAIAAh9IASAAIAAA+QADgLAHgHQAHgIALAAQAQAAAIAJQAHAKABAPIAAA3g");
        this.shape_72.setTransform(-105.95, 13.125);

        this.shape_73 = new cjs.Shape();
        this.shape_73.graphics.f("#2492FF").s().p("AgXBGQgLgCgGgGQgGgFAAgIQAAgIAHgFQAGgFANAAQgKgCgGgEQgFgEAAgGQAAgGAFgEQAFgDAHgCQgGgDgDgGQgDgFAAgHQAAgIAFgHQAFgHAIgDQAJgEAKAAIAKABIAIACIACgDIABgEQAAAAAAgBQAAgBgBAAQAAgBAAAAQAAgBgBAAQgBgDgDgBIAMgJQAEACACADQADADAAAEQAAAEgDAEQgDAEgGADQAHAEADAGQAEAFAAAIQAAAHgFAHQgEAHgIADQgJAEgMAAIgJgBIgKgCIgEACQgCACAAAEQAAADAEACQAFACAGAAIASAAQAUAAAJAHQAJAGAAAMQAAAJgGAHQgHAFgKAEQgLADgNAAQgNAAgKgCgAgVAlQgGAEAAAGQAAAHAIAEQAHADAMAAQAOAAAHgEQAHgEAAgIQAAgFgEgDQgFgDgJAAIgNAAQgMAAgGADgAgJgkQgEADgCAEQgCADAAAFQAAAEACAFQACAEAEACQAFACAFABQAGgBAEgCQAFgCACgEQACgFAAgEQAAgFgCgDQgCgEgFgDQgEgDgGABQgFgBgFADg");
        this.shape_73.setTransform(-116.275, 15.55);

        this.shape_74 = new cjs.Shape();
        this.shape_74.graphics.f("#2492FF").s().p("AgfAkQgHgKAAgQIAAg2IASAAIAAA1QAAAKAEAFQAFAFAHAAQAIgBAFgGQAGgGADgLQADgJAAgNIAAgbIASAAIAABXIgLAAIgEghQgBAKgEAIQgEAIgHAEQgHAFgJAAQgOAAgJgJg");
        this.shape_74.setTransform(-126.95, 15.125);

        this.shape_75 = new cjs.Shape();
        this.shape_75.graphics.f("#2492FF").s().p("AgVAoQgJgGgGgKQgGgKAAgOQAAgNAGgKQAGgKAJgGQALgGAKAAQAMAAAKAGQAJAGAGAKQAGAKAAANQAAAOgGAKQgGAKgJAGQgKAGgMAAQgKAAgLgGgAgMgaQgFAEgEAHQgCAHAAAIQAAAJACAHQAEAHAFAEQAGAFAGAAQAHAAAGgFQAGgEADgHQACgHAAgJQAAgIgCgHQgDgHgGgEQgGgFgHAAQgGAAgGAFg");
        this.shape_75.setTransform(-137.35, 15.025);

        this.shape_76 = new cjs.Shape();
        this.shape_76.graphics.f("#2492FF").s().p("AgeAtIAAhXIALAAIAFAkQABgTAHgJQAGgKALAAQAKAAAFAGQAFAFAAAKIgBAJIgEAKIgQABIADgIIABgJQAAgEgBgCQgCgDgFAAQgFAAgCAFQgEAFgCAIQgDAJgBAIIgBATIAAAUg");
        this.shape_76.setTransform(-145.825, 14.925);

        this.shape_77 = new cjs.Shape();
        this.shape_77.graphics.f("#2492FF").s().p("AAVA/IAAg2QAAgJgFgFQgEgFgHAAQgIAAgFAGQgGAFgDAKQgDAKAAAOIAAAcIgTAAIAAh9IATAAIAAA+QACgLAIgHQAHgIALAAQAQAAAIAJQAHAKABAPIAAA3g");
        this.shape_77.setTransform(-155.8, 13.125);

        this.shape_78 = new cjs.Shape();
        this.shape_78.graphics.f("#2492FF").s().p("AgHAzQgGgHABgLIAAg0IgPAAIAAgLIAPAAIAAgaIARgCIAAAcIAXAAIAAALIgXAAIAAA0QAAAFACADQABAEAHgBIAGAAIAHgBIAAAMQgDACgFABIgKABQgMAAgFgIg");
        this.shape_78.setTransform(-164.65, 13.75);

        this.shape_79 = new cjs.Shape();
        this.shape_79.graphics.f("#66B3FF").s().p("AglA5QgNgJgHgPQgHgPAAgSQAAgTAIgOQAIgPAQgIQAQgIAWgBQAQAAALAFQAMAFAHAKQAIAKABAOIgfAIQgCgKgGgGQgGgGgKAAQgIAAgGAFQgHAFgDAIQgDAIAAAJQAAALADAIQADAJAGAFQAGAFAIAAQALAAAGgGQAGgGABgJIgSAAIAAgSIA2AAIAABAIgWAAIgEgVQgEALgLAGQgKAGgPABQgWgBgOgIg");
        this.shape_79.setTransform(-179.325, 13.125);

        this.shape_80 = new cjs.Shape();
        this.shape_80.graphics.f("#66B3FF").s().p("AAZA/IgzhGIAABGIgmAAIAAh9IAoAAIAzBGIAAhGIAmAAIAAB9g");
        this.shape_80.setTransform(-193.875, 13.125);

        this.shape_81 = new cjs.Shape();
        this.shape_81.graphics.f("#66B3FF").s().p("AgTA/IAAh9IAnAAIAAB9g");
        this.shape_81.setTransform(-204.675, 13.125);

        this.shape_82 = new cjs.Shape();
        this.shape_82.graphics.f("#66B3FF").s().p("AAZA/IgzhGIAABGIgmAAIAAh9IAoAAIAzBGIAAhGIAmAAIAAB9g");
        this.shape_82.setTransform(-215.475, 13.125);

        this.shape_83 = new cjs.Shape();
        this.shape_83.graphics.f("#66B3FF").s().p("AAZA/IgzhGIAABGIgmAAIAAh9IAoAAIAzBGIAAhGIAmAAIAAB9g");
        this.shape_83.setTransform(-230.675, 13.125);

        this.shape_84 = new cjs.Shape();
        this.shape_84.graphics.f("#66B3FF").s().p("AgjA5QgOgIgGgLQgFgLAAgOIAAhMIAoAAIAABMQAAAKAFAGQAFAGALAAQALAAAGgGQAFgGAAgKIAAhMIAmAAIAABMQAAAOgGAMQgFALgOAHQgNAHgWABQgWgBgOgHg");
        this.shape_84.setTransform(-245.475, 13.25);

        this.shape_85 = new cjs.Shape();
        this.shape_85.graphics.f("#66B3FF").s().p("AAUA/IgGgJIgEgMIgDgKIgDgKIgDgFQgCgCgEAAIgTAAIAAAwIgpAAIAAh9IBJAAQASAAAMAEQALAEAGAIQAFAIAAAKQAAAOgLAJQgLAHgSADIACAAIACAAQAIAAAGADQAFAEAEAGQADAGACAIQACALADAHQADAHAGAGgAgYgFIAYAAQAKAAAFgEQAFgEAAgGQAAgGgFgEQgEgEgKAAIgZAAg");
        this.shape_85.setTransform(-259.725, 13.125);

        this.shape_86 = new cjs.Shape();
        this.shape_86.graphics.f("#2492FF").s().p("AgMAsQgIgDgGgEQgGgEgEgFIAJgKQAFAGAJAEQAHAFAKAAQAHAAAEgDQADgCAAgFIgBgFQgCgCgFgDIgLgEQgNgEgHgEQgHgEgCgFQgDgGAAgGQAAgMAKgGQAIgHAPAAQALAAAIAEQAKAEAIAIIgJALQgGgGgHgEQgIgEgHAAQgHAAgEACQgEADAAAFQAAAEACADIAGAEIANAEIASAHQAGADADAFQADAFAAAHQAAAMgJAHQgIAHgRAAQgHAAgHgCg");
        this.shape_86.setTransform(-276.05, 15.025);

        this.shape_87 = new cjs.Shape();
        this.shape_87.graphics.f("#2492FF").s().p("AgIA/IAAhXIARAAIAABXgAgIgnIAAgXIARAAIAAAXg");
        this.shape_87.setTransform(-283.125, 13.125);

        this.shape_88 = new cjs.Shape();
        this.shape_88.graphics.f("#2492FF").s().p("AgjA8IgFgCIABgMIADABIAFAAQAFAAAEgBQAEgCADgGIAHgPIgjhTIASAAIAZBCIAZhCIATAAIgCAGIgHANIgIATIgIAUIgHARIgGANQgGANgEAHQgFAHgFADQgGADgJAAIgGgBg");
        this.shape_88.setTransform(-294.05, 16.675);

        this.shape_89 = new cjs.Shape();
        this.shape_89.graphics.f("#2492FF").s().p("AgUAoQgKgGgGgKQgGgKAAgOQAAgNAGgKQAGgKAKgGQAKgGAKAAQAMAAAKAGQAJAGAGAKQAGAKAAANQAAAOgGAKQgGAKgJAGQgKAGgMAAQgKAAgKgGgAgLgaQgHAEgCAHQgDAHAAAIQAAAJADAHQACAHAHAEQAFAFAGAAQAHAAAGgFQAFgEAEgHQACgHAAgJQAAgIgCgHQgEgHgFgEQgGgFgHAAQgGAAgFAFg");
        this.shape_89.setTransform(-303.5, 15.025);

        this.shape_90 = new cjs.Shape();
        this.shape_90.graphics.f("#2492FF").s().p("AgMA7QgFgEgEgGQgDgHgBgFIgFAZIgLAAIAAh9IATAAIAAA6QABgGAFgFQADgFAHgDQAFgDAHAAQAMAAAIAGQAIAGAEALQADAJAAANQABANgFAKQgEALgJAGQgIAGgNAAQgIAAgHgFgAgLgIQgFADgDAGQgDAHAAAKQAAAKADAHQADAHAFADQAGAEAFAAQAKAAAHgIQAGgJAAgOQAAgOgGgIQgHgIgKAAQgFAAgGAEg");
        this.shape_90.setTransform(-313.45, 13.225);

        this.shape_91 = new cjs.Shape();
        this.shape_91.graphics.f("#2492FF").s().p("AgeAtIAAhXIALAAIAFAkQABgTAHgJQAGgKALAAQAKAAAFAGQAFAFAAAKIgBAJIgEAKIgQABIADgIIABgJQAAgEgBgCQgCgDgFAAQgFAAgCAFQgEAFgCAIQgDAJgBAIIgBATIAAAUg");
        this.shape_91.setTransform(-326.625, 14.925);

        this.shape_92 = new cjs.Shape();
        this.shape_92.graphics.f("#2492FF").s().p("AgRApQgKgFgGgLQgFgKAAgPQAAgNAFgKQAFgLAKgFQAKgGALAAQARAAAJAJQAJAKAAARIAAAHIgBAHIg3AAQAAANAGAHQAIAIAJAAQAJAAAFgFQAEgEAAgJIAQAFQAAAJgGAGQgEAGgIACQgHADgKAAQgMAAgJgFgAgHgdQgGAEgCAFQgDAGAAAHIAmAAIAAgDIABgDQAAgIgEgGQgGgFgIAAQgGAAgEADg");
        this.shape_92.setTransform(-335.95, 15.025);

        this.shape_93 = new cjs.Shape();
        this.shape_93.graphics.f("#2492FF").s().p("AgFAsIgmhXIATAAIAYBCIAZhCIATAAIgmBXg");
        this.shape_93.setTransform(-345.05, 15.025);

        this.shape_94 = new cjs.Shape();
        this.shape_94.graphics.f("#2492FF").s().p("AgSApQgJgFgFgLQgGgKAAgPQAAgNAGgKQAEgLAKgFQAKgGALAAQARAAAJAJQAJAKAAARIAAAHIgBAHIg4AAQABANAGAHQAIAIAJAAQAJAAAFgFQAEgEAAgJIAQAFQAAAJgGAGQgEAGgHACQgIADgKAAQgMAAgKgFgAgHgdQgGAEgCAFQgDAGgBAHIAoAAIAAgDIAAgDQAAgIgFgGQgEgFgJAAQgGAAgEADg");
        this.shape_94.setTransform(-354.15, 15.025);

        this.shape_95 = new cjs.Shape();
        this.shape_95.graphics.f("#2492FF").s().p("AgIA/IAAh9IARAAIAAB9g");
        this.shape_95.setTransform(-361.275, 13.125);

        this.shape_96 = new cjs.Shape();
        this.shape_96.graphics.f("#2492FF").s().p("AgTAoQgKgGgFgKQgFgKAAgOQAAgNAFgKQAFgKAJgGQAKgGANAAQAPAAAJAHQAJAIACAMIgQAFQgBgIgFgFQgFgFgJAAQgHAAgFAEQgFAFgDAHQgDAHAAAIQAAAJAEAHQADAHAGAFQAFAEAIAAQAJAAAFgFQAEgFACgJIAPAFQgCAOgJAHQgJAHgQAAQgNAAgKgGg");
        this.shape_96.setTransform(-368.375, 15.025);

        this.shape_97 = new cjs.Shape();
        this.shape_97.graphics.f("#2492FF").s().p("AgSApQgJgFgGgLQgFgKAAgPQAAgNAFgKQAGgLAJgFQAJgGAMAAQAQAAAKAJQAJAKAAARIgBAHIgBAHIg2AAQgBANAIAHQAGAIALAAQAIAAAEgFQAFgEABgJIAPAFQgBAJgEAGQgFAGgIACQgHADgJAAQgMAAgLgFgAgIgdQgEAEgDAFQgDAGAAAHIAmAAIAAgDIABgDQAAgIgEgGQgFgFgJAAQgGAAgFADg");
        this.shape_97.setTransform(-382, 15.025);

        this.shape_98 = new cjs.Shape();
        this.shape_98.graphics.f("#2492FF").s().p("AAVA/IAAg2QAAgJgFgFQgEgFgHAAQgIAAgFAGQgGAFgDAKQgDAKAAAOIAAAcIgTAAIAAh9IATAAIAAA+QACgLAIgHQAHgIALAAQAQAAAIAJQAHAKABAPIAAA3g");
        this.shape_98.setTransform(-392.05, 13.125);

        this.shape_99 = new cjs.Shape();
        this.shape_99.graphics.f("#2492FF").s().p("AgJA/IAAhtIgsAAIAAgQIBrAAIAAAQIgtAAIAABtg");
        this.shape_99.setTransform(-402.925, 13.125);

        this.shape_100 = new cjs.Shape();
        this.shape_100.graphics.f("#FFFFFF").s().p("AgfBmIAAg2IA9AAIAAA2gAgOAKQAMgHAFgHQAHgHACgIQACgIAAgIQAAgJgEgFQgFgGgIAAQgKAAgEAFQgFAFAAAIIABAHIACAIIgrANQgGgKgDgJQgEgKAAgJQAAgPAKgMQAIgNARgHQARgHAXAAQAZAAARAIQARAIAIANQAJAOAAASQAAAdgTARQgSASgnAKg");
        this.shape_100.setTransform(-182.225, -127.125);

        this.shape_101 = new cjs.Shape();
        this.shape_101.graphics.f("#FFFFFF").s().p("AhdBkIAAjHIBxAAQAZAAAOAHQAPAGAGAKQAHALgBANQAAAUgPAOQgQANgfAEIABAAQAVAAAPAFQAQAHAJAKQAIAMAAAOQAAAPgIAMQgIAMgPAHQgQAHgXAAgAgdA6IAdAAQAQAAAHgGQAHgHAAgKQAAgLgIgFQgHgGgOAAIgeAAgAgdgQIAbAAQAMAAAGgGQAGgHAAgHQAAgKgGgGQgHgFgLAAIgbAAg");
        this.shape_101.setTransform(-200.875, -126.95);

        this.shape_102 = new cjs.Shape();
        this.shape_102.graphics.f("#FFFFFF").s().p("AAgBkQgGgGgEgJIgHgTIgEgQIgFgOQgCgHgDgCQgCgDgIAAIgeAAIAABMIhAAAIAAjHIB0AAQAdABARAGQASAHAJAMQAJANAAAQQgBAWgRAOQgQAMgeAFIADAAIADAAQAOAAAIAEQAJAGAGAJQAFAJADAOQAEAQAFAMQAEALAJAKgAgngIIAnAAQAPAAAIgHQAIgFAAgLQAAgKgHgFQgHgHgPAAIgpAAg");
        this.shape_102.setTransform(-223.2, -126.95);

        this.shape_103 = new cjs.Shape();
        this.shape_103.graphics.f("#FFFFFF").s().p("AhRBkIAAjHIChAAIAAAuIhhAAIAAAgIBNAAIAAAoIhNAAIAAAjIBiAAIAAAug");
        this.shape_103.setTransform(-244.55, -126.95);

        this.shape_104 = new cjs.Shape();
        this.shape_104.graphics.f("#FFFFFF").s().p("AgfBkIhMjHIBHAAIAqCCIAqiCIA8AAIhGDHg");
        this.shape_104.setTransform(-265.325, -126.95);

        this.shape_105 = new cjs.Shape();
        this.shape_105.graphics.f("#FFFFFF").s().p("AAZBFQgJgEgEgFQgEgGgCgGQgFANgMAGQgMAGgRAAQgTAAgLgKQgLgKgBgSQAAgSAPgJQAPgHAYgBIAQABIAQACIAAgYQAAgIgDgFQgCgEgHAAQgGAAgDADQgEAEAAAFQAAAEACAFIg3ANIgEgNIgCgLQAAgUAUgLQATgMAkgBQAkAAARAPQASAOAAAdIAAAuQAAAFACADQACADAFAAIAEgBIAEAAIAAAUQgGAGgJACQgIADgMAAQgOAAgJgEgAgOAYQgIADAAAIQAAAEADADQADADAFgBQAGABAEgEQADgDABgFQACgFgBgGIAAgDQgLACgHADg");
        this.shape_105.setTransform(-291.05, -123.95);

        this.shape_106 = new cjs.Shape();
        this.shape_106.graphics.f("#FFFFFF").s().p("AgXBGQgNgDgLgFQgMgFgJgGIARgdQAKAIAMAEQAMAFAMABQAHAAADgDQADgBAAgEQAAgDgDgDQgDgDgKgCQgWgHgMgIQgLgGgEgJQgEgIAAgMQABgTAQgMQAQgLAfgBQARAAAQAFQARAEAQAKIgQAdQgKgGgMgEQgKgEgLAAQgGAAgDABQgBACAAAEQgBAAAAABQAAAAABABQAAAAAAABQAAABAAAAQACACAFACIAQAFQAXAGALALQALAJAAATQAAANgHALQgIAKgOAGQgOAGgWAAQgNAAgNgDg");
        this.shape_106.setTransform(-314.15, -123.95);

        this.shape_107 = new cjs.Shape();
        this.shape_107.graphics.f("#FFFFFF").s().p("AgUArIAAhVIApAAIAABVg");
        this.shape_107.setTransform(-325.125, -132.65);

        this.shape_108 = new cjs.Shape();
        this.shape_108.graphics.f("#FFFFFF").s().p("AgYBRQgMgNABgYIAAhCIgTAAIAAgaIATAAIAAgoIA9gFIAAAtIAdAAIAAAaIgdAAIAABFQAAAHACAEQADADAIAAIAHAAIAIgCIABAaQgJAFgKACQgKACgLAAQgbAAgMgNg");
        this.shape_108.setTransform(-334.85, -126.025);

        this.shape_109 = new cjs.Shape();
        this.shape_109.graphics.f("#FFFFFF").s().p("AAZBFQgJgEgDgFQgFgGgCgGQgFANgMAGQgMAGgQAAQgUAAgMgKQgKgKgBgSQABgSAOgJQAOgHAZgBIARABIAQACIAAgYQgBgIgDgFQgCgEgHAAQgHAAgDADQgCAEAAAFQAAAEABAFIg3ANIgFgNIgBgLQAAgUATgLQATgMAlgBQAjAAATAPQARAOAAAdIAAAuQAAAFACADQACADAGAAIADgBIAEAAIAAAUQgGAGgJACQgJADgLAAQgPAAgIgEgAgOAYQgIADABAIQAAAEACADQADADAFgBQAHABADgEQADgDACgFQABgFAAgGIAAgDQgMACgHADg");
        this.shape_109.setTransform(-348.95, -123.95);

        this.shape_110 = new cjs.Shape();
        this.shape_110.graphics.f("#FFFFFF").s().p("AARBkIAAhRQAAgHgDgEQgDgEgHAAQgLAAgFAOQgFAPABAZIAAAqIg+AAIAAjHIA+AAIAABkQAFgUALgLQALgLARgBQAaABAMAQQANARAAAfIAABNg");
        this.shape_110.setTransform(-367.6991, -126.95);

        this.shape_111 = new cjs.Shape();
        this.shape_111.graphics.f("#FFFFFF").s().p("AAnBkIglh8IgoB8Ig+AAIg5jHIBFAAIAeB2IAgh2IA+AAIAhB0IAeh0IA7AAIg4DHg");
        this.shape_111.setTransform(-393.05, -126.95);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_111
            }, {
                t: this.shape_110
            }, {
                t: this.shape_109
            }, {
                t: this.shape_108
            }, {
                t: this.shape_107
            }, {
                t: this.shape_106
            }, {
                t: this.shape_105
            }, {
                t: this.shape_104
            }, {
                t: this.shape_103
            }, {
                t: this.shape_102
            }, {
                t: this.shape_101
            }, {
                t: this.shape_100
            }, {
                t: this.shape_99
            }, {
                t: this.shape_98
            }, {
                t: this.shape_97
            }, {
                t: this.shape_96
            }, {
                t: this.shape_95
            }, {
                t: this.shape_94
            }, {
                t: this.shape_93
            }, {
                t: this.shape_92
            }, {
                t: this.shape_91
            }, {
                t: this.shape_90
            }, {
                t: this.shape_89
            }, {
                t: this.shape_88
            }, {
                t: this.shape_87
            }, {
                t: this.shape_86
            }, {
                t: this.shape_85
            }, {
                t: this.shape_84
            }, {
                t: this.shape_83
            }, {
                t: this.shape_82
            }, {
                t: this.shape_81
            }, {
                t: this.shape_80
            }, {
                t: this.shape_79
            }, {
                t: this.shape_78
            }, {
                t: this.shape_77
            }, {
                t: this.shape_76
            }, {
                t: this.shape_75
            }, {
                t: this.shape_74
            }, {
                t: this.shape_73
            }, {
                t: this.shape_72
            }, {
                t: this.shape_71
            }, {
                t: this.shape_70
            }, {
                t: this.shape_69
            }, {
                t: this.shape_68
            }, {
                t: this.shape_67
            }, {
                t: this.shape_66
            }, {
                t: this.shape_65
            }, {
                t: this.shape_64
            }, {
                t: this.shape_63
            }, {
                t: this.shape_62
            }, {
                t: this.shape_61
            }, {
                t: this.shape_60
            }, {
                t: this.shape_59
            }, {
                t: this.shape_58
            }, {
                t: this.shape_57
            }, {
                t: this.shape_56
            }, {
                t: this.shape_55
            }, {
                t: this.shape_54
            }, {
                t: this.shape_53
            }, {
                t: this.shape_52
            }, {
                t: this.shape_51
            }, {
                t: this.shape_50
            }, {
                t: this.shape_49
            }, {
                t: this.shape_48
            }, {
                t: this.shape_47
            }, {
                t: this.shape_46
            }, {
                t: this.shape_45
            }, {
                t: this.shape_44
            }, {
                t: this.shape_43
            }, {
                t: this.shape_42
            }, {
                t: this.shape_41
            }, {
                t: this.shape_40
            }, {
                t: this.shape_39
            }, {
                t: this.shape_38
            }, {
                t: this.shape_37
            }, {
                t: this.shape_36
            }, {
                t: this.shape_35
            }, {
                t: this.shape_34
            }, {
                t: this.shape_33
            }, {
                t: this.shape_32
            }, {
                t: this.shape_31
            }, {
                t: this.shape_30
            }, {
                t: this.shape_29
            }, {
                t: this.shape_28
            }, {
                t: this.shape_27
            }, {
                t: this.shape_26
            }, {
                t: this.shape_25
            }, {
                t: this.shape_24
            }, {
                t: this.shape_23
            }, {
                t: this.shape_22
            }, {
                t: this.shape_21
            }, {
                t: this.shape_20
            }, {
                t: this.shape_19
            }, {
                t: this.shape_18
            }, {
                t: this.shape_17
            }, {
                t: this.shape_16
            }, {
                t: this.shape_15
            }, {
                t: this.shape_14
            }, {
                t: this.shape_13
            }, {
                t: this.shape_12
            }, {
                t: this.shape_11
            }, {
                t: this.shape_10
            }, {
                t: this.shape_9
            }, {
                t: this.shape_8
            }, {
                t: this.shape_7
            }, {
                t: this.shape_6
            }, {
                t: this.shape_5
            }, {
                t: this.shape_4
            }, {
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

        // Layer 1
        this.shape_112 = new cjs.Shape();
        this.shape_112.graphics.f("#2492FF").s().p("AgIALIAAgVIASAAIAAAVg");
        this.shape_112.setTransform(14.6, -65.625);

        this.shape_113 = new cjs.Shape();
        this.shape_113.graphics.f("#2492FF").s().p("AgXBFQgLgBgGgGQgGgFAAgIQAAgIAHgFQAGgFANAAQgKgBgGgFQgFgDAAgIQAAgFAFgEQAFgEAHgBQgGgDgDgGQgDgFAAgHQAAgJAFgGQAFgGAIgFQAJgDAKAAIAKABIAIACIACgDIABgEQAAAAAAgBQAAgBgBAAQAAgBAAAAQAAgBgBAAQgBgCgDgBIAMgKQAEACACADQADADAAAEQAAAEgDAEQgDAEgGADQAHAEADAGQAEAGAAAHQAAAIgFAGQgEAHgIADQgJAEgMAAIgJgBIgKgCIgEACQgCADAAADQAAADAEACQAFADAGgBIASAAQAUAAAJAHQAJAGAAAMQAAAJgGAGQgHAGgKAEQgLADgNAAQgNAAgKgDgAgVAlQgGADAAAHQAAAHAIAEQAHADAMAAQAOAAAHgEQAHgFAAgGQAAgGgEgDQgFgDgJAAIgNAAQgMAAgGADgAgJgkQgEADgCADQgCAEAAAFQAAAFACADQACAEAEADQAFACAFAAQAGAAAEgCQAFgDACgEQACgDAAgFQAAgFgCgEQgCgDgFgDQgEgCgGgBQgFABgFACg");
        this.shape_113.setTransform(7.175, -68.4);

        this.shape_114 = new cjs.Shape();
        this.shape_114.graphics.f("#2492FF").s().p("AAVAtIAAg1QAAgKgEgFQgFgFgIAAQgGABgGAGQgGAGgDALQgDAJAAANIAAAbIgTAAIAAhXIAMAAIAEAhQABgKAEgIQAEgIAHgEQAHgFAJAAQAPAAAHAJQAJAKgBAQIAAA2g");
        this.shape_114.setTransform(-3.4, -69.025);

        this.shape_115 = new cjs.Shape();
        this.shape_115.graphics.f("#2492FF").s().p("AgIA/IAAhXIARAAIAABXgAgIgnIAAgXIARAAIAAAXg");
        this.shape_115.setTransform(-11.275, -70.825);

        this.shape_116 = new cjs.Shape();
        this.shape_116.graphics.f("#2492FF").s().p("AgUAoQgKgGgGgKQgGgKAAgOQAAgNAGgKQAGgKAKgGQAKgGAKAAQAMAAAKAGQAJAGAGAKQAGAKAAANQAAAOgGAKQgGAKgJAGQgKAGgMAAQgKAAgKgGgAgLgaQgHAEgCAHQgDAHgBAIQABAJADAHQACAHAHAEQAFAFAGAAQAHAAAGgFQAGgEADgHQADgHAAgJQAAgIgDgHQgDgHgGgEQgGgFgHAAQgGAAgFAFg");
        this.shape_116.setTransform(-18.75, -68.925);

        this.shape_117 = new cjs.Shape();
        this.shape_117.graphics.f("#2492FF").s().p("AgYA6QgIgGgEgLQgFgKABgNQAAgNADgJQAEgLAIgGQAIgGAMAAQAHAAAFADQAHADADAFQAFAFABAGIAAg6IATAAIAAB9IgLAAIgFgZQgBAFgDAHQgEAGgGAEQgHAFgIAAQgMAAgJgGgAgQgEQgGAIAAAOQAAAOAGAJQAFAIALAAQAGAAAFgEQAFgDADgHQAEgHAAgKQAAgJgEgHQgDgGgFgEQgFgEgGAAQgKAAgGAIg");
        this.shape_117.setTransform(-29.45, -70.725);

        this.shape_118 = new cjs.Shape();
        this.shape_118.graphics.f("#2492FF").s().p("AgMAsQgIgDgGgEQgGgEgEgFIAJgKQAFAGAJAEQAHAFAKAAQAHAAAEgDQADgCAAgFIgBgFQgCgCgFgDIgLgEQgNgEgHgEQgHgEgCgFQgDgGAAgGQAAgMAKgGQAIgHAPAAQALAAAIAEQAKAEAIAIIgJALQgGgGgHgEQgIgEgHAAQgHAAgEACQgEADAAAFQAAAEACADIAGAEIANAEIASAHQAGADADAFQADAFAAAHQAAAMgJAHQgIAHgRAAQgHAAgHgCg");
        this.shape_118.setTransform(-42.95, -68.925);

        this.shape_119 = new cjs.Shape();
        this.shape_119.graphics.f("#2492FF").s().p("AgIA/IAAhXIARAAIAABXgAgIgnIAAgXIARAAIAAAXg");
        this.shape_119.setTransform(-50.025, -70.825);

        this.shape_120 = new cjs.Shape();
        this.shape_120.graphics.f("#2492FF").s().p("AgRApQgKgFgGgLQgFgKAAgPQAAgNAFgKQAGgLAJgFQAKgGALAAQAQAAAKAJQAJAKAAARIgBAHIgBAHIg2AAQgBANAIAHQAGAIALAAQAIAAAEgFQAFgEABgJIAPAFQAAAJgFAGQgFAGgIACQgHADgKAAQgMAAgJgFgAgIgdQgEAEgDAFQgDAGAAAHIAmAAIAAgDIABgDQAAgIgEgGQgGgFgIAAQgGAAgFADg");
        this.shape_120.setTransform(-61.25, -68.925);

        this.shape_121 = new cjs.Shape();
        this.shape_121.graphics.f("#2492FF").s().p("AgTAoQgKgGgFgKQgFgKAAgOQAAgNAFgKQAFgKAJgGQAKgGANAAQAPAAAJAHQAJAIACAMIgQAFQgBgIgFgFQgFgFgJAAQgHAAgFAEQgFAFgDAHQgDAHAAAIQAAAJAEAHQADAHAGAFQAFAEAIAAQAJAAAFgFQAEgFACgJIAPAFQgCAOgJAHQgJAHgQAAQgNAAgKgGg");
        this.shape_121.setTransform(-70.625, -68.925);

        this.shape_122 = new cjs.Shape();
        this.shape_122.graphics.f("#2492FF").s().p("AAVAtIAAg1QAAgKgEgFQgFgFgIAAQgGABgGAGQgGAGgDALQgDAJAAANIAAAbIgTAAIAAhXIAMAAIAEAhQABgKAEgIQAEgIAHgEQAHgFAJAAQAPAAAHAJQAJAKgBAQIAAA2g");
        this.shape_122.setTransform(-80.8, -69.025);

        this.shape_123 = new cjs.Shape();
        this.shape_123.graphics.f("#2492FF").s().p("AgRApQgKgFgGgLQgFgKAAgPQAAgNAFgKQAGgLAJgFQAKgGALAAQAQAAAKAJQAJAKAAARIgBAHIgBAHIg2AAQgBANAIAHQAGAIALAAQAIAAAEgFQAFgEABgJIAPAFQAAAJgFAGQgFAGgIACQgHADgKAAQgMAAgJgFgAgIgdQgEAEgDAFQgDAGAAAHIAmAAIAAgDIABgDQAAgIgEgGQgGgFgIAAQgGAAgFADg");
        this.shape_123.setTransform(-90.95, -68.925);

        this.shape_124 = new cjs.Shape();
        this.shape_124.graphics.f("#2492FF").s().p("AgHAzQgGgGAAgMIAAg0IgOAAIAAgMIAOAAIAAgZIASgCIAAAbIAXAAIAAAMIgXAAIAAA0QAAAEACAEQABADAHAAIAGAAIAHgBIAAAMQgDACgFABIgKABQgMAAgFgIg");
        this.shape_124.setTransform(-99.05, -70.2);

        this.shape_125 = new cjs.Shape();
        this.shape_125.graphics.f("#2492FF").s().p("AAVAtIAAg1QAAgKgFgFQgEgFgIAAQgGABgGAGQgGAGgDALQgDAJAAANIAAAbIgTAAIAAhXIALAAIAFAhQABgKAEgIQAEgIAHgEQAHgFAJAAQAPAAAHAJQAJAKgBAQIAAA2g");
        this.shape_125.setTransform(-107.45, -69.025);

        this.shape_126 = new cjs.Shape();
        this.shape_126.graphics.f("#2492FF").s().p("AgRApQgKgFgGgLQgFgKAAgPQAAgNAFgKQAGgLAJgFQAKgGALAAQAQAAAKAJQAJAKAAARIgBAHIAAAHIg3AAQAAANAGAHQAIAIAJAAQAKAAAEgFQAEgEAAgJIAQAFQAAAJgFAGQgFAGgIACQgHADgKAAQgLAAgKgFgAgHgdQgFAEgDAFQgDAGAAAHIAmAAIAAgDIABgDQAAgIgEgGQgGgFgIAAQgGAAgEADg");
        this.shape_126.setTransform(-117.6, -68.925);

        this.shape_127 = new cjs.Shape();
        this.shape_127.graphics.f("#2492FF").s().p("AgNAsQgHgDgGgEQgGgEgEgFIAJgKQAFAGAIAEQAJAFAIAAQAIAAADgDQAFgCAAgFIgCgFQgCgCgEgDIgMgEQgNgEgHgEQgHgEgDgFQgCgGAAgGQAAgMAKgGQAIgHAPAAQAKAAAKAEQAJAEAIAIIgJALQgGgGgIgEQgGgEgIAAQgGAAgFACQgEADAAAFQAAAEACADIAHAEIALAEIASAHQAHADADAFQADAFAAAHQAAAMgIAHQgJAHgRAAQgHAAgIgCg");
        this.shape_127.setTransform(-126.8, -68.925);

        this.shape_128 = new cjs.Shape();
        this.shape_128.graphics.f("#2492FF").s().p("AgkAoQgHgGAAgLQAAgOALgGQALgFATAAIAGAAIAIABIAAgKQABgKgFgFQgEgFgJAAQgKAAgEADQgGADAAAGIAAADIACAEIgQAHIgDgHIAAgGQAAgIAFgGQAEgGAIgDQAJgEALAAQANAAAIAFQAHAEAEAIQADAJAAAKIAAAgQAAAEACADQABADAGAAIADAAIACgBIAAAKIgEACQgCACgEAAQgJAAgGgFQgEgFAAgJQgFAKgHAEQgHAFgMAAQgMAAgIgGgAgKAJQgIADgDADQgEADAAAFQAAAFAEADQACACAHABQALgBAGgGQAHgHAAgMIAAgBQgOAAgIACg");
        this.shape_128.setTransform(-140.35, -68.925);

        this.shape_129 = new cjs.Shape();
        this.shape_129.graphics.f("#2492FF").s().p("AgOBAIAAhLIgPAAIAAgMIAOAAIgCgIIgBgHQAAgMAHgGQAGgHAMAAQAHAAAGACQAFACAFAFIgHAKIgGgEIgHgCQgGABgCADQgDADABAFIAAAIIACAHIAYAAIAAAMIgXAAIAABLg");
        this.shape_129.setTransform(-152.65, -70.925);

        this.shape_130 = new cjs.Shape();
        this.shape_130.graphics.f("#2492FF").s().p("AgVAoQgJgGgGgKQgGgKAAgOQAAgNAGgKQAGgKAJgGQALgGAKAAQAMAAAKAGQAJAGAGAKQAGAKAAANQAAAOgGAKQgGAKgJAGQgKAGgMAAQgKAAgLgGgAgMgaQgFAEgEAHQgCAHAAAIQAAAJACAHQAEAHAFAEQAGAFAGAAQAIAAAFgFQAGgEADgHQACgHAAgJQAAgIgCgHQgDgHgGgEQgFgFgIAAQgGAAgGAFg");
        this.shape_130.setTransform(-161.1, -68.925);

        this.shape_131 = new cjs.Shape();
        this.shape_131.graphics.f("#2492FF").s().p("AgHAzQgGgGABgMIAAg0IgPAAIAAgMIAPAAIAAgZIARgCIAAAbIAXAAIAAAMIgXAAIAAA0QAAAEACAEQABADAHAAIAGAAIAHgBIAAAMQgDACgFABIgKABQgMAAgFgIg");
        this.shape_131.setTransform(-173.65, -70.2);

        this.shape_132 = new cjs.Shape();
        this.shape_132.graphics.f("#2492FF").s().p("AgTAoQgKgGgFgKQgFgKAAgOQAAgNAFgKQAFgKAJgGQAKgGANAAQAPAAAJAHQAJAIACAMIgQAFQgBgIgFgFQgFgFgJAAQgHAAgFAEQgFAFgDAHQgDAHAAAIQAAAJAEAHQADAHAGAFQAFAEAIAAQAJAAAFgFQAEgFACgJIAPAFQgCAOgJAHQgJAHgQAAQgNAAgKgGg");
        this.shape_132.setTransform(-181.375, -68.925);

        this.shape_133 = new cjs.Shape();
        this.shape_133.graphics.f("#2492FF").s().p("AgSApQgJgFgFgLQgGgKAAgPQAAgNAGgKQAEgLAKgFQAJgGAMAAQAQAAAKAJQAJAKAAARIAAAHIgCAHIg3AAQAAANAHAHQAIAIAJAAQAKAAADgFQAFgEAAgJIAQAFQgBAJgFAGQgEAGgHACQgIADgJAAQgMAAgLgFgAgIgdQgFAEgCAFQgDAGgBAHIAoAAIAAgDIAAgDQAAgIgFgGQgEgFgJAAQgGAAgFADg");
        this.shape_133.setTransform(-190.9, -68.925);

        this.shape_134 = new cjs.Shape();
        this.shape_134.graphics.f("#2492FF").s().p("AgKBPIgHgCIABgLIAEAAIAEABQAEAAACgCQACgCAAgFIAAhjIARAAIAABhQAAALgEAGQgFAHgKAAIgIgBgAAAg3IAAgYIARAAIAAAYg");
        this.shape_134.setTransform(-198.75, -69.175);

        this.shape_135 = new cjs.Shape();
        this.shape_135.graphics.f("#2492FF").s().p("AgLA7QgHgEgDgGQgDgHgCgFIgDAZIgMAAIAAh9IATAAIAAA6QACgGADgFQAFgFAFgDQAHgDAGAAQALAAAJAGQAHAGAEALQAEAJABANQAAANgFAKQgFALgIAGQgJAGgMAAQgIAAgGgFgAgKgIQgGADgDAGQgDAHAAAKQAAAKADAHQADAHAGADQAFAEAFAAQAKAAAHgIQAGgJAAgOQAAgOgGgIQgHgIgKAAQgFAAgFAEg");
        this.shape_135.setTransform(-205.25, -70.725);

        this.shape_136 = new cjs.Shape();
        this.shape_136.graphics.f("#2492FF").s().p("AgfAkQgHgKgBgQIAAg2IATAAIAAA1QAAAKAFAFQAEAFAHAAQAIgBAGgGQAFgGADgLQADgJAAgNIAAgbIASAAIAABXIgKAAIgFghQgBAKgEAIQgEAIgHAEQgHAFgIAAQgPAAgJgJg");
        this.shape_136.setTransform(-216.35, -68.825);

        this.shape_137 = new cjs.Shape();
        this.shape_137.graphics.f("#2492FF").s().p("AgMAsQgIgDgGgEQgGgEgEgFIAJgKQAFAGAJAEQAHAFAKAAQAHAAAEgDQADgCAAgFIgBgFQgCgCgFgDIgLgEQgNgEgHgEQgHgEgCgFQgDgGAAgGQABgMAIgGQAJgHAPAAQAKAAAJAEQAKAEAIAIIgJALQgGgGgHgEQgIgEgHAAQgHAAgDACQgFADAAAFQAAAEACADIAGAEIANAEIASAHQAGADADAFQADAFAAAHQAAAMgJAHQgIAHgRAAQgHAAgHgCg");
        this.shape_137.setTransform(-226.2, -68.925);

        this.shape_138 = new cjs.Shape();
        this.shape_138.graphics.f("#2492FF").s().p("AgRApQgKgFgGgLQgFgKAAgPQAAgNAFgKQAFgLAKgFQAKgGALAAQARAAAJAJQAJAKAAARIAAAHIgBAHIg3AAQAAANAGAHQAIAIAJAAQAJAAAFgFQAEgEAAgJIAQAFQAAAJgGAGQgEAGgIACQgHADgKAAQgMAAgJgFgAgHgdQgFAEgDAFQgDAGAAAHIAmAAIAAgDIABgDQAAgIgEgGQgGgFgIAAQgGAAgEADg");
        this.shape_138.setTransform(-239.65, -68.925);

        this.shape_139 = new cjs.Shape();
        this.shape_139.graphics.f("#2492FF").s().p("AAVA/IAAg2QAAgJgEgFQgFgFgHAAQgIAAgFAGQgGAFgDAKQgDAKAAAOIAAAcIgSAAIAAh9IASAAIAAA+QACgLAIgHQAIgIAKAAQAQAAAIAJQAHAKAAAPIAAA3g");
        this.shape_139.setTransform(-249.7, -70.825);

        this.shape_140 = new cjs.Shape();
        this.shape_140.graphics.f("#2492FF").s().p("AgHAzQgFgGgBgMIAAg0IgOAAIAAgMIAOAAIAAgZIASgCIAAAbIAXAAIAAAMIgXAAIAAA0QgBAEACAEQADADAFAAIAHAAIAIgBIgBAMQgDACgFABIgJABQgMAAgGgIg");
        this.shape_140.setTransform(-258.55, -70.2);

        this.shape_141 = new cjs.Shape();
        this.shape_141.graphics.f("#2492FF").s().p("AgHAzQgFgGgBgMIAAg0IgPAAIAAgMIAPAAIAAgZIASgCIAAAbIAXAAIAAAMIgXAAIAAA0QAAAEABAEQADADAFAAIAIAAIAHgBIgBAMQgDACgFABIgJABQgMAAgGgIg");
        this.shape_141.setTransform(-269.1, -70.2);

        this.shape_142 = new cjs.Shape();
        this.shape_142.graphics.f("#2492FF").s().p("AgkAoQgGgGgBgLQAAgOALgGQALgFATAAIAGAAIAJABIAAgKQAAgKgFgFQgEgFgJAAQgKAAgFADQgFADAAAGIAAADIACAEIgQAHIgCgHIgBgGQAAgIAEgGQAFgGAIgDQAJgEAMAAQAMAAAIAFQAIAEADAIQAEAJAAAKIAAAgQAAAEABADQABADAGAAIADAAIABgBIAAAKIgDACQgCACgEAAQgJAAgGgFQgEgFAAgJQgEAKgIAEQgGAFgNAAQgMAAgIgGgAgKAJQgIADgDADQgDADgBAFQABAFADADQACACAHABQALgBAGgGQAHgHABgMIAAgBQgPAAgIACg");
        this.shape_142.setTransform(-276.95, -68.925);

        this.shape_143 = new cjs.Shape();
        this.shape_143.graphics.f("#2492FF").s().p("AAVA/IAAg2QAAgJgFgFQgEgFgHAAQgIAAgFAGQgGAFgDAKQgDAKAAAOIAAAcIgSAAIAAh9IASAAIAAA+QADgLAHgHQAHgIALAAQAQAAAIAJQAHAKABAPIAAA3g");
        this.shape_143.setTransform(-287.85, -70.825);

        this.shape_144 = new cjs.Shape();
        this.shape_144.graphics.f("#2492FF").s().p("AAWAsIgWhHIgVBHIgOAAIgfhXIARAAIAUBBIAVhBIAQAAIAWBBIAUhBIARAAIgfBXg");
        this.shape_144.setTransform(-300.125, -68.925);

        this.shape_145 = new cjs.Shape();
        this.shape_145.graphics.f("#2492FF").s().p("AgNAsQgHgDgGgEQgGgEgEgFIAJgKQAGAGAHAEQAJAFAIAAQAIAAADgDQAFgCAAgFIgCgFQgCgCgFgDIgLgEQgNgEgHgEQgHgEgDgFQgCgGAAgGQAAgMAJgGQAJgHAPAAQAKAAAJAEQAKAEAIAIIgJALQgGgGgIgEQgGgEgIAAQgGAAgEACQgFADAAAFQAAAEACADIAGAEIAMAEIASAHQAHADADAFQADAFAAAHQAAAMgIAHQgJAHgRAAQgHAAgIgCg");
        this.shape_145.setTransform(-315.6, -68.925);

        this.shape_146 = new cjs.Shape();
        this.shape_146.graphics.f("#2492FF").s().p("AgIA/IAAh9IARAAIAAB9g");
        this.shape_146.setTransform(-322.675, -70.825);

        this.shape_147 = new cjs.Shape();
        this.shape_147.graphics.f("#2492FF").s().p("AgIA/IAAh9IARAAIAAB9g");
        this.shape_147.setTransform(-327.525, -70.825);

        this.shape_148 = new cjs.Shape();
        this.shape_148.graphics.f("#2492FF").s().p("AgSApQgJgFgGgLQgFgKAAgPQAAgNAFgKQAGgLAJgFQAJgGAMAAQAQAAAKAJQAJAKAAARIgBAHIgBAHIg3AAQAAANAIAHQAGAIALAAQAIAAAEgFQAFgEABgJIAPAFQgBAJgEAGQgFAGgHACQgIADgJAAQgMAAgLgFgAgIgdQgEAEgDAFQgDAGgBAHIAnAAIAAgDIABgDQAAgIgFgGQgEgFgJAAQgGAAgFADg");
        this.shape_148.setTransform(-334.65, -68.925);

        this.shape_149 = new cjs.Shape();
        this.shape_149.graphics.f("#2492FF").s().p("AgHAzQgGgGABgMIAAg0IgQAAIAAgMIAQAAIAAgZIARgCIAAAbIAXAAIAAAMIgXAAIAAA0QAAAEACAEQABADAHAAIAHAAIAGgBIAAAMQgDACgFABIgKABQgMAAgFgIg");
        this.shape_149.setTransform(-342.75, -70.2);

        this.shape_150 = new cjs.Shape();
        this.shape_150.graphics.f("#66B3FF").s().p("AgCA8QgGgDgFgGQgEgGgCgIIgJAZIgWAAIAAh9IAnAAIAAA4IAGgKQAEgFAEgCQAGgDAHAAQAMAAAIAGQAIAHAEAKQADAKAAAMQAAAMgDAKQgEALgJAGQgIAHgOAAQgJAAgGgEgAgIABQgDAGAAALQAAALADAGQADAGAFAAQAGAAADgGQADgGAAgLQAAgLgDgGQgDgFgGAAQgFAAgDAFg");
        this.shape_150.setTransform(-355.425, -70.725);

        this.shape_151 = new cjs.Shape();
        this.shape_151.graphics.f("#66B3FF").s().p("AgoAtIAAhXIAdAAIAGAlQABgMADgJQACgJAGgEQAGgFAHAAQALAAAFAGQAFAGAAAJQAAAHgDAIQgCAHgFAHIgRgCIABgEIAAgEQAAgDgBgDQgBgCgEAAQgGAAgCAKQgCAIAAARIAAAWg");
        this.shape_151.setTransform(-365.675, -69.025);

        this.shape_152 = new cjs.Shape();
        this.shape_152.graphics.f("#66B3FF").s().p("AgYAoQgLgGgFgKQgFgLAAgNQAAgMAGgKQAFgKALgHQALgGAQAAQAUAAALAKQALAKAAASIAAAGIgCAGIgxAAQAAAJADAFQACAGAHAAQAFAAACgDQABgCAAgEIAAgBIAAgCIAeADIAAACIAAADQAAAJgFAGQgGAFgJADQgJACgNAAQgQAAgLgGgAAAgUIgEAGQgBADAAAFIASAAIABgHQAAgEgCgDQgCgDgEAAQgEAAgCADg");
        this.shape_152.setTransform(-375.8273, -68.925);

        this.shape_153 = new cjs.Shape();
        this.shape_153.graphics.f("#66B3FF").s().p("AgSAsIgihXIAmAAIAQA6IARg6IAiAAIggBXg");
        this.shape_153.setTransform(-385.925, -68.925);

        this.shape_154 = new cjs.Shape();
        this.shape_154.graphics.f("#2492FF").s().p("AAoA/IgKgbIg7AAIgKAbIgTAAIAxh9IATAAIAxB9gAAZAUIgZhCIgXBCIAwAAg");
        this.shape_154.setTransform(-401.825, -70.825);

        this.shape_155 = new cjs.Shape();
        this.shape_155.graphics.f("#2492FF").s().p("AgJALIAAgVIATAAIAAAVg");
        this.shape_155.setTransform(-117, -89.475);

        this.shape_156 = new cjs.Shape();
        this.shape_156.graphics.f("#2492FF").s().p("AAVAtIAAg1QAAgKgEgFQgFgFgIAAQgGABgGAGQgGAGgDALQgDAJAAANIAAAbIgTAAIAAhXIAMAAIAEAhQABgKAEgIQAEgIAHgEQAHgFAJAAQAPAAAHAJQAJAKgBAQIAAA2g");
        this.shape_156.setTransform(-124.9, -92.875);

        this.shape_157 = new cjs.Shape();
        this.shape_157.graphics.f("#2492FF").s().p("AgUAoQgKgGgGgKQgFgKgBgOQABgNAFgKQAGgKAKgGQAJgGALAAQAMAAAJAGQAKAGAGAKQAGAKAAANQAAAOgGAKQgGAKgKAGQgJAGgMAAQgLAAgJgGgAgLgaQgHAEgCAHQgEAHAAAIQAAAJAEAHQACAHAHAEQAFAFAGAAQAIAAAFgFQAFgEADgHQAEgHAAgJQAAgIgEgHQgDgHgFgEQgFgFgIAAQgGAAgFAFg");
        this.shape_157.setTransform(-135.4, -92.775);

        this.shape_158 = new cjs.Shape();
        this.shape_158.graphics.f("#2492FF").s().p("AgIA/IAAhXIARAAIAABXgAgIgnIAAgXIARAAIAAAXg");
        this.shape_158.setTransform(-142.875, -94.675);

        this.shape_159 = new cjs.Shape();
        this.shape_159.graphics.f("#2492FF").s().p("AgHAzQgGgGABgMIAAg0IgQAAIAAgMIAQAAIAAgZIARgCIAAAbIAXAAIAAAMIgXAAIAAA0QgBAEACAEQACADAHAAIAHAAIAGgBIAAAMQgDACgFABIgKABQgMAAgFgIg");
        this.shape_159.setTransform(-148.7, -94.05);

        this.shape_160 = new cjs.Shape();
        this.shape_160.graphics.f("#2492FF").s().p("AgTAoQgKgGgFgKQgFgKAAgOQAAgNAFgKQAFgKAJgGQAKgGANAAQAPAAAJAHQAJAIACAMIgQAFQgBgIgFgFQgFgFgJAAQgHAAgFAEQgFAFgDAHQgDAHAAAIQAAAJAEAHQADAHAGAFQAFAEAIAAQAJAAAFgFQAEgFACgJIAPAFQgCAOgJAHQgJAHgQAAQgNAAgKgGg");
        this.shape_160.setTransform(-156.425, -92.775);

        this.shape_161 = new cjs.Shape();
        this.shape_161.graphics.f("#2492FF").s().p("AgkAoQgGgGAAgLQAAgOAKgGQALgFASAAIAHAAIAJABIAAgKQgBgKgEgFQgEgFgJAAQgJAAgGADQgFADAAAGIABADIABAEIgRAHIgBgHIgBgGQAAgIAEgGQAFgGAJgDQAHgEANAAQAMAAAIAFQAHAEAEAIQADAJABAKIAAAgQgBAEACADQACADAFAAIACAAIACgBIAAAKIgDACQgDACgDAAQgKAAgEgFQgGgFAAgJQgDAKgIAEQgGAFgMAAQgNAAgIgGgAgKAJQgIADgEADQgCADAAAFQAAAFACADQAEACAFABQAMgBAGgGQAHgHABgMIAAgBQgPAAgIACg");
        this.shape_161.setTransform(-166.05, -92.775);

        this.shape_162 = new cjs.Shape();
        this.shape_162.graphics.f("#2492FF").s().p("AgMAsQgIgDgGgEQgGgEgEgFIAJgKQAFAGAJAEQAHAFAKAAQAHAAAEgDQADgCAAgFIgBgFQgCgCgFgDIgLgEQgNgEgHgEQgHgEgCgFQgDgGAAgGQAAgMAKgGQAIgHAPAAQALAAAIAEQAKAEAIAIIgJALQgGgGgHgEQgIgEgHAAQgHAAgEACQgEADAAAFQAAAEACADIAGAEIANAEIASAHQAGADADAFQADAFAAAHQAAAMgJAHQgIAHgRAAQgHAAgHgCg");
        this.shape_162.setTransform(-180.2, -92.775);

        this.shape_163 = new cjs.Shape();
        this.shape_163.graphics.f("#2492FF").s().p("AAWAsIgWhHIgVBHIgOAAIgfhXIARAAIAUBBIAVhBIAQAAIAWBBIAUhBIARAAIgfBXg");
        this.shape_163.setTransform(-191.675, -92.775);

        this.shape_164 = new cjs.Shape();
        this.shape_164.graphics.f("#2492FF").s().p("AgUAoQgKgGgGgKQgGgKAAgOQAAgNAGgKQAGgKAKgGQAKgGAKAAQAMAAAKAGQAJAGAGAKQAGAKAAANQAAAOgGAKQgGAKgJAGQgKAGgMAAQgKAAgKgGgAgLgaQgHAEgCAHQgDAHAAAIQAAAJADAHQACAHAHAEQAFAFAGAAQAHAAAGgFQAFgEAEgHQACgHAAgJQAAgIgCgHQgEgHgFgEQgGgFgHAAQgGAAgFAFg");
        this.shape_164.setTransform(-203.6, -92.775);

        this.shape_165 = new cjs.Shape();
        this.shape_165.graphics.f("#2492FF").s().p("AAVA/IAAg2QAAgJgEgFQgFgFgIAAQgGAAgGAGQgGAFgDAKQgDAKAAAOIAAAcIgTAAIAAh9IATAAIAAA+QACgLAIgHQAIgIALAAQAPAAAHAJQAJAKgBAPIAAA3g");
        this.shape_165.setTransform(-214, -94.675);

        this.shape_166 = new cjs.Shape();
        this.shape_166.graphics.f("#2492FF").s().p("AgMAsQgIgDgGgEQgGgEgEgFIAJgKQAFAGAJAEQAHAFAKAAQAHAAAEgDQADgCAAgFIgBgFQgCgCgFgDIgLgEQgNgEgHgEQgHgEgCgFQgDgGAAgGQABgMAIgGQAJgHAPAAQAKAAAJAEQAKAEAIAIIgJALQgGgGgHgEQgIgEgHAAQgHAAgDACQgFADAAAFQAAAEACADIAGAEIANAEIASAHQAGADADAFQADAFAAAHQAAAMgJAHQgIAHgRAAQgHAAgHgCg");
        this.shape_166.setTransform(-223.95, -92.775);

        this.shape_167 = new cjs.Shape();
        this.shape_167.graphics.f("#2492FF").s().p("AgHAzQgGgGABgMIAAg0IgQAAIAAgMIAQAAIAAgZIARgCIAAAbIAXAAIAAAMIgXAAIAAA0QAAAEACAEQABADAHAAIAHAAIAGgBIAAAMQgDACgFABIgKABQgMAAgFgIg");
        this.shape_167.setTransform(-236.1, -94.05);

        this.shape_168 = new cjs.Shape();
        this.shape_168.graphics.f("#2492FF").s().p("AgjAoQgIgGAAgLQAAgOALgGQALgFATAAIAGAAIAIABIAAgKQABgKgFgFQgEgFgJAAQgKAAgEADQgGADAAAGIAAADIACAEIgRAHIgCgHIAAgGQAAgIAFgGQAEgGAIgDQAIgEAMAAQANAAAIAFQAIAEADAIQAEAJgBAKIAAAgQAAAEACADQABADAGAAIADAAIACgBIAAAKIgEACQgDACgDAAQgJAAgGgFQgEgFAAgJQgFAKgHAEQgHAFgMAAQgMAAgHgGgAgKAJQgIADgEADQgDADAAAFQAAAFADADQAEACAFABQAMgBAGgGQAHgHAAgMIAAgBQgNAAgJACg");
        this.shape_168.setTransform(-243.95, -92.775);

        this.shape_169 = new cjs.Shape();
        this.shape_169.graphics.f("#2492FF").s().p("AAVA/IAAg2QAAgJgEgFQgFgFgIAAQgGAAgGAGQgGAFgDAKQgDAKAAAOIAAAcIgTAAIAAh9IATAAIAAA+QADgLAHgHQAIgIALAAQAPAAAHAJQAJAKgBAPIAAA3g");
        this.shape_169.setTransform(-254.85, -94.675);

        this.shape_170 = new cjs.Shape();
        this.shape_170.graphics.f("#2492FF").s().p("AgHAzQgFgGgBgMIAAg0IgPAAIAAgMIAPAAIAAgZIASgCIAAAbIAXAAIAAAMIgXAAIAAA0QAAAEABAEQADADAFAAIAIAAIAHgBIgBAMQgDACgFABIgJABQgMAAgGgIg");
        this.shape_170.setTransform(-263.7, -94.05);

        this.shape_171 = new cjs.Shape();
        this.shape_171.graphics.f("#2492FF").s().p("AgYA6QgIgGgEgLQgFgKABgNQAAgNADgJQAEgLAIgGQAIgGAMAAQAHAAAFADQAHADADAFQAFAFABAGIAAg6IATAAIAAB9IgLAAIgFgZQAAAFgEAHQgEAGgGAEQgHAFgIAAQgMAAgJgGgAgQgEQgGAIAAAOQAAAOAGAJQAFAIALAAQAGAAAFgEQAFgDADgHQAEgHAAgKQAAgJgEgHQgDgGgFgEQgFgEgGAAQgKAAgGAIg");
        this.shape_171.setTransform(-276.5, -94.575);

        this.shape_172 = new cjs.Shape();
        this.shape_172.graphics.f("#2492FF").s().p("AgeAtIAAhXIALAAIAFAkQABgTAHgJQAGgKALAAQAKAAAFAGQAFAFAAAKIgBAJIgEAKIgQABIADgIIABgJQAAgEgBgCQgCgDgFAAQgFAAgCAFQgEAFgCAIQgDAJgBAIIgBATIAAAUg");
        this.shape_172.setTransform(-284.825, -92.875);

        this.shape_173 = new cjs.Shape();
        this.shape_173.graphics.f("#2492FF").s().p("AgUAoQgKgGgGgKQgGgKAAgOQAAgNAGgKQAGgKAKgGQAKgGAKAAQAMAAAKAGQAJAGAGAKQAGAKAAANQAAAOgGAKQgGAKgJAGQgKAGgMAAQgKAAgKgGgAgLgaQgHAEgCAHQgDAHAAAIQAAAJADAHQACAHAHAEQAFAFAGAAQAHAAAGgFQAFgEAEgHQACgHAAgJQAAgIgCgHQgEgHgFgEQgGgFgHAAQgGAAgFAFg");
        this.shape_173.setTransform(-294.5, -92.775);

        this.shape_174 = new cjs.Shape();
        this.shape_174.graphics.f("#2492FF").s().p("AAWAsIgWhHIgVBHIgOAAIgfhXIARAAIAUBBIAVhBIAQAAIAWBBIAUhBIARAAIgfBXg");
        this.shape_174.setTransform(-306.375, -92.775);

        this.shape_175 = new cjs.Shape();
        this.shape_175.graphics.f("#2492FF").s().p("AgkAoQgHgGAAgLQAAgOALgGQALgFATAAIAGAAIAIABIAAgKQABgKgFgFQgEgFgJAAQgKAAgEADQgGADAAAGIAAADIACAEIgQAHIgDgHIAAgGQAAgIAFgGQAEgGAIgDQAJgEALAAQANAAAIAFQAHAEAEAIQADAJAAAKIAAAgQAAAEACADQABADAGAAIADAAIACgBIAAAKIgEACQgCACgEAAQgJAAgGgFQgEgFAAgJQgFAKgHAEQgHAFgMAAQgMAAgIgGgAgKAJQgIADgDADQgEADAAAFQAAAFAEADQACACAHABQALgBAGgGQAHgHAAgMIAAgBQgOAAgIACg");
        this.shape_175.setTransform(-322.15, -92.775);

        this.shape_176 = new cjs.Shape();
        this.shape_176.graphics.f("#2492FF").s().p("AgNAsQgHgDgGgEQgGgEgEgFIAJgKQAGAGAHAEQAIAFAJAAQAIAAADgDQAFgCAAgFIgCgFQgCgCgFgDIgLgEQgNgEgHgEQgHgEgDgFQgCgGAAgGQAAgMAJgGQAJgHAPAAQAKAAAJAEQAKAEAIAIIgJALQgGgGgIgEQgGgEgIAAQgGAAgEACQgFADAAAFQAAAEACADIAGAEIAMAEIASAHQAHADADAFQADAFAAAHQAAAMgIAHQgJAHgRAAQgHAAgIgCg");
        this.shape_176.setTransform(-336.3, -92.775);

        this.shape_177 = new cjs.Shape();
        this.shape_177.graphics.f("#2492FF").s().p("AgIA/IAAhXIARAAIAABXgAgIgnIAAgXIARAAIAAAXg");
        this.shape_177.setTransform(-343.375, -94.675);

        this.shape_178 = new cjs.Shape();
        this.shape_178.graphics.f("#66B3FF").s().p("AgCA8QgGgDgFgGQgEgGgCgIIgJAZIgWAAIAAh9IAnAAIAAA4IAGgKQAEgFAEgCQAGgDAHAAQAMAAAIAGQAIAHAEAKQADAKAAAMQAAAMgDAKQgEALgJAGQgIAHgOAAQgJAAgGgEgAgIABQgDAGAAALQAAALADAGQADAGAFAAQAGAAADgGQADgGAAgLQAAgLgDgGQgDgFgGAAQgFAAgDAFg");
        this.shape_178.setTransform(-355.425, -94.575);

        this.shape_179 = new cjs.Shape();
        this.shape_179.graphics.f("#66B3FF").s().p("AgoAtIAAhXIAdAAIAGAlQABgMADgJQACgJAGgEQAGgFAHAAQALAAAFAGQAFAGAAAJQAAAHgDAIQgCAHgFAHIgRgCIABgEIAAgEQAAgDgBgDQgBgCgEAAQgGAAgCAKQgCAIAAARIAAAWg");
        this.shape_179.setTransform(-365.675, -92.875);

        this.shape_180 = new cjs.Shape();
        this.shape_180.graphics.f("#66B3FF").s().p("AgYAoQgLgGgFgKQgFgLAAgNQAAgMAGgKQAFgKALgHQALgGAQAAQAUAAALAKQALAKAAASIAAAGIgCAGIgxAAQAAAJADAFQACAGAHAAQAFAAACgDQABgCAAgEIAAgBIAAgCIAeADIAAACIAAADQAAAJgFAGQgGAFgJADQgJACgNAAQgQAAgLgGgAAAgUIgEAGQgBADAAAFIASAAIABgHQAAgEgCgDQgCgDgEAAQgEAAgCADg");
        this.shape_180.setTransform(-375.8273, -92.775);

        this.shape_181 = new cjs.Shape();
        this.shape_181.graphics.f("#66B3FF").s().p("AgSAsIgihXIAmAAIAQA6IARg6IAiAAIggBXg");
        this.shape_181.setTransform(-385.925, -92.775);

        this.shape_182 = new cjs.Shape();
        this.shape_182.graphics.f("#2492FF").s().p("AAoA/IgKgbIg7AAIgKAbIgTAAIAxh9IATAAIAxB9gAAZAUIgZhCIgXBCIAwAAg");
        this.shape_182.setTransform(-401.825, -94.675);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_182
            }, {
                t: this.shape_181
            }, {
                t: this.shape_180
            }, {
                t: this.shape_179
            }, {
                t: this.shape_178
            }, {
                t: this.shape_177
            }, {
                t: this.shape_176
            }, {
                t: this.shape_175
            }, {
                t: this.shape_174
            }, {
                t: this.shape_173
            }, {
                t: this.shape_172
            }, {
                t: this.shape_171
            }, {
                t: this.shape_170
            }, {
                t: this.shape_169
            }, {
                t: this.shape_168
            }, {
                t: this.shape_167
            }, {
                t: this.shape_166
            }, {
                t: this.shape_165
            }, {
                t: this.shape_164
            }, {
                t: this.shape_163
            }, {
                t: this.shape_162
            }, {
                t: this.shape_161
            }, {
                t: this.shape_160
            }, {
                t: this.shape_159
            }, {
                t: this.shape_158
            }, {
                t: this.shape_157
            }, {
                t: this.shape_156
            }, {
                t: this.shape_155
            }, {
                t: this.shape_154
            }, {
                t: this.shape_153
            }, {
                t: this.shape_152
            }, {
                t: this.shape_151
            }, {
                t: this.shape_150
            }, {
                t: this.shape_149
            }, {
                t: this.shape_148
            }, {
                t: this.shape_147
            }, {
                t: this.shape_146
            }, {
                t: this.shape_145
            }, {
                t: this.shape_144
            }, {
                t: this.shape_143
            }, {
                t: this.shape_142
            }, {
                t: this.shape_141
            }, {
                t: this.shape_140
            }, {
                t: this.shape_139
            }, {
                t: this.shape_138
            }, {
                t: this.shape_137
            }, {
                t: this.shape_136
            }, {
                t: this.shape_135
            }, {
                t: this.shape_134
            }, {
                t: this.shape_133
            }, {
                t: this.shape_132
            }, {
                t: this.shape_131
            }, {
                t: this.shape_130
            }, {
                t: this.shape_129
            }, {
                t: this.shape_128
            }, {
                t: this.shape_127
            }, {
                t: this.shape_126
            }, {
                t: this.shape_125
            }, {
                t: this.shape_124
            }, {
                t: this.shape_123
            }, {
                t: this.shape_122
            }, {
                t: this.shape_121
            }, {
                t: this.shape_120
            }, {
                t: this.shape_119
            }, {
                t: this.shape_118
            }, {
                t: this.shape_117
            }, {
                t: this.shape_116
            }, {
                t: this.shape_115
            }, {
                t: this.shape_114
            }, {
                t: this.shape_113
            }, {
                t: this.shape_112
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.text, new cjs.Rectangle(-411, -145.9, 574, 259.8), null);


    (lib.Symbol227 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AsRgeIYjAAIAAA9I4jAAg");
        this.shape.setTransform(-0.8, -17.375);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#000000").s().p("AsRAfIAAg9IYjAAIAAA9g");
        this.shape_1.setTransform(-0.8, -17.375);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();


    (lib.Symbol226 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("ADBAfImBAAIAAg9IGBAAg");
        this.shape.setTransform(-0.15, -17.375);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#000000").s().p("AjAAfIAAg9IGBAAIAAA9g");
        this.shape_1.setTransform(-0.15, -17.375);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();


    (lib.Symbol225 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AsRgeIYjAAIAAA9I4jAAg");
        this.shape.setTransform(-0.8, -17.375);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#000000").s().p("AsRAfIAAg9IYjAAIAAA9g");
        this.shape_1.setTransform(-0.8, -17.375);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();


    (lib.Symbol79 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // timeline functions:
        this.frame_0 = function() {
            this.stop();
        }
        this.frame_2 = function() {
            playSound("Symbol78");
        }
        this.frame_6 = function() {
            this.gotoAndStop(0);
        }

        // actions tween:
        this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2).call(this.frame_2).wait(4).call(this.frame_6).wait(15));

        // Layer_4
        this.instance = new lib.arm_1();
        this.instance.parent = this;
        this.instance.setTransform(-42, -86, 0.8345, 0.8345);

        this.instance_1 = new lib.arm_2();
        this.instance_1.parent = this;
        this.instance_1.setTransform(-38, -130, 0.834, 0.834);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance
            }]
        }).to({
            state: [{
                t: this.instance_1
            }]
        }, 1).to({
            state: []
        }, 2).wait(18));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-42, -130, 78.5, 180);


    (lib.Symbol61 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("rgba(255,255,255,0.541)").s().p("ACdGbIAZl3IAFgCIAKAGQgSC5AGC6gAATFlQgIg/gEhBQgNk2C8jxIAVgEIAOABIAHABQAPAGAMAJIADAIIgFANIgJACIgRgMQkCDvBFGgIgGADgAiIE6IgWkjIgGiZIgEgHIgBgTQgCgKgDgJIgHgRIgFgHIgHgIIhCAAIgGAFIgIBSIgSACIAChiIAagQIAVgEQArgGATAlQApBRAEBdQAPg6gLg6QgIgigQggIgKgHIADgTIAGgCQAKgBAKAIQALAKAGANIAIAcIABAHIAFAIIgRHkgACDEiIgEgeQgZjeB2i+IA3gBIAKAFIAHASIgMAKIgugIQhyC9AZDlgAgYANQAPjIghjGIgYADIgQAWIgRgEIgCgPIAageIAPgBQA1ADgBA4IAFAHQAGCygMCyIgGADgAAOkMIAChxIAMgHIAJAHIABA5IgDAcIgFAbIgHADg");

        this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-29.2, -41.1, 58.4, 82.30000000000001);


    (lib.Symbol51 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FF3300").s().p("AgKgJIAEgDIAIgDIAJgDIgBAlg");
        this.shape.setTransform(-0.025, 0);

        this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-1.1, -1.8, 2.2, 3.7);


    (lib.Symbol50 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FF3300").s().p("AgNAKQgFgEAAgGQAAgFAFgFQAGgDAHAAIANADQAGAFAAAFQAAAGgGAEIgNAEQgHAAgGgEg");
        this.shape.setTransform(-0.025, 0);

        this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-1.9, -1.4, 3.8, 2.9);


    (lib.Symbol47 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(0, 0, 0, 0);


    (lib.Symbol44 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FFFFFF").s().p("AkpFjIkxBJIDAi/IgEgEIkhheIFagyIhYheICdAAIhlknIEbCEIgMiKICJB9IAsjPIBWDLIDrj3IhlEbIC9hSIgsBYIECATIj2CiIB4ATIhYAmIDoBMIipBFIBeAlIkgBZQiWBDiaAAQilAAiphOg");
        this.shape.setTransform(-0.025, 0.2018);

        this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-70.4, -43.1, 140.8, 86.6);


    (lib.Symbol38 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_14
        this.instance = new lib.bg_img_1();
        this.instance.parent = this;
        this.instance.setTransform(-88, -11, 0.6297, 0.5108);

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-88, -11, 160.6, 46);


    (lib.Symbol2 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.wrongScore = new cjs.Text("0", "32px 'Maple Regular'", "#FFFF99");
        this.wrongScore.name = "wrongScore";
        this.wrongScore.textAlign = "center";
        this.wrongScore.lineHeight = 39;
        this.wrongScore.lineWidth = 56;
        this.wrongScore.parent = this;
        this.wrongScore.setTransform(21.5, 1.45, 0.7123, 0.72);

        this.timeline.addTween(cjs.Tween.get(this.wrongScore).wait(1));

    }).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0, 0, 43, 39.2), null);


    (lib.Symbol1 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.correctScore = new cjs.Text("0", "32px 'Maple Regular'", "#FFFF99");
        this.correctScore.name = "correctScore";
        this.correctScore.textAlign = "center";
        this.correctScore.lineHeight = 39;
        this.correctScore.lineWidth = 56;
        this.correctScore.parent = this;
        this.correctScore.setTransform(21.5, 1.45, 0.7123, 0.72);

        this.timeline.addTween(cjs.Tween.get(this.correctScore).wait(1));

    }).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(0, 0, 43, 39.2), null);


    (lib.star1 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FFFFFF").s().p("AgOCWIgBgDIgEADQgIAEgDgGQgDgGAIgFQAHgEAEAGIABACIAEgEQAIgFABAHQADAHgHAGQgCADgDAAQgDAAgCgFgAAMCOQgFgFAGgEQAHgFAGAGQAFAGgHAEIgGABQgDAAgDgDgAgxCKQgEgGAJgGQAIgHAEAHQADAGgHAGQgEADgDAAQgDAAgDgDgAAiCHQgEgGAIgGQAIgGADAGQAEAGgIAGQgDADgDAAQgDAAgCgDgAA9CBQgDgGAHgEIAFgCIgBgBQgDgJAJgFQAIgFADAIQACAHgHAHIgFADQACAFgHADIgFACQgDAAgCgDgAhDB/QgDgFAFgEQAFgDAFAFQAFAFgGADIgFABQgDAAgDgCgAheB2QgEgLAKgGQALgFADAIQACAJgJAIQgDADgDAAQgEAAgDgGgABZBnQgFgGAHgGQAFgDAEABIgBgBQgEgGAIgGQAJgGADAGQADAHgHAGQgDADgDgBIACACQAHAIgKAEQgDACgDAAQgFAAgEgEgAhlBjQgCgEAFgDQAGgDACAEQACAFgFADIgEABQAAAAgBAAQgBAAAAgBQAAAAgBAAQAAgBgBgBgAh8BUQgGgIAKgHQALgIAEAIQAEAIgJAHQgEADgEAAQgDAAgDgDgAB7BCQAAAAgBgBQAAgBAAAAQAAgBAAAAQAAgBABAAQgDgCgCgEQgEgKAKgGQAKgFADAIQACAHgGAGIADADQACAFgGADIgFACQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBgBAAgBgAiKBBQgFgGAHgFQAHgFAGAHQAGAGgIAEIgGACQgEAAgDgDgAiOAnQgDgIAGgFIgDgDQgCgEAGgEQAGgDACAEQACADgBACQAEABABAEQADAIgJAHQgDAEgDAAQgEAAgCgGgACEATQgEgEAFgEQAGgEAFAFQAEAFgGADIgFACQgDAAgCgDgACDAFQgGgGALgHQAKgHAEAHQAEAIgJAGQgEADgEAAQgDAAgDgEgAiWAEQgDgEAHgFQAHgFADAFQADAFgHAFQgCACgDAAQgCAAgDgDgACEgRQgDgHAJgGQAJgFADAIQAEAHgJAFQgDACgDAAQgEAAgDgEgAiUgUQgEgEAFgEQAGgEAFAFQAFAFgHAEIgEABQgEAAgCgDgACAgmQgCgGAFgDQAGgDABAFQACAFgFAEIgDACQgBAAAAgBQgBAAAAAAQgBgBAAAAQAAgBgBgBgAiQgsQgDgKAJgFQAIgEADAHQACAHgHAHQgDADgDAAQgEAAgCgFgAB2g7QgDgEAFgEQAFgEAFAFQAFAFgGADIgFACQgDAAgDgDgAiFhEQgDgGAHgEIAGgCQgBgFAHgFQAKgHADAIQAEAHgIAGQgFAEgEgBQAAAEgGADIgFACQgDAAgCgEgABshNQgEgGAIgFQAHgFADAFQADAGgGAFQgDACgDAAQgDAAgCgCgABjhcQgDgHAIgEQAIgFADAGQAEAHgIAEQgEACgCAAQgEAAgCgDgABLhpQgEgKAJgFQAKgFADAIQACAIgIAHQgEADgCAAQgEAAgCgGgAhthnQgEgEAGgEQAFgEAFAFQAFAFgGAEIgFABQgDAAgDgDgAhbhwQgEgKAJgFQAKgFACAIQADAIgIAHQgDADgDAAQgEAAgCgGgABAh6QgEgFAFgEQAGgEAFAGQAFAFgHADIgEACQgEAAgCgDgAhIh9QgCgGAHgEQAHgFADAGQADAGgHAEIgGACQgDAAgCgDgAAriDQgEgGAHgFQAIgFADAFQADAGgHAFQgDACgCAAQgDAAgCgCgAAUiFQgDgGAIgFQAHgEADAGQAEAGgIAFIgFABQgEAAgCgDgAguiHQgGgIAKgHQAKgHAEAFQAFgCAFAEQAEAFgGADQgDACgEgBQgBADgEADQgEADgEAAQgDAAgDgDgAgHiPQgDgGAGgDQAFgDACAFQABAFgEAEIgDACQgDAAgBgEg");
        this.shape.setTransform(-34.4968, 85.216);

        this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

    }).prototype = getMCSymbolPrototype(lib.star1, new cjs.Rectangle(-49.6, 69.8, 30.3, 30.900000000000006), null);


    (lib.robot_eye = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AlEgdIKJAAIAAA7IqJAAg");

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#99FF00").s().p("AlEAeIAAg7IKJAAIAAA7g");

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.robot_eye, new cjs.Rectangle(-33.5, -4, 67, 8), null);


    (lib.robot_arm_still = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#7187A1").s().p("AhHArIABgGIAohnIAvARIA3ASQgVA0gQAtQg8gPgugIg");
        this.shape.setTransform(-40.575, -84.75);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#BCC8CD").s().p("AAiBDQAQgtAVg0IASAFQgUAygQAuIgTgEgAhZAoIADgHIAnhoIAPAGIgnBnIgBAFIgRgDg");
        this.shape_1.setTransform(-40.45, -84.8);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#8FA3BD").s().p("AASA5QhJgUg7gOQAQgtAVgzQBYAbBoAUQgWA0gSAwIg5gRg");
        this.shape_2.setTransform(-23.7, -79.975);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#7187A1").s().p("AAIBNIhbgxIBNhsQAjAaA3AkQgnAzggAwIgFgEg");
        this.shape_3.setTransform(-30.225, -105.675);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#BCC8CD").s().p("AANBRQAggwAmgzIAQAKQglAyghAvIgQgIgAhiAVQAkgzArg7IAMAJIhMBsIgPgHg");
        this.shape_4.setTransform(-30.175, -105.7);

        this.shape_5 = new cjs.Shape();
        this.shape_5.graphics.f("#8FA3BD").s().p("Ah1AAQAhgvAkgyIAjAXQBXA4AsAZIhABbQhPgwhcgyg");
        this.shape_5.setTransform(-15.45, -96.75);

        this.shape_6 = new cjs.Shape();
        this.shape_6.graphics.f("#8FA3BD").s().p("AgcAoIg7hjQAkgaAngaIBkCtIhJAxQgUgegXgpg");
        this.shape_6.setTransform(-2.225, -110.5);

        this.shape_7 = new cjs.Shape();
        this.shape_7.graphics.f("#7187A1").s().p("AgQA4QgcgugYgcIBQg3IA5BgIhLAzIgKgSg");
        this.shape_7.setTransform(-11.325, -125.525);

        this.shape_8 = new cjs.Shape();
        this.shape_8.graphics.f("#BCC8CD").s().p("AgGBJIBMgzIAJAPQgnAaglAaIgJgQgAhOgeIBSg7IAJAPIhQA3IgLgLg");
        this.shape_8.setTransform(-11.4, -125.4);

        this.shape_9 = new cjs.Shape();
        this.shape_9.graphics.f("#8FA3BD").s().p("AEZNGQBHhiAshAIBNBLIiJCOIg3g3gACJK2QBEhNBChEQAwAyA3A3Ih4CeQhAg/g1g3gAAmJOIgDgFQBJhdAxhBIAbAeIBJBNQg7A+hMBTQgugwgmgpgAhMHIICEh2IAPgNIA8BIIh8CeQgrgygogxgAinFRQBehOA6gxQAfAtAmAwQhBAyhXBMQglgugggugAjdECQgYgjgVgjQBYg/BHg4QAYApAbAoIAAAAIAXAiIidB4IgfgugAlnALICzhRQAbA6AhA6Qg+AwhiBFQgthMgihMgAmYhyIgHgVQBjgjBXgcIAHAWQAPArATArQhSAhhjAsQgWgygRgzgAnKk/IDFgWQAJA8APA4Ii6A/QgXhNgMhQgAnYn3IDFgFQABBOAKBIIjFAUQgLhRAAhUgAnQq7IBMABIB6ABQgHBPgCBNQhwAAAAABIhVAEQABhRAHhSgAnMreQAIhOAOhQIAkADIChAJQgNBMgJBLIjFgFg");
        this.shape_9.setTransform(7.275, 19.7875);

        this.shape_10 = new cjs.Shape();
        this.shape_10.graphics.f("#7187A1").s().p("AFYOIIATgaIAug/IA1A0IhMBOIgqgpgADALvIBIhSQA2A4BAA/IhDBXQhDhCg4g6gABeKIIBEhXIACACIAqAuIArAtIhJBRIhShXgAgfH3IAagYIA7g2IBTBnIhGBaQg0g6gug5gAh+F8IA0grIAkgeIBGBaIhVBOQgngwgigvgAi9EhQgWgigVgiIBbg+QAUAjAXAjIAIALIADAGIAXAdIhZBDIgkg1gAlPAZIAIgEIBbgpQAjBMAtBOIgTAOIhHAyQgzhXgmhWgAmGhvIgHgVIBngkIAHAVQARAzAXA0IhkAsQgYg3gTg4gAm/lZIBugMQAMBTAXBPIhoAkQgbhbgOhfgAnNobIBugDQAABVALBRIhuAKQgLhVAAhYgAnErlIBtACQgHBTgBBSIhNAEIghACQABhWAIhXgAnBsKQAJhSAOhUQAsAHBBAFQgOBQgIBOIhugEg");
        this.shape_10.setTransform(-6.6875, 23.7375);

        this.shape_11 = new cjs.Shape();
        this.shape_11.graphics.f("#BCC8CD").s().p("AFPOQIAKgNIAqApIgKAMIgqgogAC3L3IAKgMQA4A5BDBCIgKANQhEhDg3g5gAGaMqIALgQIA4A2IgOAOIg1g0gAEJKYIAMgOQA2A2BABAIgMAPQhAg/g2g4gABVKPIAKgMIBSBXIgKAMIhShXgADPJcIgqguIgCgCIAIgKIAEgFIAEAEQAmAqAuAwIgNAOIgrgtgAgpH9IALgLQAuA5A0A7IgJAMQg2g7gug6gAA3GkIAJgIQAnAxAtAyIgKANgAiJGBIAMgKQAiAvAnAwIgMALQgngxgigvgAglEuIALgJQAfAtAlAvIgJAHgAjJElQgWgigVgiIANgJQAVAiAWAiIAkA1IgNAKIgkg2gAhWDxIgDgGIgIgLQgXgjgUgjIAPgLQAVAkAXAjIAfAuIgNAKgAldAbIAPgGQAmBVAzBXIgNAJQgzhXgohYgAjrgZIARgIQAiBMAsBMIgPALQgthPgjhMgAmVhvIgGgUIAPgFIAHAUQATA4AYA4IgFACIgJAEQgZg4gUg5gAkeiYIgHgVIASgGIAHAVQASAyAVAzIgRAIQgXg0gRgzgAnOlcIAQgBQAOBeAbBbIgPAFQgchdgOhggAlQlpIATgCQAMBQAWBNIgSAGQgXhPgMhSgAncofIAQgBQAABYALBWIgQABQgLhWAAhYgAleojIAQgBIADAAQAABVALBRIgTACQgLhSAAhVgAnTrrIAQABQgIBXgBBWIgQABQABhWAIhZgAlWroIATAAQgHBSgBBSIgIAAIgLABQABhSAHhTgAlSsKQAIhPAOhQIASABQgOBPgIBPIgSAAgAnIsPIgIAAQAJhTAOhVIAQACQgOBUgJBTIgIgBg");
        this.shape_11.setTransform(-6.7877, 24.2125);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_11
            }, {
                t: this.shape_10
            }, {
                t: this.shape_9
            }, {
                t: this.shape_8
            }, {
                t: this.shape_7
            }, {
                t: this.shape_6
            }, {
                t: this.shape_5
            }, {
                t: this.shape_4
            }, {
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.robot_arm_still, new cjs.Rectangle(-54.4, -134.3, 109, 253.8), null);


    (lib.playAgain = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 3
        this.shape = new cjs.Shape();
        this.shape.graphics.f("rgba(255,255,255,0.102)").s().p("AmdGMQirikAAjoQAAjnCrijQCrikDyAAQDzAACrCkQCsCjAADnQAADoisCkQirCjjzAAQjyAAirijg");
        this.shape.setTransform(-2.95, -39.125);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFFFF").s().p("AmxGfQi0isAAjzQAAjyC0irQBthoCHgpQBZgbBkAAQBlAABZAbQCHApBtBoQC0CrAADyQAADzi0CsQi0Crj+AAQj9AAi0irgAmUmBQirCkAADnQAADnCrCkQCsCkDxAAQDzAACrikQCsikAAjnQAAjnisikQirikjzAAQjxAAisCkg");
        this.shape_1.setTransform(-3.875, -40.075);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(4));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-67.2, -98.6, 153.5, 120.5);


    (lib.nouns_mccopy = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 2
        this.shape = new cjs.Shape();
        this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AsrB9IAAj5IZXAAIAAD5g");
        this.shape.setTransform(11.975, 0.8);

        this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

        // Layer 1
        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#EFEF03").s().p("AiOAGQAQg4AygZIANgHIAQgFIARgDIgLAhIgwAnIDnAQIAAATIjSgCQAsALAeAhIAIAIIAGAIIgKAQg");
        this.shape_1.setTransform(-63.2, -0.4);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#EFEF03").s().p("AgVAqQgMgHgFgLQgFgLAAgNQAAgMAFgMQAGgKAKgHQALgHAPABQATAAAKAKQAKALAAASIAAAHIgBAHIg3AAQABALAFAHQAFAGAJAAQAGAAAFgDQAEgEABgIIAVAFQAAALgFAFQgGAHgIACQgIADgLAAQgQAAgLgGgAgHgYQgEAFgCAKIAfAAIAAgBIAAgDQAAgIgDgEQgDgFgHABQgHgBgFAGg");
        this.shape_2.setTransform(87.025, 1.85);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#EFEF03").s().p("AAxAvIAAg1QAAgHgDgFQgDgFgHAAQgGAAgEAFQgEADgCAHQgDAHgBAHIgBAPIAAAaIgdAAIAAg1QAAgHgDgFQgDgFgHAAQgHABgFAGQgFAGgCAKQgCAJAAAMIAAAaIgeAAIAAhbIAVAAIAGAjQADgRAJgKQAJgKAOAAQAPAAAHAJQAIAIABASQADgSAIgIQAIgJANAAQAQAAAIAKQAIALAAATIAAA1g");
        this.shape_3.setTransform(72.925, 1.75);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#EFEF03").s().p("AAQAsQgGgGAAgJQgEAIgGAGQgHAGgNgBQgOABgHgHQgIgGAAgMQAAgNAKgGQALgFARAAIAKAAIAIABIAAgKQABgJgEgFQgDgGgHABQgGgBgDADQgEADAAAFIABAHIgaAIIgCgIIgBgIQAAgNALgIQALgIAVABQAVAAAKAKQALALgBATIAAAeQAAAEACACQACADAFAAIACgBIACgBIAAANQgDADgEABQgEABgFAAQgMAAgGgEgAgKAMQgGADgCACQgCADAAAEQAAAEADACQACACAFAAQAJAAAEgGQAEgGAAgJIAAgBIgRACg");
        this.shape_4.setTransform(58.375, 1.85);

        this.shape_5 = new cjs.Shape();
        this.shape_5.graphics.f("#EFEF03").s().p("AgbA/QgMgGgJgJQgIgKgEgMQgFgNAAgNQAAgUAJgPQAIgQAQgIQAQgJAVAAQAYAAAOAKQAPALADATIgZAKQgCgHgDgHQgFgFgFgEQgHgEgJAAQgLAAgJAGQgIAHgEAKQgFALABALQgBAOAFAJQAEALAJAGQAHAFAMABQAJgBAHgDQAHgEAFgHQADgHAAgIIgWAAIAAgTIA0AAIAABFIgSAAIgFgaQgCAIgFAHQgGAGgIAEQgJAEgMAAQgPAAgNgGg");
        this.shape_5.setTransform(44.45, -0.15);

        this.shape_6 = new cjs.Shape();
        this.shape_6.graphics.f("#EFEF03").s().p("AgXArQgLgHgHgIIAOgOQAGAIAIAFQAHADAIAAQAFAAADgCQADgCgBgDQAAgEgDgCQgDgDgIgDQgNgEgIgFQgHgEgDgFQgDgGAAgIQAAgJAFgGQAFgGAJgDQAIgCAKAAQAMAAAKADQALAFAIAHIgLAPQgGgGgHgDQgIgEgIAAQgDAAgDACQgDABABAEQAAADABACQACADAEABIALAFQAJADAHAEQAHADAEAGQADAFAAAHQgBAOgKAIQgKAHgSAAQgQAAgKgFg");
        this.shape_6.setTransform(28.1, 1.85);

        this.shape_7 = new cjs.Shape();
        this.shape_7.graphics.f("#EFEF03").s().p("AgIA/QgHgFgEgHQgEgHgBgHIgGAcIgSAAIAAiEIAeAAIAAA9QAEgKAIgHQAGgFALAAQANgBAIAHQAIAGAFALQAEAKAAAOQAAAOgFALQgFALgJAGQgJAHgOgBQgIAAgHgEgAgMgBQgGAHAAANQAAANAGAIQAFAHAHAAQAKAAAEgIQAFgIAAgMQAAgNgFgGQgEgJgKABQgHAAgFAHg");
        this.shape_7.setTransform(17.925, -0.05);

        this.shape_8 = new cjs.Shape();
        this.shape_8.graphics.f("#EFEF03").s().p("AglAvIAAhbIAUAAIAIAnQAAgMADgJQADgKAFgGQAFgEAJAAQALAAAFAFQAGAHgBAJIgBAMIgFANIgSAAIACgGIABgHQgBgEgBgCQgCgDgEAAQgFAAgDAGQgDAIgCAJQgCALAAAOIAAAVg");
        this.shape_8.setTransform(7.8, 1.75);

        this.shape_9 = new cjs.Shape();
        this.shape_9.graphics.f("#EFEF03").s().p("AgVAqQgMgHgFgLQgFgLAAgNQAAgMAFgMQAGgKAKgHQALgHAPABQATAAAKAKQAKALAAASIAAAHIgBAHIg3AAQABALAFAHQAFAGAJAAQAGAAAFgDQAEgEABgIIAVAFQAAALgFAFQgGAHgIACQgIADgLAAQgQAAgLgGgAgHgYQgEAFgCAKIAfAAIAAgBIAAgDQAAgIgDgEQgDgFgHABQgHgBgFAGg");
        this.shape_9.setTransform(-2.425, 1.85);

        this.shape_10 = new cjs.Shape();
        this.shape_10.graphics.f("#EFEF03").s().p("AgNAuIgmhbIAfAAIAWBCIAWhCIAcAAIgkBbg");
        this.shape_10.setTransform(-12.575, 1.85);

        this.shape_11 = new cjs.Shape();
        this.shape_11.graphics.f("#EFEF03").s().p("AgfA9QgIgGgEgLQgFgLAAgOQAAgOAFgKQAEgLAIgGQAJgHANABQAHAAAFACQAGAEADAFQAEAFADAFIAAg8IAeAAIAACEIgSAAIgGgdQgCAHgDAIQgEAHgHAFQgIAEgKAAQgMABgKgHgAgOAAQgEAGAAANQAAAMAEAIQAFAIAJAAQAIAAAFgHQAGgIAAgNQAAgNgGgHQgFgHgIAAQgJgBgFAJg");
        this.shape_11.setTransform(-24.1, -0.05);

        this.shape_12 = new cjs.Shape();
        this.shape_12.graphics.f("#EFEF03").s().p("AAkBCIgIgZIg6AAIgJAZIgdAAIAziEIAkAAIAyCEgAAUATIgVg9IgVA9IAqAAg");
        this.shape_12.setTransform(-36.875, -0.15);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_12
            }, {
                t: this.shape_11
            }, {
                t: this.shape_10
            }, {
                t: this.shape_9
            }, {
                t: this.shape_8
            }, {
                t: this.shape_7
            }, {
                t: this.shape_6
            }, {
                t: this.shape_5
            }, {
                t: this.shape_4
            }, {
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.nouns_mccopy, new cjs.Rectangle(-77.4, -13.5, 171.7, 27), null);


    (lib.nouns_mc = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#EFEF03").s().p("AiOAGQAQg4AygZIANgHIAQgFIARgDIgLAhIgwAnIDnAQIAAATIjSgCQAsALAeAhIAIAIIAGAIIgKAQg");
        this.shape.setTransform(-63.2, -0.4);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#EFEF03").s().p("AgVAqQgMgHgFgLQgFgLAAgNQAAgMAFgMQAGgKAKgHQALgHAPABQATAAAKAKQAKALAAASIAAAHIgBAHIg3AAQABALAFAHQAFAGAJAAQAGAAAFgDQAEgEABgIIAVAFQAAALgFAFQgGAHgIACQgIADgLAAQgQAAgLgGgAgHgYQgEAFgCAKIAfAAIAAgBIAAgDQAAgIgDgEQgDgFgHABQgHgBgFAGg");
        this.shape_1.setTransform(70.175, 1.85);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#EFEF03").s().p("AAxAvIAAg1QAAgHgDgFQgDgFgHAAQgGAAgEAFQgEADgCAHQgDAHgBAHIgBAPIAAAaIgdAAIAAg1QAAgHgDgFQgDgFgHAAQgHABgFAGQgFAGgCAKQgCAJAAAMIAAAaIgeAAIAAhbIAVAAIAGAjQADgRAJgKQAJgKAOAAQAPAAAHAJQAIAIABASQADgSAIgIQAIgJANAAQAQAAAIAKQAIALAAATIAAA1g");
        this.shape_2.setTransform(56.075, 1.75);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#EFEF03").s().p("AAQAsQgGgGAAgJQgEAIgGAGQgHAGgNgBQgOABgHgHQgIgGAAgMQAAgNAKgGQALgFARAAIAKAAIAIABIAAgKQABgJgEgFQgDgGgHABQgGgBgDADQgEADAAAFIABAHIgaAIIgCgIIgBgIQAAgNALgIQALgIAVABQAVAAAKAKQALALgBATIAAAeQAAAEACACQACADAFAAIACgBIACgBIAAANQgDADgEABQgEABgFAAQgMAAgGgEgAgKAMQgGADgCACQgCADAAAEQAAAEADACQACACAFAAQAJAAAEgGQAEgGAAgJIAAgBIgRACg");
        this.shape_3.setTransform(41.525, 1.85);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#EFEF03").s().p("AgbA/QgNgGgHgJQgJgKgFgMQgDgNAAgNQAAgUAIgPQAIgQAQgIQAQgJAVAAQAXAAAPAKQAPALADATIgZAKQgCgHgDgHQgFgFgGgEQgGgEgJAAQgLAAgJAGQgIAHgEAKQgFALABALQgBAOAFAJQAEALAIAGQAJAFALABQAJgBAHgDQAHgEAFgHQADgHAAgIIgWAAIAAgTIAzAAIAABFIgSAAIgDgaQgDAIgFAHQgGAGgIAEQgJAEgMAAQgQAAgMgGg");
        this.shape_4.setTransform(27.6, -0.15);

        this.shape_5 = new cjs.Shape();
        this.shape_5.graphics.f("#EFEF03").s().p("AgXArQgLgHgHgIIAOgOQAGAIAIAFQAHADAIAAQAFAAADgCQACgCABgDQgBgEgDgCQgEgDgHgDQgNgEgHgFQgIgEgDgFQgDgGAAgIQABgJAEgGQAFgGAIgDQAJgCAKAAQAMAAAKADQALAFAIAHIgLAPQgFgGgJgDQgHgEgIAAQgDAAgDACQgCABAAAEQAAADACACQACADADABIALAFQAKADAGAEQAGADAFAGQADAFAAAHQAAAOgLAIQgKAHgSAAQgQAAgKgFg");
        this.shape_5.setTransform(11.25, 1.85);

        this.shape_6 = new cjs.Shape();
        this.shape_6.graphics.f("#EFEF03").s().p("AARAvIAAg1QAAgHgDgFQgDgFgHAAQgGABgFAGQgFAGgCAKQgCAJAAAMIAAAaIgeAAIAAhbIAVAAIAGAjQADgRAJgKQAHgKAPAAQAQAAAIAKQAIALAAATIAAA1g");
        this.shape_6.setTransform(0.65, 1.75);

        this.shape_7 = new cjs.Shape();
        this.shape_7.graphics.f("#EFEF03").s().p("AgnAkQgHgKAAgTIAAg1IAeAAIAAA1QAAAHADAEQADAFAHAAQAGAAAFgGQAEgHACgKQADgJAAgLIAAgaIAeAAIAABbIgVAAIgGgjQgDASgJAJQgIAKgOAAQgQAAgJgLg");
        this.shape_7.setTransform(-11.35, 1.95);

        this.shape_8 = new cjs.Shape();
        this.shape_8.graphics.f("#EFEF03").s().p("AgYArQgMgHgGgKQgHgLAAgPQAAgOAHgLQAGgLAMgGQALgFANAAQAOAAAMAFQALAGAGALQAHALAAAOQAAAPgHALQgGAKgLAHQgMAFgOAAQgNAAgLgFgAgNgUQgGAIAAAMQAAANAGAHQAFAJAIgBQAJABAGgJQAFgHAAgNQAAgMgFgIQgGgHgJAAQgIAAgFAHg");
        this.shape_8.setTransform(-22.825, 1.85);

        this.shape_9 = new cjs.Shape();
        this.shape_9.graphics.f("#EFEF03").s().p("AAfBCIg+haIAABaIgdAAIAAiEIAeAAIA+BbIAAhbIAdAAIAACEg");
        this.shape_9.setTransform(-35.875, -0.15);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_9
            }, {
                t: this.shape_8
            }, {
                t: this.shape_7
            }, {
                t: this.shape_6
            }, {
                t: this.shape_5
            }, {
                t: this.shape_4
            }, {
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

        // Layer_2
        this.shape_10 = new cjs.Shape();
        this.shape_10.graphics.f("rgba(102,102,102,0.008)").s().p("AsrB9IAAj5IZXAAIAAD5g");
        this.shape_10.setTransform(-1.525, 0.8);

        this.timeline.addTween(cjs.Tween.get(this.shape_10).wait(1));

    }).prototype = getMCSymbolPrototype(lib.nouns_mc, new cjs.Rectangle(-82.7, -13.5, 162.4, 27), null);


    (lib.meteorflicker = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_2
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FFFFFF").s().p("AkOEcQgEgFAGgFQAGgGAEAHQADAHgFADIgFABQgDAAgCgCgABHEaQgEgGAHgFQAHgFADAHQADAGgGAFQAAAAgBAAQgBABAAAAQgBAAAAAAQgBABAAAAQgDAAgDgEgAFMEPQgDgGAGgEQAHgFAEAIQAEAJgHACIgEABQgEAAgDgFgAj2EQQgDgEAEgDQAEgEADAEQADAFgFADIgDABQAAAAgBAAQAAgBgBAAQAAAAgBAAQAAgBAAAAgABQEHQgHgGALgHQADgDADAAQgEAAgDgFQgFgJAJgHQAJgGAEAKIABACQABgCADgCQAHgFADAIQAEAIgGAEQgHAFgEgHIgBgCQgBADgEADIgEACQAEAAADAFQAEAIgGAEIgCABIgGABQgFAAgEgDgAjsEDQgHgJAJgHQAIgHAGANQAGAMgIADIgEAAQgGAAgEgFgAFDEGQgDAAgDgDQgDgEABgEQAAgEAFgCQAHgDAFAIQAFAIgHAEIgEABIgDgBgAjaD5QgDgKAIgDQAIgDAGAGQAFAGgKAHQgEACgDAAQgFAAgCgFgAEpD3QgDgHAFgFQADgCAEABQACgBACAEIACADQACAGgGADIgFACQgDAAgDgEgAjFDuQgEgFAGgDQAFgEADAGQADAGgFADIgDAAQgDAAgCgDgAiADuQgEgHAGgHQAGgGAFAIQAEAIgGAFQgDACgDAAQgCAAgDgDgAEWDoQgFgKAHgDQgBgEAEgEQAHgFAGAHQAGAIgHAEIgBAAQAEAIgHADIgEACQgFAAgEgGgAi4DnIgDgFQgFgLAKgHQAHgGAEAFQACACACAEQAFAMgJAHQgEACgDAAQgDAAgDgDgAhtDdQgEgGAHgFQAHgFAEAGQAEAGgHAFQgEACgCAAQgDAAgCgDgABeDbQgDgGAEgGQAEgFAGAIQAFAIgGAEIgEACQgEAAgCgFgAByDdQgEgDAGgEQAGgEACAFQADAFgFACIgDABQgBAAgBAAQAAAAgBgBQAAAAgBAAQAAAAgBgBgAibDYIgBgCQgEgGAHgEQAIgEADAGIACADQAEAHgHADIgFABQgEAAgDgEgAEFDYQgDgHAHgFIABgBQABgCADgDQAHgEAEAIQAEAIgHADIgBAAQABAFgFACIgEAAQgFAAgDgEgACCDPQgEgFAGgFQAHgFACAGQADAGgFAFQAAAAgBAAQAAABgBAAQgBAAAAAAQgBAAAAAAQgDAAgCgDgAD0DOQgEgFAFgFQADgDADABQgDgGAGgCQAGgDAFAHQAEAHgGADQgBAAgBABQAAAAgBAAQAAAAgBAAQgBAAAAAAQABAEgEADIgFACQgDAAgDgEgAiHDLQgBAAgBAAQAAAAgBgBQAAAAAAgBQgBAAAAgBQgBgFAEgBQAEgBACADIABABIADACQACADgFADIgEABQAAAAgBAAQAAgBAAAAQgBAAAAgBQAAgBAAAAgABjDKQgFgHAHgFQAIgGADAHQAEAHgGAFQgDADgDAAQgDAAgCgEgAhhDGQgDgGAGgDQAFgEACAFQADAFgFAFIgEABQgCAAgCgDgAh0DAIgBgBIgEgEQgFgIAJgFQAIgGAEAJQADABADAFQAEAJgIAEIgFABQgFAAgDgFgADlC/QgEgGAGgFQAGgFAFAHQAFAIgHAEIgFACQgEAAgCgFgACOC8QgFgJAGgHQAFgHAHALQAHAKgIAGQgDABgCAAQgFAAgCgFgAhcC5QgBgBAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAIgBgCQgDABgCgEQgCgFAFgEQAEgDACAFIABADQABgBAAAAQABAAAAAAQABAAAAABQABAAAAABQgBgFAFgDQgEACgDgEQgDgEAFgCQAFgDADAFQgBgFAFgCQAHgEADAGIABADQAFgDADAGQADAHgGAEQgFAEgFgGIgBgDIgEAAIACACQAEAIgHADIgEABQAAADgEADIgGABQgCAAgCgCgAhPCkIADAAIgBgBIgBgCQAAAAAAABQAAAAAAABQAAAAgBAAQAAABAAAAgADNC0QgDgEAAgDQgHABgEgHQgFgIAJgHQAKgGAFAMQACAEAAAEQAEAAAEAGQAGAIgIAFIgFABQgEAAgEgGgADvCxQgDgEAEgDQAEgEAEAFQADAFgFADIgDABQgBAAAAAAQgBgBAAAAQgBAAAAgBQgBAAAAgBgACdCpQgFgIAIgGQAJgFADAJQAEAIgHAFIgFACQgEAAgDgFgABuCrQgFgDAHgEQAHgFACAGQADAGgFACIgEABQgDAAgCgDgADdCjQgGgGAHgGQAGgGAHAHQAGAIgHAFQgEACgCAAQgEAAgDgEgAgwCeQgFgGAIgGQAIgGAFAHQAGAIgJAFQgDACgDAAQgEAAgDgEgAB1CbQgFgIAIgFQAHgGAEAJQADAIgGAFIgFABQgEAAgCgEgACxCXQgEACgEgDQgGABgCgGQgDgJAHgDQAHgDAFAIIABAAQAEgCAFAFQAGAHgGAEIgFACQgDAAgCgDgAhECTQgEgHAHgEIACgBQgDgHAIgFQAHgFAFAFIADgBQAJgDADAFQADAFgHAGQgEACgDgBQgBADgEACIgDABQAEAFgEADQgEACgEgCIgFACQgDAAgCgFgADJCRQgDgGAGgEQAGgEAEAIQADAHgGACIgEABQgDAAgDgEgAgcCQQgFgIAIgHQAGgEAFACQgBgFAGgEQAIgFAEAKQAGAKgJAEQgEACgEgBQgBAEgEADQgFADgEAAQgEAAgCgEgAC5CFQgFgIAIgGIAAAAIAFgCQgBgDAEgDQAEgDADAHQADAGgEACIgBABQACAHgGAFIgFACQgEAAgDgFgAB+CFQgEgHAEgFQAFgGAFAIQAGAJgGAEIgFABQgDAAgCgEgACSB+QgDgDAEgCQAFgCACADQADAEgEABIgDABQgBAAgBAAQAAAAgBgBQAAAAAAAAQgBAAAAgBgAAKB4QgEgHAHgEQAHgEADAGQACAHgFAEQgBAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQgDAAgCgDgAgeB0QgDgJAHgEIAAAAQgEgBgCgFQgDgIAIgDQAIgDAFAGQAFAHgKAFIgCABQAEABADAEQAGAIgKAFIgGACQgEAAgCgGgACFB0QgCgDAEgCQAEgDACADQABADgDADIgDABQAAAAgBAAQAAgBAAAAQgBAAAAAAQgBgBAAAAgACpBxQgDgGAGgEQAGgEAEAIQADAHgGACIgEABQgDAAgDgEgAguBuQgEgFAGgEQAGgFAEAHQAFAGgHADIgEABQgEAAgCgDgAB0BrQgDgFAGgDQAHgDACAFQADAFgGADIgEABQgDAAgCgDgAAcBqQgFgFAHgFIAFgDIgCgBQgGgIAGgCQAGgDAGAGIACAFIABAAQAFgEAEAEQAEAFgGAEQgGAFgDgFIgBgDIgDABQAFAGgHAFQgEACgCAAQgEAAgCgEgAgLBoQgDgJAHgEQAHgFADAJQAEAIgHAEIgFACQgEAAgCgFgACdBkQgGgGAHgGQAGgGAHAHQAGAIgHAFQgEACgCAAQgEAAgDgEgADLBjQgGgFAIgFQAGgDAEACQgFgGAJgGQAKgFAGAHQAGAHgJAGQgIAFgGgFQADAGgGAEIgFABQgEAAgDgDgABhBhQgDgFAEgDQAFgDADAGQADAGgEACIgCAAQgDAAgDgDgABDBZQgDgHAGgEQAEgDADADQAAAAAAgBQAAAAABgBQAAAAABgBQAAAAABAAQADgDADAEQADAFgEACIAAAAIgCABIgCAAIgBAAQACAFgFADIgEABQgEAAgCgEgAAIBXQgGgHAGgDQAGgDAFAHQAGAHgGADIgDABQgEAAgEgFgACHBaQgDgDAFgCQAEgCADADQACAEgEABIgDABQAAAAgBAAQgBAAAAgBQgBAAAAAAQAAAAgBgBgACPBSIgBgBIgCgCQgEgFAGgDQAGgEADAFQACADgBADQACADgEADIgEABQAAAAgBAAQAAgBgBAAQAAAAgBgBQAAAAAAgBgAgQBOQgDgFAFgCQAFgDACAFQACAEgEADIgDABQgBAAgBgBQAAAAgBAAQAAgBgBAAQAAgBAAAAgABgBMQgDgFAGgEQAGgFAEAFQAEAFgHAEQgDACgDAAQgDAAgBgCgAAbBHQgDgDABgDQgHAFgDgGQgEgHAIgFQAHgFADAGQADAFgDAEIABAAIABgCQAEgDADAFIACACQADAFgGAEQgDACgCAAQgDAAgCgEgAA9BGQgDgEAEgDQAFgEADAGQADAHgEABIgCAAQgDAAgDgDgADqBEQgEgFAGgDQAGgDADAFQADAFgFADIgDABQgDAAgDgDgAB/BDIAAgBQgGACgDgIQgEgKAHgEQAIgEAFAIQADAGgDAFIABABQADAEgEACIgDABQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAgAAkA6QgEgIAFgEQgCgHAIgFQAJgGAFAIQAEAGgFAGQACADgDADQACAGgGADIgGABQgFAAgEgGgAgDA9QgEgEAFgEQAEgDAEAFQADAGgFACIgEABQgBAAgCgDgACWA7QgDgDAEgDQAEgDADAEQADAFgEACIgDABQAAAAgBgBQAAAAgBAAQAAAAgBgBQAAAAgBgBgAD2AyQgDgHAGgDQAFgEAEAHQAEAIgGADIgEABQgDAAgDgFgABjAxQgDgFAHgEQAGgFAEAFQADAFgHAEQgDACgCAAQgDAAgCgCgAAHAsQgFgGAHgGQAEgDAEABIAAAAQABgDAEgCQABgDAEgCQAHgDADAFQACAFgFADIAAABIAAABIAAABQADAEgFAEQgGADgBgFIgBgCIgBAAQACAGgGADIgFABQgEAAgDgDgACRAqQgHgIAJgEIAEgCQABgCADgCQAGgDAEAGQADAFgFAEIgBABQABAFgFADQgDACgCAAQgFAAgDgFgACCAtQgDgDAEgCQAEgDACAEQADADgEACIgDABQgBAAAAAAQgBAAAAgBQAAAAgBAAQAAAAAAgBgAA2AeQgGgIAIgFQAJgEAGAJQAGAJgJAEIgFABQgGAAgDgGgAEFAfQgGgFAIgFQAIgEAFAGQAEAGgHAEIgFABQgEAAgDgDgABWAaQgFgGAHgDQAHgEAEAFQAFAFgHAFQgDACgCAAQgEAAgCgEgAhjAYQgEgGAFgEIAAgBIgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAQAAAAAAgBQgCgDACgDQAAgDAEgBQAHgEAFAHQAFAHgHAFIgCABQAEAGgEAEQgBAAAAAAQgBABAAAAQgBAAAAAAQgBAAAAAAQgDAAgCgDgAABAYQgBgFADgEIgCgBIgBABIgBABQgFADgEgGQgEgGAGgDIADgBIgCgCQgFgGAJgFQAHgFAEAGQADAGgHAFQgEACgCAAIACADIAAAAIABgBQAEgDADAFQACADgCACQADAAACAEQAEAGgHADIgFABQgDAAgBgDgACpAXQgDgDAEgCQAEgDACAEQADADgEACIgDABQgBAAAAAAQgBAAAAgBQAAAAgBAAQAAAAAAgBgAiCAVQgCgGAEgDIABgBQgEgGAHgEQAGgDAHAGQAHAIgJAEQgDABgDAAQAAADgDADIgEACQgBAAgBgBQAAAAAAAAQgBgBAAAAQgBgBAAgBgADDAUQgFgFAIgEQAHgEAEAGQAEAGgGADIgFABQgEAAgDgDgAg4AQQgEgEAHgEQAGgFAEAHQAFAHgHACIgEAAQgEAAgDgDgAiYANQgFgHAGgBIADgBQgBgFAFgCQAHgCAEAGQADAGgGAEIgEABQAAABAAAAQgBABAAAAQAAABgBAAQAAAAgBABIgDABQgEAAgCgEgADUAKQgEgIAHgEQAGgEAFAIQAFAJgHAEIgEABQgFAAgDgGgAARAMQgFgHAHgFQAIgEAFAGQAEAHgHAFQgDACgDAAQgEAAgCgEgAAlAOQgBgBAAgBQgBAAAAgBQAAAAAAgBQAAgBABAAQgBgBAAAAQAAgBAAgBQAAAAAAgBQAAAAAAgBIADgDQAFgBADADIABABIAAAAIABACIAAABIgCADQAAACgCADIgEABQAAAAgBAAQAAgBgBAAQAAAAgBAAQAAgBAAAAgABJAPIgCAAQgDgBgDgEQgFABgDgEQgEgGAGgDQAFgEAEAEIABAAIABgCIACgBIAEgCIABAAQgDgHAGgEQAIgEAFAIQACADAAADQAHgFAFAHQAEAGgGADQgHAEgFgFQgBgBAAAAQgBgBAAAAQAAAAgBAAQAAgBAAAAIAAAAQgDABgDAAIABAEIgDADQABAEgEACIgBAAIgBABIgBAAIgBABIgBAAgAESAMQgFgFAHgEQAHgDAEAEQAEAGgGAEIgGABQgDAAgCgDgAghAMQgEgFAHgFQAHgDAEAGQAEAHgGACIgFABQgEAAgDgDgAhLAKQgCgHAGgDQAHgDAEAGQAFAHgIAEIgGABQgEAAgCgFgACUAHQgGgHAJgDIgCAAIgCAAQgFgBgDgFQgEgIAHgFQgDgIAJgEQAKgEAFAKIAAAAQABgCAEgCQAJgEAEAIQAEAIgHAEQgHADgGgHIgBgBQABAEgDACQAAAGgHAEIgBABQAGgCAEAGQAEAIgHADIgEABQgFAAgEgFgAimAHQgBAAAAgBQAAAAAAgBQAAAAAAAAQAAgBAAAAQgBAAAAAAQgBgBgBAAQAAAAAAgBQgBAAAAgBQgDgDAFgDQAFgDACAEQAAABAAAAQAAABAAABQAAAAAAABQAAAAAAAAQADAAADACQACAEgFADIgEABQAAAAgBAAQAAgBgBAAQAAAAgBgBQAAAAAAgBgAjFADQgEgGAIgFQAIgFAFAIQAGAGgJAFIgHACQgEAAgDgFgAjZgCQgEgHAGgCQAEgBADACQAFgDADAEQADAEgFADQgBACgDABIgEABQgEAAgDgEgAgdgBQgEgGAHgEQAHgEAEAGQAEAHgGACIgFABQgEAAgDgCgAEZgDQgHgJAJgFQAKgFAFAIQAFAJgIAFQgDABgDAAQgEAAgEgEgADpgDQgEgFAGgDQAGgEADAGQADAFgFAEIgDAAQgDAAgDgDgAB2gFQgCgFAEgDQAEgDACAFQADAFgFADIgDABQAAAAgBAAQAAgBgBAAQAAAAgBgBQAAgBAAAAgAhogIQgFgHAHgEQAGgFAHAIQAHAHgJAEIgGACQgEAAgDgFgAjxgGQgDgEADgCQgDgGAGgBQAFgCAEAFQAEAFgFADIgDADIgEABQgDAAgBgCgAAvgHIAAgBQgGACgEgFQgFgFAIgGQAHgFAEAHIACAFIADADQADAFgFACIgDABQgBAAAAgBQgBAAAAAAQgBAAAAgBQgBAAAAgBgAD6gIQgFgFAHgEQAHgEAEAFQAEAGgGAEIgGABQgDAAgCgDgAgwgLQgEgEAHgEQAGgFAEAHQAFAHgHACIgEAAQgEAAgDgDgAkegRQgDgJAGgFQAEgCADABQAAAAABgBQAAAAAAgBQAAAAABgBQAAAAABAAQAEgEAEAGQAEAGgEAEQgBAAAAAAQgBABAAAAQgBAAAAAAQgBAAAAAAQgBAEgEADQgEADgCAAQgEAAgCgFgAkFgQQgCgGAEgDQAEgCAEAEIABADQABADgCACQgBAAAAABQgBAAAAAAQAAAAgBAAQAAAAAAAAIgDACQgBAAgBgBQAAAAAAAAQgBgBAAAAQgBgBAAgBgAA9gUQgEgGAIgFQAHgFAEAHQADAHgHAEIgFACQgDAAgDgEgADAgXQgFgGAHgEQAGgDAEAGQADAFgFAEIgEACQgDAAgDgEgADOgYQgDgJAIgGQAGgFAEAFQAAgFAHgEQALgGAGALQAFAKgLAFQgLAFgFgIQAAAFgFAEQgEACgDAAQgDAAgCgEgAgSgZQgFgIAIgDQAHgCAFAHQAEAHgHADIgEABQgFAAgDgFgAhJgcQgDgFAAgEIAAAAIAAgCIgCACQgGADgFgDQACAFgFADQgGAEgEgIQgFgIAHgDQAEgBADACQgBgGAGgEQAEgDAEABQgCgEAFgCQAFgDAFAGQAGAFgHAEIgFABIABADQAFgDAHAGIABABIAAAAQADgCADABIgBgBQgEgGAGgEQAGgFADAHQACAHgEAEQAAAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAIABABQAFAHgIAEQgEACgCgBIgCACIgFACQgFAAgEgGgAkvgYQgDAAgDgFQgFgHAHgDQADgBADABQAIgDAEAGQAEAGgIAFQgEACgDAAIgDgBgAEQgbQgFgEAGgDIADgBQgBgGAGgDQAHgFAEAJQAFAKgHAEQgFACgDgCIgBABIgEABQgDAAgCgDgAlJgdQgDgFADgDQgDgGAGgCQAHgDAFAHQAEAFgFAEQgBACgDACIgFACQgDAAgCgDgAAZgdQgDgEAEgCQAFgCACADQACADgEADIgDABQgBAAAAAAQgBAAAAAAQAAgBgBAAQAAAAAAgBgABZgjQgGACgFgHQgFgJAHgEIADgCQgCgIAIgEQAJgGAHAJQAGAIgKAJIgCABIADAEQAEAGgHAFIgEACQgEAAgCgGgAlZgnIgBgGQgBgEADgDQADgEAEAFIADADQAFAFgHAGQgDACgCAAQgDAAgBgEgAAJgoQgDgHAGgDQAFgDAFAGQAFAGgIAEIgFACQgDAAgCgFgAgcgnQgEgFAGgDQAFgDADAFQADAFgEAEIgEABQgDAAgCgEgAD/gqQgEgFAFgCQAFgCADAEQACAFgEACIgDAAQgCAAgCgCgACGgrQgDgGAGgEQAFgEAEAGQAEAGgGAEIgEABQgDAAgDgDgAhpg6QgDgEAFgDQAFgDACAEQACAFgEADIgDABQgBAAAAAAQgBgBgBAAQAAAAAAgBQgBAAAAgBgAB9g7QgFgHAHgEQAHgEAEAGQAEAHgGAEQgDABgCAAQgDAAgDgDgAgng8QgEgEADgDQgCgJAIgDQADgCADABQABgDAEgDIABgBQAEgCADAAIACgBQAFgFADAGQACAGgEAEQACAHgGAEQgGACgEgBIgDADIAAADIgBABIgDADIgFABQgEAAgCgEgAESg8QgEgFAFgDQAFgCADAEQADAEgEAEIgDABQgDAAgCgDgAEng9QgCgHAGgFQAGgEADAGQADAGgHAFQgDACgCAAQgDAAgBgDgAgFhAQgFgHAHgDQAHgEADAHQADAGgFAEIgEABQgCAAgEgEgABshJQgBgEABgDQgCgFAFgDQAAgEAFgDQAFgDADADQAAgGAFgEQAIgGAEAJQAEAIgJAGQgGAEgDgCIgDAEIAAAEIgBACQAAADgFAEIgEABQgEAAgCgFgAE/hHQgDgFAGgDQAGgEADAGQADAFgGADIgEABQgDAAgCgDgAhVhKQgEgFAIgFQAIgFADAGQAEAGgHAEQgEACgCAAQgEAAgCgDgABahQQgGgJAIgEQAHgEAFAHQAEAHgHAGQgDACgCAAQgDAAgDgFgAgwhYQgEgIAGgDQAGgDADAGQAEAHgGAEIgEABQgDAAgCgEgAFKhaQgFgHAHgDQAIgEADAHQADAHgFADIgEABQgEAAgDgEgAglhgQgFgHAHgDQAIgEADAHQADAGgFAEIgEABQgDAAgEgEgABjhgIgBgCQgEAAgCgEIgBgCQgGABgEgGQgGgIAKgEIACgBIgCgDQgDgFABgDQgFAAgDgGQgFgLAHgFQgDgBgDgDQgGgFAIgDQAIgDADAFQABAEgBACQAGgCAFAHQAGAHgIAIQAEABACADQAFAHgHAGIgBABIADADIACACQAEAAAEAFQACADAAACIABABQAEAHgGAEQgCABgDAAQgDAAgDgDgAAAhkQgDgFADgDQAFgCACAEQADAFgEADIgDABQgDAAAAgDgAhWhmQgCgDAEgEQgFAAgFgHQgIgLAJgFQAKgEAGAKQAFAIgFAFQACABADADQAEAGgHADIgGABQgDAAgCgDgAg2hoIAAgBQgDgBgCgDIAAgBQgDAAgCgDQgEgGAHgEQAGgFAEAHIAAAAQADAAADAEIAAABIAAAAIABADIADACQAFAGgIAEIgFACQgDAAgCgFgAAMhsQgGgIAKgEQAKgDAEAGQAFAGgIAGQgEACgDAAQgEAAgEgFgAFNhvQgDgGAFgCQAFgDADAEQADAFgEADIgEACQgDAAgCgDgACPh0QgFgHAHgEQAHgEAEAGQAEAHgGAEIgEACQgEAAgDgEgAhJh9QgEgGAEgEIgBgCIgDADQgIAEgEgIQgHADgFgIQgFgJAHgEIABAAIgBgDQgGADgDgDQgDgFAGgEQAHgEADAFQACACgBADQAHgDADAGQACADgBADQAHgCADAHIABADIABAAQAHgFAEAIQAEAHgFAEQACAFgFAEIgEACQgDAAgCgFgAAeh9QgDgEAEgEQAFgEAEAFQADAGgFADIgEABQgDAAgBgDgAFGiAQgCgIAGgFQAHgGAEAIQADAHgIAGQgDACgCAAQgDAAgCgEgABBh+QgDgFAFgEQAEgDAEAFQAEAFgFADIgEABQgDAAgCgCgACciCQgFgFAHgDQAGgDADAGQADAFgFADIgDABQgDAAgDgEgAAxiKIgBAAIgBgDIAAgDIABgDQgBgEAGgDQAHgEAGAHQAFAHgJAEIgBAAIgCAEQgBAAgBAAQAAABgBAAQAAAAgBAAQAAABgBAAQgDAAgCgEgACpiPQgEgGAHgDQAGgEAEAGQADAGgHAEIgEABQgDAAgCgEgAE8iTQgEgGAIgFQAHgEAEAHQAEAHgIAEIgFABQgEAAgCgEgAAeiXQgGgKAIgGQAJgHAGAKQAHALgJAFQgDACgDAAQgFAAgEgFgAC3icQgDgHAHgFQAGgFADAGQADAHgHAGQgDACgCAAQgDAAgBgEgAg7ieQgFgHAGgFQAHgEAEAHQAFAIgHAEIgEABQgEAAgCgEgAhQieQgFgGAHgFQAGgFAEAIQAEAHgGAEIgEABQgEAAgCgEgAAKidQgDgDAEgDQAEgDACAFQADAEgEACIgDAAQAAAAgBAAQAAAAgBAAQAAAAgBgBQAAAAAAgBgAgSifQgFgHAHgGQAIgGAEAJQADAJgGAEIgEABQgEAAgDgEgAglifQgFgGAHgEQAHgFAEAHQAEAHgHADIgEABQgEAAgCgDgADOipQgHgJAJgFQAGgEAFADQgBgEAGgDQAJgEAEAIQAEAJgGAEQgGADgGgGQACAGgFAFQgDACgDAAQgEAAgEgFgAEvisQgGACgFgHQgHgJAJgFQAJgFAFAIIABAEQAFAAACAFQADAHgFADIgEABQgEAAgDgEgAhUitQgEgFAEgDQAFgCADAFQADAFgEACIgDABQgCAAgCgDgAEMi3QgCgGAFgFQAGgEADAGQADAGgHAFIgEABQgDAAgBgDgAh0i6QgCgEAGgFIAAAAIgEgFQgHgJAJgEQAIgEAGAJQACADAAADIABgBQAHgFAFAIQAGAHgJAEQgIACgEgDQABAEgGACIgFABQgEAAgCgDgAhnjDIABABIAAgBgAD4i+QgEgGAIgFQAHgEAEAHQAEAHgIAEIgFABQgEAAgCgEgAhpjXQgDgEAGgDQAGgEADAEQADAFgGADIgFABQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAAAgBgBgAh9joQgGgKAHgFQgFABgDgEQgFgFAJgGQAGgEAEACQACABADAEQADAFgDAEQAEABAEAFQAJAJgLAGQgEADgEAAQgGAAgEgHgAiFkRQgDgFAGgFQAHgFAFAHQAGAHgJADIgGABQgFAAgBgDg");
        this.shape.setTransform(-11.1597, 0.589);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFFFF").s().p("AktE/QgDgDAEgFQAFgFAEAGQAEAFgGADIgEABQgCAAgCgCgAlJE7QgCgEABgEQgHAEgEgIQgFgJAJgFQAIgFAEAHQADAEgBAEQAFgDAGAHQAGAIgJAGQgEACgDAAQgEAAgDgEgAkZE4QgEgHAHgFQADgCADAAIgDgDQgEgIAIgFQAIgGAEAIQAEAHgIAFQgDADgDAAIABADQADAHgFAEQgDADgCAAQgDAAgDgEgAlHEbQgCgEAEgDQAEgDACAEQABAEgDADIgDABQAAAAAAAAQgBAAAAAAQgBgBAAAAQAAAAgBgBgAkIESQgEgHAGgFQAGgEAFAGQAFAGgHAFQgDACgDAAQgDAAgCgDgAlBEIQgEgFAGgHQAGgGAFAIQAFAIgHADIgFABQgEAAgCgCgAkCD7QgFgFAHgHQAHgHAGAJQAFAIgIAEQgDACgDAAQgDAAgDgEgAlCD2QgEgHAHgFQAGgFAFAHQAFAGgHAFQgDACgDAAQgDAAgDgDgAj8DkQgEgGAHgGQAHgEADAHQADAGgGAFQAAAAgBABQAAAAgBAAQAAABgBAAQgBAAAAAAQgDAAgDgEgAg4DgQgEgEAGgFQAGgFADAGQADAFgEAEQgBABAAAAQgBABAAAAQgBAAAAAAQgBAAAAAAQgDAAgDgDgAk0DdQgDgGAGgEQAGgEADAGQADAFgGAFQgCABgCAAQgDAAgCgDgAgdDcQgEgHAHgEQAHgEAEAHQAEAHgHAEIgEABQgEAAgDgEgAgMDbQgDgFAFgDQAFgDAFAFQADAFgGADIgEABQgDAAgCgDgAhMDUQgEgGAHgGQAGgFAGAHQAFAIgIAEQgDACgCAAQgEAAgDgEgAABDPQgCgFAFgGQAGgEAFAGQAEAIgHAEIgFACQgDAAgDgFgAjyDOQgDgFAGgEQAFgDADAFQADAFgGAEIgEACQgCAAgCgEgAAYDLQgGgHAHgFQAIgHAEAIQAEAHgGAFQgCACgDAAQgDAAgDgDgAktDJQgFgIAIgGQAIgFAEAHQADAIgHAGQgCACgDAAQgDAAgDgEgAhZC/QgFgJAJgGQAJgGAHAJQAHAJgLAGQgFACgDAAQgFAAgDgFgAAqC6QgHgKALgHQAKgGAGAKQAGAKgKAGQgDADgEAAQgFAAgEgGgAjvC9QgDgEAEgDQAEgEADAFQADAEgEADIgDABQgBAAAAAAQgBAAAAAAQgBgBAAAAQAAAAgBgBgAkrCyQgFgFAIgIQAHgIAGAKQAGAJgIAEQgEACgDAAQgEAAgDgEgAA7CnQgDgFAFgEQAFgDAEAFQAEAFgGADIgFABQgDAAgBgCgAhcClQgDgEAFgCQAEgDACAEQACAEgEADIgCAAQgBAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBgAjoCkQgEgFAGgGQAGgHAFAIQAFAIgHAEIgFABQgEAAgCgDgABICYQgFgHAIgGQAHgGAGAJQAGAIgIAGQgEABgDAAQgEAAgDgFgAkgCbQgDgFAEgCQAEgEADAEQADAFgEADIgEABQAAAAgBAAQAAAAgBgBQAAAAAAAAQgBgBAAAAgAhlCWQgFgGAHgFQAHgGADAHQAEAGgFAFQgDACgCAAQgDAAgDgDgAjeCSQgEgHAHgFQAHgEADAGQACAGgFAGQgBAAAAAAQgBABAAAAQgBAAAAAAQgBAAgBAAQgDAAgCgDgAkdCHQgFgJAJgFQAJgHAEAJQAEAIgIAGQgDADgDAAQgEAAgDgFgAjdB+QgGgKAKgGQALgGAEAIQAFAJgJAIQgEADgEAAQgEAAgDgGgAhvCAQgEgHAGgGQAGgEAFAHQAGAIgIAEQgDABgCAAQgEAAgCgDgABSCAQgFgHAHgFQAHgGAEAHQAEAGgGAGQgCACgDAAQgDAAgDgDgAkWBvQgFgHAIgGQAIgGAEAIQADAIgHAGQgCACgDAAQgDAAgDgFgABbBuQgEgHAGgDQAGgDAEAFQADAGgGAEIgEABQgDAAgCgDgAh3BoQgDgHAGgEIABAAQgGABgEgGQgGgJAJgEQAJgGAFAJQAEAIgIAFIAAAAQAEgBAEAFQAGAHgJAEIgGABQgEAAgCgDgAjTBhQgEgHAGgFQAGgEAFAGQAFAGgHAFQgDACgCAAQgDAAgDgDgABgBYQgDgHAHgGQAIgFAGAIQAHAIgLAEIgGACQgFAAgDgEgAkRBZQgEgEAGgGQAFgGAFAHQAFAHgHADIgFACQgDAAgCgDgAjMBQQgEgFAGgGQAHgHAEAIQAFAIgHADIgFACQgDAAgDgDgAkEBCQgDgFAFgDQAEgEAEAFQAEAFgFADQgBAAAAABQgBAAgBAAQAAABgBAAQAAAAgBAAQgCAAgCgDgABhBAQgEgGAGgFQAGgFAFAHQAFAHgHAFIgFABQgEAAgCgEgAiBBAQgEgFAGgFQAGgEADAGQADAFgEAEQgBAAAAABQgBAAAAAAQgBABAAAAQgBAAAAAAQgDAAgDgDgAk6A7QgCgEAFgDQAFgEACAEQADAEgGADIgEACQgBAAAAAAQgBAAAAgBQAAAAgBAAQAAgBAAAAgAlUA6QgEgEAGgEQAGgEADAFQADAGgFADIgDAAQgDAAgDgCgAjEA4QgEgGAGgFQAHgEADAGQACAGgFAFIgEABQgDAAgCgDgAlgAxQgFgHAHgEQAHgEADAIQADAIgFACIgDACQgDAAgEgFgAj7AwQgDgHAGgEQAHgEADAGQADAGgGAFQgDACgCAAQgDAAgCgEgAkqAvQgDgFAEgDQADgCAEADQADAEgEAEIgEABQAAAAgBAAQAAAAAAgBQgBAAAAAAQgBgBAAAAgABeAuQgGgGAHgFQAHgGAEAHQAEAGgGAFQgCACgDAAQgCAAgDgDgAi/AlQgEgHAHgFQAHgEADAGQAEAHgHAFQgDACgCAAQgDAAgCgEgAiIAlQgDgEAFgEQAFgEADAFQAEAGgFADIgEABQgDAAgCgDgAkeAeQgEgFAGgEQAFgDADAGQACAGgEADIgDABQgDAAgCgEgAlcAZQgDgEAEgDQAEgDADAEQAEAEgFADQAAABgBAAQAAABAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBgBAAgBgAj6AWQgFgIAJgGQAIgGAEAIQADAIgGAGQgDADgDAAQgEAAgDgFgABdAVQgGgJAJgFQAJgGAFAJQAEAJgIAFQgDACgDAAQgEAAgDgFgAiNAOQgEgJAJgFQAIgFAHAHQAHAJgLAFQgEACgEAAQgFAAgDgEgAkYAOQgEgFAGgFQAHgEADAGQAEAHgGADIgEAAQgDAAgDgCgAi4AMQgDgGAFgEQABgBAAAAQABgBAAAAQABAAAAAAQABAAAAAAQgDAAgDgDQgGgHAJgJQAJgJAGALQAHALgJAFQgFABgEAAQADAAACADQAEAGgGAEQgDACgCAAQgDAAgCgDgAlgAJQgEgIAKgGQALgGAFAHQAFAGgLAIQgFAEgEAAQgEAAgDgFgAjyADQgDgDAFgEQAEgGAEAHQADAEgFADIgEABQAAAAgBgBQAAAAgBAAQAAAAgBgBQAAAAgBAAgABXgEQgEgHAHgFIACgBQgGABgEgGQgGgJAJgIIACgBQgFABgCgBIgBgBIgCgDIAAgCQgBAAgBgBQAAAAgBAAQAAAAgBgBQAAAAgBAAIgDADQgHAHgFgIQgEgJAHgEQAHgFAFAGIABABIABgBQAGgEAEAFIABACQAEAAACAFIABAAIAAAAIABAEQAAACgDACQAGgCAFAIQAIALgLAGIgCABQAEAAAEAFQAGAHgKAFIgGABQgFAAgCgEgAiHgHQgFgGAHgFQAHgDAEAGQAEAHgHAEIgEABQgDAAgDgEgAkYgMQgEgIAKgGQAJgFAEAHQAEAFgJAIQgFADgDAAQgEAAgCgEgAjrgPQgFgJAIgHIABAAIgDgFQgFgIAJgGQAKgHAEAJQAEAIgIAHIAAAAIAEAEQAHAJgKAHQgFADgDAAQgFAAgDgFgAlcgSQgEgEAGgFQAGgDADAFQADAGgFACIgEABQgDAAgCgCgAiJgcQgGgFAHgFQAHgGAEAHQAEAGgGAEQgCADgDAAQgCAAgDgEgAkIgdQgFgHAGgEQAGgEAFAGQAEAGgGAEQgCADgDAAQgDAAgCgEgAipgiQgEgGAHgGIAEgBIgCgCQgEgIAIgGQAJgFAEAIQAEAGgIAHQgDACgDABIABAAQACAHgFAFQgBAAAAABQgBAAAAAAQgBABAAAAQgBAAgBAAQgDAAgCgEgAlggnQgGgKAJgGIAEgBIgDgEQgGgJAIgGQAIgGAGAIQAHAIgJAHIgFADQACACACAEQAEAKgHAEIgEACQgFAAgFgGgACqgoQgCgHAGgDQAHgFAEAIQAEAGgIAEIgFABQgEAAgCgEgABmgqQgFgJAHgEQAHgFAFAGQAFAGgHAHQgEADgCAAQgEAAgCgEgAC/gqQgEgIAGgEQAGgEAEAFQAFAFgHAHQgDACgCAAQgDAAgCgDgADqguQgGgJAJgGQAIgFAHAIQAGAIgJAGQgEADgDAAQgEAAgEgFgAB9gtQgDgFAFgEQAFgCAEAGQAEAHgGACIgDAAQgEAAgCgEgACQgtQgEgHAGgEQAHgEAEAFQAFAHgHAEQgDADgCAAQgDAAgDgEgADVgvQgDgIAGgDQAHgEAGAIQAFAIgIAEIgFAAQgFAAgDgFgAiQgvQgEgIAHgGQAIgGAGAJQAGAIgJAFQgDACgDAAQgFAAgDgEgAkCg2QgFgGAHgEQAHgFADAIQADAIgFADIgDABQgDAAgEgFgAAjg1QgDgFAGgEQAFgCAEAGQAEAHgHACIgDAAQgEAAgCgEgAEHg0QgCgEAFgCQAEgCACAEQADAEgFACIgDABQgBAAAAgBQgBAAAAAAQgBAAAAgBQAAAAgBgBgAEeg2QgDgFAFgEQAFgDADAEQAEAFgFAEQgDADgCAAQgCAAgCgEgAgIg4QgDgGAHgEQAGgEAEAHQAEAHgIADIgEABQgEAAgCgEgAAKg5QgEgHAGgEQAGgEAFAGQAEAGgGAFQgDACgDAAQgDAAgCgEgAE0g6QgDgGAFgDQAFgCAEAFQAEAHgGACIgDABQgEAAgCgEgAjhg6QgEgHAHgFQAHgEADAGQACAHgFAFQgBAAAAAAQgBABAAAAQgBAAAAAAQgBAAgBAAQgDAAgCgDgAghg+QgEgIAGgDQAGgEAFAEQAEAGgGAGQgDADgDAAQgDAAgCgEgAg3hHQgEgIAHgDQAHgDAFAIQAGAIgJADIgEABQgFAAgDgGgAFWhHQgEgIAJgGQAJgFAGAJQAFAKgLAEQgDACgDAAQgGAAgCgGgAFNhDQgDgFAEgCQADgDADAEQADAEgEADIgDABQAAAAgBAAQAAAAgBgBQAAAAAAAAQgBgBAAAAgAhPhJQgGgJAIgGQAJgFAGAIQAGAIgJAGQgDADgDAAQgFAAgDgFgAj4hHQgDgDAFgEQAFgEADAGQACAFgEACIgDABQgCAAgDgDgABFhLQgEgGAGgCQAGgDACAEQACADgEAEQAAABgBAAQAAAAgBABQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAgAiMhOQgEgIAIgFQAIgGAHAIQAHAJgLAFQgEACgEAAQgFAAgCgFgAidhOQgDgFAEgCQAEgEADAEQADAFgEADIgDABQgBAAAAAAQgBAAAAgBQgBAAAAAAQAAgBgBAAgAjShRQgDgDAEgFQAEgEADAFQAEAFgFACIgEACQAAAAgBAAQAAgBgBAAQAAAAAAAAQgBgBAAAAgAhehSQgCgEAEgDQAEgCADAEQACAEgFACIgDABQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBAAAAgAlhhVQgEgIAJgGQAJgFAFAGQAEAHgKAHQgEADgEAAQgDAAgCgEgAEuhZQgFgHAHgEQAGgEAFAFQAFAHgHAFQgDACgCAAQgEAAgCgEgAh0hYQgDgGAEgEQAFgDAEAFQAEAEgGAFQgCACgCAAQgDAAgBgDgAFbhbQgDgGAFgDQAFgEADAEQAEAFgFAFQgDACgCAAQgCAAgCgDgAE+hgQgFgKAIgDQAIgFAHAKQAGAJgKAEIgFABQgGAAgDgGgAjwhdQgDgGAGgEQAHgEADAFQADAFgHAEQgDACgCAAQgBAAgBAAQAAAAgBgBQAAAAAAAAQgBgBAAAAgAiWheQgDgEAFgFIAAAAQgCgEAEgCIAAAAIgDgEQgEgHAHgDQAGgEAEAIQAEAHgHADIgBAAIAAABIABABIACgCQAIgFAEAHQAEAIgHAEQgGADgEgEIgDADIgEABQgDAAgCgCgAA7hjQgGgJAHgEIAEgCIgDgCIgCACQgHAFgDgHIgCgFIgCgBIgDAEQgIAGgHgJQgGgJAHgFQAHgEAGAFQABgDAEgCQAIgFAGAIQADAFAAADIAAAAQAHgEAFAIQAFAIgIADIgBAAIAEAEQAHAIgIAFQgDACgDAAQgFAAgEgFgAjThkQgGgIAJgIIAEgCIAAAAQgGgLALgHIAAAAIAEgCIAFAAIgDgDQgCADgEABIgBABIgFAAQAAADgDACQgDACgCAAQgEABgDgCIgCgCIgBgCIAAAAIgCgEIAAAAIAAgDQgFADgEgEQgGACgFgFIgBgCIgDACQgGADgCgFQgCgEACgDIgCgCQgDgGAFgFQAFgEAEAGQACAEgBADIABADIABACIACgBIACgBQAHgDACADQAHgDAEAGQACADgBADIABAAIADgBIAAgBIgEgFQgFgJAJgFQAKgGADAJQABAEgBAEQAEAAAEAEIABgBQAGgDAFAHQAFAHgGADQAAAAgBABQAAAAgBAAQAAAAgBAAQAAABgBAAIACABIABAAIACADIAAAAIABADIAAACIAAACIgBADIgDAEIgBABIgCACIgEADQAHAJgKAGQgEAEgEAAQgEAAgDgGgAEYhiQgCgGAGgDQAGgDADAGQAEAGgHADIgFABQgDAAgCgEgAEChjQgEgGAGgEQAGgEAEAFQAEAFgGAGQgCACgDAAQgCAAgDgEgADWhjQgFgHAHgFQAHgEAFAGQAFAGgHAGQgDACgDAAQgDAAgDgEgADuhmQgEgJAHgDQAHgEAGAJQAGAIgJADIgEABQgGAAgDgFgAimhkQgCgDABgDQgCgBgCgDIAAgBQgGAEgEgFQgFgHAHgGQAGgHAEAJIABADIABAAQAHgDADAGQADAFgEADIACACQADAFgFADIgEABQgCAAgCgCgACUhrQgEgIAHgEQAIgEAGAJQAGAJgJADIgFABQgFAAgEgGgACrhrQgDgGAFgEQAFgCAEAEQADAEgFAGQgDACgCAAQgCAAgCgEgAjmhtQgFgJAHgFQAIgGAGAIQAGAHgIAGQgDADgDAAQgEAAgEgEgAB9htQgEgGAGgDQAFgEAFAFQAEAFgGAFQgBAAAAABQgBAAgBAAQAAABgBAAQAAAAgBAAQgCAAgDgEgADAhtQgDgHAHgEQAHgEAEAGQAEAIgIADIgFACQgFAAgBgEgAlahtQgEgDAGgFQAGgEADAFQADAHgFACIgEABQgDAAgCgDgABohtQgCgFAFgEQAFgCADAFQAEAGgHACIgDABQgDAAgCgDgABUhyQgDgGAEgDQAFgEAEAFQAEAEgGAFQgCACgCAAQgDAAgBgDgAgUh3QgDgFAGgEQAFgFAEAGQAEAFgGAEIgFACQgDAAgCgDgAiJh7IgBgFQgIADgFgKQgHgKAKgDQAGgCAFACIAAAAIACgBQAIgEAEAIIAAACIAEADQADADgCADIAAAAQAHAJgLAFQgEACgDAAQgFAAgDgFgAg6h9QgIgJAJgGQAJgGAIAJIADAFIABgCQADgDAEADQAEAFgFADQgEAEgDgFIAAAAQgBADgEADQgDADgEAAQgFAAgEgHgAAGh5QgEgGAGgCQAGgDACAEQACADgEAEQAAABgBAAQAAAAgBABQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAgAlfh/QgGgIAJgGQAJgFAEAKQAEAKgHAFIgEABQgEAAgFgHgAhUiCQgDgFAFgBQAEgDACADQACADgDAEIgDABQgBAAAAAAQgBAAAAgBQAAAAgBAAQAAgBgBAAgAhqiDQgEgFAHgFQAGgFAFAGQAEAGgHAEQgDACgDAAQgDAAgCgDgAioiIQgCgEAFgDQAEgDACAFQACAEgFACIgDABQAAAAgBAAQAAAAAAAAQgBgBAAAAQAAgBgBAAgAAjiTQgGgGAJgFQAIgFADAHQADAHgGAEQAAAAgBABQAAAAgBAAQAAAAgBABQAAAAgBAAQgDAAgEgEgAkciTQgDgGAFgEQAFgEADAGQADAFgFAEIgDACQgDAAgCgDgAlNiXIgCgDIgDAEQgGAFgEgHIgCgCQgFAAgFgEQgGgHAJgHQAIgFAFAHQADAAACADQADACgCACIACACIABADQABgDAEgDIAEgCIgCgCQgBgEADgDQADgEADAFQADAEgEAEIgBAAQAEAAADAFQAEAKgHADIgGABQgEAAgFgEgAiIidQgHgKALgFQALgGAHAJIAAAAQACAEAAADIAAABIAAAAIgBADIgCACIgCACIgBABQgEACgEAAQgGAAgEgGgAktibQgCgEAEgCQAEgCABAEQACAEgEABIgCABQgBAAAAAAQgBAAAAgBQAAAAgBAAQAAgBAAAAgAASihQgEgGAGgEQAFgEAFAGQAGAFgHAGQgDACgCAAQgDAAgDgFgAjEihQgDgDAEgCQAEgDACAFQACAEgDACIgCAAQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBgBAAgBgAjyilQgEgGAHgFQAHgEAEAHQAEAGgHAEIgFACQgEAAgCgEgAi3ikQgDgGAFgCQAGgCADAEQACAFgEADIgDABQgDAAgDgDgAkYimQgGgHAHgEQAIgFADAHQACAHgEAEQAAAAgBAAQAAABAAAAQgBAAAAAAQgBAAAAAAQgDAAgEgDgAkEizQgEgHAHgEQAGgFAEAHQAEAGgGAGQgDACgDAAQgDAAgCgFgAk9i0QgEgGAGgCQAGgDAFAGQAFAFgHADIgEABQgEAAgDgEgAlgi1QgEgJAKgHQAJgFAEAJQAEAIgKAGQgEADgCAAQgFAAgCgFgAh4iyQgEAAgCgEQgDgHAHgEQAEgCADABQAEAAADAEQADAHgIAEIgFABIgCAAgAAFi5QgFgIAJgEQAJgEAEAHQADAIgIAEIgFABQgEAAgDgEgAkii8IgCgFQgBgDABgCQgGABgFgGQgFgKAIgFIAFgCQABgDADgDQAIgFAGAJQAEAFgCAFIACgCQAGgFAFAJQADAFgCAEQACAEgCACIAAABIgDABIAAAAIgDABIgEgBQgBAFgEAEQgDACgDAAQgEAAgEgGgAkVjNQgBAAAAgBQAAgBAAAAQAAgBABAAQAAgBAAAAIgCABIgCACIABABIADAAIAAAAgAi3i4QgDABgDgCQgDgDAEgEQADgDACABIABgBQgHACgFgIQgGgJAKgGQAKgGAGAKIACAFQAAgDAEgCQAGgEADAFQACAFgEAFQgFAFgEgGIgBgDQgBAEgFAEIgCABQAEgBADAFQADAFgFAEIgEABQgDAAgCgCgAhvjEQgFACgCgHQgEgIAGgFQAEgCAEABQAEgBADAGQAFAGgHAGQgDADgDAAIgCgBgAgGjJQgDgGAFgEQAFgDAEAGQAFAGgHADIgDACQgEAAgCgEgAkBjKQgEgIAHgEIAEgCQgDgBgCgDQgEgJAHgFQAIgFAFAIQAFAIgIAGIgFACIADADQAEAHgGAFQgDACgDAAQgDAAgCgEgAlfjPQgFgHAIgDQAIgDAEAIQAEAHgHADIgEABQgEAAgEgGgAjsjVQgEgGAHgFQAHgEAEAHQAEAGgHAFIgFABQgEAAgCgEgAgWjZQgGgGAIgFQAJgFADAHQACAIgFADQgBAAAAABQgBAAAAAAQgBAAAAABQgBAAAAAAQgEAAgDgEgAinjbQgDgBgDgDQgEgFAHgFIACgBIADgDQADgDADAAIgBAAQgEgBgDgFQgGgJAJgFQAEgBADAAIAAAAIgCgBQgFgEAFgFQgDgHAFgDIAFgBIgBgBQgEgHAHgEQAEgCAEABIABAAIAAAAQAIgEAFAHQAFAGgIAFQgGACgEgCQgEACgCAAIAAAAQADAFgDAEQACAFgEADIgCABQAFABACAFQAFAJgJAGQgDACgDAAIACADQAGAJgJAGQgEACgDAAQgBAAAAAAQgBAAgBAAQAAAAgBgBQAAAAgBAAgAjTjhQgGgJAKgFQAJgGADAJQADAJgHAGQgDACgCAAQgEAAgDgGgAhvjeQgFACgDgHQgDgIAGgEQAEgCADABQAFgBACAGQAEAIgHAEQAAAAgBABQAAAAgBAAQgBABAAAAQgBAAAAAAIgCgBgAk+jhQgDgGAHgEQAGgCADAEQADAFgGAEQgDACgCAAQgDAAgCgDgAlbjjQgFgJAHgEQAHgFAEAHQAEAGgGAGQgCADgDAAQgDAAgDgEgAkTjkQgEgHAHgEQAHgFAEAHQAEAHgHAEIgFACQgEAAgCgEgAjkjjQgDgDAEgEQAEgCADAEQACAFgEABIgCAAQgBAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAAAgAgljqQgDgDADgCQADgCADADQAEADgEACIgDACQgBAAAAAAQgBAAAAgBQAAAAgBAAQAAgBAAgBgAlIjsQgCgHAGgDQgEgJAJgDIAFgCIgEgDQgEgHAGgDQAHgDADAFQAEAGgGAEIgCABQAFABADAGQAFAJgJAGQgFADgEgCIgDACQgDACgCAAQgDAAgCgDgAhmjvQgEgBgEgEQgGgKAKgGQAGgDAGADQAEABADAEQAHAJgKAGQgEACgEAAIgEgBgAg6j2QgDgFAGgDQAGgDACAFQADAFgFADIgEABQgDAAgCgDgAlZj4QgEgGAGgDQAGgDAEAFQAEAEgGAEIgEACQgDAAgDgDgAhPkAQgEgHAGgEQAHgEAFAHQAFAGgHAFIgFACQgEAAgDgFgAhhkHQgDgCgCgEQgDgIAHgFIACgCIABgBQAFgFAFAEQADgBADADQACADgCACIAAAAQADAFgBADIAAAAQAAABAAAAQAAABgBAAQAAABAAAAQAAABgBAAIAAAAIgDACIgDACQgEACgDAAQgDAAgCgCgAhykUQgCgDADgDQAEgCAEAEQADAEgEACIgDAAQgBAAgBAAQAAAAgBAAQAAAAgBgBQAAAAgBgBgAk8kcQgEgGAFgDQAGgEADAFQADAEgFAFQAAABgBAAQAAAAgBABQAAAAgBAAQAAAAgBAAQgCAAgCgDgAjCkqIgCgDQgCACgDACQgKAGgEgIQgEgJAIgGQAHgHAGAJIACADQACgCADgBQAMgFAFAKIABABIABgBQAHgEADAGQAEAGgGAEQgFAEgEgGQgCACgDADQgDACgDAAQgFAAgFgIgAkwkrQgEgJAHgGQAIgHAGAJQAGAJgKAGQgEACgDAAQgEAAgCgEgAjpkwQgEgGAGgEQAGgEADAGQADAEgFAFQAAABgBAAQAAABgBAAQAAAAgBAAQAAABgBAAQgCAAgDgEgAkFk1QgEgHAGgDQAGgDADAGQAEAFgGAEIgEABQgDAAgCgDgAkUk1QgEgGAGgCQAGgDACAFQADAFgFADIgDABQgDAAgCgDg");
        this.shape_1.setTransform(3.8717, 12.9498);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#FFFFFF").s().p("AgRD5QgGgGAHgFQAIgEAGAIQAEAJgGACIgEABQgFAAgEgFgAgmD3QgFgJAGgDQAGgEAHAHQAHAGgIAGQgDACgDAAQgEAAgDgFgAgCDxQgEgGAHgFQAJgFAEAHQAEAIgJAEIgGACQgDAAgCgFgAg4DtQgEgFAFgFQAFgFAFAGQAFAGgGAEIgFACQgDAAgCgDgAAZDlQgGgHAIgGQAFgFAFADQABgCADgCQAHgEAIAIQAIAIgJAGQgHAGgGgHIgDAEQgEACgDAAQgEAAgDgEgAg0DZQgDgGAHgEQAIgEADAGQADAHgHAEIgFABQgEAAgCgEgABADSQgFgFAHgEQAGgEAFAHQAFAHgGACIgEABQgFAAgDgEgAAkDPIgBAAQgIAEgEgIQgEgIAHgCQAFgDAFAFQAGgFAHAFQAHAFgIAGQgEADgDAAQgDAAgCgCgABSDJQgDgFAHgEQAGgDADAFQADAGgGADIgFABQgDAAgCgDgAiJDFQgFgGAHgFQAGgFAEAGQAEAHgGAFQgDACgCAAQgDAAgCgEgAgwDFQgFgGAHgFQAHgEAFAIQAFAIgGACIgEABQgFAAgEgEgAA4DBQgEgGAHgEQAHgEAEAHQAEAGgGAEIgFABQgEAAgDgEgABlDBQgEgGAGgFQAGgGAGAHQAFAHgHAEQgDACgDAAQgDAAgDgDgACDC6QgFgIAGgEQAGgDAGAGQAHAHgHAFQgDACgDAAQgEAAgDgFgAhOCzQgEgHAGgFQAGgEAEAIQAFAIgHADIgEABQgDAAgDgEgAASCxQgEgFAGgEQAFgDAFAGQAFAGgGADIgFABQgEAAgCgEgAiCCwQgDAAgBgEQgDgGAEgCQABAAAAAAQABgBAAAAQABAAAAAAQABAAAAABQAEgDAEAGQAEAGgFAEIgEACQgBAAAAAAQgBgBAAAAQgBAAAAgBQgBAAAAgBgAA+CuQgFgHAHgEQAHgEAGAHQAGAHgIAEIgFABQgFAAgDgEgAgvCtQgFgIAGgEQAGgDAGAGQAHAHgHAFQgDACgDAAQgEAAgDgFgACVCqQgFgGAHgDQAGgEAFAHQAFAHgGACIgEAAQgFAAgDgDgAEECkQgFgIAGgEQAFgDAHAGIADgEQAGgFAGAGQAFAHgHAFQgGADgEgDIgDADQgDACgDAAQgEAAgDgFgACoCkQgCgFAFgDIABgBQAFgCADAFQADAFgGADIgEABQgDAAgCgDgABRCeQgFgJAIgDQAIgEAGAJQAGAJgJAEIgFABQgGAAgDgHgAhPCeQgIgHANgHQAMgIAFAMQAGANgLACIgEABQgIAAgFgGgAC+CdIgBAAIgBgCIAAgBIAAgCIAAAAIABgCQgBgEAFgDQAHgFAEAGIABABQgBgDAEgDQAFgFAFAGQADAEgCAEQADAAACADQADAFgGADQgGADgDgFQgCgDACgDQgDAAgCgDIgBgBQAAADgDADQAAADgDADIgFABQgDAAgCgDgAAICcQgEgGAGgDQAHgEAEAGQAEAGgHAEIgEABQgEAAgCgEgADsCbQgFgFAGgEQAHgEAEAHQAFAHgGACIgEABQgEAAgDgEgAh7CaQgDgGAGgFQAFgEAGAHQAGAHgIAEIgGABQgEAAgCgEgACkCaQgCgDAEgEQAEgDAEAEQAEAFgGACIgEABQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBgBAAAAgACsCbIAAAAgAEkCYQgDgFAHgEQAGgEADAGQADAGgGADIgFABQgDAAgCgDgABxCXQgDgEAIgHQAJgHADAIQADAJgJADIgGABQgEAAgBgDgAiJCWQgDgEAEgDQAEgEAFAFQAEAFgGADIgEABQgDAAgBgDgAgmCVQgEgEAFgEQAFgEAEAFQAEAFgFAEIgFABQgCAAgCgDgACSCVQgCgEAFgCQAFgCACADQADAEgFADIgEABQgBAAAAgBQgBAAAAAAQgBAAAAgBQgBAAAAgBgABgCPQgGgIAJgGQgCgFAGgEQAIgFAEAIQADAEgCAEQAFAHgJAHQgFADgEAAQgEAAgDgFgABECNQgDgFAIgHQAJgHADAJQADAJgJACIgGABQgEAAgBgCgADhCKQgFgIAGgEQAGgEAHAHQAHAHgIAFQgDACgDAAQgEAAgDgFgAg/CIQgCgHAGgDQAGgEAFAHQAFAHgIAEIgGABQgEAAgCgFgAgBCJQgHgIAIgGQAIgGAJAGQAJAHgLAHQgFAEgFAAQgEAAgCgEgAh4CEQgEgKAGgEQAHgEAGAKQAHAJgJAFIgFABQgFAAgDgHgAiPCDQgFgHAGgFQAGgFAFAHQAFAIgGAFQgDACgCAAQgDAAgDgFgAD0CDQgGgGAIgFQAGgEAGAGQgDgGAIgFQAIgFAEAIQAFAHgJAFQgHADgEgEQAEAHgHADIgEAAQgFAAgEgEgAExCCQgFgFAGgEIACgBQgDgBgCgEIgCgDIAAABQgJAGgFgHQgGgHAIgHQAHgGAGAIIABABIABAAQAHgEAIAHQAIAIgJAHIgEACIADADQAFAHgGACIgEABQgEAAgDgEgAA4CAQgCgFAFgCQAFgCACAEQADAEgFACIgEABQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBgBAAAAgAgkB9QgEgFAHgFQAHgEAEAHQADAGgHADIgFABQgEAAgBgDgAhrB4QgGgIAIgGQAJgGAEAIQAFAIgIAGQgDADgDAAQgDAAgDgFgAAdB6QgCgDAEgDQAEgEAEAFQAEAEgGADIgEAAQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBAAAAgBgAgxBxQgCgGAGgEIACgBQgEAAgCgEQgGgIAIgGQAJgGAEAHIAAABQADgBACAEIABADIABAAQAGgEAFAGQAFAFgHAEQADAFgEACQgFABgEgEQgDgDACgCQgCgDAAgCIgCAAIgBgBIgDADIgEADQADAAACAEQACAGgHAEIgEABQgDAAgBgEgAAABzQgEAAgDgFQgEgGAHgEQAFgEAEAGIAEACIADgDQAHgFAFAGQAEAFgHAFQgFAEgEgDIgDADIgDABIgCAAQgDAAgBgCgABzBrQgDgJAHgFQAIgGAFAKQAGAKgKAEIgGABQgFAAgCgFgAiLBlQgDgEAEgDQAEgDADAEQACAEgEADIgDABQAAAAgBAAQAAAAAAgBQgBAAAAAAQgBgBAAAAgAhdBfQgFgHAGgFQAGgGAFAIQAFAIgGAEQgDACgCAAQgDAAgDgEgAgKBcQgHgHAJgHQAIgGAIAHQAJAHgKAHQgGADgDAAQgFAAgDgEgAiIBUQgDgFAEgCQAEgDADAGQAEAFgFADIgDAAQgDAAgBgEgAhABUQgFgHAGgFQAGgGAFAIQAFAIgGAEQgDACgCAAQgDAAgDgEgAB8BSQgGgHAHgEQAGgDADAHQAEAHgFADIgDABQgDAAgDgEgAgcBSQgDgEABgEIgCgDQgCgGAGgEQAHgEACAHQABADgBACIADAEQAEAJgFADIgEABQgDAAgEgEgAhVBIQgDgHAFgEQAGgFAGAHQAGAHgJAEIgFABQgEAAgCgDgAgJBDQAAgBgBgBQAAAAAAgBQAAAAAAgBQAAgBAAAAQgHABgEgGQgEAAgCgFQgDgHAGgDQAFgDAEAEQADgBADAAIAAgDQgDAAgDgBQgHgBgFgFQgHgHAMgHQAGgEAEABIgBgBQgEgEADgEQABgDAEgCQAIgGAEAJIAAAAIAAABIABAFIAAAAQABADgCACIgBAAIgCACIACACQAFAIgHADIgDABIAAACIAAABQADgBAEAFQAFAGgHADQgCABgDAAQADAEgBAEQACAAADAEQADAGgGADIgEABQgDAAgDgDgACFBCQgGgIAIgGQAIgHAEAHQAFAIgGAHQgDADgDAAQgDAAgEgEgAhhBBQgEgGAFgEQAFgFADAGQADAFgEAFQgBAAAAABQgBAAAAAAQgBABAAAAQgBAAAAAAQgDAAgBgDgAiIA9QgDgFAEgEIgDgBIgDgEIgBgBIAAAAIgBgCQgCgBgCgDQgCgFABgDIgDACQgJADgFgGQgGgHAJgEQAIgFAGAIQACAEAAADIACgCIACgCIgBgBQgEgIAHgDQAHgEADAIQAEAHgGAEIgDABIABABIAAACIAFACIACADIAAAAQAFAHgHAFQACAAACADQABgDAEgCQAHgEADAIQAEAHgGAEQgGAEgEgHQgBACgDABIgFABQgEAAgBgDgAhXA0QgHgIALgFQAKgEAHAJQAHAKgKADIgHABQgGAAgFgGgAB/AnQgGgIAKgGQAJgGAGAJQAFAJgJAFQgDACgEAAQgEAAgEgFgAhGAhQgHgKAKgEIAEgBQgDgHAGgGQAHgFAGAHQAFAHgIAHIgDABQAGAHgIAHQgEADgDAAQgEAAgEgGgAB8ARQgCgHAGgFQAHgEAFAIQAEAIgIADIgGABQgEAAgCgEgAi6APQgDgGAHgFQAHgEADAGQAEAGgIAEQgDACgCAAQgDAAgCgDgAjIAAQgDgGAFgDQAGgDAFAGQAFAFgIAEIgFABQgEAAgBgEgABwgCQgIgJAJgFQAIgFAEAJQAFAKgGAEIgEABQgEAAgEgFgAiLgCQgDgFAFgFQAFgEADAFQADAGgFAEQAAABgBAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQgCAAgCgCgAg5gGQgEgIAFgEQAGgDAFAFQAGAFgHAHQgEADgCAAQgDAAgCgFgAgNgIQgFgFAHgFQADgDACAAQAAAAAAgBQAAAAAAgBQABAAAAgBQAAAAABAAQAEgCABAEIABABQADABADAEQAFAHgHADQgFADgDgCIgFAAQgDAAgDgDgABegLQgFgHAHgGQAHgGAEAGQAEAHgFAHQgDADgDAAQgDAAgDgEgAjcgQQgEgHAGgFQAGgFAEAJQAEAIgHADIgEABQgDAAgCgEgAiMgWQgCgFAFgEQAFgDADAFQAEAGgHADIgFABQAAAAgBAAQgBgBAAAAQgBAAAAgBQAAAAAAgBgAg0gcQgHgIAKgEQAKgEAHAJQAGAIgKAEIgFABQgHAAgEgGgAAFgbIgDgBIgBABQgHAFgDgHQgEgHAIgCIACgBQABgDACgDQAFgGAGAIQACACAAADQAEAAACADQAEAFgIAEIgFACQgDAAgCgDgABSgeQgFgHAIgFQAIgFAFAIQAEAHgHAFQgDABgDAAQgEAAgDgEgAjxgdQgDgEAFgDQAFgCAEAFQAEAEgGACIgEABQgDAAgCgDgAkCgoQgDgGAHgFQAHgEADAGQAEAGgIAEQgDACgCAAQgDAAgCgDgAiKgqQgEgIAHgEQAHgEAFAHQAFAHgIAFQgDACgCAAQgEAAgDgFgAA4gtQgCgHAGgEQAGgFAFAIQAEAIgIADIgFABQgEAAgCgEgAAUgxQgDgDAAgCIgDADIgDABQgFAEgFgFQgFgHAFgEIACgCIAEgCQAHgEADAHIABAFIACgCQAHgFAEAGQAEAGgFAFQgCACgDAAQgCAAgDgDgAgng1QgFgIAIgDQAIgEAFAGQAEAGgHAGQgDACgDAAQgDAAgEgFgAkQg3QgEgIAGgDQAHgEAFAHQAFAGgIAFQgDACgDAAQgDAAgCgFgAAtg6QgFgGAGgEQAFgDADAGQADAHgDADIgDABQgDAAgDgEgAiNhCQgGgKAJgEQAJgEADAJQAEAJgHAEQgBABAAAAQgBAAAAAAQgBABAAAAQgBAAAAAAQgEAAgEgGgAAXhBQgEgGAFgEQAFgFADAFQAEAFgFAFQAAABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQgCAAgCgCgAklhGQgFgIAIgHQAIgHAGALQAFALgJAFIgFABQgFAAgDgGgAgahHQgCgEAEgDQADgDADAEQADAEgEADIgEABQgBAAAAAAQAAAAgBAAQAAgBAAAAQgBAAAAgBgAAHhIQgEgBgDgDQgEgFAEgFIAAgFIADgEIAAgBQABAAAAgBQABAAAAAAQABAAAAAAQABAAABAAIABAAQgCgEAEgCQAGgCACADQAEgBACADQACADgEAEQgEADgDgEIgDABIAAAAQADABADAFQAGALgJAEIgCAAIgEABIgDgBgAiMhXQgEgGAFgFQAGgFADAGQADAGgEAFQgBABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQgCAAgCgDgAk0hYQgEgGAHgEQAHgDAFAGQAFAHgIADIgEAAQgFAAgDgDgAgMhVIgDAAIgCgCIgBgBIAAgBIAAAAIgBgBIAAgCQgHAEgDgFQgDgGAHgEQAFgEAEAEQAFgCAFAFQADADAAADQACADgFAEQgBABAAAAQgBAAAAABQgBAAAAAAQgBAAAAAAIgCAAgAAjhaQgFgHAGgDQAFgDADAGQADAGgDAEIgDABQgDAAgDgEgAk/hoQgBgDABgDIgBgBQgDgHAFgDQAFgDAFAFIABAEIACACQAEAGgIAFQgDACgCAAQgDAAgCgEgAgyhqQgDgHAGgEQAFgDAFAGQAFAGgHAEIgGACQgDAAgCgEgAAkhwQgCgHAGgEQAGgEAFAHQAEAIgIAEIgFABQgEAAgCgFgAiJhwQgBgEAEgDQAFgEADAFQADAFgGADIgFABQAAAAgBAAQAAgBgBAAQAAAAAAgBQgBAAAAgBgAhIhyQgDgHAGgFQAGgFAEAIQADAIgGAEIgFABQgDAAgCgEgAgIhxQgCgEAEgDQADgDADAEQACAEgDADIgEABQgBAAAAAAQAAAAgBAAQAAgBAAAAQgBAAAAgBgAARh1QgEABgBgEQgDgFAHgFQAFgEADAFQAEgCACAGQADAGgHADIgFABQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBAAAAgBgAhah4QgEgEAGgDQAGgDAEAFQAEAGgGACIgEAAQgEAAgCgDgAkkh5QgDgHAGgFQAGgFAEAIQADAIgGAEIgFABQgDAAgCgEgAh2h8QgDgGAHgFQAHgEAEAGQADAGgHAFQgEACgCAAQgDAAgCgEgAiJh8QgDgFAFgCQAEgDADAFQAEAEgGADIgEABQgCAAgBgDgAkRh9QgFgFAHgDQAHgEAFAGQAEAHgHACIgEABQgFAAgCgEgAj7h+QgDgGAGgEQAHgEADAGQADAFgHAFIgFABQgDAAgBgDgAijiCQgDgGAHgFQAHgEAEAGQAEAGgIAFQgDACgCAAQgEAAgCgEgAAziDQgFgIAIgEIADgCIgBgCQgGgHAHgGQAHgGAFAHQAEAHgGAGIgDACIADADQAEAIgHAEQgDACgDAAQgEAAgDgEgAjkiEQgDgHAGgEQAFgDAFAGQAFAGgHAEIgGACQgDAAgCgEgAiziFQgEgEAGgDQAGgDAEAFQAEAGgGACIgEAAQgEAAgCgDgAjNiGQgEgHAGgFQAGgFAEAJQAEAIgHADIgEABQgDAAgCgEgAgDiJQgGgIAIgDQAEgCADABQgDgCgDgDQgFgIAJgEQAKgEAGAJIABACIAAgDIABgDIgCgCIgCgCQgDAAgCgFQgDgIAFgEQAFgDAGAFIACADQAHgBAGAHQADAFgBADQABAFgDAEIgEABIgCABIAAAAQgJAEgEgGIAAgBQABAEgBACIABABQABAAAAAAQABAAAAABQABAAAAABQAAAAABABQACAFgFADQgBAAAAAAQgBABgBAAQAAAAgBgBQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBgDABgCQgFABgDgBIADADQAFAGgHAGQgDACgDAAQgDAAgDgFgAiPiNQgFgHAHgGIAAgBQgDgBgCgEQgFgJAIgDQAIgEAGAHQAGAHgJAFIgCABQACABACAEQADAJgFAEIgEACQgEAAgDgFgABAiuQgHgKAIgFQAJgEAEAJQAEAJgFAFIgEACQgEAAgFgGgAAxi0QgEgEAFgEQAEgEADAEQADAFgEAEQAAAAgBABQAAAAgBAAQAAAAAAABQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBAAAAgBQgBAAAAgBgAiMi4QgGgJAGgDQAGgDAGAGQAGAHgGAGQgDACgCAAQgEAAgDgGgAAei5QgEAAgCgFQgEgHAGgHQAHgGAFAHQAFAAADAEQAFAHgIAHQgDADgEAAQgDAAgDgDgAA1jBQgFgHAIgEQAIgFAEAHQAEAHgHAEQgDACgCAAQgEAAgDgEgABKjDQgCgHAGgFQAHgEAFAIQAEAIgIADIgGABQgEAAgCgEgAiOjOQgEgHAHgFQAHgEAGAFQAGAGgJAGQgEADgDAAQgEAAgCgEgABGjWQgDgJAIgFQAEgDADABIADgBIADgCIgDgDQgFgHAGgDQAFgDADAEIAEgEQAIgHAFAHQAFAIgGAHQgHAHgGgIIgCACQADABACAEQAFAJgJAFQgFADgEgBIgEACIgGABQgFAAgCgFgAiKjiQgFgIAHgGQAHgGAEAJQAEAKgFAEIgFACQgDAAgEgFg");
        this.shape_2.setTransform(-1.3055, 1.2408);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#FFFFFF").s().p("AiaE/QAAAAgBgBQAAAAAAgBQAAAAAAgBQAAAAAAgBIACgCQABgBABAAQAAAAABAAQABAAAAAAQABAAAAAAIADADQADAFgFABIgCABQgDAAgCgDgAifE5QgGAAgEgGQgHgJAKgFQALgFAGAJQADADAAADQABAFgHADQgEACgDAAIAAAAgAidEXQgDgEAEgCIADgBIgDgDQgEgGAGgDQAGgEAFAHQAEAGgGADIgFABIACACQADAFgFABIgCABQgDAAgCgDgAiXD+QgCgBgCgCQgEgGAGgFQAFgFAFAEQACABACADQAGAGgHAGQgCACgDAAQgDAAgDgDgAiPDpIAAgCIgCgDQgDgFAGgEIADgBIgCgCQgFgGAEgFQgDgGAGgCIACgBIgDgEQgCgFABgEQgDgEAFgDQAEgCACACQAHgCAFAHQAGAJgJAGIgDABQADABACADQAHAHgJAIQgFAEgEAAIABABQACADgCADQADADgFAEIgEACQgCAAgDgDgAh/CoIgBgCQgKAGgGgIQgFgIAIgHQAIgHAIAJIADAGQADAAACADQAFAFgGAEQAAABgBAAQAAAAgBABQAAAAgBAAQAAAAgBAAQgCAAgDgDgAklCdQgEAAgCgFQgDgHAIgFQAHgFAFAIIACAFQAFAHgHAEIgEACQgDAAgEgEgAhyCSQgEgFAFgDQAGgCADAEQAEAEgFAEIgFABQgCAAgCgDgAiSCNQgEgIAJgFQAJgGAEAJQAFAIgKAFQgDACgDAAQgFAAgCgFgAkcCHQgIAEgGgIQgGgJAMgFQALgGAFAIQACADAAADIACADQAEAFgHADIgEABQgBAAAAAAQgBAAAAAAQgBAAgBgBQAAAAgBgBgAhzB+QgFgGAIgGQAHgGAGAGQAGAGgIAGQgEADgDAAQgEAAgDgDgAiWB7QgFgIAIgDQAIgDADAGQAEAHgHAEIgEABQgEAAgDgEgAkQB4QgDgEACgEIgCABQgIAEgFgIQgFgJAJgDQAIgCAFAHQADAEgCADIACgBQAKgEADAGQAEAHgIAFQgDADgDAAQgEAAgDgFgADWB0IgBAAQgFACgEgFQgIAFgFgJIgBgCQgCAAgCgDIgCgDQgGAEgFgHQgGAEgEgHIgBgDQgFADgDgFQgCgDABgCQgDACgDgCIgBACQgKAHgHgHQgEgFACgFIgBgCQgEgHAGgDQAGgDAFAFIABABQAFgBADAEQAGgEAEAFQAFAFgFAFQAEgBACADIABACQAFgDAEAEIAAgBQAHgFAFAHQADADgBADQAEgBADADQAHgEAFAIIACACQADgBAEACIAAAAQAIgGAGAGQAGAHgJAGQgEADgDAAQgDAAgDgDgAhsBnQgDgHAFgDQAGgDAEAGQAEAGgGAEIgEABQgDAAgDgEgAiaBjQgGgIAIgEQAIgFAGAJQAGAIgJAEIgFABQgFAAgDgFgAj/BiQgCgEAFgDQAFgEADAGQADAFgGACIgDABQgDAAgCgDgAkXBYQgFgIAHgEQAGgDAFAHQAGAHgHAFIgEABQgEAAgEgFgAj1BUQgHgKAIgFQAHgEAHAJQAHAJgIAFQgDACgCAAQgFAAgEgGgAhoBQQgHgJAIgGQAIgGAHAIQAGAIgIAHQgDADgDAAQgEAAgEgFgABmBMQgEgIAFgFQABgDADgDQAGgFAFAHQADADAAADQAGAJgJAGQgEACgDAAQgFAAgEgGgAiiBLQgFgGAGgFQAHgGAGAHQAGAIgIAEIgGABQgEAAgCgDgAkQBIQgEgIAIgFQAIgFAFAJQAFAIgKAFIgFABQgFAAgCgFgAjjBBQgDgGAFgBQAGgCADAFQAEAFgGACIgDABQgEAAgCgEgABYBBQgDgEACgEIAAgBIgBgDIgDAEQgGAEgDgGQgEgFAFgDQAGgCADAEIABABQABgDAEgDQAHgEAFAIQAFAGgHAFQACAEgFADQAAAAgBABQAAAAgBAAQAAAAgBAAQAAABgBAAQgCAAgDgDgAilA6QgDgHAIgFQAIgEADAHQAEAHgIAEIgGACQgEAAgCgEgAhiA6QgEgHAGgCQAGgDAEAEQAFAFgHAFQgCACgCAAQgEAAgCgEgAAuAwQgFgFAHgGIgDgEQgFgIAIgEQAHgDAGAGQAFAFgGAFIACACQABgCADgDQAIgGAHAGQAGAHgJAGQgIAHgGgHIAAAAIgEAEQgEADgDAAQgEAAgDgDgAkMAuQgGgKAMgFQAFgCAEAAQgDgBgCgEQgEgHAHgCQAHgCAEAGQAEAGgHADIgEABQADABACAEQAFAHgKAHQgEADgEAAQgFAAgEgFgAjZAsQgEgEAGgDQAGgDADAEQACAEgFAEIgEABQgCAAgCgDgAAaAmQgDgHAFgDQAGgDAEAGQAEAGgGAEIgEABQgDAAgDgEgAheAlQgFgFAHgGQAHgFAFAFQAFAGgHAFQgDADgDAAQgDAAgDgDgAiwAhQgEgHAHgDQAHgDAEAGQADAGgGAEIgFABQgEAAgCgEgAC1AdQgEgHAGgCQAGgDAEAGQADAFgGAEIgDABQgDAAgDgEgAADAcQgGgJAHgGIACgBIgBgCQgCgFAEgDQAFgCADAEQADAFgDACIAEAEIACADIACgCQAEgDAEAEQADAEgEAEQgEADgEgEIAAgBQgBADgEAEQgDADgDAAQgEAAgEgFgAjIAdQgCgFAFgDQAEgDADAFQADAFgGACIgDABQgBAAAAAAQgBAAAAAAQAAgBgBAAQAAgBgBAAgADjAcQgDgEAFgEQAFgDADAEQADAFgFADIgEABQAAAAgBAAQgBAAAAgBQgBAAAAAAQgBgBAAAAgAENAYQgEgHAGgDQAHgDAEAGQADAGgGAEIgEACQgDAAgDgFgAD3AYQgDgFAGgEQAFgDADAGQADAGgFADIgDABQgDAAgDgEgADKAYQgDgEAEgFQAFgFADAHQADAGgEADIgDABQgDAAgCgDgACeAWQgEgIAIgFQAIgFAEAIQAFAJgIAEIgFABQgEAAgEgEgAgRATQgEgHAGgCQAGgDAEAEQAFAFgHAFQgCACgCAAQgEAAgCgEgACJATQgFgFAHgFQAHgFAEAGQAEAGgHAEIgFACQgDAAgCgDgAEhATQgEgGAGgGQAFgGAEAIQAEAIgFADIgEACQgDAAgDgDgAEyARQgFgHAJgHQAKgGAGAIQAFAIgKAGQgDADgEAAQgEAAgEgFgAlNAOQgCgGACgEQgGADgEgGQgEgFAHgFQAHgFAEAHQACAEgBADQAIgFAFAHQAGAIgKAHQgEACgDAAQgEAAgDgFgAk4AQQgCgFAGgFQAGgFADAGQACAFgGAFIgFACQgBAAAAgBQgBAAAAAAQgBgBAAAAQAAgBgBAAgAi+ALQgEgGABgEQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAAAgBgBQgDgFAFgDQgFACgEgGQgGgGAHgFQAHgFAEAHQAFAHgGAFQAFgDADAFIABAEQAFABAEAEQAFAGgCAFQABADgFACIgEAAIgCABQgEAAgEgHgAhRANQgCgEAEgCQADgCADAEQADAEgEACIgDABQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBgBgAByANQgDgEAEgFQAFgEADAGQADAGgEADIgDABQgDAAgCgDgAgoALQgFgFAHgGIAEgBIgDgDQgCgEABgCIgEADIgEADIAAABQADADgEACQgEADgDgFQgBgCACgDQgCgBgDgDQgDgEAAgEIgDAAIgDABIABACQAGAHgHAGQgHAEgGgGIAAgBIgBgBQgFABgEgHQgGgKAJgEQAJgEAGAJQgEgGAGgFQAGgFAEAHQABAAAAAAQABAAAAABQABAAAAABQABAAAAABIABABQAIgGAHAJQAEAFgBAEIACgCQAHgDAFAGQAFAFgHAFIgDABIACABQAFAGgHAFQgDADgDAAQgDAAgDgDgAhHgTIAAAAIgBAAIABAAgABWAHQgGgLAJgDQAKgEAFAIQAGAHgJAHQgEACgDAAQgEAAgEgGgAgMAEQgEgEAFgDQAFgDAEADQACADgEAEQgCACgCAAQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBAAAAgBgAj6AAQgDgDADgCQAEgCACAEQADADgDACIgCABQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBgBAAgBgABGAAQgEgGAGgEQAGgEAEAGQADAHgGACIgDABQgEAAgCgCgAkngEQgDgGAFgDQAGgDACAGQACAFgEAEIgDABQgDAAgCgEgAFOgDQgDgFAFgDQAFgDADAFQADAFgFADIgEABQgCAAgCgDgAAzgEQgDgFAGgEQAGgEADAFQADAGgFADIgFABQgCAAgDgCgAitgGQgCgFAEgDQAFgDACAFQADAFgFACIgDABQgBAAgBAAQAAAAgBAAQAAgBAAAAQgBgBAAAAgAlKgMQgEgIAHgDQAHgEACAHQACAGgFAFQAAAAAAAAQgBABAAAAQgBAAAAAAQgBAAAAAAQgDAAgDgEgAAZgNIgBgCIgBABQgHAFgFgJQgEgIAHgDQAHgDAEAGIABACIABgBQAGgGAEAIQAEAIgGAEIgEABQgDAAgDgDgAFEgTQgEgIAEgEQgFACgEgFQgFgGAHgGQAGgHAEAJQAEAHgEAEIAAAAQAJgEAGAIQAFAIgIAHQgDACgDAAQgFAAgEgHgAj0gVQgCgGAFgDQAGgEAEAGQADAGgHADIgEACQgDAAgCgEgAkigWQgEgGAHgFQAGgFAEAHQADAHgGAEIgEABQgEAAgCgDgAhrgWQgCgFAEgDQAEgEACAEQADAFgFADIgDACQgBAAAAAAQAAAAgBAAQAAgBAAAAQgBgBAAAAgAiDgcQgHgKAKgHIABAAIgDgDIgBgDQAAAAgBAAQgBAAAAAAQgBAAAAAAQgBAAgBgBIgEgDQgEgHAHgFIADgBIADgBQgDgGAHgEQAHgEAEAHQAEAHgHAFQgDACgDgBIABACQAEgBADAFQAEAHgEADIADACQgBgFAEgEQAHgEAEAIQAFAIgHAEQgEACgDgBQACAHgHAFQgEADgDAAQgFAAgFgGgAgLgaQgEgGAGgEQAGgFADAHQAEAHgFADIgEACQgEAAgCgEgAgjgbQgFgGAIgFQAIgGAFAHQAEAHgIAFQgDACgCAAQgEAAgDgEgAilgbQgDgEAGgDIAFgCIgBAAIgBgBIgDgEQgFgJAIgGQAIgHAFAKIABACIADAEQAGAIgIAGIgBAAIgGACIgCgBQABAEgEADIgEABQgDAAgCgDgAlBgcQgDgGAIgGQAHgGAEAHQADAHgIAFQgDACgDAAQgDAAgCgDgAjbgeQgFgGAJgHQAKgHAEAJQADAJgHAEQgDACgDAAQgEAAgEgEgAhfghQgFgIAHgGIAEgCQgDgGAHgGQAHgGAGAJIADAFIADgEIAAAAQAHgEAFAHIACADIAAgBQAEgEACAFQADAFgEACQgDACgDgDIAAAAIgDADIAAABQgHAFgFgIIgCgFIgEAFIgDABQACAFgHAFQgEADgDAAQgEAAgCgDgAElgnQgFgGAIgFQAHgFAEAHQAEAGgHAEIgFACQgDAAgDgDgAj0gpQgDgGAFgEIgBgDIgCgDQgDgHAFgCQAFgDAEAFIACACQAIgBAEAGQAGAIgJAGIgFACIgDACQgDACgDAAQgEAAgDgEgAkWgqQgDgHAGgFQAHgEAEAHQAFAGgIAGQgDACgDAAQgDAAgCgFgAkyg2QgDgGAGgEQAGgEAEAFQAEAGgHAFQgDACgCAAQgDAAgCgEgAi+g3QgEgGAGgEQAGgDAGAGQAGAHgIADIgFABQgEAAgDgEgAEag8QgEgGAHgFQAGgEAEAHQAEAHgGAEIgEABQgEAAgDgEgAkMg+QgDgHAJgHIAEgDQgBgEABgDIgCgCQgCgHAFgCQAGgDAEAFIACAAIABAAIADACIACADIAAABQACAEgBADQAAAEgFAEIAAAAIgBABIgCABIgCABQABAGgIAFQgEACgDAAQgEAAgCgEgAhsg/QgEgIAIgFQAIgGAHAJQAHAIgLAFQgEACgDAAQgGAAgCgFgAg8g/QgEgHAGgEQAGgFAEAGQAEAGgGAFQgDACgCAAQgDAAgCgDgAjQhAQgDgHAFgDQAFgDAEAGQAFAFgGAEIgEACQgDAAgDgEgAEAhEQgFgKAIgDQAIgDAFAHQAFAHgIAGQgCACgDAAQgEAAgEgGgAifhEQgCgEABgEIgDACQgBADgEADQgJAFgFgIQgFgHAIgGIAEgDQABgDADgCQAIgHAGAJQADAFgBADIAAAAIAEgCQAAgEAFgEQAIgFAHAIQAHAIgLAGIgCABQABAFgIAEQgEACgDAAQgFAAgDgFgAjjhEQgFgGAJgHIABgDQAEgEAEAEQADAAACAEQADAJgHAEQgDACgDAAQgEAAgEgDgAknhHQgFgHAIgHQAIgGAFAJQAFAJgIAEQgDACgDAAQgEAAgDgEgADvhJQgFgFAGgGQAGgGAEAIQAEAIgGADIgEABQgDAAgCgDgAh0hQQgEgEAFgDQAGgDACAEQACAEgEADIgDABQAAAAgBAAQAAAAgBAAQAAgBgBAAQgBAAAAgBgAjEhTQgGgGAHgFIAEgCQAAgCADgCQAHgGAEAHQAEAGgGAFIgEACQAAACgDACQgCACgCAAQgDAAgDgDgADYhTQgEgFAHgFQAHgFAEAGQADAGgGAEIgFACQgDAAgDgDgAkUhWQgFACgFgIQgGgKAKgFIAFgBQAGgEAEAGIABABQAAAAABABQAAAAAAABQABAAAAABQAAAAAAABQABAEgDADQADAFgFAEIgEABQgBAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBgAgyhbQgDgHAGgHQAHgHAFAIQAFAHgJAHQgEADgDAAQgDAAgBgEgAjehfQgFgGAGgFIAEgDQAFgDADABIABAAQAHgEADAGQAEAHgGAEIgBAAQgBADgDACQgDACgDgBIgEACQgDAAgEgFgADHhiQgEgGAGgDQAGgEADAGQADAGgFADIgEABQgDAAgCgDgAhqhkQgEgEAGgDQAFgDADAEQADAEgEAEIgDABQgDAAgDgDgACxhoQgEgJAHgDQAHgDAFAHQAEAGgHAFQgCACgDAAQgDAAgEgFgAjwhnIgCgCIgDgCQgGgHAHgFIACgBIABgBQAIgFADAIIABACIACADQACAEgCADIgCACIgCABIgFACQAAAAgBAAQAAgBgBAAQAAAAgBAAQAAgBgBAAgACahwQgEgFADgGQgIAFgGgHQgFgHAJgGQAJgGAFAIQACADAAADQAHgGAFALQAFALgIAFQgDACgCAAQgFAAgEgFgAg2hwQgGgHAJgDQAKgCADAFQACAFgGAFQAAAAgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQgEAAgEgEgAhihwQgGgHAJgGQAJgGAFAJQAFAIgIAFIgGABQgFAAgDgEgAkHhxQgDAAgCgCQAAAAgBgBQAAAAgBAAQAAAAgBgBQAAAAgBgBIgBgBIgDgDIgBgEQgEAEgEgGIgBgCQgEADgEgFQgEgHAFgCQAGgCADAEIACACQAEgCADAEIACADIACgBQAEgDADABQAGgEADACIABAAQACACABADIABACIAAAFIAAACQABAGgGAEIgFACQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBAAAAgAjXh2QgEgGAFgEQAEgEAEAGQAEAHgFADIgDACQgDAAgCgEgAhSiEQgHgLAJgEQAJgEAHAJQAGAJgJAGQgCABgDAAQgFAAgFgGgAgsiDQgEgHAGgEQAHgEAEAGQAFAHgHAFQgCACgCAAQgEAAgDgFgAjniDQgDgFAFgDQAFgDACAEQADAEgEAEIgEABQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAgBgBAAgAB1iIQgEgHAHgEQAHgFAEAIQAFAHgHAEIgFABQgEAAgDgEgAjRiLIgDgEQgIAFgDgJQgEgIAHgFQAIgGAEAJQACAEgBACIABAAQAJgEAHAHQAGAIgJAFQgDACgDAAQgFAAgFgGgAk2iKQgDABgCgEIgBgBQgEABgFgHQgFgJAIgDQAHgDAFAHQACADAAADIABABIABAAQAHgEADAHQADAGgHAFIgEABQgEAAgCgEgAj+iNQgDgEAGgFQAFgEACAGQACAGgFADIgDABQgCAAgCgDgABkiPQgDgFAFgCQAEgCADAEQADAEgFADIgDACQgCAAgCgEgAhEiYQgGgFAIgFQAIgFAEAGQADAGgFAFQgDACgCAAQgDAAgEgEgAgjiYQgDgGAGgFQAFgEAEAGQAEAGgGAEQgDACgCAAQgDAAgCgDgABLiZQgFgHAHgHQAHgIAFAKQAEAKgGAEIgFACQgEAAgDgEgAj2ieQgDgHAHgEQAGgFAGAHQAFAHgJAEIgGABQgDAAgDgDgAjPihIgBgEQgEABgEgEQgFgHAHgCQAHgDAEAEQAIgEAEAJQAFAJgIAFQgDACgDAAQgEAAgDgGgAA9iiQgDgDAEgDQAEgCACADQACADgEACIgCABQgBAAAAAAQgBAAAAAAQAAAAAAgBQgBAAAAAAgAg1isQgFgEAGgDQAFgCADADQADAEgEADIgEACQgCAAgCgDgAgaiwQgBgFAEgFQAFgFAEAFQAEAGgHAFQgDACgCAAQgBAAAAAAQgBAAAAgBQgBAAAAgBQAAAAgBgBgAAnizQgFgHAIgFQAHgFAFAIQAEAIgHAEIgFACQgEAAgDgFgAjHi2QgCgEABgDQgDgEAEgEQAEgDADAFIAAABQAEgBACAEQADAGgFAFQgDACgCAAQgDAAgDgEgAjsi5QgCgFAEgCQADgCADAFQACAFgEACIgCABQgBAAAAgBQgBAAAAAAQAAgBgBAAQAAgBgBgBgAAUi6QgDgGAFgBQAEgCADAEQADAEgFADIgDABQgCAAgCgDgAgni+QgEgEAGgEQAGgDADAFQADAGgFACIgEABQgDAAgCgDgAjgjFQgEgIAJgGQAIgFADAIQADAIgIAFQgDACgCAAQgDAAgDgEgAgCjEQgFgGAGgGQAFgGAEAIQAEAIgFAEIgEABQgDAAgCgDgAgajJQgFgGADgDIgBAAIgCgEIgCACQgGADgEgFQgFgFAHgGQAGgGAEAIIABABIAEgDIABgBIABAAIACgBIACgCQAGgGAEAIQADAGgCADQACAFgCADIABABQADAGgHAFQgDACgDAAQgEAAgEgFgAi1jMQgDAAgCgDQgEgGAGgEIABgBQAFgDADAGQAEAHgFADIgDACIgCgBgAjWjeQgDgFAGgGQAHgFACAIQADAIgGADIgEABQgDAAgCgEgAg8jhQgCgEAEgBQADgCADADQACACgEADIgDACQAAAAgBgBQAAAAAAAAQgBAAAAgBQAAAAgBgBgAhTjnQgFgGAGgFQAGgFAFAJQAEAJgGACIgCAAQgFAAgDgEgAitjjQgDAAgCgDQgDgEADgCQAAgDAEgDQAGgFADAIQAEAHgHAEIgEABIgBAAgAhkj1QgDgEADgFQAAAAAAAAQgBAAAAAAQgBgBAAAAQgBAAAAgBQgDgDAEgEQAEgDADAEIABAEQAEgBADAEQAEAIgHAEQgCACgDAAQgDAAgCgEgAhgkMQgDgJAIgDQAIgDAGAGQAFAFgKAHQgEADgDAAQgEAAgDgGgAhNkbQgHgJAJgHQAIgHAGANQAGAMgIADIgEABQgFAAgFgGgAgzknQgDgEAFgDQAEgEADAEQACAFgEADIgDABQgBAAAAAAQgBAAAAgBQAAAAgBAAQAAgBgBAAgAglk0QgEgFAGgFQAGgGAEAHQADAHgFADIgEABQgDAAgDgCg");
        this.shape_3.setTransform(0.9051, 8.2765);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#FFFFFF").s().p("Al9FWQgEgGAGgDQAHgDAEAGQADAGgGADIgDAAQgEAAgDgDgAl0FJQgEgJAIgEQAEgCAEACQACABABAEQAEAIgIAEIAAAAIgFABQgEAAgCgFgAA3FCQgDgEAFgDQAEgDADAEQADAEgFADIgDABQgBAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBgAlhFDQgDgCgDgEIAAgBQgEgJAGgEQgEgIAGgDQAGgCADAGQADAEgCAEIACADQAEAIgHAGQgCACgDAAIgCAAgAi+E8QgFgHAJgDQAEgCADAAQABgEAEgDQAJgFAEAJQAFAIgJAFQgGAEgEgEIgDAEQgBABAAAAQgBAAAAAAQgBABgBAAQAAAAgBAAQgDAAgEgEgAAtEzQgGgHAHgEQAGgDAFAGIAAABQABgDAEgDQAHgFAEAHQAEAHgIADQgHADgDgEQAAACgDACIgEACQgEAAgDgEgAjBEuQgDgFAFgCQAFgCADAFQACAFgEACIgCAAQgDAAgDgDgAlaEmIgBgEQgEABgDgGQgDgHAHgEQAHgDADAHIABACQAFgCAEAHQAFAIgIAEIgFACQgEAAgEgFgAicElQgFgIAIgEQAIgEAEAIQAEAIgHAEIgEABQgEAAgEgFgAAcEcQgDgGAGgEQAHgEAFAHQAFAHgJACIgFABQgEAAgCgDgAA1EYQgDgFAGgEQAGgEAFAGQAFAHgIADIgFABQgEAAgCgEgAi8EYQgEgEAFgDQAFgCADAFQACAEgEADIgDAAQgCAAgCgDgAiNESQgFgGAHgDQAGgDADAGQADAGgFADIgDABQgDAAgDgEgAlZEPQgGgIAJgEQAIgDAFAGQAFgBACAFQAEAFgGADQgDABgCgBIgCABIgFABQgFAAgEgFgAAPEOQgDgFAHgFQAHgFAEAHQAEAGgIAEIgFABQgEAAgCgDgAh9EKQgGgHAKgEQAKgEADAGQADAHgHAFQgDACgCAAQgEAAgEgFgAAyEIQgHgJAIgEQgGADgFgHQgFgJAJgGQAKgHAFAIQAGAIgKAHIgDACQAIgDAFAHQAGAIgHAFQgDACgCAAQgEAAgFgFgAi4EDQgDgGAGgEQAGgEADAGQAEAGgGAEIgFABQgDAAgCgDgAlDD+IgBgCQgDgBgDgEQgFgHAIgFQAIgFAFAIQADAGgDAEIAAABQADAFgFADIgDABQgDAAgBgEgAAHD8QgDgGAGgFQAGgEAFAFQAEAGgHAFQgDACgDAAQgDAAgCgDgAhsDyQgDgFAGgEQAGgEADAGQADAGgGADIgEACQgDAAgCgEgAjsDuQgEgGAHgFIACgBIACgBQAGgDACAGQADAFgDACQgBADgDADIgFABQgDAAgDgEgAi0DsQgGgHAKgEQAJgDACAGQADAGgGAEQgDACgCAAQgDAAgEgEgAk0DrQgEgHAFgCQAFgCADAFQADAFgEAEIgDABQgDAAgCgEgAhYDoQgEgGAGgDQAGgDADAGQADAGgFADIgDABQgDAAgDgEgAgJDnQgFgGAGgDQAGgDADAFQAEAGgFAEIgCABQgDAAgEgEgAlCDkQgEgIAGgDQAGgDAEAGQADAHgFAEIgEABQgDAAgDgEgAAjDaQgDgFAHgEQAHgFADAGQAEAHgHADIgFABQgEAAgCgDgAjiDZIgEgEQgGgIAIgFQADgCADAAQAAgDAEgDIADgBIgBgBQgFgHAHgEQAEgCADAAQgEgFADgFQgBgCADgCQADgCACABQAIgCAFAJQAFALgJAEQgFACgFgDQACAFgFAEIgDABIABACQAFAHgHAEIgDABQABADgCADQAAADgDACQgDACgCAAQgDAAgCgDgAiuDWQgGgIAIgEQAJgDAEAIQAFAIgHAEIgFABQgEAAgEgGgAkpDXQgDgFAFgDQAFgDAEAFQADAGgGADIgDABQgDAAgCgEgAhLDTQgEgFAGgDQAGgDADAGQADAGgFADIgDAAQgDAAgDgEgAgXDRQgDgHAGgFIgDgCQgDgFAHgFQAHgFADAHQADAEgCADQADABADAEQAGAKgKAEIgHABQgHAAgDgFgAhBDKQgIgJAMgEQAMgFAEAIQADAHgIAGQgDADgDAAQgFAAgEgGgAk0DJQgDgIAGgDQAHgDADAHQADAHgHADIgEACQgEAAgBgFgAkeDGQgEgGAHgDQAHgDADAGQAEAHgGACIgEABQgEAAgDgEgAiiDCQgGgJAJgFQAJgEAEAJQAEAJgHAEIgFACQgEAAgEgGgAAfDDQgDgFAGgDQAFgDAEAGQAFAFgIADIgEAAQgDAAgCgDgAgyC3QgFgJAJgGQAEgDADAAIABgCQgEgHAHgCQAIgDACAGQADAGgGAEIgEABIgBAAIACADQAFAJgKAGQgDACgDAAQgFAAgDgFgAleC2QgCgIAHgFQAEgEAEACQACABACADQAFAIgIAFIgBABQgEACgDAAQgEAAgCgFgAksC3QgEgFAGgCQAFgCADAFQADAFgFACIgDAAQgDAAgCgDgAkRC0QgDgKAIgEQAIgEAEAJQAFAIgJAFIgFACQgFAAgDgGgAAXCzQgFgHAGgEQAHgDAEAGQAFAGgGAEIgEACQgDAAgEgEgAiiCsQgFgIAJgGQAJgGAFAJQAFAJgKAFQgDACgDAAQgEAAgDgFgAlFCrIgBgBIgBgBQgDgHAGgDQAHgDAFAGIABABIABACQACAEgEABIgBABIgCACQgDACgCAAQgDAAgCgEgAkiCnIgBgBQgIAEgGgIQgFgIAJgHQAHgFAFAFQAEgBACADIABgCIABgBIABgBQAEgBABADQACADgCACIgBADIgBAAIADADQAEAJgIAEIgFABQgEAAgDgFgAFmCjQgCgFAEgCQACgBADABIAAgCQgFABgEgGQgHgKAJgEQAKgEAFAGQACADAAACQADAAADAEQAGAIgIAGQgGAEgDgCQAAAAgBABQAAAAAAABQgBAAAAAAQgBABgBAAIgDABQgDAAgCgDgAkFCfQgCgEABgDQgDAAgDgEQgDgGADgDQgDgBgDgEQgFgJAJgGQAEgDAEAAIgDgDQgBgEAAgCQgFACgDgGQgEgGAGgEQAHgEAEAHQACADgBACQAGgBADAFQAEAGgHAFQgCACgCAAIADAEIACAFIAEgEQAIgGAIALIABABIACgCQgCgGADgDQgDAAgDgDQgEgGAHgEQAHgDAEAFQADAFgDADQAGAAADAEIABgCQAGgEAFAEQgCgDAEgCQAEgEACAFIACgCIADgCIAEgCQgCgGAHgDIACgBQgBgFAFgDQAFgDADADQADAAADAEIACgCIACgBIgDgCQgFgGAHgDQAGgCADAEQADADgFAFIgCABQACABACAEQAFAIgHADIgCABQACAAACAEQADAGgFACQgFADgEgGQgEgGAGgCIADgBQgDAAgCgEIgDACIAAAAIgCABIgCABIAAAAQABAAAAABQABAAAAAAQAAABABAAQAAABAAAAQABADAAACQAAAEgFADQgFAEgEgFIAAAAIgCACIACADIADADQAEAHgGAEQgEADgDgCQgGAAgEgFQgEgIAGgFIgCgBIgCgEIgCABIgDABQAEAGgHADQgGADgFgDQACAGgHAFQgIAGgGgIQgBAEgEAEQgIAFgDgHQgDgBgCgDQACAFgDADIADAEQADAGgFAEIgEACQgDAAgDgFgAj/CHIACACIgBgDIgBABgAgQCeQgEgFAHgFQAHgFAEAHQACAGgGADIgFACQgDAAgCgDgAAPCeQgDgFAFgDQAFgEAEAEQADAFgGAEIgEABQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAgBgBAAgAjECbQgCgEACgDQgCgFAGgCQAHgEAEAIQADAIgGADIgBAAIgBABIgEABQgDAAgDgDgAFSCbQgDgGAFgFQAFgFAEAHQADAGgGAEIgEACQgCAAgCgDgAiWCWQgFgHAIgDQAJgEADAGQACAGgGAEQAAABgBAAQAAAAgBAAQgBABAAAAQgBAAAAAAQgEAAgDgEgAE5CQQgFgHAHgDIABgBIgDgDQgEgIAHgEQAGgDAHAHQAGAHgJAEIgDABIACACQADAEgFAFQgBABAAAAQgBABAAAAQgBAAAAAAQgBAAgBAAQgCAAgDgDgAg1COQgEgHAIgDQAJgCADAGQADAGgHAEIgEABQgFAAgDgFgAFSCJQgDgHAGgGQAHgGAEAIQAEAIgHAFQgDACgCAAQgEAAgCgEgAgLCHQgEgIAJgGQAGgEAGAFIABgBQAGgDACAGIABABIACADQADAFgGADQgEACgDgBIgDACIgGABQgHAAgDgFgAERCDQgEgJAHgEQAGgDAGAGIADgEQAFgGAEAGQADAEgDAEQADgBACADQADAEgEADQgFAEgCgEQgCgDACgEQAAABgBAAQAAAAgBAAQgBABAAAAQgBAAAAgBQgBAEgFACQgDACgDAAQgFAAgDgFgAiQCEQgEgGAGgCQAGgDADAGQADAGgFACIgDABQgDAAgDgEgAD8B5IgBgEQgFABgDgFQgEgIAHgGQAHgHAFAJIABAEQAFgCADAGQAEAJgHAFQgEACgCAAQgEAAgCgEgAlqB5QgDgGADgDQAAgEAFgCQAIgFADAGQADAEgDAFQAAAEgFADQgCACgCAAQgEAAgDgEgAlTB4QgEgFAGgCQAFgCAFAEQAEAEgGAEIgEABQgEAAgCgEgAk7BzQgGgJAJgFQAJgEAGAIQAFAIgIAFQgDACgDAAQgFAAgEgFgAg2B0QgDgFAFgDQAFgCAEAEQAEAEgHAEIgEABQgDAAgBgDgAEOBzQgEgFAFgCQAFgDADAEQADADgEAEQgBABAAAAQAAAAgBAAQAAABgBAAQAAAAgBAAQgCAAgCgDgAATBzQgCgFAEgDQAFgEACAGQACAFgEACIgDABQgBAAAAAAQgBAAAAAAQAAgBgBAAQAAgBgBAAgAgGBuQgDgEAFgEQAEgDACAFQABAGgDACIgDABQAAAAgBgBQAAAAAAAAQgBAAAAgBQgBAAAAgBgAh+BrQgEgHAHgDQAIgDACAGQADAHgGADIgEABQgDAAgDgEgADfBqQgEgHAGgEIACAAIADgBQAFgBADAEQAAAAABABQAAAAAAABQAAAAAAABQAAABAAAAQABABAAAAQAAABAAABQAAAAAAABQgBAAAAABIAAAAIgBAAIgDADIgGABQgDAAgDgEgAknBpQgEgEAFgDQAFgDACADQACAEgDAEIgDABQgCAAgCgCgADLBnQgCgBgCgDQgEgIAHgGQAHgHAFAJIAAAAIADAEQAHAHgJAFIgGACQgDAAgDgCgAB/BhQgHgJAJgGQAKgFAEAJQAEAJgGAGQgBAAAAABQgBAAAAAAQgBAAAAABQgBAAgBAAQgEAAgFgGgAjdBiQgCgEACgDIgBABQgFADgDgDQgBACgEACIgBABQgGADgEgCQgIAEgDgHQgCgIAHgGIABgBQgEgIAJgDQAKgFAEAIQADAHgGAFIABABQAAgEAEgCQAHgEAEAHQACAEgCADQACgBADAEQAEAFgFADIgDACQAAAAgBgBQAAAAgBAAQAAgBAAAAQgBgBAAgBgAAgBiQgDgDAEgDQgFACgCgFQgEgHAFgEQAFgEAFAGQAFAGgGAFIgBAAQAAAAABABQAAAAABAAQAAABAAAAQABABAAABQADAEgDABIgCAAQAAAAgBAAQgBAAAAAAQgBAAAAgBQgBAAAAgBgACzBgQgEgGAGgCIACgBIgBgBQgEgFAFgCQAFgCADADQADAEgEAEIgCABIACACQADAHgFACIgCAAQgEAAgDgEgAhTBhQgDgGAFgCQAFgDAEAEQAEAFgGADIgFACQgCAAgCgDgAlZBgQgEgGAGgDQAFgCAEAFQADAFgFADIgDABQgDAAgDgDgAg9BfIgCgCIgCgFQgDgJAGgEQAHgDAEAIQABAEAAACIAAABQAEAGgFAEIgEACQgDAAgDgEgAgaBdIgCgDIgDACQgIAEgEgFQgEgGAHgFQAHgFAFAHIABABIAFgDQAGgDAFACQAGgDACAHQADAIgGAFQgDADgDgBIgEAAQgGAAgEgFgABpBdQgDgFAFgEQAGgDAEAFQAFAGgHADIgEACQgEAAgCgEgACYBcQgFgIAHgEIACgBQAAgDADgCQAFgGAEAGQAEAFgGAFIgBABQACAFgFAEQAAABgBAAQAAAAgBAAQgBABAAAAQgBAAAAAAQgDAAgDgEgABOBZQgGgJAJgEQAJgFAGALQAFALgJACIgEABQgFAAgFgHgAA+BbQgFgIAHgEQAGgEAEAGQAEAHgGAFQAAABgBAAQAAAAgBAAQgBABAAAAQgBAAAAAAQgDAAgDgEgAAqBZQgFgGAGgEQAHgEADAHQACAGgEAEIgDABQgDAAgDgEgAABBXQgDgFAGgFQAHgFAFAGQAEAHgHAEIgGABQgDAAgDgDgAh1BVQgEgHAFgCQADgBACAAIgBgCQgDgFAFgDQAEgDADAGQAEAFgGADIgDABIABABQAEAFgFAEIgEABQgDAAgCgDgAlTBSQgFgJAIgDQAJgDAHAGQAHAHgKAFQgEACgDAAQgFAAgEgFgAjUBTQgCgFACgDQgBgDAEgCIAAAAIACgCQAHgEADAGQAEAGgFAEIgDABIgCAEIgEABQgCAAgDgDgAhhBQQgDgFAFgFQAFgFAEAHQAEAGgGAEIgFACQgDAAgBgEgAA2BLQgEgIAGgEQAGgEAEAGQAEAHgFAFQgBABAAAAQgBAAAAAAQgBABgBAAQAAAAgBAAQgDAAgDgEgAioBMQgEgEAHgHQADgDADAAIgDgBIgBgCQgGgGAJgHQAJgGAFAHQAGAIgJAFQgEADgEAAQACABACADQAEAIgHADIgFABQgEAAgDgDgACJBHQgEgIAHgDQAGgDAHAGQAGAHgJAFIgFABQgFAAgDgFgAgeBJQgDgGAFgEQAFgEADAGQADAGgFAEIgDABQgDAAgCgDgAjABHQgEgBgCgEQgEgIAIgFQAGgEAEAFQAHgBAEAGQAGAJgKAFIgGABQgFAAgEgDgAhBBHQgGADgEgHQgDgHAFgEQAFgDADAEQABgBAAAAQAAgBAAAAQABgBAAAAQABAAAAgBQAFgEADAGQACAEgBADQADAGgGAEIgEABQgCAAgDgCgAiNBEQgEgFAGgDQAGgCAEADQADAEgGAEQgCACgCAAQgDAAgCgDgAlBA9QgFgJAJgFQAJgFAFAJQAFAIgJAGQgDACgDAAQgEAAgEgGgAB2A+QgDgHAGgGQAHgGAEAIQAEAIgHAFQgDACgCAAQgEAAgCgEgABcA6QgDgEAAgDQgEABgCgEQgDgFAGgEQAFgEADAGIACACQAIgDAFAGQAFAHgIAHQgDADgDAAQgEAAgEgFgAA+A4QgGgJAKgFQAJgEAFAKQAFALgIADIgEAAQgGAAgFgGgAhoA0QgCgEAAgCQgEAAgEgGQgCgFABgDIgCACQgFADgDgFQgDgEAFgCQAFgDADAEIABADQACgCADgBQAJgEADAIQACAEgBADQAGgBADAHQADAIgIAFIgFABQgEAAgDgGgAgrA2IgBgDQgHACgEgFQgGgHAHgFQAGgFAHAHIADAEQADgBACAAQAGgEAEAGQAEAHgGAEQgEACgDgCIAAABQgDACgCAAQgDAAgDgDgAjtA1QgDgFAEgEQAEgEAEAFQAEAGgFADIgEACQgCAAgCgDgAiJAxQgDgEADgDQABAAAAgBQABAAAAAAQABAAABAAQAAAAABABIACgCQAEgDADAFQAEAFgGADQgDACgDgCIAAABIgDABQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBAAAAgBgAi5AtQgEgIAHgEQAHgDAEAHQAEAHgGAEQgBABAAAAQgBAAgBABQAAAAgBAAQAAAAgBAAQgEAAgDgFgAhKArQgCgHADgEIgDACIgEACIgCACQgDADgDgEQgBgBAAAAQAAgBAAgBQAAAAAAgBQAAAAAAgBIgBgCQgEgJAHgGQAFgEAFACIAAgBIgDgDIAAgBIgBgCQgGACgEgGQgDgDABgEQgEAEgEgHIAAAAIgDADQgDADgCgBQAAADgFACIgCABQADAAACADQAEAFgFADQgGADgEgGQgEgGAGgCIABAAQgFgBgDgDQgGgIAIgFIAEgCIgCgCQgEgEAEgFQAAgFAFgDIABAAIgBgBIgCgEQgBAEgEAEQgIAGgDgIIAAgCIAAgCIgBgBQgCgFAEgEQgBgCABgDIACgCIABgBIABAAQAHgEAEAGQADAFgDAEIABABQABgCADgCQAIgFAGAJQAFAJgIADIAAAAIAAABQAGAJgJAFQgEADgDAAIACADQAAgDACgBQAEgDAEAEQAAgDACgCQAFgEAEAGQADAEgCAEIABgBQAFgDADAAQAAAAABgBQAAAAAAAAQABgBAAAAQAAgBABAAQAEgCADAEQADAEgEAEQAHgCAFAFQADAAACADQACAGgEADIgBAAIgBACQABAFgFAEIAAABIABgBQAIgFAEAHQAEAHgIAFQgDACgCAAIAAAAQACAIgGAEIgEABQgEAAgDgGgAgQArQgIgIALgFQAKgGAFAKQAGAKgIAEIgFABQgGAAgFgGgAjlAlQgEgIAIgFQAIgFAGAIQAHAIgLAFIgGACQgFAAgDgFgAkuAnQgEgDAFgDQAFgDABAEQACADgDADIgDABQAAAAAAAAQgBAAAAAAQgBgBAAAAQgBAAAAgBgAiWAjQgEgEAHgGIABgBQgEAAgCgEQgFgGAHgGQAGgFAFAIIABABQAAgBAAAAQAAgBABAAQAAgBABAAQAAAAABgBQAGgDADAFQADAGgGAFQgGAEgDgGIgCADQADAAACAEQAEAIgHADIgFABQgEAAgDgDgAAhAgQgBgEAAgDQgBAAgBAAQAAAAgBgBQAAAAAAgBQgBAAAAgBQgCgGAGgDQAHgEADAFIABABIACAAQgDgFAGgCQAHgDADAGQADAGgFAEIgDABQAEAIgJAGQgDACgDAAQgFAAgEgGgAA+AgQgHgIAJgFQAJgFAGAJQAFAJgHAEQgDABgCAAQgFAAgFgFgAAKAdQgEgJAGgEIABgBIgCgEIgCgFIAAACIgCACIgCACQgHAEgEgHQgFgHAHgEIAEgCQAAgEAFgCQAJgEAFAGQAEAEgDAEIADAEQAEAJgGADIgBABIACAEQAEAJgFAEIgEABQgEAAgDgGgAiwAbQgEgGAHgGQADgDACAAIgDgDQgFgHAIgDQAIgDAEAGQAFAGgIAEIgFABIACADQADAGgGAGQgDACgDAAQgCAAgDgDgABjAYQgHgIAJgFIADgBQAAgFAGgDQAJgDAGAHQAFAJgJAGIgEACQAAADgEACQgCACgDAAQgEAAgFgGgAkhAYQgFgHAHgDQAHgEAEAGQAFAHgHAEIgEABQgEAAgDgEgAgvAXQgDgFAFgDQAGgDADADQAEAEgGAEQgDACgCAAQgBAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBgAgVAUQgDgFAFgFQAGgEADAGQADAGgGADIgEACQgDAAgBgDgAjXAPQgCgFAGgEQAGgEADAHQADAHgHADIgEAAQgEAAgBgEgAA9AKQgFgFAHgFQAHgFAFAGQAEAIgHADIgFACQgDAAgDgEgAkOAJQgFgHAHgCQAHgCAFAEQAGAFgIAEIgGACQgEAAgCgEgAgVAEQgDgEAFgFQAGgEADAGQADAFgGADIgEACQgDAAgBgDgAjOABQgFgHAJgDQAIgEADAHQADAGgHAEIgEABQgEAAgDgEgACEgBQgEgGAFgEQAGgDAEAGQAEAGgFADIgEABQgDAAgDgDgAAZgCQgGgIAIgFQAHgEAEAGQAEAHgGAGQgDACgCAAQgDAAgDgEgABVAAQgDgEAFgCQAEgCADADQACADgEACIgEABQAAAAAAAAQgBAAAAAAQgBgBAAAAQAAAAgBAAgAkFgFQgFgJAJgFQAJgFAFAJQAFAIgJAGQgDABgDAAQgEAAgEgFgAiTgBQgBAAAAAAQgBAAAAAAQgBAAgBgBQAAAAgBAAIAAgBIgCgDQgEgHAIgFIgCgBQgEgEAEgEQgEgBgDgEQgFgHAIgDQAIgEAEAHQAEAEgDADIADAEQADAHgDADIACAEIABAAIAAABIAAAAIABAEQgBADgCACIAAABIgCACIgDABIgDgBgABrgFQgDgHAGgDQAFgDAFAGQAFAGgIAEIgFACQgDAAgCgFgAgvgIQgDgFAFgDQAGgDADADQAEAEgGAEQgDACgCAAQgBAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBgAAvgNQgFgHAIgDQAIgDAEAHIABACQAAgEAEgDQAHgEADAGQADAGgHAEQgHAFgDgHQAAADgEACIgEABQgEAAgEgFgACRgPQgCgEABgDIgBgDQAAAEgDADQgFADgGgHQgFgHAHgDIACgBQgCgBgDgDQgFgHAIgDQAIgDAEAHQAEAHgHADIgBABIADADIABADIAFgKIADgCIgDgEQgEgJAKgGQAJgFAEAIIABAFIACABIADgCIABAAIgCgBQgEgFAGgDIAEgBQAAgEAEgDQAGgEAFADIAAAAIACgBQgFgJAGgEQAHgFAGAIQADAEgBAEIADgCQAHgDACAGQADAGgEADQgFADgEgGIgCgFIgDAEIgDACQACAEgGAEQgFADgDgDIgBABQgGAEgDgCIgCACQAAAAABAAQAAABABAAQAAAAAAABQABABAAAAQADAHgFAEQgEACgEgDQgBAEgGAEIgCABQAAADgBADIgEADQABAEgFADIgFABQgEAAgCgEgAg7gRQgBgEADgDQADgDADAFQADAEgFADIgCABQgBAAAAgBQgBAAAAAAQgBgBAAAAQAAgBgBAAgAjFgTQgDgFAEgDQADgDAEAEQADAFgEADIgDABQgBAAAAAAQgBAAAAgBQgBAAAAAAQAAgBgBAAgAj0gYQgGgHAJgFQAIgFAEAGQADAGgFAGQgDADgDAAQgDAAgEgEgAhMgaQgFgHAHgEIABAAQgDgBgCgFIAAgCQgDAAgDgDQgFgGAGgDQAEgDAEADIACgBIABgBQgDAAgDgDQgEgGAGgDIADgCQgDAAgCgEQgEgJAHgEQAGgDADAGQADAHgFAGIgDABQADABACADQAEAGgFADQAEAAACAGQAEAJgIAGIgDABQADABACADQAEAGgGAFQgCACgDAAQgDAAgDgFgABXgZQgEgFAGgDQAGgDAEAEQAEAFgGAEIgEABQgDAAgDgDgABvgdQgFgIAHgFQAHgEAEAGQAEAHgGAGQgCADgDAAQgDAAgDgFgAhjgbQgEgFAFgGQAGgFAFAHQAFAGgHAEQgDABgCAAQgDAAgCgCgAgpgdQgEgFAGgEQAGgDADAGQACAGgEADIgDABQgDAAgDgEgAjigkQgEgHAGgDQAHgEAEAHQAFAGgGAEIgFABQgDAAgEgEgAC/goQgDgIAGgCQAFgDAFAGQAFAFgIAFIgFABQgDAAgCgEgAi4grQgDgGAGgDQAGgEAEAGQAEAGgHADIgFABQgDAAgCgDgAgjgvQgDgHAGgEQAGgEAEAGQAFAHgHAEIgFABQgDAAgDgDgAhqgzQgGgIAIgFQAJgFAFAIQAFAJgIAEQgDABgCAAQgFAAgDgEgAiYg0QgDAAgDgDQgDgEACgDIgCABQgHADgDgFIgCgDIgBgBIgDgBQgBAEgEACQgIAGgFgJIgCgEQgGADgDgGQgDgHAGgCQAFgCAEADQABgCADgCIABgBQAJgEAFAHQACgBADACQAGgBADAFIABABIABAEIAAABIABAAQACAEgBACIABAAQAGgEAEAEQADAAACAEQAFAGgHADIgFABQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBgBAAAAgADTg1QgDgEAFgCQAEgCADADQACACgEADIgEACQAAAAAAAAQgBAAAAgBQgBAAAAAAQAAgBgBAAgAjVg4QgFgHAHgCQAHgDAFAFQAGAGgIAEIgGABQgEAAgCgEgADlg7QgFgGAHgFQgBgEAFgEQAHgFAFAHQAEAIgHADIAAAAQABAFgFADIgFABQgDAAgDgDgAh6g/QgDgHAFgDQAFgDADAFQADAEgFAFQAAAAgBABQAAAAgBABQAAAAgBAAQAAAAgBAAQgCAAgCgDgAgYhFQgEgHAGgGQAGgGAFAIQAFAIgHAFQgCACgDAAQgDAAgDgEgAEAhFQgFgGAFgDQgDgFAGgDQAGgDADAEQAEADgFAFIAAABQADAGgFAEIgDABQgDAAgDgEgAibhJQgEgJAHgDQAHgCAEAGQAEAGgHAFQgDACgCAAQgEAAgCgFgAEShOQgDgIAFgDQgBgFAEgBQAGgDAFAGIAAAAIACgDQgBgDAEgCQAEgCACAEIABABQAAAAABAAQAAAAABABQAAAAABAAQAAABABAAQADAFgHAFQgFAFgFgFQADAGgIAFQgDACgDAAQgFAAgCgGgAhhhNIgBgDQgDAAgCgEQgDgGAFgCQAFgBADAEIAAAAQAGgBADAFQAFAGgHAEQgDACgCAAQgDAAgDgEgAjkhTQgFgIAJgHIAFgDQAFgDAEAFQAAABABAAQAAABAAABQAAAAAAABQAAAAAAABQAFAIgJAFQgEADgDAAQgFAAgDgFgADOhWQgDgHAHgFQAHgFAEAJQADAIgHAEIgEABQgEAAgDgFgAikhWQgCgFADgDQgBgDAEgCQADgCACAAIACgBIABgBIADgBIAEgDIAGgCQgFgIAIgGQAJgGAHALQAIAKgLAFQgEACgEAAQACAGgGAFQgFAFgFgGIgEABIgBABQgBADgDACQgCABgCAAQgEAAgCgDgAAAhWQgCgFADgDQAEgEADAGQAEAFgGADIgDABQgBAAAAAAQgBAAAAAAQgBgBAAAAQAAgBAAgBgAjFhZQgFgHAGgDQAHgEAEAGQADAGgFAEQgBABAAAAQgBAAAAAAQgBABAAAAQgBAAAAAAQgDAAgDgEgAg+hYQgFgGAGgDQAFgDAFAFQAEAFgFADQgBABAAAAQgBAAAAAAQgBABgBAAQAAAAgBAAQgDAAgCgDgAE7hbQgEgEAFgEIABAAQgDgEAFgEQAFgEADAGQADAFgFACIAAAAIAAABQACAFgEADIgDABQgDAAgCgDgAj4hgQgDgEAEgCQAEgCADAEQACADgEADIgCABQgBAAAAAAQgBAAAAgBQgBAAAAgBQgBAAAAgBgAkMhjQgGgIAHgFQAGgDAEACIgBgBQgEgGAFgEQAGgEAFAGQAEAFgGAFQgDADgDgBIAAAAQAGAHgHAHQgDACgDAAQgEAAgDgFgAFQhlQgDgFABgDQgBgFAHgDQAKgEAEAFQAFAFgGAGQAAAEgEAEIgEABQgEAAgFgFgAhUhiQgEACgFgFQgEgGAHgDQAEgCACABIABgBIAEgBIgBAAIgBgFIgDgDQgDgGADgEQgEACgCgDQgCgEAEgDQAEgDACAEQACADgCACIABAAQAFgDADACIABgBIABgBIABAAIgDgEIgCgEQAAgDABgCIADgDIABAAIAAAAIABgBIAAAAIABgBIACgBIAAAAIADgCQgDgBgDgEQgHgKAKgEQAGgDAEACIABgBIAEgBIABgDQgGADgEgGQgEgIAHgEQAIgFADAIQACAFgCADQAHgDAFAIQAHAIgIAGIgCABQAFAAABAFQADAIgGADQgEACgDgDIgCACIgDACQABAFgGADIAAAAIgCABIgDADIgEABIAAAAIAAABQAEAHgHADIgFABIABACQACAEAAACQADgBACAEQADAFgEAEQgFAEgDgFQgCgEABgDIgDABQACAFgFAFQgBABAAAAQgBABAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAAAgAguilQABAAAAAAQABAAAAABQABAAAAAAQAAABABAAIACgBQgDAAgCgCIgBABgAg2hnQgDgIAGgCQAFgCAFAFQAGAGgIAEIgFABQgEAAgCgEgAAFhoQgEgGAGgEQAGgEADAHQADAGgFADIgDABQgDAAgDgDgADchpQgFgIAHgFQAHgFAGAIQAFAJgHAEIgFABQgEAAgEgEgAjvhqQgDgHAFgCQAFgCAFAEQAEAEgGAFIgFACQgDAAgCgEgAifhuQgEgGAHgFQAGgFAEAHQAEAIgHAEQgCABgCAAQgEAAgCgEgAkihwQgEgKAGgDQABgCADgCQAHgEAEAHQADADgBADQADAFgIAGQgEACgDAAQgEAAgDgFgAFrhxQgCgGAEgCQAEgCAEAEQAEAFgGADIgEABQgDAAgBgDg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");
        this.shape_4.setTransform(-8.2848, -4.5159);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape
            }]
        }).to({
            state: [{
                t: this.shape_1
            }]
        }, 1).to({
            state: [{
                t: this.shape_2
            }]
        }, 1).to({
            state: [{
                t: this.shape_3
            }]
        }, 1).to({
            state: [{
                t: this.shape_4
            }]
        }, 1).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-46.6, -39, 86.9, 84.1);


    (lib.meteorball = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(0, 0, 0, 0);


    (lib.meteor_spark = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FFFFFF").s().p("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GgEADQADAGgJAGQgEADgEAAQgEAAgDgFgAhRCtQgDgHAGgEQAHgFAEAHQAEAGgHAFQgDABgCAAQgEAAgCgDgACLCrQgHgJAJgFQAJgGAHAJQAHAIgJAGQgEACgDAAQgFAAgEgFgAEaCrQgFgHAIgFQAHgFAEAIQADAIgGADIgEABQgEAAgDgDgAg2ClQgDgJAGgEQAHgFAFAJQAFAJgIAEIgFACQgFAAgCgGgAhXCdQgDgEAEgFQADgEAEAGQAFAFgFADIgEABQgBAAgBAAQAAAAgBgBQAAAAgBAAQAAgBAAAAgAgkCaQgDgEACgEQgFABgEgFQgGgHAHgFQAIgFAGAGQADAEgBADQAGgCAEAJQAFALgJACIgEAAQgGAAgDgEgAEfCXQgEgIAGgDQAHgDAEAGQAFAHgHAEQgDACgCAAQgEAAgCgFgAjKCZQgEgEAHgEQAHgEAEAEQADAFgGAEQgDACgDAAQgDAAgCgDgACeCXQgDgEAFgDQAEgCADAEQADAEgFADIgDAAQAAAAgBAAQAAAAgBAAQAAAAgBgBQAAAAgBgBgAgBCRQgEgEAFgDQAGgDACAFQADAGgEACIgDABQgDAAgCgEgAjfCOQgHgIAJgFQAIgGAGAJQAGAIgIAFQgDACgDAAQgEAAgEgFgABNCJQgFgJAJgFQAJgGAFAJQAFAJgJAGQgEACgDAAQgFAAgCgGgAA7CLQgEgGAGgFQAGgFAEAHQAFAGgHAEIgFACQgDAAgCgDgAhqCKQgEgGAHgEQAGgFAEAHQAEAIgHACIgEABQgDAAgDgDgAkMCHQgDgGAEgDQAFgCACAFQADAFgEADIgDABQgCAAgCgDgAAMCJQgFAAgEgEQgGgGAHgIQAHgHAIAIQABgDADgCQAHgEAGAGQAEAEgDAEIAAAAQAGgDADAGQADAFgFADQgFACgEgFQAAgBgBgBQAAAAAAgBQAAAAAAgBQAAAAAAgBIgBABQgGAEgEgCIgCADIgDACIgEABIgCAAgAEqCFQgCgFAFgDQAFgEADAHQAEAGgGACIgDAAQgEAAgCgDgACoCCQgDgHAEgDQAEgDAEAFQADAGgEAEIgDABQgDAAgCgDgAjsB9QgCgEAEgEQAFgEADAGQADAFgFADIgEABQgDAAgBgDgAgoB6IgBgCQgBACgDACQgGAEgGgIQgFgHAIgDQAIgDAEAHIAAABQABgEAEgDQAGgEAFAIQAFAJgIAFQgDABgCAAQgEAAgCgFgAh3B8QgCgDABgDQgBgDAEgDQAAgDADgCQAGgDACAEIAAADIACACQAEAGgGADQAAABgBAAQAAABAAAAQgBABgBAAQAAAAgBABIgEABQgDAAgCgDgAgVB6QgEgHAHgDQAHgEACAGQACAGgFAEIgEACQgDAAgCgEgABlB4QgEgEAGgDQAFgDADAFQADAEgFADIgDABQgDAAgCgDgAiKB3QgEgGAGgDQAFgDADAFQADAGgEADIgEABQgDAAgCgDgAB8B1QgFgIAJgEQAIgFAFAJQAEAIgHAEIgFABQgFAAgEgFgAhdB1QgEgFAFgDQAGgDADAFQADAFgFAEIgDABQgDAAgCgEgAkLBxQgGgJAGgDQAFgEAGAGIADgDQAFgDAEAGQADAHgFADQAAAAgBAAQAAAAgBAAQgBAAAAAAQgBAAAAAAQAAADgEACIgEABQgFAAgEgGgACwBvQgDgIAGgCQAFgCAFAFQAGAGgIAEIgFABQgEAAgCgEgAifBqQgFgIAIgDQAHgCAFAHQAFAHgIADIgEABQgFAAgDgFgAAZBpQgFgIAIgFQADgCADABIgBgCQgFgHAHgEQAIgFAEAHQAFAHgHAFQgDACgCAAIABACQAFAIgIAFQgDACgCAAQgFAAgDgGgAjeBrQgDgGAGgDQAFgEADAFQACAGgFAEIgEABQgDAAgBgDgAg5BtIgCgBQgHACgEgGQgFgIAIgDQAEgBAEACIACgBIABgBQgCgBgCgDQgCgFABgDIgDAAQAAADgEADQgHAEgFgIQgFgIAIgDQADgBADAAQAAgDAEgCQgBgEABgDIABgBIAEgCIADgDQAGgEAGAGIACAEIABACQAFAIgKAEIgDABIgBABIAAAAIAAAAQAEgBADAFIABABIADgBQAHgDAEAHIAAAAIACAAQgCgBgBgDIAAgBQgEAAgDgEQgEgGAHgDQAEgCADABIAAAAQAHgGAFAKQADAGgCAEIACABIACgDIABAAIAAgCIgBgCQgDgFADgFIgCgBQgEgDAGgEQAFgFADAFQABABAAAAQAAABAAAAQABABAAAAQAAABAAAAQACABAAAEIACAEQAAgDAEgCIADgBIACgBIAAAAIABgBQAIgEAEAGQADAGgHAFIgDABIgBABQgEACgDAAIAAAAQgBAAgBAAQAAAAgBAAQAAAAgBAAQgBgBAAAAQACAGgGAEQgDACgDgCIgBABIgDABQACAHgHAFQgGADgEgFIgBABQgHAEgEgHIgBgBQgEAAgDgFIgBgCIgDAEIgDABQABAAABABQAAAAAAAAQABABAAAAQABABAAAAQAAAAABABQAAAAABAAQAAABABAAQAAABAAABQACAFgEACIgCABIgBAAIgBACIgBAAIgDABIAAAAIgCAAgAEpBpQgFgGAHgEQAHgDAEAGQAEAGgGAEIgFABQgDAAgDgEgACMBnQgFgHAIgHQAHgGAFAFQgEgIAIgEQAHgFAEAHQAEAIgIAEQgFADgDgCQAGAJgJAFQgEACgDAAQgFAAgDgEgAiyBnQgFgHAJgFQAJgFADAGQAEAGgIAGQgDACgDAAQgDAAgDgDgAiABgQgDgGAGgDQAFgEADAFQADAFgGAFQAAAAgBABQAAAAgBAAQAAABgBAAQAAAAgBAAQgCAAgCgEgAjLBcQgGgIAJgGQAKgGAHAJQAGAJgKAFQgDACgDAAQgGAAgEgFgAjmBbQgFgGAGgFQAHgFAFAGQAGAHgHAEQgEACgCAAQgEAAgCgDgAkOBZQgEgIAHgEQAGgEAEAHQAEgBADADQAEAFgHAFQgFACgDgBIgCABQgEAAgDgFgAEyBYQgEgEAFgEQAFgDADAFQACAFgEADIgDABQgBAAAAgBQgBAAAAAAQgBAAAAgBQgBAAAAgBgAC2BUQgEgGAFgDQAGgDAEAFQAFAFgGADQAAABgBAAQgBAAAAAAQgBABAAAAQgBAAAAAAQgDAAgDgDgAiNBOQgEgIAIgFQAIgEAGAIQAHAIgLAEIgHACQgFAAgCgFgAjYBKQgEgHAGgEQAGgDAEAGQAEAHgGAEIgEABQgDAAgDgEgACpBJQgFgGAHgEQAEgBACAAQABgCADgCQAGgDAEAGQAEAGgGADQgCABgDAAQAAADgEACIgEABQgEAAgDgEgAjzBHQgFgJAHgDIACgBQABgCADgBQAHgDAFAHQAEAGgHADIgEABQgBADgCACQgBABAAAAQgBAAAAABQgBAAAAAAQgBAAAAAAQgDAAgDgFgAkYBIQgDgGAFgDQAFgEAEAHQADAHgFACIgDABQgDAAgDgEgAhYBFQgDgFAEgCQAFgDADAFQAEAEgFADIgDACQgDAAgCgEgAkHBEQgEgHAGgEQAHgFAEAIQAFAIgHADIgEABQgEAAgDgEgAAuBEIgBgDQgJACgEgGQgDAAgCgEQgEgIAGgFQAGgFADAGQADgBADABQgBgFACgEIAAAAIgBgCQgDAAgCgEIgBgBIgBgFQgDACgDgBQgGADgDgHQgDgIAHgEIAAAAIgCAAIgDgCIAAAAIgBgBQgEgGAFgDIACgBQAAgDACgEQgFgBgCgEQgDgHAEgFIgBAAIgCgCQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAgBgBAAIAAgBIgEgDQgCgEAAgDIgDgBIgCgCIgBgCIgCgCIAAgCQgEACgDgFIAAgBIgBgBIAAgDQgJAFgFgGQAFAIgIADQgHADgEgFIgBAAIgCACQgEACgEgBIAAABQAEgBACAEQADAGgFAEQAAADgEACQgIADgFgGQgGgGAIgGIgBgCQgDgFAEgFQADgEACACIADgDIgBgCQgEABgCgEIgCgFQgDAAgDgDQAAADgDACQgEADgFgFIgBABQgFADgEgFIgBgBIgBAAIgBABQgHADgEgGQgEgGAGgDQAEgDAEADIACgBIACgBIACgBQADAAADADIAAgEIAAgBIABgBIABAAIAAgBIABAAIADgBIACgBIACgBQgDgFAHgEQAEgDADABIADgBIACABQAGgBACAFQADAGgGADIgFACIAEAEQACAEAAADIACADIABABIADADIABACIABACQADAEgCADIABABIABABIADgCIABgCQgDAAgCgEQgCgFADgCIgFgEQgIgJALgFIABAAIAAAAIABgBIABAAIABgBIAEAAIADgBIABgBIABAAQAEgBAEADIgBgBQgFgKAJgFQADgCACABIACgDIADgCIACgBQgDgEAEgCIADgBIAAgEQgEABgDgGQgFgHAHgDQAGgDADAHIABADQAHgEAGAIQAGAIgIAGQAFAAAFAFQADADgBADIAAABIADgCIABgBIgCgBIgCgCIgCgEQgCgCgBgCQgDgHAHgFQAGgFAFAJIACAFIADADQACADAAACIADgBQgCgEAAgDIABgBQABgCADgBQAJgEADAIIAAABIABADIAAADIAAABIgBABIABAAIABABIACACQADAFgFADIgBAAIgDABIgCAAIACADIABAEIABABIABAAIACACIAAAAIAEgDQAIgEAGAJQAFAIgHAFIgBAAIgBABIAAAAQgEABgFgEQACAFgGADQgFACgCgBIgEAAIgDABIgBAAQACAAADAEIACACQAGgCAEAFIABACQAEgDADAEQADAEgFAEQgFAEgCgFIgBABQgHADgFgFIgCgCQgFABgCgFIgBgCIAAABQgGAEgEgBIACABQACADgBADQAGAIgHADIgBABIAAAAQAGgDADAIIABAFIADABQAGgCAFAFIABACQAFgDADAFQADAEgDAEIABAAIACgCQAIgGAEAJQAEAIgGACQgCABgDAAQgEACgCgDIgDACQABAEgEADIgBABIgBABIgBAAIgBABQAEAAAEAHIAAAAQADACACADQAGAKgJAEIgCAAQACAGgIAFIgGADQAEABADAGQAFALgJACIgFAAQgFAAgEgEgAAyA2IABgBIgCAAIABABgAAhAJQAEAAAEAEQAEAEgCADIABAAIABAAQAAgDADgCQADgCADABIABAAIACgCIgCgBIAAABQgHADgEgGIgBgBQgCgEADgEIAAAAQgCADgEABIgEAAIgDADIgBABIAAAAIADABgAA1gKIgCABIABAEIAAACIABAAIABABIADgCIAAAAIABgDIAAgBIgBgBIgBgCIgDABgAAQg7IAAAAIABADIABAEIABgCIAAAAIAEgDIACgBIgBgDIgDgDQgDgEAEgDIABgBIABgBIABgDIgEADQgIADgFgEIAAAEQAAAAgBABQAAAAAAABQgBAAAAAAQgBABAAAAIABADIACAAQAFAAADAFgAgahAIAAgBIgCAAIAAAAIACABgAAzhGIgDgCIAAAAIAAgBIgBgBIAAgBIgEgBIABAAIAEADIAAABIACACIABAAIAAAAgAgLhNIABABQABgDADgCIABAAIABgBQgFABgDgCQACADgBADgAAZhXQADAFgBAEIABgBQAGgEAGAEIgCgDIgCgFIAAgBIAAgBIAAABQgFACgDgCIgDABgAAChTIABABIABgFIAAAAIgBAAIgDADIgBABIABgBIAAAAIACABgAAUhiIAAgBIgBAAgAAthlIAAABIABAAIABgBIgCgBgAAShmIgBgCIgBAAIACACgAA2hpIABAAIAAgBIAAAAIgBABgAA3huIAAgBIAAAAgAEtA+QgDgGAEgCQAFgCADAEQAEAFgFADIgEACQgCAAgCgEgAiYA5QgFgJAJgEQAJgDAFAJQAFAJgJAEIgFABQgFAAgEgHgAhZA3IgCgEQgJAEgCgIQgCgIAGgEIABAAIAFgBIADgCQAGgDACAEQADAEgGADIgCAAIABADQAGgCAEAGQAFAHgHAEIgGABQgEAAgCgEgAggA4QgEgFAFgDQAFgEAEAGQAEAFgFADIgEABQgCAAgDgDgAkeAzQgCgFAFgEQAFgDADAFQADAGgGADIgEABQgCAAgCgDgAgDAyQgEgFADgDQgCgBgCgCQgEgGAFgEQAFgEACAGQADAEgCAEQAGgCADAFQAFAGgHAEIgFABQgDAAgDgDgAj6AxIgDgBIAAgBIgBAAIAAgBIAAgBIgBAAIAAgEIgDgDQgDgFACgEQABgDAEgCQAFgEAEAEQADABADADIAAAAIAEAEQAEAEgBADQABAFgGAFQgEADgDAAQgDAAgDgDgAizAsIgCgHQAAAFgFAEQgHAGgGgIQgFAAgDgEQgGgIAKgGQAFgDAEABIgBgCQgDgHAGgHIgCgDQgDgFAGgFQAGgFAEAHQADAEgFAFIADACQAFAIgJAGQgEADgDAAIAEAEIABAAIACADIACAEQAAgFAFgEQAFgEAFADIABgCIACgBQgEgBgEgFQgHgKAKgGQALgGAGAJQAGAKgJAHIgCABQADABACADIABABIABAAQAAgEADgCQAGgDAEAEQAAAAAAgBQAAAAABAAQAAgBABAAQAAgBABAAQAGgDADAGQADAFgFAEQgEADgDgEQgBADgDACQgFACgEgDIgBACIgDABIgDADIgBAAIgEACIgCADIgBABIgBABQgEADgDAAQgFAAgEgGgACzAvQgCgFAEgEIACgBQgDgEAFgDQAFgDAFAFQAEAFgFADIgDACQACAEgGACIgEABQgBAAgBAAQAAAAgBAAQAAgBgBAAQAAgBAAAAgAgrAqIgBgBIgDgBIgDgCIgCgCQgEgCgDgEQgEgHADgFQgEADgEgDIAAABQgFAEgEgBIAAAAQgIAEgFgGQgEgBgDgEQgFgIAKgHIAEgCIgCgBQgFACgEgGQgFgJAIgDQAIgDAFAFIABABQACABADADIAAABQAGgDAEAGQAEAGgEADIABABQAEgBAEAEQAFAGgFAFIADgCQAEgCADAAIABgBQgDgGAFgDQADgBAEABIADgCIAAgBIgBgBQgDgEAGgDIABgBQgBgDAEgDQAAgBAAAAQAAgBAAAAQABgBAAAAQABgBAAAAQAFgEACAEIABACIACADIABADIABAAIABgBIABAAIAAAAIACgBIgCgDQgCgDACgDQgDgFAEgFIgDgCQgDgGAGgEQAFgFAFAHQADAGgCADIABABIAAADIABAAQAEgCACAEIAAABIADABIAEADQAFAFgIAEIgBAAIADAEIABAEIABABQAEAGgHADIgBABIABABQAGAHgHAEIgDABIgBABQgHAEgCgIIgBgDQgBgEADgDIABgCIAAAAIACgCIAAAAIgCgDIAAgBIgBADQgBADgEAEIgGACQACAEgFACQgFACgEgFQgDgEAFgDIgBgBQgDgEAAgCIgBAAIAAAAIABACQADAGgGAEIgBABIAAACQADABADAEQACAFgBADIADACQAEAEgHADIgBABQAAAFgFAEQgEACgCAAQgFAAgDgFgAgEgPIgBABQADABACADIAAgCIAAgDIgBgCIgDACgAgBgXIABABIAAgCIAAAAIAAAAIgBABgAEmAnQgEgGAFgFQgGgBgEgFQgHgKALgFQALgGAGAJQAGAIgHAGQAEABADAFQAGALgKADIgFAAQgGAAgDgFgAAKAmQgEgIAGgDQADgBADABQADAAACADIABADQAEAHgHADIgEAAQgEAAgDgFgAkqAfQgHgIAJgFQAIgGAGAJQAGAIgIAFQgDACgDAAQgEAAgEgFgAjXAYQgEgGAGgFQAHgEAEAFQADAGgGAFQgDACgCAAQgDAAgCgDgACuAXQgGgGAIgFQAGgEAEADQAFgBAEAFQAGAGgIAEQgFACgDgBIgEABQgEAAgDgEgABHAUQgEgIAHgEIAFgBIABgBIAEgBIAAAAQAIgFAFAIQAFAIgIADQgEACgDgBQgDACgCAAIAAAAQgDACgCAAQgDAAgDgEgAh0AVQgCgEAGgDQAGgDACAEQADAEgGADIgFABQgBAAAAAAQgBAAAAAAQgBgBAAAAQAAgBgBAAgAkSAQQgEgGAHgEQAGgDAEAHIABACIACgBQAEgCADADQADACgFADQgEAEgDgFQAAABAAAAQgBABAAAAQAAABgBAAQgBAAAAABIgEABQgEAAgDgFgAjxAQQgCgGAFgEQAFgEAEAGQAEAGgHAEIgEABQgDAAgCgDgAiGAOQgDgEAGgFQAHgFAFAGQAEAGgHADIgGACQgEAAgCgDgAkiAHQgFgEAHgEIADgBIgBgBQgDgIAGgCQAEgCACACIACgDQAEgCABAEQACAEgDACIgCAAQABABAAABQAAAAgBABQAAAAAAABQAAAAgBABIgCADIgBAAQADADgGAEQgDACgCAAQgDAAgCgCgAjoAEQgDgEABgDQgCgHAHgFQAIgEAHAIIADAFQAGAIgKAFQgEACgDAAQgGAAgEgFgAhxADQgDgGAHgEQAHgEADAGQADAFgHAFQgDACgCAAQgDAAgCgEgACrACQgEgEAGgEQAEgCADACQAAgEADgCQAEgDADAFQAEAGgFAEQgDACgCgCQAAADgEACIgDABQgEAAgCgEgAEZABQgFgHAIgGQAJgFAEAJQAEAIgHAEQgDABgCAAQgEAAgEgEgAkIAAQgGgKAKgDQAJgEAFAHQAFAGgJAGQgDACgDAAQgFAAgDgEgABbgBQgCgDABgDIAAgBIABgCQgDAAgEgFQgFgHAIgGIAEgCQgBgFAHgDQAJgEADAHIABAFQAGgBADAGQADAIgHAFQgIAFgFgJIgBgDIgBAFIgCADIABACIABACIAAACQAAAEgDABIgDAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAgBAAAAgAizgGQgCgEAEgEQAEgEACAFQADAEgFAEIgDACQgBAAAAgBQgBAAAAAAQAAAAgBgBQAAAAAAgBgACfgTQgFgJAJgEQAJgEADAHQAEAIgIAGQgCABgDAAQgEAAgDgFgAi+gTQgCgDAAgDQgCgIAHgDIAFgCIAAAAQgDgGAGgFQAGgFAEAHQAEAGgHAFIgEABIADAEQAEAJgHAEIgCACIAAAAQgCACgDAAQgEAAgDgFgAkmgVQgEgHAGgDQAHgDAEAGQAEAHgHADIgEABQgEAAgCgEgAjygWQgFgJAKgEIACgBIgDgEQgHgLAJgFQAJgFAFAIQAFAIgHAHIgCACIACADQADAHgHAGQgEADgDAAQgEAAgDgFgAjagVQgCgGAFgEQAFgEAEAGQAEAGgHAEIgEABQgDAAgCgDgAkLgYIgCgEQAAAAgBAAQAAgBgBAAQAAgBgBAAQAAgBAAAAQgEgGAGgGIACgCQgCgBgBgDQgCgHAGgEIADgBIAAgBQgFgFAHgGQAEgCACAAQAAgFAEgEQAGgFAEAHQAEAHgGAEIgEACQACAFgGAEQgEACgDgBIACAEIACAEQADgCADADQADAEgFADQgFACgCgEIAAAAIgCABIgDAAIADADQACADAAACQACABACADQADAGgGAFQgBAAAAAAQgBABgBAAQAAAAgBAAQAAAAgBAAQgDAAgCgEgAC2gWQgDgEAFgDQAEgDADAFQADAEgFACIgDABQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAgAESgcQgEgIAGgEQAHgDAEAHQAFAGgHAFQgDACgCAAQgEAAgCgFgAA8geQgEACgCgEIAAgEQgIAEgEgGQgEgFAHgFQAHgFAFAGQABADAAADIACgCQAFgEAEAGQAFAFgGAGQgBAAAAABQgBAAAAAAQgBAAgBABQAAAAAAAAQgBAAAAAAQgBgBAAAAQgBAAAAAAQAAgBgBAAgAB1giIAAgCQgEAAgBgEQgDgGAGgEQAFgEAFAGIACACIAEAEQAFAGgIAEIgGABQgDAAgCgDgABNgjQgGgGAIgFQAHgGAFAJQAEAIgGADIgEABQgEAAgEgEgAjWgkQgEgIAIgFQAGgEAGAEQgBgEACgDQgJAEgEgKQgEgKAIgEQAJgEAFAKIAAABIADgCQAIgGAJAFIABgDIgBAAQgEgHAHgDQAGgDAFAHIABAAQAAgDAEgDIABgBQgCgBgCgDQgEgHAHgDQAHgDADAHQADAFgDADQAEABAEACQAJAHgLAHQgLAIgGgIIgBgBQAAAFgGAEQgEADgDAAQgBADgEACQgFAEgEAAQAAADgDACIgCACIAAABQgDACgDAAQADAFgJAEQgEACgDAAQgFAAgDgEgACSgmQgCgHAFgDQAGgEAFAGQAFAGgIAEIgGABQgDAAgCgDgACngoQgHgJAJgFQAJgGAHAJQAIAIgJAGQgEACgDAAQgFAAgFgFgAhbgqQgFgIAGgGQgEgEAHgFQAHgFAFAFIABABQAEAAADAEQAEAEgEADQADAHgHADIgDAAIgDAEQgEADgCAAQgFAAgDgGgAksgrQgDgFAHgFQAHgFAEAHQADAHgHADIgGACQgDAAgCgEgAEIgvQgDgFAGgFQAHgEAEAIQAFAIgIACIgEAAQgEAAgDgEgACBgxQgGgGAHgFIAAgBQgDgFAGgDIAAgBQABgDAEgDQAIgGAFAHQAGAIgIAGIgDACQAAABgBAAQAAABAAAAQgBAAAAABQgBAAAAAAQACAGgFADIgEACQgEAAgDgEgACig7QgDgFAEgCQAFgCADAFQAEAEgGADIgDABQgDAAgBgEgAk5g9QgFgJAJgGQAJgFAGAIQAGAIgKAGQgEACgEAAQgEAAgDgEgAD/hAQgFgHAIgEQAJgEAFAHQAFAHgIAEQgDACgDAAQgEAAgEgFgABrg/QgEgFAIgFQAIgFADAGQAEAGgHAEQgEACgCAAQgEAAgCgDgAjlhGQgDgFAFgCQAFgCACAFQADAEgEACIgDAAQgCAAgDgCgABYhLQgEgGAGgDQAFgDAFAGQAGAFgHAEIgFABQgDAAgDgEgACXhNIgBgBIgFgFIgCgFQAAAEgEACQgHADgGgHQgGgIAJgEQgEgBgDgEIgBgDQAAAFgEACQgHAEgGgIIgCgCQgFABgEgGIgCgEQAAACgEACQgJAEgGgIQgGgJAJgEQAIgEAGAJIACAEQABgEAFgDQAKgGAFAIQACAEgBADQAEABADAFIABACQAAgBAAgBQAAAAAAgBQAAAAAAgBQABgBAAAAQAAgBAAAAQAAgBABAAQAAgBAAAAQABAAABgBIACgBIABAAQAKgGAFAKIADADQAFAGgEAFQAIgGAHAKIAAAAQAEAFgBAEQAEAIgGAGQgCACgDAAQgEAAgDgGgACNhfIABABIAAACQAAgBABgBQAAAAAAgBQAAAAAAgBQABgBAAAAIgDACgAiBhMQgEgGAHgEQAHgDAEAGQADAGgGADIgFABQgDAAgDgDgAjihRQgHgHALgJQAMgIADALIABAEQABAEgCADQgBADgDACIgFABQgFAAgFgEgAkphXQgEgHAGgDQAHgDADAGQAEAGgHAFIgEABQgDAAgCgFgADxhYQgEgFAGgEQAGgEACAGQADAGgFADIgDABQgDAAgCgDgAkDhZQgFgGAHgDQAHgEAEAGQADAGgGADIgEABQgDAAgDgDgABWhbQgFgHAHgDQAGgEAEAGQADAGgFAEIgEABQgDAAgDgDgAjwhcQgCgEADgDQAEgCABAEQACAEgDACIgDABQAAAAAAAAQgBgBAAAAQAAAAgBAAQAAgBAAAAgAhkhjQgDgGAGgDQAGgEAEAGQADAHgGADIgEABQgDAAgDgEgAkbhjQgEgHAGgDQAHgDAEAGQADAHgGADIgEABQgEAAgCgEgADkhoQgDgFAFgCQAEgCADAEQADAEgFAEIgDABQgCAAgCgEgAj8hqQgDgHAGgFIgCgBQgBACgDABQgHAEgDgGQgDgFAHgFQAFgEAEADIACgEQAAgEAFgCQAHgEAEAGIACgBQAFgCACAEQADAEgEADQgBABAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAQAAADgBADIAEAFIAAAAQADAAADAFQAEAHgHACQgFABgCgDQgFACgDgDIgCACIgGABQgEAAgBgDgACmhpQgCgEADgFQAEgEAEAGQAEAFgFADIgEABQgBAAAAAAQgBAAAAgBQgBAAAAAAQAAgBgBAAgAjQhtQgDgFAFgCQAFgCACAFQADAEgEACIgDAAQgCAAgDgCgAhIhvQgCgFAFgDQAFgDADAFQADAFgGADIgEABQgCAAgCgDgAiMhvQgCgFAFgDQAFgDACAFQADAFgFADIgEABQgDAAgBgDgAg1hxQgEgHAGgEQABgDAEgCQAHgFAFAIQADAGgEAFIgCABIAAABIgCABIgCACQgDABgCAAQgEAAgDgEgAjFh2QgHgLAJgFQAJgFAFAIQAFAIgHAHQgDAEgDAAQgEAAgEgGgADSh2QgDgGAGgEQAFgEAFAHQAEAIgHACIgDABQgFAAgCgEgAhkh3QgEgFAFgCQAAgBABAAQAAAAABAAQAAAAABAAQAAAAAAAAQABgBAAAAQAAgBAAAAQABgBAAAAQAAAAABgBIgEgCIgCgDQABAEgFADQgGAEgFgGQgGgHAIgEQAHgEAFAGIABADQAAgDAFgCQAHgEAEAFIAAAAQABgCAEgDQAIgEAEAHQAEAIgHAEQgHAFgFgIIgBgBIgDADIAFAEQAFAGgHAFQgGADgEgEIgBABIgDACQgCAAgCgEgAgTh2QgGAAgEgGQgEgFABgEIgBgDIAAgDIAAgBIABAAIABgBIABgBIABAAQAGgEAEAEIABACQAGABADAFQADAEAAACQACAGgGAFQAAAAgBAAQgBABAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBAAgBAAQAAAAgBgBQAAAAgBgBgAiAh4QgFgIAGgDQAGgEAGAHQAFAGgHAFIgFABQgDAAgDgEgACqiCQgDgGAGgFQAHgEAEAGQAEAHgHAEQgDACgCAAQgEAAgCgEgADCiGQgHgKALgFQALgGAGAJQAHAKgLAGQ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");
        this.shape.setTransform(-0.8695, 5.6343);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFFFF").s().p("Ai3ELQgFgFAIgDQAJgEADAGQACAFgGADIgFACQgDAAgDgEgAifD9QgEgFAFgFQAFgEAFAGQAGAGgHAEIgFACQgDAAgCgEgAi6D3QgFgIAJgGQAJgGAFAIQAFAIgJAHQgEADgDAAQgEAAgDgGgAiLD0QgDgDAFgDQAEgEADAFQAEAEgGACIgDABQgBAAgBAAQAAAAgBAAQAAAAAAgBQgBAAAAgBgAh8DuQgGgJAKgHQAJgGAGAJQAFAJgJAGQgEADgEAAQgEAAgDgFgAjIDeQgEgGAIgHIABgBQgBAAAAAAQAAAAgBgBQAAAAgBgBQAAAAAAgBQgEgGAFgEQAGgFAFAHQAFAGgGAEQADABACADQAGAJgKAEIgHACQgEAAgDgEgAhqDbQgEgEAHgDQAHgDACAEQACAFgFACIgEABQgDAAgCgCgAAlDUIgBgBIAAAAIgBgCIAAAAIgBgCQAAgEAFgDQAAgDAFgDQAIgFAEAHQAFAIgHAEIgCABQAAAEgDACQAAAAgBABQAAAAgBAAQgBAAAAABQgBAAAAAAQgEAAgEgFgAhUDRQgEgFAFgFQAFgEAFAGQAGAGgHAEIgFACQgDAAgCgEgABHDQQgDgFAFgDQAEgCADAFQADAFgEACIgDABQgCAAgDgDgAhDDLQgDgFAEgFIgDgDQgEgGAGgFQAGgEAGAGQAEAFgDADIAEAEQAFAIgIAEIgHABQgEAAgDgDgABaDKQgFgIAIgFQAIgEAFAGQAFAGgHAGQgEADgDAAQgEAAgDgEgAAXDIQAAAAgBgBQAAAAAAgBQAAAAAAgBQgBgBAAAAQgBgFAFgEQgFAAgEgFQgFgGAJgHQAIgHAGALQAEAJgFADQACABACADQAEAFgDAEQgBADgDABIgFACQgDAAgDgEgAB1DHIgBgCQgEABgCgFQgFgHAIgDQAGgDACADIACgCQAHgGAFAKIABACQABgCADgCQAFgEADAGQADAHgGAEQgFADgDgEQAAADgDADQgEADgDgCIgEACQgEAAgCgFgAgWDDQgFgKAIgEIAFgBIgCgDQgFgGAJgHQAIgHAFALQAFALgIACIgGABIADADQAFAIgIAGQgDADgDAAQgEAAgEgHgAABDFQgCgGAFgEQAFgEAFAIQAEAHgHACIgEAAQgEAAgCgDgAhdC7QgEgIAGgEQAHgDADAHQAEAHgGAFQAAAAgBABQAAAAgBAAQAAABgBAAQAAAAgBAAQgDAAgDgGgAgpC9IgBABQgFADgDgFQgCgGAFgDQAEgDACABIABgBQAIgEAEAGQAFAHgHAFQgDACgDAAQgDAAgCgDgACeC5QgEgIAHgDQAIgDADAFQAEAGgHAFQgDADgCAAQgDAAgDgFgAjNC5QgDgDAGgDQAGgCABAEQACADgEACIgDABQgBAAgBAAQAAAAgBAAQAAAAgBgBQAAAAgBgBgAhtC0QgFgHAFgDQAFgDAGAHQAGAIgGACIgEABQgEAAgDgFgAiHCyQgDgGAGgFQAGgEADAGQADAHgGAEIgFACQgCAAgCgEgACHCwQgDgFAEgCQAFgCADAFQAEAEgGADIgDABQgDAAgBgEgAC1CtQgFgHAHgFQAHgEAFAGQAEAHgHAFQgDACgCAAQgDAAgDgEgAihCsQgFgHAHgFQAHgFAGAHQAGAGgIAFQgEADgCAAQgEAAgDgEgAg1CrQgFgGAJgFQAJgGADAGQAEAGgIAGQgDADgDAAQgDAAgDgEgAACCnIgBAAIAAgBIgBgFQgEACgDgHQgDgJAGgFQAGgEAFAIIABAEIADgDQAGgFAEAHQADAEgCADQAEAHgJAGQgFADgDAAQgFAAgCgFgADKCmQgFgJAIgHQAIgGAGAJQAFAJgJAHQgDADgDAAQgEAAgDgGgAjYCkQgGgJAKgHQAKgHAGAJQAFAKgKAHQgEADgDAAQgFAAgDgGgAggCkQgEgGAHgFQAHgEADAGQAEAHgHAEQgDACgCAAQgDAAgCgEgAi0CfIgCgFQgFABgFgHQgGgIAGgEQAHgEAHAJIADAFQAEAAADAFQADAHgFAFQgBAAAAABQgBAAAAAAQgBABAAAAQgBAAAAAAQgDAAgDgGgACQCcQgHgJAJgFQAJgGAHAJQAHAIgJAGQgDACgEAAQgFAAgEgFgAhCCSQgFgHAIgDQAHgDAFAHQAFAHgIADIgEABQgFAAgDgFgADbCTQgCgGAFgDQAFgEACAGQADAFgFAEIgEABQgDAAgBgDgAgSCTQgCgEADgEIACgCIgDgDIgBAAIgBgDIAAAAIgBgCIABgEIABgDQgFAAgCgGQgEgJAHgFQADgCADABIgBgBIgBgCIgBAAIgCABIAAAAIgCABQgGAEgEgHQgEgHAHgCIABAAQABgDADgCQAHgEAEAHIACADQADgBADACIgDgDQgEgHAGgEIAGgBIAAAAQgBgBgCgEIAAAAQgEAAgCgEIgBgBIAAgBIAAAAIgBgCQAAgCADgDQAAgDAEgDQAGgEAEAGQADABADAFQADAHgDAEIABABIAAAAIAEAFQAEAKgIAFQgGADgEgEIgBAAIAAAAIAAAAIgFABIgBAAIADADQADAGgEADIACADQACAEgEACIgBABIAAAAIgCAAQAAAAAAAAQgBAAAAAAQgBAAAAAAQAAAAgBgBQAAADgBACQADAAACAEIAAABIACACQAFAGgGAGIgBAAIgCACIgBAAIgCABIACABQAEAGgFACIgEACQgBAAAAAAQgBgBAAAAQgBAAAAgBQAAAAgBgBgAgMBqIABABIAAgBIgCgBIABABgAjhCMQgEgEAHgGQADgDADAAIADgDQAIgFADAHQADAIgHAFQgDACgCAAIgCABIgGABQgDAAgDgDgAAYCJQgEgFAGgDQAGgDACAGQADAFgEADIgDAAQgDAAgDgDgACiCHQgDgEAEgDQAEgDADAFQADAEgEACIgDABQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBgBAAAAgAhNCFQgEgGAFgDQAGgDADAFQADAGgFADIgDABQgDAAgCgDgADmCBQgEgIAHgDQAHgDADAGQAEAFgHAFQgCACgDAAQgDAAgCgEgAAkCAQgDgBgDgDQgGgGAHgHQAIgIAIAKQAGAHgDAEQgBADgDABIgFACQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBAAgBgBgAA8B6QgFgKAGgGQAHgGAGAKQAFAKgGAGQgDACgCAAQgEAAgEgGgAjmB3QgEgFAFgFIAAAAQgEACgEgGQgCgDACgDIgCgCQgEgEAHgGIACgBIgBgBQgEABgDgGQgEgHAGgEQAHgEAEAHIAAABQAEgBADADQADAFgGAEIgCABIADADQAFAIgIADIABAAQADAGgDADIACgBIABABIADABIABACQAGAGgHAEIgFACQgDAAgCgEgAAGByQgDgHAHgDQAHgEACAGQACAGgGAEIgEACQgDAAgCgEgACtByQgDgHAEgDQAEgDAEAFQADAGgEAEIgDACQgDAAgCgEgAhbBxQgEgGAHgEQAGgEAEAFQAAAAAAgBQAAgBABAAQAAgBAAAAQABgBABAAQAEgDAEAFQAEAEgFADQgEADgDgDQABAEgFACIgFACQgEAAgDgEgABSBvQgDgFAEgCQAFgCADAFQAEAEgGADIgDABQgDAAgBgEgAD3BtQgEgGAGgEQAGgEAEAFQAEAGgGAFQgDACgCAAQgDAAgCgEgABjBmQgHgJAJgFQAJgGAHAJQAHAIgJAGQgDACgEAAQgFAAgEgFgAAxBlQgEgFAGgDQAGgDACAGQADAFgEADIgDAAQgDAAgDgDgAhnBlQgCgDAEgDIACgBIAAgBQgEgFAFgDQAGgDADAFQADAFgFAEQgDACgCgBIAAAAQADAEgEACIgDAAQgBAAAAAAQgBAAAAAAQAAAAgBgBQAAAAAAgBgAC5BhQgDgIAGgCQAGgCAFAFQAFAGgIAEIgFABQgEAAgCgEgAg8BgQgFgIAIgDQAIgDAEAHQAEAHgHAEIgEABQgEAAgEgFgAEABdQgEgHAHgFQAGgFAEAHQAEAHgGAFQgDADgCAAQgDAAgDgFgAh/BcQgFgHAHgEQAIgFAFAIQAEAJgHADIgDABQgFAAgEgFgAB+BbQgDgEAEgDQAEgDADAFQADAEgEACIgDABQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBgBAAAAgAA6BWQgEgGAGgFQAGgFAEAHQAFAGgHAEIgFACQgDAAgCgDgAiOBQQgEgHAHgEQAGgEAEAIQAEAHgGAEIgFABQgDAAgDgFgACSBRQgDgHAEgDQAEgDAEAFQADAGgEAEIgDACQgDAAgCgEgACnBLQgDgIAGgCQAGgCAFAFQAFAGgIAEIgFABQgEAAgCgEgAARBIQgCgDAAgCIAAgCIAAgBQgDgGACgEIgBgBQgEgEAFgEQAGgEADAFQAAAAAAABQABAAAAABQAAAAAAABQAAAAAAABQACABACADQACAEgBADIABABQACAEgBADQABAEgFADIgEABQgEAAgCgFgAgzBIQgFgIAIgDQADgBADABIACgDQgCgIAIgDIABAAQAFgDACAEIAEAAIAAABQADAAADAEQAEAHgJAEIgBAAQACAFgFADQgEACgDgBIgDgBQgBACgDACIgEABQgEAAgEgFgADHBJQgEgGAFgDQAGgDAEAFQAFAFgGADQAAABgBAAQAAAAgBABQgBAAAAAAQgBAAAAAAQgDAAgDgDgAijBHQgDgFADgDQAEgDAEAEQAEAEgEAEQgBABAAAAQgBABAAAAQAAAAgBAAQAAAAgBAAQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBgBgAECBHQgCgEAEgDQADgDACAFQACAEgEADIgCABQgBAAAAAAQgBAAAAgBQAAAAgBgBQAAAAAAgBgAA9BDQgDgHAFgFQgDgBgCgDQgDgDABgEIgBgBQgCgDADgDQAEgCABACQAJgGAFALQADAGgCAEIAEAEQAFAIgKAGQgDADgDAAQgFAAgDgGgAhuBDQgFgIAIgDQAHgCAFAHQAFAHgIADIgEABQgFAAgDgFgAj7A/QgDgFAFgEQAFgDAEAGQADAHgFADIgDABQgDAAgDgFgAAgA+QgEgHAHgEQAFgDAEACQAEAAACADQAEAGgHAFIgFACIgDABQgEAAgDgFgAC+A+QgEgGAFgDQAGgDAEAFQAFAFgGADQAAABgBAAQAAAAgBABQgBAAAAAAQgBAAAAAAQgDAAgDgDgAjrA8QgEgGAHgFQAGgFAFAIQAFAIgHAEIgFABQgEAAgDgFgADPA8IgBgBIgBgDIAAgBIAAgCIAAgCQgEgNAGgCQAHgDAHAIQAGAHgIAHQACAFgEACIgEABQgEAAgCgDgAg6A7QgDgFAEgCIABgBQgCgBgCgCQgCgDAAgDIgBABIgBAAQgIAFgDgIQgCgIAHgEQADgCACABIADgDQAGgDADAEQACAEgGADIgBABIAAAEQAIgFAFAHQAFAHgIAEIgDACIACACQAEAEgFADIgDACQgDAAgCgEgAi7A5QgDgGAHgFQAGgGAFAJQAFAJgJACIgFABQgEAAgCgEgAh2A1QgFgHAJgFQAIgFAEAGQADAGgHAGQgEADgDAAQgDAAgCgEgAEKAwQgDgGAGgDQAHgDADAFQADAFgGAFQgBAAAAABQgBAAAAAAQgBAAAAABQgBAAAAAAQgDAAgDgFgAjQAsQgEgFAFgDQAFgDADAFQAEAGgFACIgDABQgDAAgCgDgAAXAqQgFgGAIgEIAFgBIgBgBQgEgGAHgFQAGgFADAFIAEACQABAAAAAAQABAAAAAAQABABAAAAQAAAAABABIABACQAFAHgHADQgHADgEgGIgBABIABABQAEAGgHAEIgFACQgDAAgEgEgAgHAsQgBgBAAAAQgBgBAAAAQAAgBAAAAQAAgBAAAAQgEgBgDgFIgBgCIgCgBIgBAAQgGAEgFgHQgDgFABgDQgDgIAJgFQAEgCADAAQABgDAEgCQAIgFAEAHIABAEQABgDACgCQAHgEADAFQACAHgGAEQgGAFgCgHIgCgDQAAAEgEADIAAABQAGgBACAHQADAIgEAFIACACQADAEgEADIgEACQAAAAgBAAQAAAAgBgBQgBAAAAAAQgBgBAAAAgAkBAqQgCgEAEgEQAFgEADAGQADAFgFADIgEACQgDAAgBgEgABLAoIgBgDIgDgCQgDgEAEgDIgBgBQgDgBgCgEIAAAAIgBgFQgHADgEgHQgEgHAGgDQAGgDAHAFIAAABQAEAEgCADIABAAQAAgDADgCQAFgEADAFIABADIABABIABgBQADgCADAAQgDgEACgDIgDABQgDACgDgCIAAAAQgHAEgEgHIAAAAQgDgEADgDQgCgBgDgDQgCgDABgCIgEgEQgCgDAAgDQgEgBgDgEIgBgCIgBAAQgHACgEgDIAAAAIACACQAFAFgIAEIgDABQAAADgDABQgDABgCAAQACAEgCADIABABIABADQAAAAABAAQAAAAABAAQAAAAABAAQABAAAAAAIABAAIABABQgCgGAFgFQADgCACAAQABgCAEgDQAHgFAFAIIABAEQABAEgBADQAEAFgGADQgGADgEgDIgDABIABACQADAHgEAEQgEAEgFgHIgBAAIgBAAIAAAAQgGADgDgDIgEgEQgDgFAEgDIgCgBIgDAAIAAAAQgFACgFgGIAAAAIgBAAIgFADIgBgEQgDgGgGAFIAAgBQgIgJALgFIAAgBIAEgCQAGgFADAHIAAABIADACIABACIABgBQAFgCADAAIgBgBQgDAAgCgEIAAAAQgDAAgCgEQgDgFAGgDIABAAIAAgBIgCgDQgEgFAGgFQAGgEAFAHIADgCIABgBIgBAAIgCgCIgBgCIgBgCQgEABgCgFIgBAAIgBgEQgIAFgFgGQAEAIgHADQgGACgEgDIgCABQgFADgEgCIgBABQAEgBADAEQACAFgEAEQAAAEgFACQgIACgFgFQgFgGAIgGIgBgBQgEACgEgCIgBAAIgEACQgBADgDACQgIAGgGgJQgFgIAHgGQgDgEAGgFQAHgFAEAFQADABACACIACgCQAJgFAEAJIADACIABgCQgCgCgCgDIgCgDIgCgCQgFgHAGgFIABAAQgCgGAFgCQAGgCADACQACgCAEgBIAAAAIABgBIABAAIAAAAIACgBIAEAAIACgCIACAAIAAAAIABgBIADgDQAHgEADAGIAAABIACgCQgCgEADgCIgCgFIAAgBIABgBIAAgBIACgCQgDAAgCgDQgKADgFgIQgDgEABgDQgFAAgDgFQgEgHAHgDQAGgDADAFQAEgCAEAEIAAAAIABACQAEABAEAEQgBgEAFgCQAHgEADAHIAAABQAIgFAGAIQAHAJgJAGIACADQADAHgGACIAAABIADADQgBgEAEgDIADgBIABgDQAAgBAAgBQAAAAAAgBQAAAAAAgBQAAAAAAgBIgBgDQgDgGAGgFQAHgGAFAJIABAGIAEADQADAEgCAEQABADgDADIABAAIAAABIABAEIAAAAIABABIAAAAIABgBIAEgDQADgBACABQgCgDACgDIgCgBIgEgEIgBgBQgGgIAJgEQAIgEAEAJIAAAAIABAEIAAADIgBAAIAAACIABAAIABABIABABQAEAGgGADIgBAAIgCABIAAAAIgCAAIABACIABAFIADABIABABIABABQAAgBABAAQAAgBAAAAQABAAAAgBQABAAABgBQAIgDAFAIQAGAIgHAFIgCABIgGAAIgEgDQgBACgDADIABABQADAGgCAEIAAADQADAFgFADQgEAEgDgEQAAACgDACQgHADgFgFQgFgEAEgEQgDAAgCgFQgDgFABgDIAAgBQgFgGAGgEIgBgFIgEADIgGACQACAEgCACIgBACIgFACQgIADgFgDQABAFgEACIABADQAGgCAEAGIABABIABADIAAAEQACgDADgCIABAAIABgBIABgBQAGgEAFAIIABADIADADQAFAKgHAGIAAAAIABABIABAGIAGgBIADABQAGgDAEAGQAEAGgGAFQgCACgDAAIgBABIABAEIgBACIABAAIABAAIABABIABgBIACgBQAAAAAAgBQAAAAAAgBQAAAAAAgBQABAAAAAAIABgDIABgCQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAABIABgBQABAAAAAAQABAAAAAAQABAAAAAAQABAAAAABIADgDQAHgFAFAIQAEAIgGADQgDACgCgBQgEADgDgDIgCACIgBABIAAACIgCACIACgBQAEAAADAAIAEAAIABAAIABAAIACgBIADAAIAAAAQAGgDAFAGQAEAIgHADQgFACgDgBIgDAAIgBABQgEAEgEgEIgBABIABABQAGAKgJADIgBABQABAFgIAGQgEADgEAAQgEAAgDgFgABOAYIAAABIABAAIgBgBgAAdggIABgBIgBgBIAAACgAgShVIgBABQADABADAEQAEAGgDADIACACIACgCIAEgCQgDAAgCgEQgCgEABgCIgGgEIgCABgABRhHIgBgBIgBgBIAAACIACAAIAAAAgAAAhHIAAgBIAAAAIAAABgAANhbIAAAAQAAADgEACIgCABIABACQAFgDADACIADgCIABgBIABgBIAAgBIAAAAQgEABgEgEIAAABgAAdhaIABAAIAAAAIABgCIgCACgAAjhyIAAAAIAAgBIAAABgAAfh9IABAAIgDgEIgCgEIgCAAQADAEgCADIABAAQABAAAAAAQABAAAAAAQABAAABABQAAAAAAAAgAiXAkQgHgKAIgGQAFgEAFACIACgBQAGgFAFAEIAFABIADgDIADgBQACgDAEgCIAEAAIAAgBQgEgFAHgEQAGgFAFAGIACACIABgBQAEgBACABIgCgEQgDgGAGgEQAHgEADAFQADAGgGAFQgDACgCAAQADABACADQAHAIgLAEQgLAFgDgIQgCgDABgCIgBAAIgFABIAEAFQAFAJgJAEQgFACgFgCIgBAAIgDABQAAAFgGADQgHAEgFgEIgEAEQgDACgDAAQgFAAgEgGgAjhAoIgBgBIAAAAIgBgBIAAAAIAAgBIgBgCIAAgBQgCgBgBgDQgCgFADgDIAFgFQAHgFADAHIAAABQAEAAAEAEQAHAIgLAGIgBAAIgEACIgDAAIgDACIgDgCgAiyAiQgHACgDgGQgFgIAJgFQAGgEAGAEQAHgCAGAHQAIAJgLAFIgHABQgFAAgEgDgADIAcQgGgIAIgGIADgBIgBgDQgDgEACgEQgEAAgCgDQgCgCAAgDQgEgHAGgEQAGgFAFAHQAEAGgCAEIAAADQACABACACQADAGgFAFIAAABIADADQAFAIgHAGQgDADgDAAQgEAAgDgFgAANAaQgEgFAFgDQAFgDAEAFQAEAGgFACIgEACQgCAAgDgEgAEDAZQgEgGAHgEQAGgFAEAGQAEAGgGAFQgDACgCAAQgDAAgDgEgAkPAXQgGgIAIgFQAJgGAGAJQAFAIgIAFQgDADgDAAQgEAAgEgGgAjrANQgGACgDgGQgEgHAGgCQAFgCADACIABAAQAIgFAFAIIABAEIACgCQAFgDADAFQAEAGgFACQgFACgDgEIgBAAQgBACgDABIgEABQgEAAgEgEgAioANQgFgGAHgFQAHgEADAFQAEAGgGAFQgDACgCAAQgDAAgCgDgAg3AKIgBABQgIAEgFgIQgDgDABgDQAAgDAEgDIADgCIAEgCIABgBIAFgCIABgBQABgCACgDQAGgEAFAHQADAGgEADIACACQAGAIgJAHQgEAEgDAAQgEAAgDgFgAiIAKQgDgHAGgGQAHgHAFAIQAFAGgJAHQgEADgDAAQgDAAgBgEgAi/AJQgDgGAFgDQAGgDADAFQAEAGgGADIgFACQgDAAgBgEgAEGAEQgDgGAFgEQAGgFAEAHQADAFgGAEQAAABgBAAQAAABgBAAQgBAAAAAAQgBAAAAAAQgDAAgCgDgAkHAAQgEgDAHgFIADgBIgBgCQgDgHAGgDQAGgCADAFQADAGgGAEIAAABQADAEgGADQgDACgDAAQgDAAgCgCgAiWgDIgCgDIgBABQgKAFgHgJQgGgIAKgGIAFgCIgBgBQgFgIAHgFIACgBIgBgDIgBABQgHAEgDgGIgBAAQgDgBgDgFQgHgLAJgFQAGgDAEACQADgCADABQgEgKAIgDQAJgEAFAJIAAABIAFADQAJAHgKAHQgLAHgHgIQgBADgCACIAAABQACACAAADIABgBQAHgEAEAGQAEAGgHAEIgBABIAAAAQAFAHgHAGIgCABIADACIACAFQAFgEAEAGQAEAGgGAFQgDACgCAAQgDAAgCgDgAjPgEQgCgEACgEQgBgEADgDIADgDIAEgCIACgBQAFgEAFAGQACAEgBADQAEAGgJAEIgBAAQAAADgFACIgFABQgEAAgCgEgAB2gJQgBgDABgCIAAgBIABgCQgEgBgDgEIgBgBIgCgCQgEgFAGgFQAEgEADACQAFAAAEAGIAAACQABgFAFgCQgFgGAHgFQAFgDADABIADgDQAEgDADACIACgCIACgBIgBgBQgEgEAEgFQgCgDAFgFIACgBIAAgEQgDgBgBgDQgCgGAFgEQAGgEAFAGIABAEQAEAAADAEIABACIABgBQAIgGAGAHQAFAIgHAGQgIAHgGgIIgBgCIgBABQgDACgDABIgCACQAEAGgGAEIgEABQACAEgEADIgDABQAAADgEACIgFABQAAAEgDACIAAAAQADAIgHAFQgIAFgFgJIgBgBQABAEgEADIACABIAAABIABACIgBABQABAEgDACIgDABQgBAAAAAAQgBAAAAgBQgBAAAAgBQAAAAgBgBgAhIgPQgFgIAIgDQAIgEAFAGQAFAFgIAHQgDACgDAAQgEAAgDgFgAjigOQgBgDADgDQADgDACAEQACAEgEACIgCABQAAAAgBAAQAAAAgBAAQAAAAAAgBQAAAAgBgBgAC2gWQgFgIAJgFIACAAQAAgBAAAAQABgBAAAAQABAAAAgBQABAAAAgBQAHgEAGAGQAFAGgHAFIgCACQgBADgEADQgDACgCAAQgFAAgDgGgAEEgWQgBgDADgCQAAgBABAAQABAAAAAAQABAAAAABQABABAAAAQACAEgEACIgCABQAAAAgBAAQAAAAAAgBQgBAAAAgBQAAAAAAgBgAkKgcQgGgFAIgEQAIgEAEAGQAEAHgGADIgEABQgFAAgDgEgAi6ggIgBgCQgBACgDACQgHAEgCgGQgDgGAFgDQAGgEADAGIABACQAAgGAGgDQAJgEAEAKQAFAJgJAFIgFABQgFAAgDgHgAj4geQgEgGAGgEQAHgDAEAHQAEAHgHADIgEABQgEAAgCgFgABSgmIgBgDIgDADQgEADgCgFQgCgFAEgCQABgBAAAAQABAAABAAQAAAAABAAQAAAAAAAAQAAgDAFgCQAEgCADABQAEgBADADQAAgDADgCQAFgEAEAGQAEAGgGAFQgEAEgCgCQABAGgHADIgFABIgCABQgEAAgCgHgAjqglQgDgFAEgFQgCgBgBgDIgBAAIgCAAIgEgEIAAgBIAAAAQgDgHAGgEIAGgBQADABACAEQAFgCACAGQADAGgFAEIADADQAEAHgHAEQgDACgCAAQgDAAgCgEgACqgpQgCgHAFgDQAGgEAEAGQgDgJAIgDQAIgDAEAHQAEAHgHAGQgHAFgEgGQAAADgFADIgGACQgDAAgCgEgAEAgqQgDgFAEgCQAFgCACAEQADADgFAEIgDABQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAgBAAgBgAkPgxQgCgEAEgDQADgEAEAFQADAFgFADIgEABQgBAAAAAAQgBAAAAgBQAAAAgBgBQAAAAAAgBgAjPg1QgEgIAIgFQAIgEAHAHQAHAHgLAGQgEACgDAAQgFAAgDgFgAD2hBQgFgHAHgFQAHgEAFAGQAEAHgHAFQgDACgCAAQgDAAgDgEgAkVhEQgEgGAHgEQAHgEADAHQAEAGgGAEIgFACQgDAAgDgFgACFhGQgFgFAIgFQAIgFAEAGQAEAGgIAEQgDACgDAAQgDAAgCgDgAAxhHQgDgFAEgDQAEgDACAEQACAEgDAEIgDACQgBAAAAAAQAAgBgBAAQAAAAgBgBQAAAAAAgBgAjmhJQgEgEAEgEQgDgGAFgGIABAAIAAgBQgGgIAKgFIAFgBIABgBQAAAAABAAQAAAAAAAAQABgBAAABQAAAAABAAIAAgBIgDgFIgCgBIgBABQgIAEgDgGQgDgHAGgFQACgCADAAIABgCIADgBIgBgBQgFgIAHgDQAIgEAEAGIAAABQADgBACADQADAEgFADQgDADgCgCIgBABIgCABIACADIABABQAFgBADADQAFgBACAEQADAEgEACIgCAAQAAAFgEAEQgFAFgFgDIABABQADAHgIAGIgDACQACAEgCADQACAIgFADIgEABQgDAAgDgDgAg0hMIgBgCQgFADgEgFIAAgBIgDgCQgFgGAGgEIABgBIABAAIAAAAIADgBQADAAACADIAAgDQAAgBABAAQAAgBAAAAQABgBAAAAQABgBAAAAIAEgBIABgBIAEgCQgDgEAGgFIADgBQAAgFAFgCQAHgEADAHQACAEgBADIAAAAQAEAGgHAEQgEACgDgBIgEABQAEAHgHAGIAAABQACAGgGAEQgCACgDAAQgDAAgDgEgAjHhOQgEgHAGgCIAAAAIgBgCQgHgHALgIQAHgFAEACQADgBACADQADAEgEADIABADIgCAHIgDACIgDACQAEAEgHAFQAAAAgBABQgBAAAAAAQgBAAAAABQgBAAAAAAQgEAAgCgFgAi2hOQgEgFAFgCQAFgCADAFQADAEgFACIgCABQgDAAgCgDgABzhRQgEgGAFgDQAGgDAFAGQAFAFgHAEIgEACQgEAAgCgFgADthRQgEgIAHgFQAGgGAFAIQAEAHgHAGQgDACgCAAQgDAAgDgEgAiQhTQgEgHAGgDIABAAIAAAAIADAAIADAAIACABIADgBIgCgDQgHgHAJgHQAIgGAJAHQAJAHgKAHIgEACIABACQAEAHgIADQgFACgEgBIgDABIgEABQgEAAgDgFgAhrhSQgDgFAEgDQAFgDADAFQADAFgFADIgDABQgCAAgCgDgAhZhUQgEgGAGgEQAHgDADAGQAEAGgGADIgEABQgEAAgCgDgAkHhVQgEgFAHgGQAHgFAFAGQAFAHgHAFQgDACgDAAQgEAAgDgEgACthbQgEgFABgEIAAAAIgBgBIAAABQgIAFgFgJIAAgBQgEgBgCgFIgBgBQAAAFgEACQgHADgGgHIgBgCQgIAEgEgIIgCgDQgBACgDABQgJAEgFgIQgGgJAIgEQAJgEAGAJIABADQABgEAFgCQAJgGAFAIQACADAAADQAFAAACADQAAgCADgCIAEgBIACgBIAAAAQALgGAFAJIAAACIABAEIAAABIABABIAAACQAIgDAEAHIAEAEQAIAKgJAHQgDACgDAAQgFAAgEgGgAB0hiQgFgHAHgDQAGgEAEAGQADAGgFAEIgEACQgDAAgDgEgAhFhnQgCgFAFgDQAFgDACAFQADAFgFADIgEABQgDAAgBgDgAj3hpQgFgGAHgDQAIgEADAGQAEAGgGADIgFABQgDAAgDgDgADnhtQgCgEAEgDQADgCACAEQACAEgEACIgCABQgBAAAAAAQgBAAAAAAQAAgBgBAAQAAAAAAgBgAhvhyQgEgGAGgDQAHgEAEAGQAEAGgHAEIgEABQgEAAgCgEgAiuhyQgFgHAHgHQAHgIAFAKQAEAKgGAEIgFACQgEAAgDgEgADAhxQgDgEAEgFQADgEAEAGQAFAFgFADIgEABQgBAAgBAAQAAAAgBAAQAAgBAAAAQgBgBAAAAgADdh3QgFgHAIgDQAHgEAEAGQADAFgHAGQgCACgDAAQgDAAgCgFgAhPh4QgCgDAAgDIgBAAQgHADgEgGQgEgFAGgEIAEgBQgFgHAHgEQAIgEAEAHIABABIAAABIABAAQAEgCADABQgBgEAEgDQAGgEAGAHQAGAHgHAEQgFADgEgCQABAEgEADQgFAEgFgHIgCgDIgBABIgFABIACAFIAAgBQAGgEAGAHQAGAHgHAEIgFACQgEAAgDgFgAg6h4QgEgHAHgFQAHgFAFAHQAFAHgIAFQgDACgCAAQgEAAgDgEgAgRh2QgEAAgBgFIgBgBQgDgIAHgFQAIgEAEAHQAEAHgFAFIgBABIgBABQgDACgDAAIgBAAgAiXh/QgDgDAEgDQAEgCACADQACADgEACIgDACQAAAAAAgBQgBAAAAAAQAAAAgBAAQAAgBAAAAgADDiJQgEgHAHgEQAFgEADADQABgCADgDQAHgEAFAGQAEAGgHAFQgFAFgEgFQgBADgEADQgDACgCAAQgDAAgCgEgABNiRIgBgBIgBAAQgJAIgFgKQgGgJAKgGQAJgGAFAIIABADQAIgDAGAIQAGAJgJAEIgFABQgFAAgEgGgAjCiQIgCgEQgEAAgCgEQgCgGAGgGQAFgFAGAHIAAABQAEgBADAGQAEAKgGAEIgFACQgEAAgDgEgAAuiTQgEgFAFgDQAGgCAEAEQAEAFgGADIgEACQgDAAgCgEgAgiiTQgCgFAFgDQAFgDACAFQADAFgFADIgEABQgDAAgBgDgAiIiVQgFgHAIgFQAHgFAFAIQAEAIgHAEIgFACQgEAAgDgFgAiniYQgDgDAEgDQAEgCACADQACADgEACIgDACQAAAAAAgBQgBAAAAAAQAAAAgBAAQAAgBAAAAgADLidQgDgEAFgDQAFgEACAFQACAFgEACIgDABQgBAAgBAAQAAAAgBAAQAAgBAAAAQgBAAAAgBgAC1ihQgEgHAHgEQAEgDADACQABgDADgDQAGgGAFAIQAFAHgIAEQgFACgCgBQgBADgEADQgDACgCAAQgDAAgCgEgAh2ihQgDgGAFgBQAEgCADAEQADAEgFADIgDABQgCAAgCgDgACjihQgCgEADgFQAEgEAEAGQAEAFgFADIgEABQgBAAAAAAQgBAAAAAAQgBgBAAAAQAAgBgBAAgABtijQgDgFAGgEQAGgFADAHQADAHgGACIgEACQgDAAgCgEgACFikQgEgGAHgEQAGgFAEAHQAEAIgHACIgEABQgDAAgDgDgAiUinQgFgHAIgFQAHgFAFAIQAEAIgHAEIgFACQgEAAgDgFgABCirQgEgHAGgHQAGgIAIAKQAHAJgJAFQgEADgDAAQgEAAgDgFgABgisQgDgGAGgEQAFgDAEAFQADAGgGADIgFACQgDAAgBgDgAh+itQgDgGAFgBQAEgCADAEQADAEgFADIgDABQgCAAgCgDgAi7itQgFgGAHgDQAHgEAEAGQADAGgGADIgEABQgDAAgDgDgAAyivQgCgDADgDQAEgCACAEQADAEgEACIgDABQAAAAgBAAQAAgBgBAAQAAAAAAgBQgBAAAAgBgAhoiwIgCgEIgCgCQgFgGAGgGQAGgGAEAIIABACIADAEQAEAIgFAEIgEABQgEAAgCgDgAAYiyQgEgGAHgGQAIgGAEAJQAEAJgIADIgFACQgEAAgCgFgACvi1QgEgHAHgEQAIgEAEAHQAEAHgHAEQgCACgDAAQgEAAgDgFgAADizQgCgFAEgDQAFgDADAEQADAFgFADIgEACQAAAAgBgBQgBAAAAAAQgBAAAAgBQAAAAgBgBgAisi4QgFgGAHgFQAIgGAFAHQAFAHgIAEIgGACQgDAAgDgDgAgPi5QgCgDADgDQACgDADAEQADAEgDACIgDABQgBAAAAAAQAAAAgBgBQAAAAAAAAQgBAAAAgBgAgmi8QgEgGAHgEQAGgEAEAHQAEAHgHADIgEABQgDAAgDgEgAg8i7QgDgFAGgEQAFgFADAHQADAGgGACIgEACQgCAAgCgDgAhZi9QgEgFAHgFQAEgDADABIACgBQAHgFAEAHQAEAHgIAFQgFADgDgDIgFACQgDAAgDgDgACdjDQgFgFAHgGQAHgFAFAHQAFAGgHAEQgEACgCAAQgEAAgCgDgAibjHQgEgGAHgEQAHgEADAHQAEAGgGAEIgFACQgDAAgDgFgACGjSQgGgHAKgFQAJgFAFAIQAFAIgIAEIgFABQgFAAgFgEgAiGjXQgCgEAEgDQADgEAEAFQADAFgFADIgEABQgBAAAAAAQgBAAAAgBQAAAAgBgBQAAAAAAgBgAB5jfQgCgGAFgFQAGgGAFAIQAFAHgIAEIgGACQgDAAgCgEgAh3jlQgFgGAIgEQAIgEAEAHQAEAGgHAEIgEABQgEAAgEgEgABmjsQgEgHAHgEQAHgDADAGQAEAHgGAEIgFABQgDAAgDgEgAhhjuQgEgGAHgFQAHgGAEAHQAFAHgHAEQgDACgDAAQgDAAgDgDgAgwj3QgDgHAGgFQAEgEAEADQgBgEAGgDQAIgEAFAGQAEAHgHAEQgGADgFgEQADAHgHADIgGACQgDAAgCgEgABPj2QgDgEAFgEQAGgFADAGQAEAFgGADIgEABQgDAAgCgCgAhLj6QgEgGAGgDQAGgDADAFQAEAGgGADIgEACQgDAAgCgEgAAhj6QgDgHAGgFQAGgGAFAIQAFAIgIAEIgGACQgDAAgCgEgAA1j+QgFgFAHgEQAHgEADAGQAEAGgGADIgEABQgDAAgDgDgAAMkBQgFgHAIgEQAHgEAEAHQAFAHgHAEQgDACgCAAQgEAAgDgFgAgHkEQgDgDAFgEQAEgEADAFQADAEgFADIgDACQgCAAgCgDg");
        this.shape_1.setTransform(-3.6227, 6.3585);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape
            }]
        }).to({
            state: [{
                t: this.shape_1
            }]
        }, 1).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-32.4, -25.5, 63.099999999999994, 62.3);


    (lib.met_tail = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_2
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FFFFFF").s().p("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BAAQAAgBgBAAgAuxCKQgDgHAFgDQADgCAEACQABgDAFgCQAJgGADAIQADAIgHAFQgFAEgFgEIgCACQgDADgCAAQgEAAgCgFgAlECGQgEgGAHgFQAIgFACAHQADAGgGAEIgEACQgDAAgDgDgAkxB7QgEgJAFgDQAGgDAHAGQAHAFgJAHQgDADgDAAQgEAAgCgGgAuRB7QgEgIAGgEQAHgDADAGQAEAGgGAFQAAABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQgDAAgDgEgAt4BzQgGgIAJgGQAIgGAFAIIABACQAAgDACgBQAFgDAGAFQAFAFgHAFQgHAFgDgHIAAgCQgBAEgEAEQgDADgDAAQgDAAgEgFgAkeB0QgEgGAGgEQAGgFAEAGQADAFgFAFQgBABAAAAQgBABAAAAQgBAAgBABQAAAAgBAAQgCAAgDgEgAkHBqQgCgEADgDQAEgCACAEQACAEgDADIgCABQgBAAAAAAQgBAAAAgBQgBAAAAAAQAAgBgBgBgAtKBmQgDgFAGgEQAGgEACAGQACAFgFADIgDACQgDAAgCgDgAjzBhQgFgGAIgFQAIgFADAHQACAHgGAEIgEACQgDAAgDgEgAs4BeQgEgHAGgDQAGgEAEAGQADAGgGAFQAAAAgBABQAAAAgBAAQAAABgBAAQAAAAgBAAQgCAAgDgFgAjcBcQgDgHAEgCQAEgCAFAEQAFAEgGAFIgEABQgDAAgCgDgAsiBVQgFgGAHgFQAHgFADAGQAEAGgGAFQgCADgDAAQgCAAgDgEgAsJBPQgDgIAEgCQAEgDAGAFQAGAFgHAFQgDACgCAAQgDAAgCgEgAjHBPQgDgEAEgDQAEgDADAEQACADgEADIgCACQgBAAAAAAQgBAAAAgBQAAAAgBAAQAAgBgBAAgAi3BIQgEgHAGgEQAHgEADAHQAEAGgGAFQAAAAgBABQAAAAgBAAQAAABgBAAQAAAAgBAAQgDAAgDgFgAr9BEQgEgGAHgFQAIgFACAHQADAGgGAEIgEACQgDAAgDgDgAidBAQgDgDAFgDQAEgDACAEQABAEgDACIgDABQAAAAgBAAQAAAAgBAAQAAAAAAgBQgBAAAAgBgArjA7QgFgJAIgEQAHgEAEAHQAEAHgHAGQgCACgCAAQgEAAgDgFgArQA6QgHgJAKgHQALgHAFAJQAFAIgIAIQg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BgBAAQAAAAgBAAQAAAAgBAAQgCAAgCgDgAJVkCQgFgHAHgFQAIgGAEAHQADAGgGAGQgCACgDAAQgDAAgDgDgAIqkCQgEgGAHgEQAGgEADAGQACAGgFADIgEACQgDAAgCgDgAJCkFQgDgGAFgCQAEgDADAFQACAEgEAEIgDABQgCAAgCgDgAKWkMIgBgDIgEAFQgIAGgGgIQgGgIALgHQAKgGADAJIABADIADgCQAHgEADAGQADAHgFAFQgBABAAAAQgBABAAAAQgBAAgBAAQAAAAgBAAQgDAAgDgFgAJqkKQgCgFADgCQADgCAEADQAFAEgFADIgEACQgBAAAAAAQgBAAAAgBQgBAAAAgBQAAAAgBgBgANwkLQgDgHAFgCQAEgDAFAFQAGAEgHAFQgDACgCAAQgDAAgCgEgANXkMQgFgGAIgEQAHgFADAGQACAHgFAEIgFACQgDAAgCgEgAOKkPQgDgEAFgDQAEgDACAEQADAEgEADIgDACQAAAAgBAAQAAgBgBAAQAAAAgBgBQAAAAgBgBgALIkTQgDgIAFgDQAEgCAGAFQAGAFgHAFQgDACgCAAQgEAAgCgEgAObkYQgEgIAGgEQAHgDADAGQAEAGgGAFQAAABgBAAQAAABgBAAQAAAAgBAAQAAAAgBAAQgDAAgDgEgALvkZQgFgIAHgEQAHgEAEAHQADAHgGAFQgCACgCAAQgEAAgCgFgAKxkXQgEgFAFgDQAFgEADAEQACAFgEAEQAAAAgBABQAAAAAAAAQgBAAAAABQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBAAAAgBQgBAAAAgBgAMFkbQgGgIAJgGQAIgGAFAIQAEAHgHAHQgDADgDAAQgDAAgEgFgAOukdQgFgGAGgFIgCgDQgGgKAJgGQAJgFAFAJQADAHgDAFIABADQAEAIgIAGQgDACgDAAQgEAAgDgFgALekbQgDgEAGgDQAFgEACAFQACAFgEADIgDABQgDAAgCgDgANMkgQgGgKAJgGQAJgFAFAJQAEAJgHAHQgDADgDAAQgFAAgDgHgAMikhQgCgFADgCQAEgCAEADQAFAEgGAEIgEACQgCAAgCgEgAPLkiQgDgIAFgDQAEgCAGAFQAGAFgHAFQgDACgCAAQgEAAgCgEgAPekjQgGgHAIgFQgDAAgCgEQgDgHAEgCQAEgCAFAEQAFAEgFAEQAEgBADAEQAEAHgGAGQgDADgDAAQgDAAgDgEgANlkkQgGgHAJgGQAIgGAFAHQAEAHgHAGQgDAEgDAAQgDAAgEgFgAPvkrQgGgKAJgFIAAAAQABgCADgCQAHgEACAGQACAEgCACQAEAJgHAGQgDACgCAAQgEAAgEgGgAM2kqQgDgEAFgCQAEgDACAEQABADgDADIgDABQAAAAgBAAQAAAAgBgBQAAAAAAAAQgBgBAAAAgAOUktQgEgFAHgEQAGgEACAGQADAFgFAEIgEACQgDAAgCgEgAPFkuQgDgEAFgDQAEgDACAEQADAEgEADIgDACQAAAAgBAAQAAgBgBAAQAAAAgBgBQAAAAgBgBgAQikwQgFgHAHgFIABAAQAAgBgBgBQAAgBABAAQAAgBAAAAQAAgBABAAQADgCADADQABABAAAAQABABAAAAQAAABAAAAQAAAAAAABIABABQAEAGgGAGQgDADgCAAQgDAAgDgEgAN/kwQgCgEADgCQACgBAEACQADADgEADIgDACQgBAAAAgBQAAAAgBAAQAAAAgBgBQAAAAAAgBgAQJkwQgDgBgCgEQgEgHAGgEQAGgEAEAHIABACIAAABQACAFgFAEIgDABIgCAAg");
        this.shape.setTransform(6.2667, -6.188);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFFFF").s().p("AtuF+QgHgJAKgHQAKgGAGAKQAFALgIAFQgEACgCAAQgFAAgFgGgAtHF5QgGgLAJgFQAIgGAJAIQAIAJgLAIQgFADgDAAQgGAAgDgGgAsSF3QgGgJAJgGQAJgFAEAJQAFAJgHAFQgDACgCAAQgFAAgEgFgAstF0QgDgGAHgEQAIgEAEAHQAFAGgJADIgGABQgFAAgBgDgAtYF1QgCgEADgCQADgCADADQADADgEADIgDABQAAAAgBgBQAAAAAAAAQgBAAAAgBQgBAAAAAAgAuWFyQgEgHAGgFQAGgEAFAGQAGAGgHAGQgEACgCAAQgEAAgCgEgAuBF0QgBgDAEgCQAEgDACAEQADAEgFABIgDABQgBAAgBgBQAAAAgBAAQAAAAAAgBQgBAAAAAAgAsAFuQgFgJAHgEQAGgEAIAHQAHAIgJAGQgDACgDAAQgFAAgDgGgAupFsQgFgHAGgEQAGgDAGAGQAHAGgIAFQgDACgDAAQgEAAgCgFgAroFnQgEgIAGgEQAHgFAGAHQAGAHgIAFQgDACgDAAQgEAAgDgEgAvAFnQgEgFAGgEQAGgEADAGQADAGgFAEIgDABQgDAAgDgEgAvYFhQgCgFAHgEQAHgEAEAGQAEAHgIADIgGABQgEAAgCgEgArTFdQgCgFAGgEQAHgEAEAGQAEAHgIACIgFABQgEAAgCgDgAq9FbQgGgHAIgFQAIgFAEAIQADAIgGAEIgEACQgEAAgDgFgAvqFVQgGgKAJgGQAIgGAIAJQAIAIgKAIQgFADgDAAQgFAAgEgGgAqpFSQgFgHAGgEQAFgDAGAGQAHAGgIAFQgDACgCAAQgEAAgCgFgAqRFOQgCgFADgCQAEgDAEAEQADAEgEADIgEABQgBAAAAAAQgBAAAAgBQgBAAAAAAQAAgBgBAAgAv9FGQgEgIAGgDQAFgDAGAGQAGAFgHAFQgEACgCAAQgEAAgCgEgAqBFBQgCgFAGgDQAGgDADAFQAEAFgHADIgFAAQgEAAgBgCgAwLE6QgFgFAHgEQAGgEADAGQADAHgFADIgDABQgDAAgDgEgApuE5QgGgHAIgEQAHgFAEAHQADAIgFAEIgEABQgEAAgDgEgApWExQgFgIAGgDQAGgEAGAGQAHAGgIAGQgDABgDAAQgEAAgCgEgAwcEvQgDgGAHgEQAGgDAFAGQAEAGgIADIgGABQgEAAgBgDgApAEiQgEgHAGgEQAGgEAFAGQAFAGgHAFQgDACgCAAQgEAAgCgEgAovEeQgCgGAGgEQAHgDAEAGQAEAGgIADIgFABQgEAAgCgDgAwUEdQgDgGAFgCQAEgDAEAEQAEAEgFAEIgFABQAAAAgBAAQgBAAAAAAQgBgBAAAAQAAgBgBAAgAobEUQgGgHAIgFQAIgFAEAIQAEAIgGAFIgFABQgEAAgDgFgAwEENQgEgHAFgDQAFgDAFAGQAFAFgGAEQgDABgCAAQgDAAgCgDgAoFEEQgEgFAEgDQAFgDAFAFQAEAFgFADIgFACQgDAAgBgEgAvuD8QgGgHAIgFQAHgFAEAIQADAIgFAEIgEABQgEAAgDgEgAn0D6QgFgJAHgEQAHgFAHAHQAHAHgJAGQgEADgDAAQgEAAgDgFgAnjDwQgCgFAGgEQAGgDAEAGQAEAFgIADIgFABQgDAAgCgDgAvfDuQgDgEAGgDQAFgEAEAGQADAFgHACIgEABQgDAAgBgDgAvQDpQgGgKAJgGQAIgGAIAJQAIAIgKAIQgFADgDAAQgFAAgEgGgAnJDpQgGgIAIgFQAIgGAFAJQAEAJgHAEQgCABgDAAQgEAAgDgEgAm5DgQgEgIAGgDQAFgDAGAGQAGAFgHAFQgEACgCAAQgEAAgCgEgAu9DVQgDgGAEgCQAEgDAFAFQAEAEgFAEIgEABQgDAAgCgDgAmkDRQgDgGAFgDQAEgDAFAEQAFAFgGAFIgFABQgDAAgCgDgAuoDOQgFgGAHgFQAHgEAEAHQADAHgFAEIgEABQgEAAgDgEgAuZDFQgCgGAHgEQAHgEAFAHQAEAGgJADIgGABQgEAAgCgDgAmUDEQgDgHAIgFQAIgEAFAIQAGAHgLAEIgGABQgFAAgCgEgAt9C6QgEgIAGgEQAGgEAGAGQAGAHgIAFQgDACgDAAQgDAAgDgEgAl6C6QgDgEAEgCQAFgDACAEQACAFgDACIgDABQAAAAgBAAQAAgBgBAAQAAAAgBgBQAAAAgBgBgAlnC2QgCgFADgCQADgCAEAEQAEADgFADIgDABQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBgBAAAAgAtmCvQgFgIAGgDQAFgDAGAFQAHAGgIAFQgDACgCAAQgEAAgCgEgAtSCsQgFgHAHgEQAGgEAEAHQADAHgFADIgEABQgEAAgCgDgAlUCmQgEgHAFgDQAGgEAFAFQAFAGgHAFQgDABgCAAQgDAAgCgDgAlDCfQgCgEAFgCQAFgDADAEQADAFgGACIgDABQgEAAgBgDgAtCCcQgDgGAHgEQAIgEAEAHQAFAGgJADIgGABQgFAAgBgDgAstCaQgEgIAGgFQAHgEAGAGQAGAHgIAGQgDACgDAAQgEAAgDgEgAkuCXQgHgJAKgGQAJgGAFAKQAEAKgHAEQgDACgDAAQgEAAgEgFgAsUCMQgEgHAFgEQAGgDAGAGQAGAGgHAFQgDACgDAAQgEAAgCgFgAkZCKQgFgIAGgDQAFgDAGAFQAHAGgIAFQgDACgCAAQgEAAgCgEgAkFCEQgDgGAFgDQAFgEAFAFQAFAFgHAFQgCABgDAAQgDAAgCgDgAsAB/QgFgGAHgEQAHgFADAHQADAHgFAEIgEABQgDAAgDgEgArvB4QgDgHAIgEQAIgFAFAIQAFAHgKADIgGABQgFAAgCgDgAj0B2QgEgHAJgFQAJgFAGAJQAFAIgLAEIgGABQgGAAgCgFgArUBzQgFgIAHgFQAHgFAGAHQAHAHgJAGQgDACgDAAQgEAAgDgEgAjdBsQgEgGAGgDQAGgEADAGQACAGgEADIgEABQgCAAgDgDgAjLBjQgFgJAHgEQAGgEAIAHQAHAIgJAGQgDACgDAAQgFAAgDgGgArDBkQgEgIAGgDQAFgDAGAGQAGAFgHAFQgEACgCAAQgEAAgCgEgAqxBcQgHgJAKgGQAKgGAEAKIAFgEQAKgGAGAJQAGAJgMAEQgKADgEgEIgDAEQgDABgDAAQgFAAgEgFgAiyBYQgEgFAFgEQAFgDAEAFQAFAFgGAEIgEACQgDAAgCgEgAijBSQgDgGAIgEQAHgFAFAHQAFAHgKAEIgFABQgFAAgCgEgAqJBRQgEgIAGgEQAHgFAGAHQAGAHgIAFQgDACgDAAQgEAAgDgEgApsBEQgFgJAHgFQAHgEAHAIIACACQgCgFAGgEQAHgEADAHQAEAHgGAEQgFAEgFgHIgBAAQADAFgHAEQgEACgDAAQgFAAgDgFgAiNA/QgEgFAGgEQAGgEADAGQADAGgFAEIgDABQgDAAgDgEgAh6A1QgEgIAFgDQAFgDAGAGQAGAFgHAFQgDACgDAAQgDAAgCgEgApHAyQgCgEAGgDQAFgDADAFQADAFgGACIgEAAQgEAAgBgCgAhiAvQgEgIAGgEQAGgEAGAGQAGAHgIAFQgDACgDAAQgDAAgDgEgAouAvQgEgIAGgEQAGgEAGAGQAGAHgIAFQgDACgDAAQgDAAgDgEgAhTAjQgCgGAGgEQAHgDAEAGQAEAGgIADIgFABQgEAAgCgDgAoaAgQgEgHAFgDQAFgEAGAGQAGAGgHAEQgDACgDAAQgDAAgCgEgAg9AdQgGgHAIgFQAIgFAEAIQADAIgGAEIgEACQgEAAgDgFgAoEAbQgFgGAHgEQAGgEADAHQADAGgFAEIgDABQgDAAgDgEgAn0ASQgCgFAGgDQAGgDADAFQAEAFgHADIgFAAQgEAAgBgCgAgmARQgCgEADgCQADgCADAEQAEADgEADIgEABQAAAAgBgBQAAAAgBAAQAAAAgBgBQAAAAAAgBgAnYAJQgFgIAHgEQAGgEAGAFQAAAAAAgBQAAAAAAgBQAAAAABgBQAAAAABAAQADgCAEAEQAEADgFADQgDABgCgBQABAEgFAEQgEACgDAAQgEAAgCgEgAgTAGQgDgGAFgCQAEgDAFAEQAFAEgGAFIgFABQgDAAgCgDgAgBgDQgDgFAFgDQAHgEAEAGQAEAGgIADIgFAAQgDAAgBgDgAm3gFQgFgHAIgFQAHgFAEAIQAEAIgGAEIgFACQgDAAgEgFgAAVgRQgDgEAEgEQAFgDADAFQACAGgDACIgDABQgDAAgCgDgAmbgRQgBgEAEgCQAEgDADAEQADAEgGACIgDABQgBAAAAgBQgBAAAAAAQgBAAAAgBQgBAAAAAAgAArgXQgEgHAGgDQAFgEAGAGQAGAGgHAEQgEACgCAAQgEAAgCgEgAmLgYQgEgHAGgEQAGgFAGAHQAGAGgIAFQgDACgDAAQgDAAgDgEgAA7gdQgDgFAEgDQAEgCADAEQAEAEgFADIgEABQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAgBAAAAgAlygfQgDgHAEgCQAFgDAFAFQAFAFgGAEIgFABQgDAAgCgDgAldgiQgHgJAJgGQAKgGAFAKQAFAKgIAFQgDACgCAAQgFAAgEgGgABNgrQgDgGAHgEQAHgEAFAHQAEAGgJADIgFABQgFAAgBgDgAlKgsQgCgGAHgEQAHgEAFAHQAEAGgJADIgGABQgEAAgCgDgABkgvQgGgJAJgGQAJgFAEAJQAFAJgHAFQgDACgCAAQgFAAgEgFgAkxg0QgFgHAGgEQAGgEAGAGQAFAGgHAFQgDACgDAAQgDAAgCgEgAB5g9QgEgGAFgDQAFgEAFAGQAGAFgHAFQgCABgDAAQgDAAgCgEgAkZhAQgDgGAEgDQAFgDAGAFIAAABQAAgEAEgCQAHgFAEAIQADAHgFAEQgGADgFgGIAAgBQgBACgCACQgDACgCAAQgEAAgCgEgACMhEQgFgIAHgFQAGgEAHAGQAGAHgIAGQgEACgDAAQgEAAgCgEgAjfhLQgGgLAJgGQAJgGAJAJQAIAJgLAIQgFADgEAAQgFAAgEgGgAjwhIQgCgFAGgDQAGgDADAFQAEAFgHADIgFAAQgEAAgBgCgACehLQgCgEAFgDQAFgDADAFQADAFgGACIgEAAQgDAAgBgCgAC3hWQgFgHAHgFQAIgFADAIQAEAIgGAEIgEABQgEAAgDgEgAjEhZQgDgGAEgCQAEgCAEAEQAEAEgFADIgEABQgCAAgCgCgAiyheQgDgEAEgCQAFgDACAEQACAFgDACIgDABQAAAAgBAAQAAgBgBAAQAAAAgBgBQAAAAgBgBgADKhgQgEgIAGgDQAFgDAGAGQAGAFgHAFQgEACgCAAQgEAAgCgEgADdhkQgEgHAFgDQAGgDAEAFQAFAFgGAEQgDACgCAAQgDAAgCgDgAiehoQgBgEAEgCQAEgDADAEQADAEgGACIgDABQgBAAAAgBQgBAAAAAAQgBAAAAgBQgBAAAAAAgAiHhwQgGgJAIgFQAIgGAIAIIABACIACgCQAEgCAEAEQAEAEgFADQgEADgDgEQgBAEgFADQgEADgDAAQgFAAgDgGgADyhwQgCgFAGgEQAHgEAEAGQAEAHgIACIgFABQgEAAgCgDgAEFh5QgFgFAHgEQAGgEADAGQADAHgFADIgDABQgDAAgDgEgAEih+QgFgIAGgDQAGgEAGAGQAHAGgIAGQgDABgDAAQgEAAgCgEgAheh9QgEgFAFgDQAGgEACAGQADAFgEADIgDABQgDAAgCgDgAhIiBQgEgHAJgFQAGgEAEADIAEgEQAIgGAIAIQAIAJgKAHQgJAGgFgGIgFACIgGABQgGAAgCgEgAEziJQgFgIAHgFQAGgFAHAHQAGAHgIAGQgEACgDAAQgEAAgCgEgAggiRQgGgLAIgEQAHgFAJAIQAIAIgKAHQgEADgDAAQgGAAgDgGgAgFiUQgGgHAIgFQAGgFAEAIQADAIgFAEIgEABQgDAAgDgEgAFKiTQgCgEAEgDQAFgCADAEQADAEgGACIgEABQgBAAAAAAQgBgBAAAAQAAAAgBAAQAAgBAAAAgAFbiaQgGgHAIgFQAHgFAEAIQADAIgFAEIgEABQgEAAgDgEgAANicQgCgFAGgEQAHgEAEAGQAEAHgIACIgFABQgEAAgCgDgAF0iiQgDgEADgCQAEgCADADQAEAEgEADIgEABQAAAAgBAAQAAgBgBAAQAAAAgBgBQAAAAAAgBgAApikQgDgGAEgCQAEgDAEAEQAEAEgFAEIgEABQgBAAAAAAQgBAAgBAAQAAgBgBAAQAAgBAAAAgABPipQgIgKALgGQAKgHAFALQAFAKgIAGQgDACgDAAQgFAAgEgGgAA2iqQgEgGAFgDQAFgEAGAGQAFAFgGAFQgDABgCAAQgDAAgDgEgAGIiqQgEgIAGgEQAGgEAGAGQAGAHgIAFQgDACgDAAQgDAAgDgEgAGaizQgCgFAHgEQAHgEAEAGQAEAHgIADIgGABQgEAAgCgEgAB6i4QgGgLAJgFQAIgGAJAIQAIAJgLAIQgFADgDAAQgGAAgDgGgABli1QgCgGAGgEQAHgDAEAGQAEAGgIADIgFABQgEAAgCgDgAGzi8QgFgFAHgEQAGgEADAGQADAHgFADIgDABQgDAAgDgEgACTi8QgEgHAFgDQAFgDAFAGQAFAFgGAEQgDABgCAAQgDAAgCgDgAHZjCIgCgEQgBACgCACQgIAFgEgHQgEgHAGgDQAFgEAGAGIACACQAAgDAEgCQAHgFAHAHQAGAHgIAGQgEADgDAAQgEAAgDgFgACmjIQgGgIAIgFQAJgGAEAJQAFAJgHAFQgBAAgBAAQAAABgBAAQAAAAgBAAQgBAAAAAAQgEAAgEgFgADAjIQgCgFAGgEQAGgDAEAGQADAFgHADIgFABQgEAAgBgDgAHxjPQgCgFAGgEQAHgEAEAGQAEAHgIACIgFABQgEAAgCgDgADUjTQgDgFAFgDQAEgDAEAEQAEAFgFADIgFACQAAAAgBAAQgBgBAAAAQgBAAAAgBQAAAAgBgBgADsjXQgEgIAGgDQAFgDAGAGQAGAFgHAFQgEACgCAAQgEAAgCgEgAIGjXQgEgFAGgDQAFgDADAFQACAGgEADIgDAAQgCAAgDgDgAEBjhQgGgHAIgEQAHgFAEAHQADAIgFAEIgEABQgEAAgDgEgAIajhQgEgHAGgDQAFgEAGAGQAGAGgHAEQgEACgCAAQgEAAgCgEgAIujkQgEgHAGgEQAGgFAGAHQAGAGgIAFQgDACgDAAQgDAAgDgEgAEVjkQgCgFAGgEQAGgDAEAGQADAFgHADIgFABQgEAAgBgDgAEsjqQgFgJAHgEQAHgFAHAHQAGAHgIAGQgEADgDAAQgEAAgDgFgAFCjrQgEgHAFgDQAFgDAGAFQAFAGgGAEQgDACgCAAQgDAAgDgEgAJLjqQgCgEAFgCQAFgDADAEQADAFgGACIgEABQgDAAgBgDgAJajyQgFgGAHgEQAHgFADAHQADAHgFAEIgEABQgDAAgDgEgAFTj0QgHgJAJgGQAJgFAFAJQAEAJgHAFQgCACgDAAQgEAAgEgFgAJtj2QgEgHAFgDQAFgDAFAFQAGAGgHAEQgCACgDAAQgDAAgCgEgAGIj8QgDgFAEgDQAEgCAEAEQAEAEgFADIgEABQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBgBAAAAgAGZkAQgFgIAHgEQAGgEAHAHQAIAHgJAFQgDACgDAAQgFAAgDgFgAFxj9QgCgDAEgCQAEgCADADQACAEgFACIgDAAQAAAAgBAAQgBAAAAAAQAAgBgBAAQAAAAAAgBgAKKkAQgEgGAFgDQAGgEAEAFQAFAFgGAFQgDABgCAAQgDAAgCgDgAGwkGQgFgHAIgFQAHgFAEAIQAEAIgGAEIgFABQgDAAgEgEgAHZkIIgEACQgIADgDgFQgCgFAGgEQAEgCADABQAAgGAFgDQAJgGAIAJQAJAJgLAHQgFADgEAAQgEAAgDgDgAKykLQgHgIAJgGQAJgGAFAKQAEAJgHAFQgCABgDAAQgEAAgEgFgAKdkJQgDgFAGgDQAFgDAEAFQADAFgHADIgEAAQgDAAgBgCgALHkWQgDgGAEgDQAFgDAFAFQAFAFgGAEIgFACQgDAAgCgEgAHxkYQgGgKAHgEQAHgFAIAIQAIAIgJAGQgEACgDAAQgFAAgDgFgAIJkaQgFgGAHgEQAGgEADAHQADAGgFAEIgDABQgDAAgDgEgALakbQgFgIAHgFQAHgFAGAHQAHAHgJAGQgDACgDAAQgEAAgDgEgAIfkgQgCgGAGgEQAHgDAEAGQAEAGgIADIgFABQgEAAgCgDgAI1kkQgEgHAGgFQAGgEAFAGQAGAGgHAGQgEACgCAAQgEAAgCgEgALvknQgCgGAGgEQAHgDAEAGQAEAGgIADIgFABQgEAAgCgDgAJHkpQgEgIAGgDQAFgDAGAGQAGAFgHAFQgEACgCAAQgEAAgCgEgAMFkuQgFgHAHgEQAIgFADAHQAEAIgGAEIgEABQgEAAgDgEgAJkkwQgGgHAIgEQAHgFAEAHQADAIgFAEIgEABQgEAAgDgEgAMYkyQgEgHAGgEQAFgDAHAGQAGAGgIAFQgDACgCAAQgEAAgDgFgAM1k1QgFgIAHgFQAFgEAGAFQgCgGAIgEQAJgFAGAIQAFAIgLAEQgHACgEgCQABAFgFAEQgEACgDAAQgEAAgCgEgAJ5k0QgCgEAGgDQAFgDADAFQADAFgGACIgEABQgEAAgBgDgAKMk2QgEgHAGgEQAGgEAFAGQAGAGgHAFQgEACgCAAQgEAAgCgEgAKfk6QgFgIAGgEQAGgDAHAGQAHAGgIAGQgEACgCAAQgEAAgDgFgAK5k8QgGgIAIgFQAIgFAFAIQAEAJgHAEQgCACgDAAQgEAAgDgFgANalCQgGgIAJgGQAJgGAEAKQAFAJgHAFQgDABgCAAQgFAAgEgFgANylIQgFgKAHgFQAHgEAJAIQAIAIgKAGQgEADgDAAQgFAAgEgGgALMlEQgBgEAEgCQAEgDADAEQADAEgGACIgDABQgBAAAAgBQgBAAAAAAQgBAAAAgBQgBAAAAAAgALhlJQgEgHAGgEQAGgEAFAGQAFAGgHAFQgDACgCAAQgEAAgCgEgAL7lJQgDgHAEgDQAFgDAGAGQAFAFgGAEQgDABgCAAQgEAAgCgDgAMRlOQgFgFAGgEQAGgEADAGQADAGgEAEIgEABQgDAAgCgEgAM7lUQgGgLAJgGQAJgGAJAJQAIAJgLAIQgFADgEAAQgFAAgEgGgAMilRQgCgGAGgEQAHgDAEAGQAEAGgIADIgFABQgEAAgCgDgAOQlTQgEgGAFgDQAFgDAEAEQAFAFgGAFIgEABQgDAAgCgDgAOglXQgDgGAHgEQAGgDAFAGQAEAGgIADIgGABQgEAAgBgDgANWlZQgFgIAGgDQAFgDAGAFQAHAGgIAFQgDACgCAAQgEAAgCgEgAO1laQgFgHAHgFQAIgFADAIQAEAIgGAEIgEABQgEAAgDgEgANrlgQgGgIAJgGQAJgGAFAJQAFAKgIAFQgDABgCAAQgFAAgEgFgAPOlkIgBgBQgDAAgDgEQgGgHAIgFQAHgFAEAIIAAABQADAAAEAEIAAgEQAAgBgBAAQAAAAAAAAQgBgBAAAAQAAAAAAgBQgDgEAGgEQAGgDAEAFQABADgBACIAEADQAFAGgHAFQgGAEgEgEQAAADgEADQgDACgDAAQgEAAgCgFgAOElkQgCgDAEgDQAFgDADAFQADAEgGACIgEAAQgBAAAAAAQgBAAAAAAQAAgBgBAAQAAAAAAgBgAOZlmQgEgHAFgEQAGgEAFAGQAGAGgHAFQgDACgDAAQgDAAgCgEgAOvluQgEgHAFgEQAGgDAGAGQAGAGgHAFQgDACgDAAQgEAAgCgFgAP0lxQgCgFAEgDQAAgEAEgCQAGgFAGAHQAFAFgEAEQgBAEgGACIgFABQgFAAgCgEgAQTlwQgEAAgDgFQgFgIAGgEQADgCADABQAGgDAEAHQAEAJgHAEQgCACgDAAIgCgBg");
        this.shape_1.setTransform(-7.9085, -12.8551);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#FFFFFF").s().p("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gBgBgBgAA/inQgGgJAHgDQAIgCADAGQADAGgEAFQAAABgBAAQAAABgBAAQAAAAgBAAQAAABgBAAQgDAAgEgGgAGzinQgHgJAIgDQAIgDADAGQAEAHgFAFQAAABAAAAQgBABAAAAQgBAAAAAAQgBABAAAAQgEAAgEgGgABTivQgFgGAHgDQAIgEADAHQADAHgGADIgDABQgEAAgDgFgAHKiwQgCgFAGgDQAFgDADAGQACAGgGADIgDABQgDAAgCgFgAByiyQgDgEAEgDQAEgEAEAFQADAFgFACIgDACQAAAAgBgBQgBAAAAAAQgBAAAAgBQgBAAAAgBgAH2i4QgGgIAKgFQAKgFAEAJQADAJgHAEIgEABQgFAAgFgFgAHii3QgFgGAHgGQAGgFAFAIQAGAHgHAEIgGACQgDAAgDgEgACDi4QgCgHAGgEQAHgDADAIQADAHgHADIgEABQgEAAgCgFgACXi7QgHgJAIgDQAGgCADAEQABgFAHgDQALgGAFALQAEAKgIAFQgJAEgIgJIAAgBQAAAEgDADQAAABAAAAQgBABAAAAQgBAAAAAAQgBABAAAAQgDAAgEgGgAITi+QgEgFAEgBQAEgCACAEQACADgCADIgCABQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBgBAAgBgADDjFQgEgGAGgGQAHgFAFAIQAFAHgHAEIgFACQgEAAgDgEgAIljGQgCgFAFgDQAFgCACAFQACAGgFACIgCABQgDAAgCgEgAI5jJQgFgGAHgGQAHgFAGAIQAFAIgHAEIgFABQgEAAgEgEgADXjLQgDgIAIgEQAHgEAEAJQADAJgIADIgEABQgEAAgDgGgADvjOQgGgJAHgDQAIgCADAGQADAGgEAFQAAABgBAAQAAABgBAAQAAAAgBAAQAAABgBAAQgDAAgEgGgAJKjQQgHgJALgFQAMgGAEALQAEAKgIAEIgFACQgGAAgFgHgAEEjRQgFgGAIgEQAHgDADAHQADAHgGACIgDABQgDAAgEgEgAExjWQgDgIAHgDQAHgEADAIQAEAJgIADIgEABQgEAAgCgGgAJhjWQgHgJAIgDQAHgCAEAGQADAGgFAFQAAABAAAAQgBABAAAAQgBAAAAAAQgBABAAAAQgDAAgEgGgAEbjXQgEgGAGgEQAGgFAEAHQAFAHgHADIgEACQgDAAgDgEgAJ5jeQgCgHAGgDQAHgDADAHQADAIgHACIgEABQgEAAgCgFgAFDjeQgGgIAHgDQAHgDADAGQADAGgEAFQAAAAgBABQAAAAgBAAQAAABgBAAQAAAAAAAAQgDAAgEgFgAFbjkQgGgIAKgFQAIgDAEAEIAEgFQAIgGAHAKQAGAJgJAFQgIAFgFgGQgBACgEACIgEABQgFAAgFgFgAKKjnQgFgHAHgGQAIgGAGAJQAGAIgIAFQgDACgDAAQgEAAgEgFgAGgjpQgHgJAIgDQAHgDAEAGQADAGgFAGQAAABAAAAQgBAAAAABQgBAAAAAAQgBAAAAAAQgDAAgEgFgAKkjpQgFgHAIgEQAJgEADAIQADAHgGADIgEABQgEAAgEgEgAGKjrQgDgIAHgEQAIgEADAJQAEAJgIADIgEABQgFAAgCgGgAG1juQgHgJALgFQALgFAEAJQgBgGAHgGQAJgHAHALQAIAKgKAGQgLAGgGgJIgBgCQADAJgIADIgFACQgGAAgFgHgAK7jvQgGgJAHgDQAIgCADAGQADAGgEAFQAAABgBAAQAAABgBAAQAAAAgBAAQAAABgBAAQgDAAgEgGgALOj0QgDgIAHgDQAHgEADAIQAEAJgIADIgEABQgEAAgCgGgAHlj4QgCgGAFgCQAEgDADAGQACAFgFADIgDABQgDAAgBgEgALlj7QgHgJAJgHQAJgHAHALQAHAKgJAFQgEADgDAAQgFAAgEgGgAH1j7QgFgHAGgCQAGgDADAFQACAGgDAEQAAAAgBABQAAAAAAAAQgBABAAAAQgBAAAAAAQgDAAgDgFgAILj+QgIgJAMgFQALgGAEALQAFAKgJAEIgFACQgFAAgFgHgAL9j/QgGgHAJgEQAIgEADAIQAEAHgHADIgDABQgEAAgEgEgAIkkEQgDgEAFgEQAEgEAEAGQAEAFgFADIgEACQgCAAgDgEgAMRkHQgHgKAIgDQAIgDAEAHQAEAHgFAGQgBAAAAABQAAAAgBAAQAAABgBAAQAAAAgBAAQgDAAgFgGgAIzkJQgEgLAKgFQAKgFAFALQAEAMgKAEIgGACQgGAAgDgIgAJPkLQgIgLAKgDQAJgEAEAIQAEAHgGAHQAAABgBABQAAAAgBAAQAAABgBAAQAAAAgBAAQgEAAgFgHgANSkNQgIgKAMgFQAMgGAEALQAFAKgJAFIgFABQgGAAgFgGgAMqkLQgCgGAFgCQAFgDACAGQACAFgFADIgCABQgDAAgCgEgAM7kMQgEgGAFgEQAGgFAFAHQAEAHgGADIgEACQgEAAgCgEgAJlkLQgDgEAEgCQAFgCACAEQABAEgDACIgCABQgBAAAAgBQgBAAAAAAQgBAAAAgBQgBAAAAgBgAKXkOQgDgHAHgEQAHgDADAHQADAIgHADIgEABQgEAAgCgFgAJ/kNQgEgGAGgFQAGgFAFAHQAFAHgHAEIgEACQgEAAgDgEgANqkVQgGgIAHgCIgFgGQgHgJAIgDQAIgDAEAGQADAHgFAGIAAABQADABABACQAEAGgFAGQAAAAAAABQgBAAAAAAQgBABAAAAQAAAAgBAAQgDAAgEgGgAKpkXQgJgLAKgEQAKgEAEAIQAFAJgGAHQgCADgDAAQgEAAgFgIgALWkZQgGgHAIgFQAHgGAGAIQAFAJgIAEIgFACQgEAAgDgFgAOAkdQgBgEABgEIgDgCQgFgHAIgEQAIgDADAGQAGgBADAFIACAEIABADQADAKgKAEIgGABQgHAAgDgIgALCkZQgDgEAFgCQAFgCABAEQACAFgDABIgCABQgDAAgCgDgAL0kbQgDgHAGgDQAGgDADAHQADAHgGADIgDABQgEAAgCgFgAMckfQgFgGAIgEQAJgEADAHQADAIgGADIgEABQgEAAgEgFgAMIkeQgDgFAEgCQAEgCACAEQACAEgCADIgCABQgCAAgDgDgAM4khQgFgGAHgGQAGgFAFAIQAGAHgHAEIgGACQgDAAgDgEgANKkmQgDgIAIgEQAHgEAEAJQADAIgIAEIgEABQgEAAgDgGgAObkkIgCgCQgDgFADgDIACgDQAGgEAEAFIACgDQAFgCADAFIADgCQAIgEADAHQADAIgGADQgGACgFgGIgBgBIgCABQgBABAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAIgEADIgEABQgBAAAAAAQgBAAgBAAQAAAAgBgBQAAAAgBAAg");
        this.shape_2.setTransform(-17.3953, -3.8962);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape
            }]
        }).to({
            state: [{
                t: this.shape_1
            }]
        }, 1).to({
            state: [{
                t: this.shape_2
            }]
        }, 1).wait(1));

        // Layer_1
        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#FFFFFF").s().p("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gBgBAAQAAAAAAgBgALEkBQgEgGAIgIQAIgIAGAJQAFAKgJAFQgEACgDAAQgEAAgDgEgAh8kGQgFgHAIgEQAHgEAFAHQAFAHgIAEIgFABQgFAAgCgEgALckHQgDgHAHgEQAHgDAFAGQAFAGgJAFIgGACQgEAAgCgFgAiOkFQgDgFAFgCQAFgCACAEQADAEgEADIgDAAQgDAAgCgCgALvkNQgFgGAIgEQAHgEAFAGQAFAHgIAEIgFACQgFAAgCgFgAhmkNQgEgIAIgEQAHgEAGAHQAFAHgJAFQgEABgDAAQgEAAgCgEgAMvkUIgCgFQAAACgDACQgHAEgDgFQgEgFAGgGQAGgGAEAIIACADQAAgEAGgDQAIgEAGAGQgBgFAHgDQAJgFAFAIQAGAIgJAFQgIADgFgEQAAAFgIAFQgEACgEAAQgFAAgCgGgAMEkSQgFgGAHgEQAHgDAEAGQAEAGgHAEIgEABQgEAAgCgEgAhKkSQgDgFAGgGQAGgGAEAHQAEAHgHAEIgFABQgDAAgCgCgAg2kYQgEgFAGgDQAGgCADAFQADAFgFADIgDABQgDAAgDgEgAgQkfIgBgDQABAEgFADQgIAEgFgHQgEgHAHgEQAIgEAFAHIABAEQgBgHAHgDQAIgFAFAIQAGAHgJAGQgFACgDAAQgFAAgCgFgANakfQgGgJAJgFQAKgEAFAIQAGAJgJAFIgGABQgFAAgEgFgANwkfQgEgFAHgHQAHgHAFAIQAEAJgHAEIgGABQgEAAgCgDgAAMkhQgEgGAIgHQAIgIAFAJQAFAJgJAFQgEABgCAAQgEAAgDgDgAOIkmQgDgGAHgEQAGgDAFAGQAEAGgIAEIgFACQgEAAgCgFgAAjkoQgEgFAGgDQAGgCADAFQADAFgFADIgEABQgDAAgCgEgAA2krQgDgGAGgDQAGgDAEAFQAEAGgHADIgEABQgEAAgCgDgAOfktQgEgFAGgEQAHgDADAGQAEAFgGADIgFABQgDAAgCgDgABMkvQgDgHAHgDQAGgDAFAFQAEAGgIAFIgFABQgEAAgCgEgABjkwQgEgFAHgHQAHgGAEAIQAEAHgHAEIgGACQgDAAgCgDgAPLkxQgDgFAGgGQAGgHAFAIQAEAHgHAEIgGABQgDAAgCgCgAB3k0QgFgHAIgDQAHgEAEAHQAEAGgGAEIgFABQgEAAgDgEgAO3kzQgDgEAFgCQAFgCACAEQADAEgEACIgDABQgDAAgCgDgACLk1QgEgGAHgEQAIgEAFAGQAEAHgHAEIgGACQgEAAgDgFgACik3QgEgIAHgDQAHgEAFAHQAFAGgJAFIgGABQgEAAgBgEgAP2k4QgEgHAIgFQAIgEAFAHQAFAHgJAEQgDACgDAAQgEAAgDgEgAC8k5QgEgGAHgGQAHgHAEAIQAFAIgIAEIgGACQgDAAgCgDgAPhk6QgBgEADgBQAEgCACADQACADgEACIgDABQgBAAAAAAQAAAAgBAAQAAgBAAAAQgBAAAAgBgADjk+QgFgHAIgDQAHgEAEAGQAFAHgIADIgFACQgEAAgCgEgAQQlAQgFgFAHgDQAGgDADAFQADAFgFAEIgEABQgDAAgCgEgAQilAQgCgDAEgEQAEgEADAFQACAEgEADIgEABQAAAAgBAAQAAgBgBAAQAAAAAAAAQgBgBAAAAgAQ6lCQgCgGAFgCQAFgDADAFQADAEgGADIgEACQgDAAgBgDgADUlCQgDgEAFgCQAEgCACAEQADAEgEACIgDAAQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAAAgBgBgAE8lHQgFgIAJgEQAIgFAGAIQAFAIgJAEIgGABQgFAAgDgEgAD5lJQgDgIAIgEQAIgEAFAHQAGAHgKAGQgEACgDAAQgFAAgCgGgAEplIQgEgFAGgDQAGgCADAFQADAFgFADIgDABQgDAAgDgEgARelNQgGgJAJgFIAAAAIACgBQAAAAABAAQAAgBABAAQAAAAABAAQAAAAABABQAGgBADAGQAGAJgJAFIgGABQgFAAgEgFgARMlMQgDgEACgCIgBgCQgDgEAFgGQAGgFADAGQACAEgBADIADADQAEAGgGAEIgFABQgEAAgCgEgAESlLQgDgEAGgGQAGgGAEAHQADAHgGADIgFACQgDAAgCgDgAFulPQgDgFAGgGQAGgGAEAIQAEAHgHADIgFACQgDAAgCgDgAFWlTQgCgEAEgCQAEgCADAEQADADgFADIgEABQAAAAgBAAQAAAAgBgBQAAAAgBgBQAAAAAAgBgAF+lVQgFgGAHgDQAHgDAEAGQADAGgGADIgEABQgEAAgCgEgAQulVQgDgHAHgDQAGgDAFAFQAEAGgIAFIgFABQgEAAgCgEgAGUlVQgDgFAGgEQAGgDAEAGQAEAFgHADIgEABQgEAAgCgDgAQClYQgGgIAJgFQAKgEAFAIQAFAIgIAFQgDACgDAAQgFAAgEgGgAQYlWQgEgGAHgDQAHgEAEAGQAEAGgHADIgFABQgDAAgDgDgAHIlWQgDgFAGgGQAGgGAEAIQAEAHgHADIgFACQgDAAgCgDgAH1lYQgDgFAGgDQAFgDAEAFQAEAFgGADIgEABQgEAAgCgDgAImlZQgFgGAIgHQAHgHAFAJQAEAIgIAEIgGACQgDAAgCgDgAN6lbQgDgHAHgDQAGgDAFAFQAEAGgIAFIgFABQgEAAgCgEgAI6lbQgEgGAGgDQAHgCADAFQAEAGgGADIgEABQgDAAgDgEgAK9leQgEgKAJgEQAJgFAHAIQAGAJgMAGQgEADgEAAQgFAAgCgHgAGslaQgCgGAFgCQAFgDADAFQAEAEgGADIgFACQgCAAgCgDgAO9ldQgFgHAIgEQAHgEAFAHQAFAHgIAEIgFABQgFAAgCgEgAPZldQgDgGAGgDQAFgCAEAEQAEAFgHAEIgEABQgEAAgBgDgAJlleQgDgHAHgDQAGgEAFAGQAEAGgIAFIgGABQgEAAgBgEgAHaleQgEgGAHgDQAGgDAEAGQAEAGgGADIgEABQgEAAgDgEgAJMleQgFgIAJgFQAJgFAFAIQAGAIgJAFQgEABgDAAQgFAAgDgEgAKklfIgBgCIgCACQgGADgEgGQgFgGAHgDQAGgCAEAFIAAABQABgDAEgCQAJgFAGAJQAGAIgJAFIgHABQgFAAgEgFgAOtldQgDgEAEgCQAEgBACADQADAEgEACIgCAAQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBgBAAAAgAMElgQgFgIAJgFQAJgFAGAJQAGAIgJAFIgHABQgFAAgEgFgAIJlfQgDgIAHgDQAHgDAEAGQAFAGgIAEIgGACQgEAAgCgEgAPvldQgCgDAEgEQAEgEADAFQACAEgEADIgEABQAAAAgBAAQAAgBgBAAQAAAAAAAAQgBgBAAAAgALvlgQgGgJAJgEQAJgEAFAIQAEAIgHAEIgGACQgFAAgDgFgAOPleQgDgEAGgFQAFgGADAHQAEAGgGADIgFABQAAAAgBAAQAAAAgBgBQgBAAAAAAQgBgBAAAAgANMlhQgFgHAIgDQAHgDAEAGQAFAHgHADIgFACQgEAAgDgFgAM6lhQgDgFAGgGQAGgGAEAIQAEAHgHADIgFACQgDAAgCgDgANllhQgDgEAFgDQAFgCADAEQADAEgFADIgEAAQgDAAgBgCgALaliQgDgEAGgGQAGgGAEAHQADAHgGADIgFACQgDAAgCgDgAJ9lhQgDgEAEgEQAFgEACAFQADAFgFACIgEABQAAAAAAAAQgBAAAAAAQgBAAAAgBQAAAAAAAAgAMhljQgCgEAEgCQAEgCADADQADAEgFADIgEAAQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAgBAAAAg");
        this.shape_3.setTransform(-0.205, 0.0937);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#FFFFFF").s().p("AuQEqQgEgIAIgEQAIgEAEAHQAEAGgIAGQgDACgDAAQgEAAgCgFgAt3ElQgEgFAFgCQAEgDAEAEQADAEgEADIgEABQgCAAgCgCgAthEjQgEgGAIgFQAHgEAEAHQAEAHgHAEIgFABQgEAAgDgEgAs5EhQgDgHAGgDQAHgDADAFQAEAGgHAEIgFACQgDAAgCgEgAukEfIgCgDQgBADgFACQgKAFgGgJIgBgCIgCACQgHAEgFgHQgFgGAHgEQAGgEAFAHIABABQACgDAEgCQAKgHAGAKIABAEQACgDADgBQAJgFAFAHQAEAIgHAFQgDACgDAAQgEAAgEgEgAtMEeQgFgHAIgFQAIgEAEAGQAEAHgGAFQgDACgCAAQgEAAgEgEgAseEZQgFgHAHgEQAFgDAEADQABgEAFgCQAJgFAEAIQAFAJgJAEQgGACgEgCIgDADIgFACQgEAAgEgEgAr5EQQgFgGAHgEQAHgEAEAGQADAGgGAEIgEABQgDAAgDgDgArbEPQgDgHAGgDQAGgDADAFQAEAGgHAEIgEABQgDAAgCgDgAvgENQgCgEADgCQAEgBACADQACADgEACIgCABQgBAAAAAAQgBgBAAAAQAAAAgBgBQAAAAAAAAgAv2EGQgGgIAJgEQAJgFAEAHQAEAHgHAGQgDACgCAAQgEAAgEgFgArMEGQgHgJAJgEQAIgFAGAIQAHAHgJAGQgDACgDAAQgEAAgEgFgAwLD8QgEgGAHgEQAHgEADAHQAEAGgHADIgEABQgDAAgDgDgAqzD1QgGgIAKgGQAKgGAFAKQAGAKgKAEIgGACQgFAAgEgGgAqbDyQgGgHAIgEQAIgFAEAHQAEAGgHAFQgCACgDAAQgDAAgDgEgAwYDsQgGgHAHgEQAHgEAGAHQAFAGgHAFQgCABgDAAQgEAAgDgEgAqIDsQgDgFAFgDQAGgDACAFQADAEgFAEIgEABQgDAAgBgDgAp0DiQgFgGAGgEQAHgEAFAHQAFAGgHAEIgEABQgEAAgDgEgAwmDaQgCgGAFgDQAGgCADAEQADAFgGAEIgEABQgDAAgCgDgApkDVQgEgFAHgEQAGgEAEAGQADAHgGADIgEABQgEAAgCgEgApQDSQgFgGAHgEQAHgEAEAGQAEAGgGAEQgDACgCAAQgDAAgDgEgAw6DNQgEgFAFgCQAFgDADAEQACAEgEADIgDABQAAAAgBAAQgBAAAAgBQgBAAAAAAQgBgBAAAAgAo2DJQgDgHAGgDQAHgDADAFQAEAGgHAEIgFACQgDAAgCgEgAogC/QgDgEAEgCQAEgCAEADQADAEgEADIgDABQgBAAgBAAQAAgBgBAAQAAAAgBgBQAAAAgBgBgAoOC5QgFgHAIgFQAJgFAEAIQAFAIgJAEIgFABQgEAAgDgEgAxMC4QgDgGAFgEQgEgBgDgDQgFgHAGgEQAHgEAGAGQAEAFgDAEQAEAAACAFQAFAIgIAEIgFABQgEAAgEgEgAn7CvQgHgJAKgGQALgFAFAIQAFAIgJAGQgDADgDAAQgFAAgEgFgAnfCpQgDgHAGgDQAHgDADAFQAEAGgHAEIgFACQgDAAgCgEgAnKCgQgEgFAFgDQAFgCADAEQAEAEgFADIgDACQgDAAgCgDgAxgCUQgDgGAGgDQAGgDADAFQADAFgGAEIgEABQgDAAgCgDgAm2CTQgEgGAHgFQAIgEAEAHQADAHgHAEIgEABQgEAAgDgEgAmhCNQgDgEAEgCQAEgCACADQACADgDADIgDABQAAAAgBAAQAAgBgBAAQAAAAAAgBQgBAAAAAAgAmPCIQgCgEAEgCQAFgCACADQACAEgEADIgDABQgBAAAAAAQgBgBAAAAQgBAAAAgBQgBAAAAgBgAxpCBQgFgGAHgEQAHgEAEAGQAEAGgGAEQgDACgCAAQgDAAgDgEgAl7B/QgFgHAHgDQAGgEAFAGQAFAGgGAEIgFACQgDAAgEgEgAljB3QgCgEAEgDQAFgCACAEQACAEgEACIgDABQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAgAlUBuQgHgJAKgFQAKgGAFAIQAFAIgIAGQgDADgEAAQgEAAgEgFgAxwBtQgFgHAIgEQAIgFAEAHQAEAIgHAEIgFABQgEAAgDgEgAk3BkQgDgFAGgCQAFgDADAEQADAFgGADIgDABQgDAAgCgDgAkqBiQgEgFAGgCQAFgDAEAEQADAFgFADIgDABQgDAAgDgDgAkUBVQgEgHAIgEQAHgEAEAHQAEAHgHADIgFABQgEAAgDgDgAx1BTQgEgEAFgDQAEgCAEAEQADAEgEADIgEABQgCAAgCgDgAj3BNQgEgFAGgDQAGgDACAEQADAFgEADIgEACQgDAAgCgDgAjmBEQgDgHAGgDQAGgDADAFQAEAGgHAEIgEABQgDAAgCgDgAyAA7QgEgGAHgDQAHgEADAGQADAFgHAFIgEABQgDAAgCgEgAjQA8QgDgEAEgCQAEgDADAEQADAEgEACIgDABQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBgBAAAAgAi8AxQgFgIAJgFQAKgFAEAIQABgDAEgCQAHgEADAGQAEAGgGAEQgGAFgFgGIAAgBQABAFgHADQgDACgDAAQgEAAgEgFgAiQAoQgDgFAGgCQAFgDADAEQADAFgGADIgDABQgDAAgCgDgAyCAmQgEgFAGgDQAGgDACAEQADAFgEADIgEACQgDAAgCgDgAiBAjQgGgIAIgFQAIgFAHAIQAGAIgIAFQgDACgDAAQgFAAgEgFgAhoATQgEgFAHgEQAGgEAEAGQADAHgGADIgEABQgEAAgCgEgAx9AQQgDgFAGgEQAHgEADAGQADAHgGADIgEABQgDAAgDgEgAhTAPQgDgDAEgCQAEgCACADQACADgDACIgDABQAAAAgBAAQAAAAgBAAQAAgBAAAAQgBAAAAgBgAg9ALQgDgHAHgDQAGgCADAEQADAGgGAEIgFABQgDAAgCgDgAxuAFQgGgIAIgEQAIgFAHAIQAGAGgIAGQgDACgDAAQgFAAgEgFgAgqAAQgGgHAHgEQAHgEAGAHQAFAGgHAEQgCABgDAAQgEAAgDgDgAxagDQgEgIAJgEQAIgEAEAHQAFAHgJAFQgDABgDAAQgEAAgDgEgAgYgJQgFgHAJgFQAJgFAFAIQAEAJgIAEIgGABQgEAAgEgFgAgDgQQgFgGAHgEQAGgEAEAGQAEAGgGAEQgDACgCAAQgCAAgDgEgAATgSQgEgHAHgDQAHgDADAFQADAGgHAEIgEACQgDAAgCgEgAxIgYQgDgEAFgDQAFgDADAEQADAEgFAEIgDABQgCAAgDgDgAAtgeQgEgFAFgDQAFgDAEAFQAEAFgFADIgEABQgDAAgCgDgAwxgjQgDgFAGgEQAFgDADAFQADAGgFADIgEAAQgDAAgCgCgABUgqQgEgGAGgDQAGgDADAFQADAFgFADIgEACQgDAAgCgDgABEgqQgDgEAFgDQAEgCACAEQADAEgFACIgCABQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBgBAAAAgAwcgwQgFgGAGgEQAHgEAEAGIABABQgBgGAHgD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gEADAFQADAFgFAEQgFADgEgFIgBgBQgBACgEADQgEACgDAAQgEAAgDgFgABmkWQgEgFAFgCQAEgDAEAEQADAEgEADIgEABQgCAAgCgCgAAykaQgHgJAKgFQAKgFAFAIQAFAIgIAGQgDACgEAAQgEAAgEgFgAAfkXQgCgFAEgCQAEgCACAEQACADgEADIgDABQAAAAgBAAQAAAAgBgBQAAAAAAAAQgBgBAAAAgABLkaQgEgGAHgEQAIgEADAGQAEAHgHAEIgEABQgEAAgDgEgAJckbQgGgIAJgFQAJgFAEAHQAEAIgHAFQgDACgCAAQgEAAgEgEgAJBkcQgEgHAHgEQAHgDAEAGQADAFgHAFQgCABgDAAQgDAAgCgDgAHnkdQgDgGAHgDQAGgDADAFQADAFgGAEIgFACQgDAAgCgEgADYkdQgDgGAGgDQAGgDADAFQAEAFgHAEIgEACQgDAAgCgEgAGNkeQgEgIAIgEQAIgEAEAHQAEAGgIAGQgDACgDAAQgEAAgCgFgAC7keQgFgHAHgDQAGgEAFAGQAFAGgGAEIgFACQgDAAgEgEgAFykfQgGgHAHgFQAIgEAGAHQAGAHgIAFQgDACgCAAQgEAAgEgFgAHUkfQgEgFAGgDQAFgEAFAGQAEAFgGADIgEACQgDAAgDgEgACnkfQgEgFAHgEQAGgEAEAGQADAHgGADIgEABQgEAAgCgEgAEckgQgFgHAGgEQAHgDAGAGQAFAGgHAFIgFABQgEAAgDgEgAIBkeQgDgEAEgCQAFgCACADQACADgEADIgCABQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBgBAAAAgAIYkfQgCgEAEgCQAFgDACAEQACAFgEACIgDAAQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAAAgBgBgAE0khQgEgGAHgDQAHgEADAGQADAFgHAFIgEABQgDAAgCgEgADrkhQgFgGAHgFQAIgEAEAGQADAHgGAEQgCACgCAAQgEAAgDgEgAFdkiQgEgFAHgFQAHgEAEAHQADAHgGADIgEABQgEAAgDgEgAGmkhQgDgFAFgCQAFgDACAEQADAEgEADIgDABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAgAG9kiQgCgEAFgDQAEgDADAFQACAEgEACIgDABQgBAAAAAAQgBAAgBgBQAAAAgBAAQAAgBgBAAgAFLkiQgDgEAFgCQAEgCACADQACADgDADIgDABQAAAAgBAAQAAAAgBgBQAAAAgBAAQAAgBgBAAgAEFkjQgDgFAGgEQAFgDADAFQADAGgFADIgEAAQgDAAgCgCg");
        this.shape_4.setTransform(1.3584, -2.2088);

        this.shape_5 = new cjs.Shape();
        this.shape_5.graphics.f("#FFFFFF").s().p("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CQAFgDADAGQADAFgFADIgDABQgDAAgCgEgAPLmiQgEgHAHgDQAHgDAFAGQAFAGgIAFIgFABQgEAAgDgFgANTmkQgFgJAJgFQAIgFAFAJQAFAIgJAFQgDACgDAAQgEAAgDgFgAPemnQgEgJAHgDQAIgDAFAIQAEAIgIAEIgEABQgFAAgDgGgAP7mnQgEgGAGgEIABgBQgHACgEgIQgGgKAJgEQAKgEAGAIIACAFIADgCQgCgEAEgCQAEgDACAEIABACQAFAAAEAGQAFAKgKAGQgLAGgFgKIgCgGIgDACIgDACQAEgBADAEQAEAHgGADIgFACQgDAAgCgEgAN/mrQgFgKAJgEQAIgEAGAKQAFAJgJAEIgGACQgFAAgDgHgANymqQgCgDAEgDQADgCADAEQACAEgEACIgCABQgBAAAAAAQgBgBAAAAQgBAAAAgBQAAAAgBgBgAOVmxQgFgHAHgDQAIgDAEAGQAFAGgHAFIgFABQgEAAgDgFgAOwmzQgEgIAHgFQAIgEAEAHQAFAIgIAFQgEACgCAAQgEAAgCgFgAQgm2QgFgKAJgDIADgEQAGgEAFAHQABADAAACQAFAIgJAFQgDACgDAAQgFAAgEgGgAPKm1QgDgFAFgEQAGgDAEAGQAEAFgGAEIgFABQgDAAgCgEgAPjm6QgCgFAEgCQAFgBACAEQADAFgFACIgCABQgDAAgCgEgAQ5nAQgDgGAGgDQAFgDAEAGQADAGgGADIgDABQgDAAgDgEg");
        this.shape_5.setTransform(-0.7699, -4.5488);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_3
            }]
        }).to({
            state: [{
                t: this.shape_4
            }]
        }, 1).to({
            state: [{
                t: this.shape_5
            }]
        }, 1).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-114.2, -51.6, 231.2, 92.9);


    (lib.mcAns = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(0, 0, 0, 0);


    (lib.light_mc_1 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.instance = new lib.light_1();
        this.instance.parent = this;
        this.instance.setTransform(944, 136);

        this.instance_1 = new lib.light_2();
        this.instance_1.parent = this;
        this.instance_1.setTransform(944, 141);

        this.instance_2 = new lib.light_3();
        this.instance_2.parent = this;
        this.instance_2.setTransform(952, 142);

        this.instance_3 = new lib.light_4();
        this.instance_3.parent = this;
        this.instance_3.setTransform(951, 144);

        this.instance_4 = new lib.light_5();
        this.instance_4.parent = this;
        this.instance_4.setTransform(939, 137);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance
            }]
        }).to({
            state: [{
                t: this.instance_1
            }]
        }, 1).to({
            state: [{
                t: this.instance_2
            }]
        }, 1).to({
            state: [{
                t: this.instance_3
            }]
        }, 1).to({
            state: [{
                t: this.instance_4
            }]
        }, 1).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(939, 136, 147, 59);


    (lib.electric = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FFFFFF").s().p("AlsAQIgZgGIAUgTIAUAJIBJBaIBSi6IA5A0IAXAHIBJBBIAMgDIBoiOIA/BLIA0BSIAAAPIAeAeICqiuIigDHIgSgDIiTjJIgKAFIgtBZIgnAyIhfhBIgXgHIgggyIhaC7IgRADg");

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFFFF").s().p("AkRhVIAUAJIAHBFIANgEIAUhKIAZgSIAtBpIAehdIAPgCIAXAPIAhBqIAYgHIBAh+IBlCtIATAAIAehoIAogdIAPACIBfB/IgRAHIhThvIgeAPIgyB1IgbgBIhQidIgPgMIhDCDIgbgCIgzh1IgYBrIgXAAIgthlIgtBRIgMAAIgXgWIgFgxIhDCcg");
        this.shape_1.setTransform(-0.625, -1.35);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#FFFFFF").s().p("AjWByIhhiGIAbAHIBXBoIBTihIAqAAIBwBmIAWgBICCh3IAVgZIAdAKIBHCsIgDAWIgRgFIhBiuIigCOIiThnIgUABIhaCig");
        this.shape_2.setTransform(-4.25, -5.625);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape
            }]
        }).to({
            state: [{
                t: this.shape_1
            }]
        }, 1).to({
            state: [{
                t: this.shape_2
            }]
        }, 1).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-39, -17, 78, 28.8);


    (lib.listen2copy = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // timeline functions:
        this.frame_0 = function() {
            this.stop();
        }
        this.frame_1 = function() {
            this.stop();
        }

        // actions tween:
        this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1));

        // Layer_2
        this.shape = new cjs.Shape();
        this.shape.graphics.f("rgba(188,168,118,0)").s().p("AjAB3QhOgygBhFQABhFBOgyQBQgwBvAAQBxAABQAwQBPAyAABFQAABFhPAyQhQAxhxAAQhvAAhQgxg");
        this.shape.setTransform(0.7, 0.075);

        this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

        // Layer_1
        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFF99").s().p("AA7BbQAiglADgxQADgjgVgeQgMgRgUgJIABgEQAnALAPAkQAOAjgJAiQgKAkgcAYIgFAFgAgdA8IgPgKIgPgKQgKgKgIACIgBgBIAAAAIgCAAIgBAAIgCAAIgZAAIAAg/IABgDIABABIAeABIBLgzIABgEIAAALIAACdgAAZBHIgBgDIAKgIQAdgYgCgkQgBgrgngYIADgEQAUAHAMASQAcAngUAsQgLAagbAIgAAQAlIgDgEIAFgHQAWgjgdgfIgBgCIAGgCQAKAIAFAMQAQAkgdAZg");
        this.shape_1.setTransform(0.492, 0.025);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#FFFF99").s().p("AAZBBIgQgKIgNgKQgLgKgIABIAAAAIAAgBIgCAAIgCAAIgCAAIgZAAIAAg+IACgDIABABIAdAAIBKgyIACgFIABALIAACeg");
        this.shape_2.setTransform(-4.975, -0.425);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }]
        }).to({
            state: [{
                t: this.shape_2
            }]
        }, 1).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-26.4, -16.7, 54.3, 33.599999999999994);


    (lib.lights_change = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_2
        this.instance = new lib.bimg_18();
        this.instance.parent = this;
        this.instance.setTransform(-43, -61);

        this.instance_1 = new lib.bimg_28();
        this.instance_1.parent = this;
        this.instance_1.setTransform(-43, -61);

        this.instance_2 = new lib.bimg_36();
        this.instance_2.parent = this;
        this.instance_2.setTransform(-43, -61);

        this.instance_3 = new lib.bimg_44();
        this.instance_3.parent = this;
        this.instance_3.setTransform(-43, -61);

        this.instance_4 = new lib.bimg_53();
        this.instance_4.parent = this;
        this.instance_4.setTransform(-43, -61);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance
            }]
        }).to({
            state: [{
                t: this.instance_1
            }]
        }, 8).to({
            state: [{
                t: this.instance_2
            }]
        }, 8).to({
            state: [{
                t: this.instance_3
            }]
        }, 8).to({
            state: [{
                t: this.instance_4
            }]
        }, 8).wait(9));

        // Layer_1
        this.instance_5 = new lib.bimg_60();
        this.instance_5.parent = this;
        this.instance_5.setTransform(-43, -61);

        this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(41));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-43, -61, 89, 127);


    (lib.antennalight = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AAtAAQAAATgOAMQgMAOgTAAQgSAAgNgOQgNgMAAgTQAAgSANgNQANgNASAAQATAAAMANQAOANAAASg");

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#7187A1").s().p("AgfAfQgNgMAAgTQAAgRANgOQAOgNARAAQASAAANANQAOAOAAARQAAATgOAMQgNAOgSAAQgRAAgOgOg");

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.antennalight, new cjs.Rectangle(-5.5, -5.5, 11, 11), null);


    (lib.a14 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#8FA3BD").s().p("AG4EOIgEiKQAQAKAOAHQAUAIANADQANA0AaBIIgHABIgMAAQgoAAgngPgAIlDXQgHgdgIgYQANgEAUgNIBJBhQgiAcgqAKIgPhBgAFKDPIAwh1IAeAXIAFCQQgogTgrgfgAE0C+QgWgSgfgbIAxhLIARgcIAkAfQgaBEgTA0IgEgDgADTBoIgcgaQAfgjAggqIANgRIAiAgIAKAJIgSAeIguBLIgcgagABzAOIgCgDIBLhEIAOgNIAhAfIhKBgIgugrgAAdg9IACgDIBBhiQApAgAsAoIhbBSQghgegcgXgAp/jOQAogQAlgMIABAQQAAAsgDBEQghAMgkAPIgGADgAg6hzIAXgtIAgg+QAoATAnAbIhHBiQgegVghgQgAoji4IABg3IACgBQAtgOAsgKIgKB/IgrANIgnANIAAhJgAibiVIAKg9IAHg6QAkAHAhAMIAkANIgEAIIgzBkQgggMgjgJgAm3iXQAFhAACg2QAigGAhgEIACAiIAFBXQgoAFgqAKIABgIgAjyiiQABgtgChMIAKABQAmADAjAGIgDAZIgMBWIgBAJQgggGgigDgAlSjDIgIhWQAqgEAnABIABB5QgigBglAEIgDgjg");
        this.shape.setTransform(-2.725, -4.4167);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#BCC8CD").s().p("AGfECIAAgIQArALAzgDQAQgBAPgDIADAKQgQADgSABIgQABQgmAAgogLgAIuD7QA8gOArgmIAGAIQgyAng4AOIgDgJgAFeDpQgogTgogbIAEgLIBGAsIACABIAEACIAEABQARAKASAHIAAAJQgTgHgUgKgAGdCyIAAgNQAtASAugDIAHgBIADAJIgJADIgQAAQgnAAglgNgAIZCvQAqgKAigcIAIAJIgBAAQgMAKgOAIIg3ARIgCgGgADiCbQgSgPgegaIAGgIQAdAaATAPIAOALIAOAJIgDALIgfgXgAF/CkQgpgUgrgfIAEgLQArAfAoAUIABANIgEgCgAB7BAIgegcIAIgHIANANIAQAPIApAlIgGAJIgqgngAESBeQgVgRgfgbIAGgKQAfAcAWARIAEADIgEALIgHgFgACwAIIgcgZIAIgJIAcAaIAcAZIgGAKIgegbgAAcgZIgKgJIAIgGIAIAHIA0AwIgGAIIg0gwgABQhSIgDgDIAJgHIACACIAuArIgHAJIgvgsgAg0hgIAGgHIAFAEIAtAoIgGAGQgbgZgXgSgAqahfIBIgdIAAAKIhIAdgAgEicIAGgJQAcAWAhAeIgIAIQgggdgbgWgAiAiNIAEgHIAqAUIAPAKIgFAIQgagSgegNgAo/iEQAkgNAbgJIABAAIAOgFIAAALIgMADQgdAKglAOIAAgLgAijibQgTgHgUgEIADgKQAUAFATAGIAKAFIgDAIIgKgDgAnbilQAxgNAugGIAAAKQguAGgyAOIABgLgAqai1IAGgDQAkgPAhgLIAAAMIhLAegAkJixIAAgKQAZACAYAFIgBAKQgYgFgYgCgAhbjRIAGgLQAhAQAfAVIgHAKQgegVghgPgAlji7QAigDAgACIAAAJQgfgBgiADIgBgKgAo+jYIAngNIArgNIAAAMIgoAMIgqAOIAAgMgAi4jyIACgLQAjAIAgAMIgFALQgfgMghgIgAnTj4QAqgKAogFIABAMQgpAFgrAKIABgMgAkNj/IAAgMQAiADAgAGIgCAMQgfgGghgDgAlqkJQAlgEAiABIABAMQgjgBgkADIgBgLg");
        this.shape_1.setTransform(-0.025, 6.0636);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#7187A1").s().p("AGiD5IgChIQAsAQAwgDIAJgDIAaBDQgPACgQABIgWABQgmAAgigJgAIeC0IA3gQQAOgIAMgKIApA1QgrAlg8AOQgIgbgLgrgAFlDgIgEgCIgEgCIgCgBIhGgsIAZg/QArAgApATIAEACIACBMQgSgHgRgKgAD5CdIgOgLQgTgPgdgaIAmg4QAfAbAVARIAHAGQgNAmgIAdgACFA5IgQgPIgNgNQAXgWAYgZIAcAZIAeAbIgjA8IgpglgAAlghIgIgIIAzgsIADADIAvAsIgpA1gAgmhjIgFgEQAVgXAVgeQAbAVAgAdIgzAugAqXipIBLgdIgDBJIhIAdgAhPiBIgqgTIAhg+QAhAPAeAVIgnA3IgPgKgAo7jMIAqgPIAogLIgFBHIgOAEIgBABQgbAIgkAOIABhIgAidilQgTgHgUgFQAIgeAHgjQAhAHAfAMIgeA/gAnRjtQArgKApgFIAEBDQguAGgxANIAHhHgAkGi8IgEg/IAAgEQAhACAfAGIgLBDQgYgFgZgDgAlmj+QAkgEAjACIABBDQgggBgiADIgGhDg");
        this.shape_2.setTransform(-0.325, 6.143);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.a14, new cjs.Rectangle(-66.7, -32.9, 133.4, 65.9), null);


    (lib.a13 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#7187A1").s().p("AGqCOQgBgigDgiQAyAHAxgBQADAjAAAaIAAAGIgIAAQgsAAgugFgAIhBPQAcgBAcgEIAmgMIAUBHQgYAFgZADQgeAEgfACQgBgggDgkgAFYCAIgYgGIAHhDIAfAHIAgAHIAJBFQgcgEgbgGgAKYA1IA5gSIAABSQgWAGgWAGIgNhMgADaBZIgMgEIAFglIAFggIAZALQAgALAcAJIgFBFQgkgLgqgQgABnAtIgMgEIAIgxIADgSIAXAJIBDAYIgIBFIhRgfgAgNAFIAVg+IBEAWIgLBDIhOgbgAhhgTIAUhBIBDAUIgRBBIhGgUgAiAgcIhIgSQAOgbANgkIA/AQIALADIgPBCIgOgEgArQhsQAmgNAogJIADBFQgqAJgnAPgAkqhBIAdg/IBBAMIgYBAQgkgHgigGgApqiGIAOgCIApgGQAEAjAGAgIgoAFIgVAEIgEhEgAlqhJIgLgBIAXhBIA2AHIgbBAIgngFgAm/hPQAGgeAFglQAfABAgADIgSBCQgdgCgbgBgAoXiQQAigDAkABIgDBDQgeAAgcACIgJhDg");
        this.shape.setTransform(0, 6.1386);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#BCC8CD").s().p("AGrCZIgBgKQAxAGAxgBIAAAKIgLAAQgrAAgrgFgAIlCTQAfgBAegEQAZgDAYgFIADAJQgZAFgaADQgeAFggABIAAgKgAFVCKIgVgFIAAgKIAYAFQAbAHAcAEIABAKQgdgEgegHgAKlCCQAWgGAWgHIAAAKIgqAMIgCgJgADWBjIgJgDIABgLIAMAFQAqAQAkAKIAAALQgmgLgsgRgABjA3IgLgDIADgKIAMAEIBRAfIgBAKIhUgggAGmBKIgBgLQAyAHAxgBIABAMIgHAAQgtAAgvgHgAIgBFQAcgCAbgEIAmgGIACAFIgmANQgcAEgcABIgBgLgAFmA/IgfgIIABgLIAhAIIAcAGIABALIgggGgAKYAzQAdgHAcgLIAAACIg5ATIAAgDgADxAbIgZgKIABgMIAdALQAeAMAZAIIAAAMQgcgJgggMgAgRAPIAEgJIBOAbIgBAKIhRgcgAhkgJIADgKIBGAVIgCAJIhHgUgAB9gQIgXgJIABgMIAbAKIA/AYIgBALIhDgYgAiCgSQgmgKgkgIIAEgJIBIASIAOADIgDAKIgNgEgArQgkQAngPAqgKIABAKQgrAKgnAQgAAIg5IAEgLIBCAXIgCALIhEgXgAkug3IAEgJQAiAFAkAIIgDAJQglgIgigFgApmhCIAVgDIAogFIACAJIgoAFIgWAEIgBgKgAlrg/IgNgBIADgJIALABIAnAEIgEAKIgkgFgAhNhTIADgLIBDAUIgDALIhDgUgAnChEIADgKQAbABAdACIgCAJQgdgCgcAAgAoOhMQAcgCAeAAIgBAJQgcAAgcACIgBgJgAhuhcIg/gQIAEgLIA+AQIALADIgDALIgLgDgArQh4QAmgMAngIIABALQgoAIgmANgAkNh/IAFgLIBAAMIgEALIhBgMgAleiLIAEgLIA2AHIgEALIg2gHgApriRIAOgCIApgFIABALIgpAFIgOADIgBgMgAm0iRIABgLQAgABAiADIgEALQgggDgfgBgAoYiXIgBgEQAkgCAlAAIgBALQgkAAgiADIgBgIg");
        this.shape_1.setTransform(0, 6.0642);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#8FA3BD").s().p("AGlCoQgGg9gLhBQA0AKAwABQALBFAFA0IgGAAQguAAgvgGgAIQA1QAcgBAbgEIAbgEQAFAmAWBQIgmAGQgbAEgcACQgGg5gKhAgAFpCdIghgIIAMh7IAhAKIAGAqIAKBVIgcgGgAKSB8QgKg0gOghQAugMApgVIAACEQgcALgdAHIgGgggAD2B5IgdgLQAHg4AAgZIAFgrIA9AXIAXAIQgHBDgFA5QgZgIgegMgACCBNIgbgKIARh5IAzASIAjANIgNB8Ig/gYgAAMAkQARg0ASg/IA0ASIgVB4IhCgXgAhKAKQAPg1AQg/IAyAPIAQAFIgeB0IhDgUgAhrABIg+gPIAHgWIAghdIA2AOIAIACIgFAUIgXBhIgLgDgArQiNQAjgKAjgGIAFBAIACA6QgnAIgmAMgAkIghIA0hyIA5AMIgtByIhAgMgAlagtQASg2AUg/QAhAEAiAGIgzByIg2gHgApxh5IgDgoIAEgBIAygGQADBAAHA5IgpAFIgOACIgGhRgAmzgzQAHg3AEhCQApABArAFIAFAAIgiB3QgigDgggBgAoniqQAugEAwABIAAAKIgHBvQglAAgkACQgJhBgFg3g");
        this.shape_2.setTransform(0, -4.4269);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.a13, new cjs.Rectangle(-72, -21.8, 144.1, 43.7), null);


    (lib.a12 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#7187A1").s().p("AgCCAIgGhDIAaAAQAcAAAggDIAdBAQguAFgqABIgTAAIgCAAgAhuB6IgOgCIADgmIABgcIARACQAiADAeACIAKBDQgmgBgrgFgABwA2QAsgGAvgKIALAfIALAhQgvAKgsAGIgWhAgAjHBvIgkgFIgHgBQAHgdAFghIABgFIAEABIBOALIAABDgAlABcIgIgWIABgwIBAALIgIBDIgxgIgADcArIgCgJIApgJIA7gRIAHASIAQArIhBAVIgkAIIgUg3gAmZBKIAFhEIA3ALIgBA6IABALIg8gMgAniA4IgBAAIgwgOQAGgdAFgmIA3ARIAkAIIgDBFIgygNgAFOAEIA8gSIAPAsIAFAPIg5ASIgXg7gAGkgGIgFgQIBOgbIAZgKIATBAIgVAIIhPAZIgRgsgApsAPIAPhCIA3AQIgCBHIhEgVgArDgNIAAhHIAHADIAAgBIABAAIgBABIAiALIAmAMIgKBDIhFgWgAIogLIgLg4IBfgjIAPA+IABAEIhhAjIgDgKgAKThNIgEgfIA1gTIAABHIgoAOIgJgjg");
        this.shape.setTransform(-0.025, 6.5876);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#BCC8CD").s().p("AAACMIgCgKIAVgBQAqAAAugGIAEAKQgwAFgsABIgTABIAAAAgAhvCFIgOgBIABgKIAOABQArAFAmABIACAKQgogBgsgFgACGB4QAsgHAvgKIADAJQgvALgsAGIgDgJgAjtB0IgIgBIADgJIAHABIAkAFIA0AHIAAACIAAAIQgngFgzgIgAk8BnIgEgKIAxAIIgBAKIgsgIgADwBkIAkgJIBBgVIAEAMIhDASIgjAJIgDgJgAmZBVIAAgKIA8ANIABAJIg9gMgAnlBCIgwgNIACgJIAwANIABAAIAyANIgBAJIg0gNgAFlBBIA5gTIAEANIg4ASIgFgMgAgIA/IgBgMIAbAAQAagBAdgCIAFALQggADgcAAIgUABIgGAAgAhnA5IgRgCIAAgMIASACQAgAEAeABIABAMQgegCgigDgABtAsQArgGAwgKIADALQgvAKgsAGIgDgLgAjhAoIgEAAIABgMIAFABIBNALIgBAMIhOgMgAG1AnIBPgZIAVgIIADAJIgVAIIhOAcIgEgMgApvAaIADgKIBEAVIAAALIhHgWgADXAYIApgJIA7gPIADAKIg7AQIgpAKIgDgMgAlHAXIAAgMIBCAMIgCALIhAgLgArDgCIAAgKIBFAWIgBAKIhEgWgAmUAHIABgLIA3ALIgBAMIg3gMgAIrAAIBhgjIACAKIhgAiIgDgJgAFJgFIA9gTIAEALIg8ASIgFgKgAnRgHIg3gRIABgKIA5AQIAhAJIAAAKIgkgIgAGcggIBNgbIAagKIADALIgZAKIhOAcIgDgMgAKcgpIAogOIAAAKIgmAOIgCgKgApdgyIACgKIA1ARIAAAKgAqahFIgigLIABgBIgBAAIAAABIgHgDIAAgMIALAEIA7AUIALAEIgCAKgAIbhOIBegiIADAMIhfAiIgCgMgAKOh3IA2gUIAAANIg1ATIgBgMg");
        this.shape_1.setTransform(-0.025, 6.4625);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#8FA3BD").s().p("AgJCgIgPh6IAoAAIAHAAQAaBAAYA2QgdADgaABIgUAAIgHAAgAhmCaIgSgCIABhwIAAgKQAiAEAdACIAQB7QgegBgggEgABCAjQAtgEAzgKIAmB0QgwAKgrAFIgrh1gAjfCKIgFgBIARh4IAHABIA/AJQgEA9gBA9IhNgLgADIBAQgFgagIgXIAngJIAzgNQALAnAbBLIg7ARIgpAJIgPhFgAlHB4QADg7AGg+IBLANIgDAQIgPBoIhCgMgAmTBoIAHh6IA4ANQgGA9gCA8Ig3gMgAFGBbIgQhPQgDgOgFgNIA7gSQAJAvAUBFIg9AUIgDgMgAnOBaIg5gQQAGg1AGhGIBMAXIAKACIgIB6IghgIgAGIgPIgFgbIA8gWIAogPQAIAuAUBIIgaAKIhNAbQgMgqgIgxgApbAwQAMg2ALhCIAiALIgEB9Ig1gQgAp9AlIg7gUIgLgEIAAh/IAyARIAUAHIAhALIAAAIQgKAsgJA1IgDAOIgLgDgAINgjQgHgegHgWIBigkQAJA0APBEIheAhIgOhBgAKFhsIgDgbIAlgNIAdgLIAACBIg2AUIgJhig");
        this.shape_2.setTransform(-0.025, -4.4108);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.a12, new cjs.Rectangle(-70.8, -20.4, 141.6, 40.9), null);


    (lib.a11 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#7187A1").s().p("Ap3DIQAqgIAogKIACAFIATA7QgyANg1AJgAoEDDIgEgWQApgMAngQIARBCQgnAPgoAMQgKgcgEgPgAmgCHIA8geIAVBBIg3AbIgKAEIgQhCgAlJBbIAZgNIAcgPIAmA3IgjATIghASIgXhAgAj8AxIA7gfIAEgDIAsA1IgPAJIg1AcQgPgYgYgggAh5A2Igng2IA/gkIATAkIAMAXIg3AgIAAgBgAhMgwIBDgrIAPAqIAJAXIg4AjIgjg5gAAFhdIgBgGIATgNQAfgWAggSIAbA+QgaAQgaASIggAVQgSgrgGgPgAB6hwIgSgyQApgXAqgRIAYA/QgqASgpAXIgGgOgADUjUIAngOIAZgIIAZA/IgdAJIglANQgLgZgMgmgAEvjvIgBgCQAqgLAsgGIADBEQgiAFghAIIgVg+gAJXjEIgDhEIAkAEIAAAAIAABEIghgEgAGdkFQAigEAigBIAFBDQgjABgiAEIgEhDgAH8jHIgFhDIAAAAQAlgBAgACIADApIACAaQghgCgkABg");
        this.shape.setTransform(0, 6.1437);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#BCC8CD").s().p("Ap3ENQA1gJAygNIADAJQg0ANg2AJgAn2DvQAogMAngPIACAJQgmAPgoAMIgDgJgAmQDKIAKgEIA3gbIAEAJIg3AbIgMAFIgCgKgAp3C9QAogHAmgLIAEAMQgoAKgqAIgAoLCjQApgMAngQIADALQgnAQgpAMIgDgLgAkyCcIAhgSIAjgTIAGAIIgkAUIgjASIgDgJgAmjB8IA7gdIAEALIg8AeIgDgMgAjVBqIA1gcIAPgJIAGAIIgRAJIg0AcIgFgIgAlNBRIAXgMIAbgPIAHAKIgcAPIgZANIgEgLgAh5A4IA3ggIAFAJIg2AfIgGgIgAkCApIA7ggIADgCIAHAJIgEADIg7AfIgGgJgAgpAKIA4gjIAEAJIg4AiIgEgIgAimgIIBAglIAFAKIg/AjIgGgIgAAdgiIAggVQAagSAagQIAEAJQgaAPgYASIgiAVIgEgIgAhSg5IBFgsIAEALIhDArIgGgKgACAhhQApgXAqgSIADAJQgqASgoAXIgEgJgAAAhuIAQgKQAggXAigTIAEALQggATgfAVIgTANIgEgMgADtiPIgCgFIAlgNIAdgJIADAJIgdAJIglANIgBgEgABlitQAogVAqgSIAEALQgqARgpAXIgDgMgAFEiwQAhgIAigFIABAKQghAFggAHIgDgJgAJYi5IgBgKIAhAEIAAAKIgggEgAGhjBQAigEAjgBIABAKQgkABgiAEIAAgKgAH8i8IAAgKQAkgBAhACIAAAKQgggCglABgADQjeIAogOIAYgIIAEALIgZAIIgnAOIgEgLgAErj7QArgLAugGIAAALQgsAGgqALIgDgLgAJ4kDIgkgEIAAgLIAkAEIAAALgAGckQQAigDAjgBIAAALQgiABgiAEIgBgMgAH3kJIAAAAIgBgMIABAAQAkgBAhACIAAAMQgggCglABg");
        this.shape_1.setTransform(0, 6.0384);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#8FA3BD").s().p("Ap3CqIArgKQAQA4ATA9QgmAKgoAHgAodC9QgGgVgHgRQApgNAmgQIAgB2QgnAQgpAMQgKgxgIgegAm/B6IgDgMIA2gbIAkB1Ig7AdIgchrgAlQC1IgohtIAIgEIARgJIBEBkIgbAPIgXANIgDgGgAkGCNIhEheIA+ghQAXAkAxA+IgDACIg7AgIgEgFgAi5BGQgagjgfgjQAqgWArgaIA3BrIhAAlIgTgagAhZAkQgNgagag9IgFgLIBMgxIAsBzIhFArIgHgLgAgVheQgFgTgHgOQAhgXAjgTQASAtAdBDQgiAUggAWIgQAKQgIgfgNg6gABJiXIgMggQApgVAqgRQAOAuAZBEQgqASgoAWIgchUgAC5jAIgMgpIAlgNIASgGIAsByIgYAHIgoAOIgXhLgAEAkEQA7gQA+gIQAHA8AEA9QguAGgrALIgrhygAJUipIgGh6IAqADIAAB7IgkgEgAGPkfQAigEAkgBIACAQQAFAsAFA9QgjABgiAEQgFg6gIg/gAH3isIgBAAIgEgmIgIhSIAMgBQAjAAAfABIABASQgBAlAEBCQghgBgkAAg");
        this.shape_2.setTransform(0, -4.4816);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.a11, new cjs.Rectangle(-63.2, -33.8, 126.4, 67.69999999999999), null);


    (lib.a9 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#7187A1").s().p("AoMEGQgPgCgTgFIAJhDQAVAFANACQAUACAbgBIgCBEIgGAAQgZAAgXgCgAm9DDQAZgBAdgEIAfgEIANBCIgkAFIhBAGIADhEgApTD1QgogNgNgBIAKhDQAVADApANIAIACQAAAIgGAlIgDAXIgSgFgAlHC0QAjgHAlgJIAEAQIANAxQgoAKgnAHIgKhCgAjeCbIA+gTIAdA9QglANglAKIgRhBgAiFB+QAngRAogZIAlA4QguAdgtAUIgZg/gAgeBEQAggXApgiIAFAIQAGAJAIAJIAPAOIAKALQgvAngmAaIggg7gAA+gEIAOgMIAqgkIAyAuIg8AyIgugwgACQhKIAKgIIAFgEIADgDIAegWIArAzIgiAaIgFAFIg0gtgADXiAIAkgaIALgHIgBAAIAFgDIAMAVIAVAlIgCACIAAAAIgVAOIgQALIgtgxgAEui4QAjgSAngOIATBAQghAMgeAQIgeg8gAGZjkQAegJAfgHIARBBQggAHgdAJIgRhBgAHtj5IAJgCQAbgFAbgDIAHBDQgYADgZAEIgFABIgQhBgAI+kFQAmgDAlACIAABDQgfgCghADIgLhDg");
        this.shape.setTransform(0.05, 6.189);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#BCC8CD").s().p("AoMEQIgigGIABgKQASAFAQACQAaACAcAAIgBAKIgCAAQgaAAgagDgAm/EIIBBgGIAjgFIACAJIgkAGIhCAGIAAgKgApVD/QgpgMgLgCIABgJQAOABAnANIASAFIgBAKIgTgGgAk9D3QAogHAogKIADAJQgqAKgnAIIgCgKgAjMDdQAlgKAlgNIAFAJQgnANgmAKIgCgJgAhsC+QAugUAugdIAFAIQgvAeguAUIgEgJgAoDDEQgNgCgUgFIACgMQAUAGANABQAUACAbAAIgBALIgNAAQgTAAgQgBgAm8C5IA0gFIAfgFIACAMIgfAEQgdAEgZABIAAgLgAo/C1QgpgNgVgDIABgLQAXADAqANIAFACIgBALIAAAAIgIgCgAlICpQAjgGAkgJIADALQglAJgkAHIgBgMgAjgCRIA8gSIAFAKIg/ATIgCgLgAACCAQAmgaAvgnIAGAHQgwAogmAaIgFgIgAiIB0QAlgQAngZIAHAKQgpAZgmARIgEgLgAgjA7QAggXAoghIAGAJQgoAighAXIgFgKgABtAtIA8gyIAHAFIg9A0IgGgHgAA3gMIA3gvIAJAIIgqAkIgOAMIgIgJgADEgcIAGgFIAigaIAAABIAGAGIgiAbIgEADIgIgGgAEFhOIAPgLIAWgOIAAAAIACgCIAFAIIgCACIgkAYIgGgHgACIhQIAQgOIAggaIAJAKIgeAWIgEADIgEAEIgKAIIgJgHgAFQh0IgDgHQAdgQAigMIADAJQghAMgdAPIgBgBgADPiJQAagTAXgOIAFgDIAGAKIgFADIABAAIgMAHIgjAaIgJgKgAGriiQAdgJAggHIADAJQghAHgdAKIgCgKgAH9i3IAGgBQAYgEAYgDIABAKQgYACgYAFIgEABIgDgKgAEpjBQAkgTAogOIAEALQgoAOgjASIgFgKgAJKjBQAhgDAfACIAAAJQgegBghACIgBgJgAGXjuQAdgJAhgHIACALQggAHgdAJIgDgLgAHrkDIAJgCQAcgGAbgDIACAMQgbADgcAFIgIACIgDgLgAI8kPQAogEAmACIAAAMQglgCgnADIgCgLg");
        this.shape_1.setTransform(-0.025, 6.0948);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#8FA3BD").s().p("AoIEhQgMgBgVgGIAHgvIAKhJQAcAIAEgBQAHACAdgBIgFB5IgNAAQgTAAgPgCgAm+CoIAggDIAZgEIAWB3IggAFIgzAFIAEh6gApCETQgqgNgXgDIATh4QAhAGAkALIgSB5IgFgCgAliCcIAAgBIAygLIALgDIAdB2QgkAJgjAGIgTh2gAkMCGQAcgHAagJQAMAsAgBGIg9ASQgUhFgRgvgAigCuQgPgpgMgZQAZgLAegTQAOAYAZAnIAbAnQgnAZgmAQIgRgvgAg1CQQgagsgcgmQAbgUAfgZIAxAwIAeArQgnAhghAXIgLgUgAghAEIAEgEIAvgoQAlAoAxAtIg4AvIhRhYgAAhg1IAjgdIAigbQAlAvAnAvIghAZIgQAOQg9gzgjgagACfhNQgVgagTgTQAigaAggUIAOgIQATArAkBBIgFADQgXAOgaATIgpgtgAEQh7QgXgqgTgdQAxgZA2gTIAhB1QgoAOgkATIgSgjgAFuj5QAhgKAjgIIAcB2QggAHgeAJIgih0gAHgiqIgZhmIAQgDQAfgGAfgEQAJBAAHA4QgbADgcAGIgKACIgEgQgAIkkPIgDgPQAygFAwACIAAB5QgmgCgnAEIgShpg");
        this.shape_2.setTransform(0.65, -4.4065);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.a9, new cjs.Rectangle(-65, -33.5, 130, 67.1), null);


    (lib.a6 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#BCC8CD").s().p("An8EMIgOgBIADgKIALABQA6AEAxgQIABAIQgvAPgtAAIgQgBgAqaDPIAGgIQAxArBHAMIgDAKQhBgMg6gtgAl2DrIAVgLIAEgBIAEgCIACgBIA0giIAGAMQggAUggAPIgYALIgBgJgAnzC/IAEgLQArABApgRIACANQgmAOgoAAIgMAAgApRCkQgOgIgMgKIgBAAIAIgJQAoAhAyAIIgCAHgAkFCoIAQgKIAOgLQAXgSAmgiIABACIAFAGQgnAigWASIgfAXIgFgKgAmDCZQAfgOAigXIAEALQghAWgfAPIgDACIgCgNgAknBhIAPgMQAYgTAjgfIAHAJQgjAfgYATIgSANIgEgKgAifBVIAegcIAQgPIAcgaIAHAGIgsAqIgeAcIgHgHgAjPAVIAYgVIArgpIAIAJIgrAoIgZAXIgHgKgAhFAAIAkghIALgKIASgQIAFAHIgcAbIgjAgIgHgHgAh5gyIgEgEIAmgkIAggeIAIAJIggAdIgmAkIgEgEgAAMhJIAegaIASgOIAAAAIAAAAIALgIIAFAIIgKAIQgVAQgbAWIgGgGgAI2h9IAFgJQAqAQA2AXIAAAKQg4gXgtgRgABPh+IAEgCIA3gaIADAIQgeAMgaAQIgGgIgAgniGQAdgZAYgSIANgJIAHAJIgNAJQgYASgcAZIgIgJgAH+iRIgdgIIABgKIAOAEIAQAFIABAAIAjAMIgDAJIgjgMgACeijIADgCQAWgHAVgFIACAKQgVAFgVAHIgDABIgDgJgAF7iuIABgKQAnAFArALIgCAJQgqgKgngFgAJWjDIAEgMIA7AXIAGADIAAANIhFgbgADoi3QAWgDAVgCIAHAAIAAAJIgGABQgWABgVAEIgBgKgAEyizIgBgKQAaAAAbACIgBAKQgagCgZAAgAAmjBQAigWAlgPIAEALQgkAPghAVIgGgKgAIVjaIgsgNIACgLIAtANIAjALIgDAMIgjgMgACEjuQAdgLAfgGIACALQgeAHgcAKIgEgLgAGAj7IACgMQArAGAvALIgDALQgtgLgsgFgADdkFQAYgEAZgCIAIAAIAAAMIgIAAQgYACgXAEIgCgMgAEtkAIgBgMQAgAAAhADIgBAMQgggDgfAAg");
        this.shape.setTransform(-0.025, 6.059);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#7187A1").s().p("An/EBIgLgBQAKgeAKgkQAvADArgRIAIBFQgoANgtAAIgWgBgAqXDHIApg1QAMAKAOAIIBFAUIgQBFQhHgMgxgqgAmAC/IgEgaIADgCQAfgPAhgWIAbA8Ig0AhIgCABIgEACIgEACIgVALIgHgsgAkmBrIASgOQAYgSAjggIAsA0QgmAhgXASIgOALIgQAKIgeg8gAjFAmIgGgIIAZgXIArgoQAWAZAZAXIgcAbIgQAPIgeAbIgjgugAh4gvIAmgjIAggeIArA1IgSAQIgLAKIgkAhIgwgvgAgih+QAcgZAYgRIANgJIAlA4IgLAHIAAAAIAAABIgSAOIgeAZIgrg0gAI4iGQAOgbANgjIBFAbIAABJQg2gXgqgPgAAxioIgIgQQAhgVAkgPIAZBCIg3AZIgEACQgSgZgJgQgAH+iaIgBgBIgQgFIgOgEQAFgiAAgQIACgSIAsANIAjAMIgUBAIgjgLgACFjkQAcgKAegGIAKBCQgVAFgWAIIgDABIgWhAgAF5i5QABghADgiQAsAFAtALIgLBDQgrgLgngFgADcj6QAXgEAYgBIAIgBIACAeIACAlIgHABQgVABgWAEIgJhDgAEui+IgEhDQAfAAAgADIgGBDQgbgDgaAAg");
        this.shape_1.setTransform(0.275, 6.1437);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#8FA3BD").s().p("AoKEdQAMgqAMgxIAJglIAYgIIAMgGQADAVAGAbQAAAQAGA+QgnAQgpAAIgEAAgAp/DyIBJhhQAeATAOAAIADAAIgPA4IgPA+QgygHgoghgAm1CFQAVgNAZgTQAMAzAeBFQgiAWgfAPQgOhVgJgogAlwBTIAtgmQAZAjAyA7QgjAggYATIgPALQglhQgJgmgAkPBGQgOgUgTgWIAMgMIAlgiIAKAIQAmAbAoAuIAAAAIgrApIgYAWQgRgYgUgggAjhgWIgNgNIApgmIAmgjIAkArIApAyIggAdIgmAjIhJhHgAiSh4QAggbAfgXIASgNIBBBmIgMAJQgZASgdAZQgxg6gfghgAJ6hPIg7gXQAKgdAKgiIANg1IAgAMIAACCIgGgDgAgYibQgKgSgPgUQAtgbAtgTIApByQglAPgiAWIgjhDgAH9h8IgtgNQAHglAShSIA4AQIAkAMIglBzIgjgLgABCj4IAEgBQAlgNAogIIAHAvIALBIQgfAHgdALIgnhzgAFnieIAGgzIAMhFQAuAGAvALIgVB4QgvgMgrgFgAC0j+IgEgVQAdgFAdgCIARgBQgCAjAAAnIACAvIgIAAQgZACgYAEIgOhigAERijIgCgtQAAgiADgqQAoAAAqAEQgLA/gHA5QghgDggAAg");
        this.shape_2.setTransform(2.675, -4.425);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.a6, new cjs.Rectangle(-66.7, -32.9, 133.4, 65.9), null);


    (lib.a5 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#7187A1").s().p("AryCOQAXgZAYgYIAjAnIAKAMQgUATgUAWgAqxBRIgCgDQAagXAbgVIASAZIAUAfQgYASgXAVIgqgwgApjAoIgMgSQAZgSAagPIATAdIASAbQgaAPgYASIgagmgAojgZQAegQAegPIAbA9IgzAaIgkg4gAnJhGQAhgOAfgMIAQBCQgbAKgdANIgYg/gALDg0IAcg/IATAGIAABGIgvgNgAlthpIAegJIAlgLIAKBDIgcAIIgjALIgOhCgAJ6hHQALgdAJgjIAyAMIgZA/IgtgLgAkRhqIgEgZIAwgLIAggHIAAAGQAAAQAGAtQgnAIglAKIgGgqgAILhXIAPhGQAxAHAnAJIgQBCgAiwiZQAogIArgFIACAWIADAtQgqAFgoAIIgGhDgAGUhpIAMhDQA3AGAuAGIgQBFgAhFhuQABgUgDgnIAugFIACAbIACAoIgvAFIgBgIgAEqhyQAIgYAHgeIACgMQAtACAkAEIgKBDQgogEgwgDgAgDiwIBSgFIADAgIAFAjQgvACgoADIgDhDgADKh0IgDhEIBNACIgQBDIg6gBgABni2IAxgCIAZAAIACBDIgaAAIguACIgEhDg");
        this.shape.setTransform(5.1, 6.275);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#BCC8CD").s().p("Aq5C8QATgWAVgUIAGAHQgUAUgTAVgAr2CKQAXgbAZgYIAIAJQgYAXgXAagAqCCEQAWgVAZgTIAFAIQgYASgWAVIgGgHgApEBRQAYgSAZgQIAFAJQgZAPgYASIgFgIgAq1BIQAZgYAbgVIAHAKQgbAUgZAYIgHgJgAn6AhIAygZIAEAJIgxAZIgFgJgApxAPQAZgRAagQIAGAKQgaAPgYASIgHgKgAmsgEQAcgNAcgKIACAJQgbAKgcAMIgDgIgAolggQAfgRAfgPIAEALQgdAOgfAQIgGgJgALDgpIAEgJIAwANIAAALIg0gPgAlaglIAjgLIAbgIIACAKIgaAIIgkALIgCgKgAJ8g7IADgJIAsAKIgEAKIgrgLgAkGg+QAkgJAngIIABAJQgmAIglAKIgBgKgAIOhPIACgGIBWANIgCAIQglgIgxgHgAnIhOQAhgPAggMIADAMQggALggAPIgEgLgAilhTQAogIAqgGIABAKQgqAGgoAHIgBgJgAGWheIACgJIBiAPIgCAGQgsgGg2gGgAhAhjIAvgGIABAKIgvAGIgBgKgAEshlIADgKQAwACAnAEIgBAJQgngDgygCgAAFhrQAogDAugCIABAJIg2ADIghADIAAgKgAlrhyIAdgJIAngLIACALIgmALIgdAJIgDgLgADOhoIAAgKIA7ABIgDAKIg4gBgABwhuIAAgDIAugBIAaAAIAAAJIgaAAIguACIAAgHgALjhwIAFgLIAPAFIAAALIgUgFgAKSiFIAEgLIAyANIgEAKIgygMgAkSiMQAngKAqgIIAAAMIggAGIgvAMIgCgMgAIfiaIADgMQAwAHAnAJIgDALQgngIgwgHgAitiiQAogIAqgFIABAAIABALQgqAGgpAHIgBgLgAGliqIACgLQA2AGAvAGIgDALQgugGg2gGgAhDiyIAvgGIAAAMIgvAFIAAgLgAFAiyIACgLQAtACAkAEIgCAMQgkgEgtgDgAAAi5IAhgDIAxgCIABALIhSAGIgBgMgADMi1IgBgMIBQACIgDAMIhMgCgABqi/IAzgCIAYAAIAAAMIgYgBIgyACIgBgLg");
        this.shape_1.setTransform(4.65, 6.025);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#8FA3BD").s().p("AslCVQAfgjAhggQAaAjA0A7QgZAYgYAagAquBmQgSgYgPgQQAZgWAZgUIAXAeIA0BCQgbAVgaAXIgng6gAqLAHQAdgVAggTQAUAlArBCQgbAQgZASQgthBgbgggAo7gsQAsgYArgUQAWA+AVAyQgeAOggASQgog9gcgngAnEhnQApgSAogOIABAIIAZBvQgfAMgiAOIgqhxgAlGhGIgRhKIAUgGIA9gSIACAQIAMBrIgoALIgcAJIgKgtgAMWgiIAPgkIAAAoIgPgEgALEg3IAGgXIAWhfIBFARIgdBHIgRArIgzgNgAj0isQAogKApgIQANBTADAlQgqAJgnAKQgMhNgEgsgAJQhNIAdh2QAxAHAoAJIgfB2QgngJgwgHgAiAhkQAAgMgLhSQAngHAogFIAIgBIAJB4IgBAAQgqAGgoAIIgCgbgAHWhcIAUh4QA7AGAyAIIgdB2QgugHg2gFgAgZiMIgGhHIA0gFIAAAKQgBAaAFBVIguAGIgEgzgAFwhkIAXh5IBIAHIAHAAIgVB4QgkgEgtgCgAApjSIAAgIIAdgCIAwgDQAEA7AHA+IgyADIggACQgGhcAAgVgAD5hoIgBgrIAChOQA8AAAzADIgfB4IhRgCgACQjfIA6gCIAbAAIgDBNIACAsIgZgBIgyACIgJh4g");
        this.shape_2.setTransform(0, -2.85);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.a5, new cjs.Rectangle(-80.5, -25.5, 161.1, 51), null);


    (lib.a3 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#7187A1").s().p("AH+CQIgFhFQAmAFAmAAIAWBDIgVAAQgjAAglgDgAJkBQQAdgCAdgEIAfgKIARBHIgnAGIgsAFIgXhCgAGcCAIgkgJQADgeAFgmQAXAHAVAEIAtAJIAFA9IAAAIQgggFgigHgALWA3IA/gUIAABSQgVAHgXAFIgThKgAEeBZIgegMIAdg8IAZAKQAfALAbAJIgJBDQgigKgngPgACsAtIgbgKQAVgYAYgeIAEACIBHAaIgaA+IhDgagAsUgoIATgMQAdgTAhgPIAUBBQgZALgWAOQgcAQgaAWgAA0AEIAlg6IBJAZIgsA3IhCgWgAgrgYIAfg9IBPAYIggA9IhOgYgAiMgwQANgcALgjQAkAIAnAKIAFACIgZA+QgpgKgmgJgAqohiQAhgNAjgJIAGBEQgeAJgdAMIgPhDgAjwhCIAOhCQAjAFAmAIIgYBAQghgHgegEgApKh/QAZgFAagEIAQgDIgBBFIgEAAQgbAEgbAHIgIhEgAkkhJIgagCIAIhDIAZACIApAFQgHAkgFAeIgkgEgAnxhnIABgmQAqgFAtAAIgFAnIgDAcQgpABgmAEIgBgdgAmKhPIAEgyIAAgRIA5ACIgDBDQgegCgcAAg");
        this.shape.setTransform(0, 6.1404);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#8FA3BD").s().p("AH3CqIgLh8QAZADAYACQAKAqAaBRQgkAAgmgEgAI2A1QAsABAqgGIAWgDQAIAqARBMIgeAFQgfAEgeACIgqh5gAGuCdQgUgEgYgHQAIg1AOhDQAZAIAXAFIAHABIAJB9IgqgIgAK5AoQAxgMArgWIAACEQgeAMghAIIgdh2gAE6B5IgYgJIA0huIARAHIAfAKIgUB5QgagIgegLgADHBNIgCgBIBNhkIAtASIgxBuIhHgbgABfApQAdgwAgg7IBUAeIAKAEIhRBiIhKgZgAsUhYQAVgLAXgKQAPA5ASA8QghAPggATIgMAIgAgHAKIA1huIBUAaIg6BsIhPgYgAgmABQgmgKgkgIIAkh0IBGASIAXAHIgwBuIgHgBgArHh6QApgPAtgLIAAAKIALBwQgjAKghANIgdh3gAjfgmIAah2QAuAHAyALIgvBxQgngIgkgFgApXiFIgCgUIAugJIArgGQgEA4gCBDIgSADQgaAEgZAFIgMhkgAkcguIgYgCQAGg1AHhEIAYADIA4AHQgQBBgLA1IgqgFgAnqipQAqgEAtAAQgDA3AAAlIgCAdQgtAAgrAEQABg+AFg7gAmGg0QABg5AFhAQAeAAAfADQgGA8gDA8Ig6gCg");
        this.shape_1.setTransform(0, -4.425);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#BCC8CD").s().p("AH/CbIgBgKQAvAEAugBIAEAKIgYAAQgkAAgkgDgAJ7CSIAsgEIAngGIACAJIgoAGIgqAFIgDgKgAGaCKIgjgJIABgKIAkAJQAiAIAgAFIABAKQgigFgjgIgALpCCQAXgGAVgHIAAAKQgUAHgVAFIgDgJgAEbBjIgfgMIAEgJIAeAMQAnAOAiAKIgCAKQgigKgogPgAH5BMIgCgLQAmAEAkAAIAEAMQgmAAgmgFgAJgBFQAegBAfgFIAegFIACAHIgfAKQgdAEgdABIgEgLgACoA3IgfgLIAIgIIAbAKIBDAZIgEAJIhDgZgAGsA/QgVgEgXgHIACgLQAYAHAUAEIAqAIIABAMIgtgJgALWA1QAhgIAegMIAAACIg/AVIAAgDgAsUAqQAagVAcgRQAWgNAZgLIADAJQgXALgXANQgeASgcAYgAE2AbIgZgKIAFgKIAYAJQAeAMAaAIIgCALQgbgIgfgMgAAuANIAGgIIBCAWIgGAIIhCgWgADCgQIgEgCIABgBIAGgIIACAAIBHAbIgFAKIhHgagAgwgOIAFgJIBOAXIgFAIQgogLgmgLgAiRgmIAFgJQAmAIApALIgEAJQgpgLgngIgAqZgeQAdgMAegJIABAKQgeAJgbALIgDgJgABZg1IAGgKIBKAaIgHAJIhJgZgAsUg2IAMgIQAggTAhgPIAEALQghAPgdASIgTAMgAjyg4IACgKQAeAFAhAGIgEAKQgfgHgegEgApCg7QAbgGAbgEIAEgBIgBAKIgCAAQgbAFgaAGIgCgKgAklg/IgbgCIACgKIAaADIAkAEIgBAKIgkgFgAgMhUIAFgKIBPAYIgFAKIhPgYgAnwhJQAmgEApgBIgBAJQgoABgmAFIAAgKgAmMhFIABgFIABgEQAcAAAeACIAAAKQgegCgegBgAgphcQgngKgkgIIABgEIADgIQAkAJAmAKIAHACIgFAKIgFgBgAqqhsQAhgNAjgKIACAMQgjAJghANIgCgLgAjiiDIADgMQAkAGAnAIIgFALQgmgIgjgFgApLiJQAZgGAagEIASgDIgBAMIgQACQgaAEgZAGIgBgLgAkdiLIgZgDIACgLIAYACIAqAFIgCAMIgpgFgAnwiYQArgFAtAAIgBALQgtABgqAEIAAgLgAmGiSIAAgLIA6ACIgBAMIg5gDg");
        this.shape_2.setTransform(0, 6.0571);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.a3, new cjs.Rectangle(-78.9, -21.8, 157.9, 43.7), null);


    (lib.a2 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#7187A1").s().p("AKpEyIgJAAIhLgKIACg+QAsAEAvAAIAABEIgJAAgAHoEZIAJg+QAnAIApAFIgBAVIABAogAG4ETIgLgDIgZgHQAFgdAKgmIAdAJIAdAIIgDBAgAEgDZIAcg+QAoAVArAQIgPBCQgygRgugYgAC9CYIgFgEIAog2IAGAFQAhAaAkAVIgZA/QgsgZgpgggABlBNQAZgRAZgdQAeAcAaAWIgjA6QgggagngkgAAnARQAVgXAWgdIAsAqIgqA2IgtgsgAACgRIAAgBIgVgVIgVgPIAxgwIAnAjIAOANIgpA2IgTgRgAhwhqQAXgZAYgfQAdAVAeAZIgzAygAi2ifIgGgDQATgYAUgfIAAAAQAfARAeAVIgtA5gAkZjNIAgg8QAkAOAjASIgjA6QgigRgigNgAqxkDQAfgOAigKQAEAlAEAiIgZAHQgaAIgWAOgAldjhIAUhAQAYAFAZAIQgQAjgKAbQgVgGgWgFgApTj9IgGgjIAXgEQAWgFAWgDIAGBDQgZAEgZAGIgMADIgFghgAmKjpIghgEIAFhDIAlAEIAkAGIgRBBIgcgEgAn8j9IgGgxQAjgEAjABIgGBDQgbAAgcADIgDgSg");
        this.shape.setTransform(-0.05, 6.1136);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#BCC8CD").s().p("AJWE4IgBgJIAAgGIBLAJIAJAAIAJAAIAAAKQgvAAgtgEgAHmEoIACgOIBZAMIABAQQgvgFgtgJgAGqEaIgYgHIACgKIAZAHIALADIAiAFIAAANIgwgLgAEcDiIAEgJQAuAYAyASIgCAKQgzgSgvgZgAJXDrIAAgLQAsADAvAAIAAAMQgvAAgsgEgAHxDbIABgLQAnAIAoAFIAAAMQgpgFgngJgAC3ChIgEgEIAFgIIAFAEQApAgAsAZIgDAJQgugZgqghgAHADPIgdgIIADgLIAdAJIAbAHIgBALIgdgIgAE8CbIAFgKQAmAVArAPIgDALQgrgPgogWgABdBTIAIgFQAnAjAgAaIgFAJQgigcgoglgADmBjIgGgEIAHgJIAGAEQAgAZAjAUIgFALQgkgVghgagACXAfIAHgIQAeAbAZAVIgGAKQgagVgegdgAAhAZIAGgHIAtAsIgGAHIgtgsgABSgiIABgCIAGgIIAtAsIgIAIIgsgqgAgEgKIgpgmIAFgFIAVAPIAVAVIAAAAIATARIgGAIIgTgSgAAwhCIgngkIAJgIIAmAjIANAMIgHAKIgOgNgAhzhnIADgDIA3AoIgEAFQgbgWgbgUgAhBiiIAHgJQAeAWAdAZIgHAIQgegYgdgWgAi8iWIgHgDIAHgIIAGADIAxAlIgDAEQgagSgagPgAkdjEIAEgIQAiAMAiARIgFAJQghgRgigNgAqxi3QAWgOAagIIAZgHIACAIQgpAMgiAWgAiVjYIAAAAIAGgKQAfASAgAVIgIAJQgegVgfgRgAlgjXIADgJQAWAEAVAHIgEAJQgUgGgWgFgApOjbIAMgEQAZgFAZgEIABAJQgZAEgaAGIgKACIgCgIgAmLjfIghgEIABgJIAhADIAcAFIgCAJIgbgEgAn5jqQAcgDAbAAIAAAJQgbAAgbADIgBgJgAj5kJIAFgKQAlAOAkATIgHAKQgjgTgkgOgAqxkPQAegOAigJIABAMQgiAJgfAPgAlJkhIADgLQAaAGAYAIIgEALQgZgIgYgGgApakrIAYgEIArgIIABAMQgWADgWAEIgXAFIgBgMgAmBkrIglgEIABgLIAmADIAlAHIgDALIgkgGgAoDk5QAkgDAkABIgBALQgjgBgjADIgBgLg");
        this.shape_1.setTransform(-0.05, 6.0502);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#8FA3BD").s().p("AJXFJQADg6AGg/QAoAEAqAAIgBB5QguAAgsgEgAHyE5IARh4QAiAIAkAEQgHBCgBA3QgogEgngJgAHCEuIgdgJQANgzAUhCIAdAJIAIACQgJA7gEA/IgcgHgAFAD6IAzhvQAdAQAgANIgfB2QgqgPgngVgADtDEIgHgFQAjgwAig1IALAJQAUAQAVANQgcBAgUAxQgigUgggZgACeCAIAQgVQAXgeAfgxIABAAQAZAZAWASIg/BpQgagVgdgbgABYA8IBHhiIAwAtIhKBhIgtgsgAA4AeIgmgiIBYhUIAhAfIADADIhKBfIgMgLgAg6hCIAEgEIBFhcQAkAbAkAfIhWBVQgdgZgegWgAiPh5IANgXIAvhSQAoAXAoAcIhOBdQgfgVgfgSgAj0ipIAvhcIAJgRQAqARAqAXIhEBlQgjgSglgOgAqxkmQAcgKAdgHQACBCAFA5QgiAIgeAOgAlGjDIAlhzQAiAIAiAMQghA9gWAwQgZgIgZgGgApejwIgDhMIAegFIAugHQgDBFAAArIABALIgsAHIgXAEQgEgcAAgSgAl/jNIgmgEIABgUQAAgpAJg8IAsAFQAcAEAbAFQgUBCgPAzIgkgGgAoEjUQAAgjAGhTQAogDApACQgJBEgGA1QgjgBglADIAAgEg");
        this.shape_2.setTransform(-0.025, -4.4701);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.a2, new cjs.Rectangle(-69, -37.7, 138, 75.4), null);


    (lib.Tween6 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.instance = new lib.robot_arm_still();
        this.instance.parent = this;
        this.instance.setTransform(106.5, 9.95, 1, 1, 0, 0, 180);

        this.instance_1 = new lib.robot_arm_still();
        this.instance_1.parent = this;
        this.instance_1.setTransform(-106.5, 4.95);

        this.instance_2 = new lib.robot_eye();
        this.instance_2.parent = this;
        this.instance_2.setTransform(42.6, -15.15);
        this.instance_2.filters = [new cjs.ColorFilter(0, 0, 0, 1, 229, 229, 229, 0)];
        this.instance_2.cache(-35, -6, 71, 12);

        this.instance_3 = new lib.robot_eye();
        this.instance_3.parent = this;
        this.instance_3.setTransform(-47.4, -15.15);
        this.instance_3.filters = [new cjs.ColorFilter(0, 0, 0, 1, 229, 229, 229, 0)];
        this.instance_3.cache(-35, -6, 71, 12);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_3
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-160.9, -129.4, 321.9, 258.8);


    (lib.Tween5 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.instance = new lib.robot_arm_still();
        this.instance.parent = this;
        this.instance.setTransform(106.5, 9.95, 1, 1, 0, 0, 180);

        this.instance_1 = new lib.robot_arm_still();
        this.instance_1.parent = this;
        this.instance_1.setTransform(-106.5, 4.95);

        this.instance_2 = new lib.robot_eye();
        this.instance_2.parent = this;
        this.instance_2.setTransform(42.6, -15.15);
        this.instance_2.filters = [new cjs.ColorFilter(0, 0, 0, 1, 229, 229, 229, 0)];
        this.instance_2.cache(-35, -6, 71, 12);

        this.instance_3 = new lib.robot_eye();
        this.instance_3.parent = this;
        this.instance_3.setTransform(-47.4, -15.15);
        this.instance_3.filters = [new cjs.ColorFilter(0, 0, 0, 1, 229, 229, 229, 0)];
        this.instance_3.cache(-35, -6, 71, 12);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_3
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-160.9, -129.4, 321.9, 258.8);


    (lib.Symbol52 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // timeline functions:
        this.frame_11 = function() {
            /* stop();
             */
        }

        // actions tween:
        this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

        // Layer_6
        this.instance = new lib.Symbol51("synched", 0);
        this.instance.parent = this;
        this.instance.setTransform(-5.65, -2, 0.9979, 0.9979, -54.1703);
        this.instance._off = true;

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({
            _off: false
        }, 0).to({
            _off: true
        }, 2).wait(1));

        // Layer_5
        this.instance_1 = new lib.Symbol51("synched", 0);
        this.instance_1.parent = this;
        this.instance_1.setTransform(2.9, -5.1, 0.9944, 0.9944, 56.6772);
        this.instance_1._off = true;

        this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({
            _off: false
        }, 0).to({
            _off: true
        }, 2).wait(1));

        // Layer_4
        this.instance_2 = new lib.Symbol51("synched", 0);
        this.instance_2.parent = this;
        this.instance_2.setTransform(5.95, -0.65, 0.9969, 0.9969, 116.3176);
        this.instance_2._off = true;

        this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(9).to({
            _off: false
        }, 0).to({
            _off: true
        }, 2).wait(1));

        // Layer_3
        this.instance_3 = new lib.Symbol51("synched", 0);
        this.instance_3.parent = this;
        this.instance_3.setTransform(2.9, 2, 0.9984, 0.9984, 150.635);
        this.instance_3._off = true;

        this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(9).to({
            _off: false
        }, 0).to({
            _off: true
        }, 2).wait(1));

        // Layer_2
        this.instance_4 = new lib.Symbol51("synched", 0);
        this.instance_4.parent = this;
        this.instance_4.setTransform(-3.8, 1.55, 0.9995, 0.9995, -98.8141);
        this.instance_4._off = true;

        this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(9).to({
            _off: false
        }, 0).to({
            _off: true
        }, 2).wait(1));

        // Layer_1
        this.instance_5 = new lib.Symbol50("synched", 0);
        this.instance_5.parent = this;

        this.instance_6 = new lib.Symbol51("synched", 0);
        this.instance_6.parent = this;
        this.instance_6.setTransform(-2.65, -6.4);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_5
            }]
        }).to({
            state: [{
                t: this.instance_5
            }]
        }, 2).to({
            state: [{
                t: this.instance_5
            }]
        }, 1).to({
            state: [{
                t: this.instance_5
            }]
        }, 2).to({
            state: [{
                t: this.instance_5
            }]
        }, 1).to({
            state: [{
                t: this.instance_5
            }]
        }, 2).to({
            state: [{
                t: this.instance_6
            }]
        }, 1).to({
            state: []
        }, 2).wait(1));
        this.timeline.addTween(cjs.Tween.get(this.instance_5).to({
            startPosition: 0
        }, 2).to({
            scaleX: 1.8421,
            scaleY: 1.8421
        }, 1).to({
            startPosition: 0
        }, 2).to({
            scaleX: 2.4992,
            scaleY: 2.4992,
            rotation: -27.0763
        }, 1).to({
            startPosition: 0
        }, 2).to({
            _off: true
        }, 1).wait(3));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-7, -8.2, 14.4, 12.399999999999999);


    (lib.stars_blue = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 1
        this.instance = new lib.star1();
        this.instance.parent = this;
        this.instance.setTransform(340.2, 127.95, 0.3554, 0.3554, -54.8172);
        this.instance.alpha = 0.1992;

        this.instance_1 = new lib.star1();
        this.instance_1.parent = this;
        this.instance_1.setTransform(279.55, -1.5, 0.3554, 0.3554, -144.8157);
        this.instance_1.alpha = 0.1992;

        this.instance_2 = new lib.star1();
        this.instance_2.parent = this;
        this.instance_2.setTransform(-136.75, 125.1, 0.1242, 0.1242, -114.8076);
        this.instance_2.alpha = 0.1992;

        this.instance_3 = new lib.star1();
        this.instance_3.parent = this;
        this.instance_3.setTransform(46, 148.8, 0.3554, 0.3554, 155.1854);
        this.instance_3.alpha = 0.1992;

        this.instance_4 = new lib.star1();
        this.instance_4.parent = this;
        this.instance_4.setTransform(-310.85, -153.75, 0.2203, 0.2203, 176.4932);
        this.instance_4.alpha = 0.1992;

        this.instance_5 = new lib.star1();
        this.instance_5.parent = this;
        this.instance_5.setTransform(-345.55, 104.55, 0.2203, 0.2203, 86.4932);
        this.instance_5.alpha = 0.1992;

        this.instance_6 = new lib.star1();
        this.instance_6.parent = this;
        this.instance_6.setTransform(113.35, -19.85, 0.3559, 0.3559);
        this.instance_6.alpha = 0.1992;

        this.instance_7 = new lib.star1();
        this.instance_7.parent = this;
        this.instance_7.setTransform(29.6, 26.35, 0.1243, 0.1243, 90);
        this.instance_7.alpha = 0.1992;

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_7
            }, {
                t: this.instance_6
            }, {
                t: this.instance_5
            }, {
                t: this.instance_4
            }, {
                t: this.instance_3
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.stars_blue, new cjs.Rectangle(-368.1, -176.3, 733.3, 339.1), null);


    (lib.starflick = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 1
        this.instance = new lib.star1();
        this.instance.parent = this;
        this.instance.setTransform(447.55, -13.3, 0.3598, 0.3598, -54.8143);
        this.instance.alpha = 0.6992;

        this.instance_1 = new lib.star1();
        this.instance_1.parent = this;
        this.instance_1.setTransform(88.1, -227.35, 0.5078, 0.5078, -144.8146, 0, 0, -0.1, -0.1);
        this.instance_1.alpha = 0.6992;

        this.instance_2 = new lib.star1();
        this.instance_2.parent = this;
        this.instance_2.setTransform(-41, 63.4, 0.2843, 0.2843, -144.8165, 0, 0, -0.1, -0.1);
        this.instance_2.alpha = 0.1992;

        this.instance_3 = new lib.star1();
        this.instance_3.parent = this;
        this.instance_3.setTransform(291.9, 179.5, 0.5078, 0.5078, -144.8146);
        this.instance_3.alpha = 0.6992;

        this.instance_4 = new lib.star1();
        this.instance_4.parent = this;
        this.instance_4.setTransform(-159.3, 135.9, 0.3554, 0.3554, -114.8147);
        this.instance_4.alpha = 0.6992;

        this.instance_5 = new lib.star1();
        this.instance_5.parent = this;
        this.instance_5.setTransform(-446.7, -16.8, 0.5083, 0.5083, 86.4945, 0, 0, -0.1, 0);
        this.instance_5.alpha = 0.6992;

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_5
            }, {
                t: this.instance_4
            }, {
                t: this.instance_3
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.starflick, new cjs.Rectangle(-498.9, -263, 971.7, 428), null);


    (lib.spots = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Symbol_52
        this.instance = new lib.Symbol52();
        this.instance.parent = this;
        this.instance.setTransform(-23.1, -1.05, 0.7241, 0.7241);
        this.instance._off = true;

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(5).to({
            _off: false
        }, 0).wait(10));

        // Symbol_52
        this.instance_1 = new lib.Symbol52();
        this.instance_1.parent = this;
        this.instance_1.setTransform(11.9, -21.35);
        this.instance_1._off = true;

        this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(5).to({
            _off: false
        }, 0).wait(10));

        // Symbol_52
        this.instance_2 = new lib.Symbol52();
        this.instance_2.parent = this;
        this.instance_2.setTransform(22.55, -19.75);
        this.instance_2._off = true;

        this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2).to({
            _off: false
        }, 0).wait(13));

        // Symbol_52
        this.instance_3 = new lib.Symbol52();
        this.instance_3.parent = this;
        this.instance_3.setTransform(-15.75, -36.3);

        this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-24.5, -37.7, 49, 37.7);


    (lib.robot_2 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // timeline functions:
        this.frame_0 = function() {
            playSound("smooth_scroll05");
        }
        this.frame_4 = function() {
            this.stop();
        }

        // actions tween:
        this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4).call(this.frame_4).wait(1));

        // Layer_5
        this.instance = new lib.Symbol226("synched", 0);
        this.instance.parent = this;
        this.instance.setTransform(-0.1, -17.4, 1, 1, 0, 0, 0, -0.1, -17.4);

        this.instance_1 = new lib.Symbol225("synched", 0);
        this.instance_1.parent = this;
        this.instance_1.setTransform(-0.8, -17.4, 1, 1, 0, 0, 0, -0.8, -17.4);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance
            }]
        }).to({
            state: [{
                t: this.instance_1
            }]
        }, 3).to({
            state: []
        }, 1).wait(1));
        this.timeline.addTween(cjs.Tween.get(this.instance).to({
            _off: true,
            regX: -0.8,
            x: -0.8
        }, 3).wait(2));

        // Layer_6
        this.instance_2 = new lib.toth();
        this.instance_2.parent = this;
        this.instance_2.setTransform(70.1, 3.35, 0.9605, 0.9605);

        this.instance_3 = new lib.toth();
        this.instance_3.parent = this;
        this.instance_3.setTransform(57.3, 3.35, 0.9605, 0.9605);

        this.instance_4 = new lib.toth();
        this.instance_4.parent = this;
        this.instance_4.setTransform(44.45, 3.35, 0.9605, 0.9605);

        this.instance_5 = new lib.toth();
        this.instance_5.parent = this;
        this.instance_5.setTransform(31.35, 3.35, 0.9605, 0.9605);

        this.instance_6 = new lib.toth();
        this.instance_6.parent = this;
        this.instance_6.setTransform(18.55, 3.35, 0.9605, 0.9605);

        this.instance_7 = new lib.toth();
        this.instance_7.parent = this;
        this.instance_7.setTransform(5.7, 3.35, 0.9605, 0.9605);

        this.instance_8 = new lib.toth();
        this.instance_8.parent = this;
        this.instance_8.setTransform(-7, 3.35, 0.9605, 0.9605);

        this.instance_9 = new lib.toth();
        this.instance_9.parent = this;
        this.instance_9.setTransform(-19.9, 3.35, 0.9605, 0.9605);

        this.instance_10 = new lib.toth();
        this.instance_10.parent = this;
        this.instance_10.setTransform(-32.65, 3.35, 0.9605, 0.9605);

        this.instance_11 = new lib.toth();
        this.instance_11.parent = this;
        this.instance_11.setTransform(-45.75, 3.35, 0.9605, 0.9605);

        this.instance_12 = new lib.toth();
        this.instance_12.parent = this;
        this.instance_12.setTransform(-58.65, 3.35, 0.9605, 0.9605);

        this.instance_13 = new lib.toth();
        this.instance_13.parent = this;
        this.instance_13.setTransform(-71.4, 3.35, 0.9605, 0.9605);

        this.instance_14 = new lib.toth();
        this.instance_14.parent = this;
        this.instance_14.setTransform(70.25, -9.65, 0.9605, 0.9605);

        this.instance_15 = new lib.toth();
        this.instance_15.parent = this;
        this.instance_15.setTransform(57.45, -9.65, 0.9605, 0.9605);

        this.instance_16 = new lib.toth();
        this.instance_16.parent = this;
        this.instance_16.setTransform(44.6, -9.65, 0.9605, 0.9605);

        this.instance_17 = new lib.toth();
        this.instance_17.parent = this;
        this.instance_17.setTransform(31.5, -9.65, 0.9605, 0.9605);

        this.instance_18 = new lib.toth();
        this.instance_18.parent = this;
        this.instance_18.setTransform(18.7, -9.65, 0.9605, 0.9605);

        this.instance_19 = new lib.toth();
        this.instance_19.parent = this;
        this.instance_19.setTransform(5.85, -9.65, 0.9605, 0.9605);

        this.instance_20 = new lib.toth();
        this.instance_20.parent = this;
        this.instance_20.setTransform(-6.85, -9.65, 0.9605, 0.9605);

        this.instance_21 = new lib.toth();
        this.instance_21.parent = this;
        this.instance_21.setTransform(-19.75, -9.65, 0.9605, 0.9605);

        this.instance_22 = new lib.toth();
        this.instance_22.parent = this;
        this.instance_22.setTransform(-32.5, -9.65, 0.9605, 0.9605);

        this.instance_23 = new lib.toth();
        this.instance_23.parent = this;
        this.instance_23.setTransform(-45.6, -9.65, 0.9605, 0.9605);

        this.instance_24 = new lib.toth();
        this.instance_24.parent = this;
        this.instance_24.setTransform(-58.5, -9.65, 0.9605, 0.9605);

        this.instance_25 = new lib.toth();
        this.instance_25.parent = this;
        this.instance_25.setTransform(-71.25, -9.65, 0.9605, 0.9605);

        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AMXCxI4tAAIAAlhIYtAAg");
        this.shape.setTransform(-0.65, -3.125);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#000000").s().p("AsWCxIAAlhIYsAAIAAFhg");
        this.shape_1.setTransform(-0.65, -3.125);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: []
        }).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }, {
                t: this.instance_25
            }, {
                t: this.instance_24
            }, {
                t: this.instance_23
            }, {
                t: this.instance_22
            }, {
                t: this.instance_21
            }, {
                t: this.instance_20
            }, {
                t: this.instance_19
            }, {
                t: this.instance_18
            }, {
                t: this.instance_17
            }, {
                t: this.instance_16
            }, {
                t: this.instance_15
            }, {
                t: this.instance_14
            }, {
                t: this.instance_13
            }, {
                t: this.instance_12
            }, {
                t: this.instance_11
            }, {
                t: this.instance_10
            }, {
                t: this.instance_9
            }, {
                t: this.instance_8
            }, {
                t: this.instance_7
            }, {
                t: this.instance_6
            }, {
                t: this.instance_5
            }, {
                t: this.instance_4
            }, {
                t: this.instance_3
            }, {
                t: this.instance_2
            }]
        }, 4).wait(1));

        // Layer_1
        this.instance_26 = new lib.lights_change();
        this.instance_26.parent = this;
        this.instance_26.setTransform(-54, 114.35, 0.6141, 0.6141, 0, -4.0337, 175.9663);

        this.instance_27 = new lib.lights_change();
        this.instance_27.parent = this;
        this.instance_27.setTransform(49, 114.35, 0.6141, 0.6141, -175.9663);

        this.instance_28 = new lib.lights_change();
        this.instance_28.parent = this;
        this.instance_28.setTransform(-2, 114.35, 0.6141, 0.6141, 4.0337);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_28
            }, {
                t: this.instance_27
            }, {
                t: this.instance_26
            }]
        }).wait(5));

        // Layer_7
        this.instance_29 = new lib.rob_1();
        this.instance_29.parent = this;
        this.instance_29.setTransform(-85, -127, 1.02, 1.02);

        this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(5));

        // Layer_3
        this.instance_30 = new lib.robot_arm_still();
        this.instance_30.parent = this;
        this.instance_30.setTransform(106.5, -19.55, 1, 1, 0, 0, 180);

        this.instance_31 = new lib.robot_arm_still();
        this.instance_31.parent = this;
        this.instance_31.setTransform(-106.5, -24.55);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_31
            }, {
                t: this.instance_30
            }]
        }).to({
            state: [{
                t: this.instance_31
            }, {
                t: this.instance_30
            }]
        }, 4).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-160.9, -158.9, 321.9, 346.1);


    (lib.robot_11 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_2
        this.instance = new lib.lights_change();
        this.instance.parent = this;
        this.instance.setTransform(-54, 114.35, 0.6141, 0.6141, 0, -4.0337, 175.9663);

        this.instance_1 = new lib.lights_change();
        this.instance_1.parent = this;
        this.instance_1.setTransform(49, 114.35, 0.6141, 0.6141, -175.9663);

        this.instance_2 = new lib.lights_change();
        this.instance_2.parent = this;
        this.instance_2.setTransform(-2, 114.35, 0.6141, 0.6141, 4.0337);

        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AjAgeIGBAAIAAA9ImBAAg");
        this.shape.setTransform(-0.15, -17.375);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#000000").s().p("AjAAfIAAg9IGBAAIAAA9g");
        this.shape_1.setTransform(-0.15, -17.375);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

        // Layer_3
        this.instance_3 = new lib.rob_1();
        this.instance_3.parent = this;
        this.instance_3.setTransform(-85, -127, 1.02, 1.02);

        this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

        // Layer_1
        this.instance_4 = new lib.electric();
        this.instance_4.parent = this;
        this.instance_4.setTransform(92, -165.4, 0.3704, 1.0849, 0, 15.0004, -165.0009);
        this.instance_4.alpha = 0.5508;

        this.instance_5 = new lib.electric();
        this.instance_5.parent = this;
        this.instance_5.setTransform(-93, -165.4, 0.3447, 1.0849, -15.0004);
        this.instance_5.alpha = 0.5508;

        this.instance_6 = new lib.robot_arm_still();
        this.instance_6.parent = this;
        this.instance_6.setTransform(106.5, -24.3, 1, 1, 0, 0, 180);

        this.instance_7 = new lib.robot_arm_still();
        this.instance_7.parent = this;
        this.instance_7.setTransform(-106.5, -29.3);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_7
            }, {
                t: this.instance_6
            }, {
                t: this.instance_5
            }, {
                t: this.instance_4
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.robot_11, new cjs.Rectangle(-160.9, -181.4, 321.9, 368.6), null);


    (lib.robot_1 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_2
        this.instance = new lib.lights_change();
        this.instance.parent = this;
        this.instance.setTransform(-54, 114.35, 0.6141, 0.6141, 0, -4.0337, 175.9663);

        this.instance_1 = new lib.lights_change();
        this.instance_1.parent = this;
        this.instance_1.setTransform(49, 114.35, 0.6141, 0.6141, -175.9663);

        this.instance_2 = new lib.lights_change();
        this.instance_2.parent = this;
        this.instance_2.setTransform(-2, 114.35, 0.6141, 0.6141, 4.0337);

        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AjAgeIGBAAIAAA9ImBAAg");
        this.shape.setTransform(-0.15, -17.375);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#000000").s().p("AjAAfIAAg9IGBAAIAAA9g");
        this.shape_1.setTransform(-0.15, -17.375);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

        // Layer_3
        this.instance_3 = new lib.rob_1();
        this.instance_3.parent = this;
        this.instance_3.setTransform(-85, -127, 1.02, 1.02);

        this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

        // Layer_1
        this.instance_4 = new lib.robot_arm_still();
        this.instance_4.parent = this;
        this.instance_4.setTransform(-44.55, 166.65, 0.9982, 0.9982, 0, 138.8645, -41.1355);

        this.instance_5 = new lib.robot_arm_still();
        this.instance_5.parent = this;
        this.instance_5.setTransform(45.5, 166.65, 0.9982, 0.9982, -138.8645);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_5
            }, {
                t: this.instance_4
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.robot_1, new cjs.Rectangle(-163.9, -127, 328.8, 407.3), null);


    (lib.nextBT = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.instance = new lib.playAgain();
        this.instance.parent = this;
        this.instance.setTransform(2.65, 27.55, 0.687, 0.687);
        new cjs.ButtonHelper(this.instance, 0, 1, 2, false, new lib.playAgain(), 3);

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

    }).prototype = getMCSymbolPrototype(lib.nextBT, new cjs.Rectangle(-42.1, -40.2, 84.30000000000001, 80.5), null);


    (lib.met = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.instance = new lib.meteorflicker();
        this.instance.parent = this;
        this.instance.setTransform(-93.35, 17.65, 1.4244, 1.4244);
        this.instance.alpha = 0.6992;

        this.instance_1 = new lib.meteorball();
        this.instance_1.parent = this;
        this.instance_1.setTransform(-85.2, 16.8);

        this.instance_2 = new lib.meteor_spark();
        this.instance_2.parent = this;
        this.instance_2.setTransform(-100.65, 15.9, 1.282, 1.282);

        this.instance_3 = new lib.met_tail();
        this.instance_3.parent = this;
        this.instance_3.setTransform(19.65, -11.4);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_3
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.met, new cjs.Rectangle(-159.8, -49.5, 292.70000000000005, 111.7), null);


    (lib.frog2 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_4
        this.instance = new lib.robot_11();
        this.instance.parent = this;
        this.instance.setTransform(0, 0.75, 0.6, 0.6, 0, 0, 0, 0, 0.3);

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-96.5, -108.3, 193, 221.2);


    (lib.frog = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_4
        this.instance = new lib.robot_1();
        this.instance.parent = this;
        this.instance.setTransform(0, 0.75, 0.6, 0.6, 0, 0, 0, 0, 0.3);

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-98.3, -75.6, 197.2, 244.29999999999998);


    (lib.metcopy2 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_2
        this.instance = new lib.light_mc_1("synched", 0);
        this.instance.parent = this;
        this.instance.setTransform(-16.75, -22.45, 2.2499, 2.2499, -28.8303, 0, 0, 1014.4, 162.3);

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(5));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-192.8, -150.9, 346.8, 274.7);


    (lib.background_all = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 2
        this.instance = new lib.text();
        this.instance.parent = this;
        this.instance.setTransform(-64.85, -1323.1);

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

        // Layer 1
        this.instance_1 = new lib.Bitmap3();
        this.instance_1.parent = this;
        this.instance_1.setTransform(-745, -1969);

        this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

    }).prototype = getMCSymbolPrototype(lib.background_all, new cjs.Rectangle(-745, -1969, 1489, 2301), null);


    (lib.arm_3 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_4
        this.instance = new lib.a14();
        this.instance.parent = this;
        this.instance.setTransform(-424.1, -77, 1, 1, 90);

        this.instance_1 = new lib.a13();
        this.instance_1.parent = this;
        this.instance_1.setTransform(-435.85, -91.9, 1, 1, 90);

        this.shape = new cjs.Shape();
        this.shape.graphics.f("#7187A1").s().p("AghACIAAgDIBDAAIAAADg");
        this.shape.setTransform(-134.625, 131.575);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#BCC8CD").s().p("AAhACIAAgDIAMAAIgBADgAgsACIAAgDIAKAAIgBADg");
        this.shape_1.setTransform(-134.5, 131.575);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#8FA3BD").s().p("Ag9ACIABgDIB6AAIgBADg");
        this.shape_2.setTransform(-123.85, 131.575);

        this.instance_2 = new lib.a12();
        this.instance_2.parent = this;
        this.instance_2.setTransform(-452.9, -91.1, 1, 1, 90);

        this.instance_3 = new lib.a11();
        this.instance_3.parent = this;
        this.instance_3.setTransform(-467.3, -83.2, 1, 1, 90);

        this.instance_4 = new lib.a9();
        this.instance_4.parent = this;
        this.instance_4.setTransform(-467.75, -85, 1, 1, 90);

        this.instance_5 = new lib.a6();
        this.instance_5.parent = this;
        this.instance_5.setTransform(-457.65, -86.7, 1, 1, 90);

        this.instance_6 = new lib.a5();
        this.instance_6.parent = this;
        this.instance_6.setTransform(-450.9, -100.55, 1, 1, 90);

        this.instance_7 = new lib.a3();
        this.instance_7.parent = this;
        this.instance_7.setTransform(-436, -98.95, 1, 1, 90);

        this.instance_8 = new lib.a2();
        this.instance_8.parent = this;
        this.instance_8.setTransform(-417.1, -88.95, 1, 1, 90);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance
            }]
        }).to({
            state: [{
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }, {
                t: this.instance_1
            }]
        }, 1).to({
            state: [{
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }, {
                t: this.instance_2
            }]
        }, 1).to({
            state: [{
                t: this.instance_3
            }]
        }, 1).to({
            state: [{
                t: this.instance_4
            }]
        }, 1).to({
            state: [{
                t: this.instance_5
            }]
        }, 1).to({
            state: [{
                t: this.instance_6
            }]
        }, 1).to({
            state: [{
                t: this.instance_7
            }]
        }, 1).to({
            state: [{
                t: this.instance_8
            }]
        }, 1).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-501.3, -181.1, 383.70000000000005, 312.9);


    (lib.ant = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.instance = new lib.antennalight();
        this.instance.parent = this;
        this.instance.setTransform(0, -32.3, 0.6, 0.6);

        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AAAFHIAAqN");
        this.shape.setTransform(0, 2.375);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape
            }, {
                t: this.instance
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.ant, new cjs.Rectangle(-3.3, -35.6, 6.6, 71.7), null);


    (lib.Tween2 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.instance = new lib.lights_change();
        this.instance.parent = this;
        this.instance.setTransform(-54.2, 124.25, 0.6141, 0.6141, 0, -4.0337, 175.9663);

        this.instance_1 = new lib.lights_change();
        this.instance_1.parent = this;
        this.instance_1.setTransform(48.8, 124.25, 0.6141, 0.6141, -175.9663);

        this.instance_2 = new lib.lights_change();
        this.instance_2.parent = this;
        this.instance_2.setTransform(-2.2, 124.25, 0.6141, 0.6141, 4.0337);

        this.instance_3 = new lib.electric();
        this.instance_3.parent = this;
        this.instance_3.setTransform(92, -150.65, 0.3704, 1.0849, 0, 15.0004, -165.0009);
        this.instance_3.alpha = 0.5508;

        this.instance_4 = new lib.electric();
        this.instance_4.parent = this;
        this.instance_4.setTransform(-93, -150.65, 0.3447, 1.0849, -15.0004);
        this.instance_4.alpha = 0.5508;

        this.instance_5 = new lib.ant();
        this.instance_5.parent = this;
        this.instance_5.setTransform(-72.85, -74.5, 1, 1, 0, 0, 0, 0, 0.2);

        this.instance_6 = new lib.ant();
        this.instance_6.parent = this;
        this.instance_6.setTransform(67.1, -74.5, 1, 1, 0, 0, 0, 0, 0.2);

        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AEGhaQgFAJgBALQgBAGAAAGQAAAiAYAYQAZAYAiAAQAhAAAZgYQAYgYAAgiQAAgGAAgGQgCgLgFgJQgFgOgMgMQgZgYghAAQgiAAgZAYQgMAMgFAOIoGAAAGdhaIDUAAIAADnIzhAAIAAjnIDYAAQAGgOAMgMQAYgYAiAAQAiAAAYAYQAMAMAGAOQAEAJACALQABAGAAAGQAAAigZAYQgYAYgiAAQgiAAgYgYQgYgYAAgiQAAgGABgGQABgLAEgJ");
        this.shape.setTransform(-3.6, -45.875);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#7187A1").s().p("ApwB0IAAjnIDYAAQgDAJgCALIgBAMQAAAiAYAYQAYAZAjAAQAhAAAYgZQAZgYAAgiIAAgMQgCgLgFgJIIGAAQgEAJgCALIgBAMQAAAiAYAYQAYAZAiAAQAjAAAXgZQAZgYAAgiIgBgMQgBgLgFgJIDUAAIAADng");
        this.shape_1.setTransform(-3.6, -43.375);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#00FFFF").s().p("AEUAXQgYgXAAgiIABgNICkAAIABANQAAAigZAXQgYAZgiAAQgiAAgZgZgAmIAXQgYgXAAgiIAAgNICkAAIAAANQABAigZAXQgYAZgiAAQgiAAgYgZg");
        this.shape_2.setTransform(-3.35, -48.25);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#8FA3BD").s().p("AD9AjQACgKAEgKQAGgOALgLQAZgYAiAAQAiAAAYAYQAMALAGAOQAEAKACAKgAmgAjQACgKAEgKQAGgOALgLQAZgYAiAAQAiAAAYAYQAMALAGAOQAEAKACAKg");
        this.shape_3.setTransform(-3.325, -56.5);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }, {
                t: this.instance_6
            }, {
                t: this.instance_5
            }, {
                t: this.instance_4
            }, {
                t: this.instance_3
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-109.3, -166.7, 218.6, 333.4);


    (lib.Tween1 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.instance = new lib.lights_change();
        this.instance.parent = this;
        this.instance.setTransform(-54.25, 124.15, 0.6141, 0.6141, 0, -4.0337, 175.9663);

        this.instance_1 = new lib.lights_change();
        this.instance_1.parent = this;
        this.instance_1.setTransform(48.75, 124.15, 0.6141, 0.6141, -175.9663);

        this.instance_2 = new lib.lights_change();
        this.instance_2.parent = this;
        this.instance_2.setTransform(-2.25, 124.15, 0.6141, 0.6141, 4.0337);

        this.instance_3 = new lib.electric();
        this.instance_3.parent = this;
        this.instance_3.setTransform(92, -150.5, 0.3704, 1.0849, 0, 15.0004, -165.0009);
        this.instance_3.alpha = 0.5508;

        this.instance_4 = new lib.electric();
        this.instance_4.parent = this;
        this.instance_4.setTransform(-93, -150.5, 0.3447, 1.0849, -15.0004);
        this.instance_4.alpha = 0.5508;

        this.instance_5 = new lib.ant();
        this.instance_5.parent = this;
        this.instance_5.setTransform(-72.85, -74.35, 1, 1, 0, 0, 0, 0, 0.2);

        this.instance_6 = new lib.ant();
        this.instance_6.parent = this;
        this.instance_6.setTransform(67.1, -74.35, 1, 1, 0, 0, 0, 0, 0.2);

        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AGdhaQgFgOgMgMQgZgYghAAQgiAAgZAYQgMAMgFAOQgFAJgBALQgBAGAAAGQAAAiAYAYQAZAYAiAAQAhAAAZgYQAYgYAAgiQAAgGAAgGQgCgLgFgJIDUAAIAADnIzhAAIAAjnIDYAAQAGgOAMgMQAYgYAiAAQAiAAAYAYQAMAMAGAOQAEAJACALQABAGAAAGQAAAigZAYQgYAYgiAAQgiAAgYgYQgYgYAAgiQAAgGABgGQABgLAEgJAEGhaIoGAA");
        this.shape.setTransform(-3.6, -45.725);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#00FFFF").s().p("AEUAXQgYgXAAgiIABgNICkAAIABANQAAAigZAXQgYAYgiABQgigBgZgYgAmIAXQgYgXAAgiIAAgNICkAAIAAANQABAigZAXQgYAYgiABQgigBgYgYg");
        this.shape_1.setTransform(-3.35, -48.1);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#7187A1").s().p("ApwB0IAAjnIDYAAQgDAJgCALIgBAMQAAAiAYAYQAYAZAjAAQAhAAAYgZQAZgYAAgiIAAgMQgCgLgFgJIIGAAQgEAJgCALIgBAMQAAAiAYAYQAYAZAiAAQAjAAAXgZQAZgYAAgiIgBgMQgBgLgFgJIDUAAIAADng");
        this.shape_2.setTransform(-3.6, -43.225);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#8FA3BD").s().p("AD9AjQACgLAEgJQAGgOALgLQAZgYAiAAQAiAAAYAYQAMALAGAOQAEAJACALgAmgAjQACgLAEgJQAGgOALgLQAZgYAiAAQAiAAAYAYQAMALAGAOQAEAJACALg");
        this.shape_3.setTransform(-3.325, -56.35);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }, {
                t: this.instance_6
            }, {
                t: this.instance_5
            }, {
                t: this.instance_4
            }, {
                t: this.instance_3
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-109.3, -166.5, 218.6, 333.1);


    (lib.stars = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 1
        this.instance = new lib.stars_blue();
        this.instance.parent = this;
        this.instance.setTransform(-350, -51.75);
        this.instance.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 45.9, 61.2, 76.5, 0)];
        this.instance.cache(-370, -178, 737, 343);

        this.instance_1 = new lib.starflick();
        this.instance_1.parent = this;
        this.instance_1.setTransform(-164.65, 1.15);

        this.instance_2 = new lib.star1();
        this.instance_2.parent = this;
        this.instance_2.setTransform(142.85, -67.05, 0.1242, 0.1242, -54.8118);
        this.instance_2.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_2.cache(-52, 68, 34, 35);

        this.instance_3 = new lib.star1();
        this.instance_3.parent = this;
        this.instance_3.setTransform(237.2, 34.1, 0.0595, 0.0595, -54.8276);
        this.instance_3.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_3.cache(-52, 68, 34, 35);

        this.instance_4 = new lib.star1();
        this.instance_4.parent = this;
        this.instance_4.setTransform(293.1, 52.95, 0.22, 0.22, -54.8143);
        this.instance_4.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_4.cache(-52, 68, 34, 35);

        this.instance_5 = new lib.star1();
        this.instance_5.parent = this;
        this.instance_5.setTransform(290.35, -87.2, 0.1242, 0.1242, -54.8118);
        this.instance_5.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_5.cache(-52, 68, 34, 35);

        this.instance_6 = new lib.star1();
        this.instance_6.parent = this;
        this.instance_6.setTransform(180.9, 113.9, 0.22, 0.22, -54.8143);
        this.instance_6.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 45.9, 76.5, 76.5, 0)];
        this.instance_6.cache(-52, 68, 34, 35);

        this.instance_7 = new lib.star1();
        this.instance_7.parent = this;
        this.instance_7.setTransform(-6.5, 14.85, 0.1242, 0.1242, -144.8118);
        this.instance_7.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_7.cache(-52, 68, 34, 35);

        this.instance_8 = new lib.star1();
        this.instance_8.parent = this;
        this.instance_8.setTransform(94.55, -79.5, 0.0595, 0.0595, -144.8276);
        this.instance_8.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_8.cache(-52, 68, 34, 35);

        this.instance_9 = new lib.star1();
        this.instance_9.parent = this;
        this.instance_9.setTransform(113.45, -135.4, 0.22, 0.22, -144.8143);
        this.instance_9.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_9.cache(-52, 68, 34, 35);

        this.instance_10 = new lib.star1();
        this.instance_10.parent = this;
        this.instance_10.setTransform(-7, -46.45, 0.1242, 0.1242, -144.8118);
        this.instance_10.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_10.cache(-52, 68, 34, 35);

        this.instance_11 = new lib.star1();
        this.instance_11.parent = this;
        this.instance_11.setTransform(-68.4, 149.3, 0.2519, 0.2519, -144.8146);
        this.instance_11.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_11.cache(-52, 68, 34, 35);

        this.instance_12 = new lib.star1();
        this.instance_12.parent = this;
        this.instance_12.setTransform(35.4, 196.2, 0.22, 0.22, -144.8143);
        this.instance_12.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_12.cache(-52, 68, 34, 35);

        this.instance_13 = new lib.star1();
        this.instance_13.parent = this;
        this.instance_13.setTransform(-20.35, -47.6, 0.1243, 0.1243);
        this.instance_13.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_13.cache(-52, 68, 34, 35);

        this.instance_14 = new lib.star1();
        this.instance_14.parent = this;
        this.instance_14.setTransform(-31.8, 144.6, 0.2203, 0.2203);
        this.instance_14.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_14.cache(-52, 68, 34, 35);

        this.instance_15 = new lib.star1();
        this.instance_15.parent = this;
        this.instance_15.setTransform(15.4, 2.3, 0.1243, 0.1243);
        this.instance_15.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_15.cache(-52, 68, 34, 35);

        this.instance_16 = new lib.star1();
        this.instance_16.parent = this;
        this.instance_16.setTransform(166.55, -237.75, 0.3598, 0.3598, -54.8143);
        this.instance_16.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_16.cache(-52, 68, 34, 35);

        this.instance_17 = new lib.star1();
        this.instance_17.parent = this;
        this.instance_17.setTransform(-32.3, -233.8, 0.1242, 0.1242, -54.8118);
        this.instance_17.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_17.cache(-52, 68, 34, 35);

        this.instance_18 = new lib.star1();
        this.instance_18.parent = this;
        this.instance_18.setTransform(62.05, -132.65, 0.0595, 0.0595, -54.8276);
        this.instance_18.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_18.cache(-52, 68, 34, 35);

        this.instance_19 = new lib.star1();
        this.instance_19.parent = this;
        this.instance_19.setTransform(28.95, -234.3, 0.1242, 0.1242, -54.8118);
        this.instance_19.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_19.cache(-52, 68, 34, 35);

        this.instance_20 = new lib.star1();
        this.instance_20.parent = this;
        this.instance_20.setTransform(5.75, -52.85, 0.22, 0.22, -54.8143);
        this.instance_20.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 45.9, 76.5, 76.5, 0)];
        this.instance_20.cache(-52, 68, 34, 35);

        this.instance_21 = new lib.star1();
        this.instance_21.parent = this;
        this.instance_21.setTransform(-181.65, -151.9, 0.1242, 0.1242, -144.8118);
        this.instance_21.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_21.cache(-52, 68, 34, 35);

        this.instance_22 = new lib.star1();
        this.instance_22.parent = this;
        this.instance_22.setTransform(-80.6, -246.25, 0.0595, 0.0595, -144.8276);
        this.instance_22.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_22.cache(-52, 68, 34, 35);

        this.instance_23 = new lib.star1();
        this.instance_23.parent = this;
        this.instance_23.setTransform(-61.7, -302.15, 0.22, 0.22, -144.8143);
        this.instance_23.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_23.cache(-52, 68, 34, 35);

        this.instance_24 = new lib.star1();
        this.instance_24.parent = this;
        this.instance_24.setTransform(-182.15, -213.2, 0.1242, 0.1242, -144.8118);
        this.instance_24.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_24.cache(-52, 68, 34, 35);

        this.instance_25 = new lib.star1();
        this.instance_25.parent = this;
        this.instance_25.setTransform(-0.7, -189.95, 0.22, 0.22, -144.8143);
        this.instance_25.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 45.9, 76.5, 76.5, 0)];
        this.instance_25.cache(-52, 68, 34, 35);

        this.instance_26 = new lib.star1();
        this.instance_26.parent = this;
        this.instance_26.setTransform(29.7, 172.7, 0.3598, 0.3598, -54.8143);
        this.instance_26.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_26.cache(-52, 68, 34, 35);

        this.instance_27 = new lib.star1();
        this.instance_27.parent = this;
        this.instance_27.setTransform(-110.35, 97.8, 0.1242, 0.1242, -54.8118);
        this.instance_27.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_27.cache(-52, 68, 34, 35);

        this.instance_28 = new lib.star1();
        this.instance_28.parent = this;
        this.instance_28.setTransform(-16, 198.95, 0.0595, 0.0595, -54.8276);
        this.instance_28.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_28.cache(-52, 68, 34, 35);

        this.instance_29 = new lib.star1();
        this.instance_29.parent = this;
        this.instance_29.setTransform(-49.1, 97.3, 0.1242, 0.1242, -54.8118);
        this.instance_29.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_29.cache(-52, 68, 34, 35);

        this.instance_30 = new lib.star1();
        this.instance_30.parent = this;
        this.instance_30.setTransform(-72.3, 278.75, 0.22, 0.22, -54.8143);
        this.instance_30.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 45.9, 76.5, 76.5, 0)];
        this.instance_30.cache(-52, 68, 34, 35);

        this.instance_31 = new lib.star1();
        this.instance_31.parent = this;
        this.instance_31.setTransform(-649, 191.6, 0.3554, 0.3554, -54.8172);

        this.instance_32 = new lib.star1();
        this.instance_32.parent = this;
        this.instance_32.setTransform(-158.65, 85.35, 0.0595, 0.0595, -144.8276);
        this.instance_32.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_32.cache(-52, 68, 34, 35);

        this.instance_33 = new lib.star1();
        this.instance_33.parent = this;
        this.instance_33.setTransform(-139.75, 29.45, 0.176, 0.176, -144.8151);
        this.instance_33.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 0, 30.6, 76.5, 0)];
        this.instance_33.cache(-52, 68, 34, 35);

        this.instance_34 = new lib.star1();
        this.instance_34.parent = this;
        this.instance_34.setTransform(-260.2, 118.4, 0.1242, 0.1242, -144.8118);
        this.instance_34.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_34.cache(-52, 68, 34, 35);

        this.instance_35 = new lib.star1();
        this.instance_35.parent = this;
        this.instance_35.setTransform(-78.75, 141.65, 0.22, 0.22, -144.8143);
        this.instance_35.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 45.9, 76.5, 76.5, 0)];
        this.instance_35.cache(-52, 68, 34, 35);

        this.instance_36 = new lib.star1();
        this.instance_36.parent = this;
        this.instance_36.setTransform(-352, 42.25, 0.0595, 0.0595, -114.8182);
        this.instance_36.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_36.cache(-52, 68, 34, 35);

        this.instance_37 = new lib.star1();
        this.instance_37.parent = this;
        this.instance_37.setTransform(-456.55, 20.05, 0.1242, 0.1242, -114.8076);
        this.instance_37.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_37.cache(-52, 68, 34, 35);

        this.instance_38 = new lib.star1();
        this.instance_38.parent = this;
        this.instance_38.setTransform(-574.35, 108.85, 0.3598, 0.3598, 155.1848);
        this.instance_38.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_38.cache(-52, 68, 34, 35);

        this.instance_39 = new lib.star1();
        this.instance_39.parent = this;
        this.instance_39.setTransform(-490.5, 243.65, 0.1242, 0.1242, 155.1924);
        this.instance_39.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_39.cache(-52, 68, 34, 35);

        this.instance_40 = new lib.star1();
        this.instance_40.parent = this;
        this.instance_40.setTransform(-521.7, 108.95, 0.0595, 0.0595, 155.1818);
        this.instance_40.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_40.cache(-52, 68, 34, 35);

        this.instance_41 = new lib.star1();
        this.instance_41.parent = this;
        this.instance_41.setTransform(-560.7, 64.65, 0.22, 0.22, 155.1838);
        this.instance_41.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_41.cache(-52, 68, 34, 35);

        this.instance_42 = new lib.star1();
        this.instance_42.parent = this;
        this.instance_42.setTransform(-543.85, 213.4, 0.1242, 0.1242, 155.1924);
        this.instance_42.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_42.cache(-52, 68, 34, 35);

        this.instance_43 = new lib.star1();
        this.instance_43.parent = this;
        this.instance_43.setTransform(-433, 67.9, 0.22, 0.22, 155.1838);
        this.instance_43.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 45.9, 76.5, 76.5, 0)];
        this.instance_43.cache(-52, 68, 34, 35);

        this.instance_44 = new lib.star1();
        this.instance_44.parent = this;
        this.instance_44.setTransform(-660.5, -13, 0.1243, 0.1243, 176.4952);
        this.instance_44.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_44.cache(-52, 68, 34, 35);

        this.instance_45 = new lib.star1();
        this.instance_45.parent = this;
        this.instance_45.setTransform(-640.55, -150, 0.0596, 0.0596, 176.4932);
        this.instance_45.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_45.cache(-52, 68, 34, 35);

        this.instance_46 = new lib.star1();
        this.instance_46.parent = this;
        this.instance_46.setTransform(-699.25, -60.6, 0.1243, 0.1243, 176.4952);
        this.instance_46.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_46.cache(-52, 68, 34, 35);

        this.instance_47 = new lib.star1();
        this.instance_47.parent = this;
        this.instance_47.setTransform(-542.95, -155.95, 0.2203, 0.2203, 176.4932);
        this.instance_47.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 45.9, 76.5, 76.5, 0)];
        this.instance_47.cache(-52, 68, 34, 35);

        this.instance_48 = new lib.star1();
        this.instance_48.parent = this;
        this.instance_48.setTransform(-503.05, 52.45, 0.1243, 0.1243, 86.4952);
        this.instance_48.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_48.cache(-52, 68, 34, 35);

        this.instance_49 = new lib.star1();
        this.instance_49.parent = this;
        this.instance_49.setTransform(-640.05, 32.5, 0.0596, 0.0596, 86.4932);
        this.instance_49.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_49.cache(-52, 68, 34, 35);

        this.instance_50 = new lib.star1();
        this.instance_50.parent = this;
        this.instance_50.setTransform(-550.7, 91.2, 0.1243, 0.1243, 86.4952);
        this.instance_50.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_50.cache(-52, 68, 34, 35);

        this.instance_51 = new lib.star1();
        this.instance_51.parent = this;
        this.instance_51.setTransform(-646.05, -65.1, 0.2203, 0.2203, 86.4932);
        this.instance_51.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 45.9, 76.5, 76.5, 0)];
        this.instance_51.cache(-52, 68, 34, 35);

        this.instance_52 = new lib.star1();
        this.instance_52.parent = this;
        this.instance_52.setTransform(-428.3, -41.6, 0.3603, 0.3603, 90);
        this.instance_52.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_52.cache(-52, 68, 34, 35);

        this.instance_53 = new lib.star1();
        this.instance_53.parent = this;
        this.instance_53.setTransform(-270.5, -61.15, 0.1243, 0.1243, 90);
        this.instance_53.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_53.cache(-52, 68, 34, 35);

        this.instance_54 = new lib.star1();
        this.instance_54.parent = this;
        this.instance_54.setTransform(-406.05, -89.5, 0.0596, 0.0596, 90);
        this.instance_54.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_54.cache(-52, 68, 34, 35);

        this.instance_55 = new lib.star1();
        this.instance_55.parent = this;
        this.instance_55.setTransform(-462.7, -72.6, 0.2203, 0.2203, 90);
        this.instance_55.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_55.cache(-52, 68, 34, 35);

        this.instance_56 = new lib.star1();
        this.instance_56.parent = this;
        this.instance_56.setTransform(-195.5, -214.35, 0.1243, 0.1243);
        this.instance_56.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_56.cache(-52, 68, 34, 35);

        this.instance_57 = new lib.star1();
        this.instance_57.parent = this;
        this.instance_57.setTransform(-223.8, -78.8, 0.0596, 0.0596);
        this.instance_57.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_57.cache(-52, 68, 34, 35);

        this.instance_58 = new lib.star1();
        this.instance_58.parent = this;
        this.instance_58.setTransform(-206.95, -22.15, 0.2203, 0.2203);
        this.instance_58.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_58.cache(-52, 68, 34, 35);

        this.instance_59 = new lib.star1();
        this.instance_59.parent = this;
        this.instance_59.setTransform(-159.75, -164.45, 0.1243, 0.1243);
        this.instance_59.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 76.5, 76.5, 61.2, 0)];
        this.instance_59.cache(-52, 68, 34, 35);

        this.instance_60 = new lib.star1();
        this.instance_60.parent = this;
        this.instance_60.setTransform(-321.6, -78.8, 0.2203, 0.2203);
        this.instance_60.filters = [new cjs.ColorFilter(0.7, 0.7, 0.7, 1, 45.9, 76.5, 76.5, 0)];
        this.instance_60.cache(-52, 68, 34, 35);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_60
            }, {
                t: this.instance_59
            }, {
                t: this.instance_58
            }, {
                t: this.instance_57
            }, {
                t: this.instance_56
            }, {
                t: this.instance_55
            }, {
                t: this.instance_54
            }, {
                t: this.instance_53
            }, {
                t: this.instance_52
            }, {
                t: this.instance_51
            }, {
                t: this.instance_50
            }, {
                t: this.instance_49
            }, {
                t: this.instance_48
            }, {
                t: this.instance_47
            }, {
                t: this.instance_46
            }, {
                t: this.instance_45
            }, {
                t: this.instance_44
            }, {
                t: this.instance_43
            }, {
                t: this.instance_42
            }, {
                t: this.instance_41
            }, {
                t: this.instance_40
            }, {
                t: this.instance_39
            }, {
                t: this.instance_38
            }, {
                t: this.instance_37
            }, {
                t: this.instance_36
            }, {
                t: this.instance_35
            }, {
                t: this.instance_34
            }, {
                t: this.instance_33
            }, {
                t: this.instance_32
            }, {
                t: this.instance_31
            }, {
                t: this.instance_30
            }, {
                t: this.instance_29
            }, {
                t: this.instance_28
            }, {
                t: this.instance_27
            }, {
                t: this.instance_26
            }, {
                t: this.instance_25
            }, {
                t: this.instance_24
            }, {
                t: this.instance_23
            }, {
                t: this.instance_22
            }, {
                t: this.instance_21
            }, {
                t: this.instance_20
            }, {
                t: this.instance_19
            }, {
                t: this.instance_18
            }, {
                t: this.instance_17
            }, {
                t: this.instance_16
            }, {
                t: this.instance_15
            }, {
                t: this.instance_14
            }, {
                t: this.instance_13
            }, {
                t: this.instance_12
            }, {
                t: this.instance_11
            }, {
                t: this.instance_10
            }, {
                t: this.instance_9
            }, {
                t: this.instance_8
            }, {
                t: this.instance_7
            }, {
                t: this.instance_6
            }, {
                t: this.instance_5
            }, {
                t: this.instance_4
            }, {
                t: this.instance_3
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.stars, new cjs.Rectangle(-718.1, -317.6, 1026.7, 617.9000000000001), null);


    (lib.spaceship_bob = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_2
        this.instance = new lib.met();
        this.instance.parent = this;
        this.instance.setTransform(-58.9, -32.5, 1.9282, 1.9282, 0, 0, 0, -13.5, 6.4);

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

        // Layer_1
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FFFFFF").s().p("AheDpIAAilIihksIDGAAIBDCYIBHiYICvAAIiiEtIAACkg");
        this.shape.setTransform(24.575, -65.5);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFFFF").s().p("ABRDpIgUhBIinAAIgUBBIibAAICsnRIDZAAICuHRgAAeBEIgzigIg0CgIBnAAg");
        this.shape_1.setTransform(-29.9, -65.5);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#FFFFFF").s().p("AjBDpIAAnRIC9AAIAAFTIDGAAIAAB+g");
        this.shape_2.setTransform(-79.625, -65.5);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#FFFFFF").s().p("AjyDpIAAnRIEMAAQBMAAAwAUQAwAVAWAjQAXAjgBAuQABAqgWAhQgVAggvATQguAThLABIhVAAIAACigAg1gLIA1AAQAcgBANgNQANgOgBgSQAAgTgOgLQgOgNgZAAIg1AAg");
        this.shape_3.setTransform(-126.3994, -65.5);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }]
        }).wait(1));

        // Layer_3
        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("rgba(102,102,102,0.008)").s().p("AxUE7IAAp1MAipAAAIAAJ1g");
        this.shape_4.setTransform(-49.625, -66.025);

        this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

    }).prototype = getMCSymbolPrototype(lib.spaceship_bob, new cjs.Rectangle(-341, -140.2, 564.4, 215.29999999999998), null);


    (lib.space_all = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_1
        this.instance = new lib.spaceship_bob();
        this.instance.parent = this;
        this.instance.setTransform(0, 0.3, 1, 1, 0, 0, 0, 0, 0.3);

        this.timeline.addTween(cjs.Tween.get(this.instance).to({
            y: -0.05
        }, 1).to({
            y: -1.55
        }, 4).to({
            y: -5.9
        }, 9).to({
            y: -7.8
        }, 5).to({
            y: -6.65
        }, 4).to({
            y: -0.85
        }, 12).to({
            y: 0.3
        }, 4).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-341, -148.7, 565.1, 225.2);


    (lib.robot4copy = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_2
        this.instance = new lib.toth();
        this.instance.parent = this;
        this.instance.setTransform(80.6, 2.1, 0.9605, 0.9605);

        this.instance_1 = new lib.toth();
        this.instance_1.parent = this;
        this.instance_1.setTransform(67.8, 2.1, 0.9605, 0.9605);

        this.instance_2 = new lib.toth();
        this.instance_2.parent = this;
        this.instance_2.setTransform(54.95, 2.1, 0.9605, 0.9605);

        this.instance_3 = new lib.toth();
        this.instance_3.parent = this;
        this.instance_3.setTransform(41.85, 2.1, 0.9605, 0.9605);

        this.instance_4 = new lib.toth();
        this.instance_4.parent = this;
        this.instance_4.setTransform(29.05, 2.1, 0.9605, 0.9605);

        this.instance_5 = new lib.toth();
        this.instance_5.parent = this;
        this.instance_5.setTransform(16.2, 2.1, 0.9605, 0.9605);

        this.instance_6 = new lib.toth();
        this.instance_6.parent = this;
        this.instance_6.setTransform(3.5, 2.1, 0.9605, 0.9605);

        this.instance_7 = new lib.toth();
        this.instance_7.parent = this;
        this.instance_7.setTransform(-9.4, 2.1, 0.9605, 0.9605);

        this.instance_8 = new lib.toth();
        this.instance_8.parent = this;
        this.instance_8.setTransform(-22.15, 2.1, 0.9605, 0.9605);

        this.instance_9 = new lib.toth();
        this.instance_9.parent = this;
        this.instance_9.setTransform(-35.25, 2.1, 0.9605, 0.9605);

        this.instance_10 = new lib.toth();
        this.instance_10.parent = this;
        this.instance_10.setTransform(-48.15, 2.1, 0.9605, 0.9605);

        this.instance_11 = new lib.toth();
        this.instance_11.parent = this;
        this.instance_11.setTransform(-60.9, 2.1, 0.9605, 0.9605);

        this.instance_12 = new lib.toth();
        this.instance_12.parent = this;
        this.instance_12.setTransform(80.75, -56.9, 0.9605, 0.9605);

        this.instance_13 = new lib.toth();
        this.instance_13.parent = this;
        this.instance_13.setTransform(67.95, -56.9, 0.9605, 0.9605);

        this.instance_14 = new lib.toth();
        this.instance_14.parent = this;
        this.instance_14.setTransform(55.1, -56.9, 0.9605, 0.9605);

        this.instance_15 = new lib.toth();
        this.instance_15.parent = this;
        this.instance_15.setTransform(42, -56.9, 0.9605, 0.9605);

        this.instance_16 = new lib.toth();
        this.instance_16.parent = this;
        this.instance_16.setTransform(29.2, -56.9, 0.9605, 0.9605);

        this.instance_17 = new lib.toth();
        this.instance_17.parent = this;
        this.instance_17.setTransform(16.35, -56.9, 0.9605, 0.9605);

        this.instance_18 = new lib.toth();
        this.instance_18.parent = this;
        this.instance_18.setTransform(3.65, -56.9, 0.9605, 0.9605);

        this.instance_19 = new lib.toth();
        this.instance_19.parent = this;
        this.instance_19.setTransform(-9.25, -56.9, 0.9605, 0.9605);

        this.instance_20 = new lib.toth();
        this.instance_20.parent = this;
        this.instance_20.setTransform(-22, -56.9, 0.9605, 0.9605);

        this.instance_21 = new lib.toth();
        this.instance_21.parent = this;
        this.instance_21.setTransform(-35.1, -56.9, 0.9605, 0.9605);

        this.instance_22 = new lib.toth();
        this.instance_22.parent = this;
        this.instance_22.setTransform(-48, -56.9, 0.9605, 0.9605);

        this.instance_23 = new lib.toth();
        this.instance_23.parent = this;
        this.instance_23.setTransform(-60.75, -56.9, 0.9605, 0.9605);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_23
            }, {
                t: this.instance_22
            }, {
                t: this.instance_21
            }, {
                t: this.instance_20
            }, {
                t: this.instance_19
            }, {
                t: this.instance_18
            }, {
                t: this.instance_17
            }, {
                t: this.instance_16
            }, {
                t: this.instance_15
            }, {
                t: this.instance_14
            }, {
                t: this.instance_13
            }, {
                t: this.instance_12
            }, {
                t: this.instance_11
            }, {
                t: this.instance_10
            }, {
                t: this.instance_9
            }, {
                t: this.instance_8
            }, {
                t: this.instance_7
            }, {
                t: this.instance_6
            }, {
                t: this.instance_5
            }, {
                t: this.instance_4
            }, {
                t: this.instance_3
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

        // Layer_3
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#000000").s().p("Ar3ETIAAolIXvAAIAAIlg");
        this.shape.setTransform(10.6, -26.375);

        this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

        // Layer_4
        this.instance_24 = new lib.lights_change();
        this.instance_24.parent = this;
        this.instance_24.setTransform(-44.2, 82.25, 0.6141, 0.6141, 0, -4.0337, 175.9663);

        this.instance_25 = new lib.lights_change();
        this.instance_25.parent = this;
        this.instance_25.setTransform(58.8, 82.25, 0.6141, 0.6141, -175.9663);

        this.instance_26 = new lib.lights_change();
        this.instance_26.parent = this;
        this.instance_26.setTransform(7.8, 82.25, 0.6141, 0.6141, 4.0337);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_26
            }, {
                t: this.instance_25
            }, {
                t: this.instance_24
            }]
        }).wait(1));

        // Layer_5
        this.instance_27 = new lib.rob_1();
        this.instance_27.parent = this;
        this.instance_27.setTransform(-75, -156, 1.02, 1.02);

        this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(1));

        // Layer_1
        this.instance_28 = new lib.arm_3();
        this.instance_28.parent = this;
        this.instance_28.setTransform(-157.9, 9.8, 1.8369, 1.8369, 0, -45.2201, 134.7799, -424.1, -77);

        this.instance_29 = new lib.arm_3();
        this.instance_29.parent = this;
        this.instance_29.setTransform(165.35, 1.65, 1.836, 1.836, 37.1941, 0, 0, -424.1, -77);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_29
            }, {
                t: this.instance_28
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.robot4copy, new cjs.Rectangle(-287.5, -156, 575.1, 314.2), null);


    (lib.robot4 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_2
        this.instance = new lib.toth();
        this.instance.parent = this;
        this.instance.setTransform(80.6, 2.1, 0.9605, 0.9605);

        this.instance_1 = new lib.toth();
        this.instance_1.parent = this;
        this.instance_1.setTransform(67.8, 2.1, 0.9605, 0.9605);

        this.instance_2 = new lib.toth();
        this.instance_2.parent = this;
        this.instance_2.setTransform(54.95, 2.1, 0.9605, 0.9605);

        this.instance_3 = new lib.toth();
        this.instance_3.parent = this;
        this.instance_3.setTransform(41.85, 2.1, 0.9605, 0.9605);

        this.instance_4 = new lib.toth();
        this.instance_4.parent = this;
        this.instance_4.setTransform(29.05, 2.1, 0.9605, 0.9605);

        this.instance_5 = new lib.toth();
        this.instance_5.parent = this;
        this.instance_5.setTransform(16.2, 2.1, 0.9605, 0.9605);

        this.instance_6 = new lib.toth();
        this.instance_6.parent = this;
        this.instance_6.setTransform(3.5, 2.1, 0.9605, 0.9605);

        this.instance_7 = new lib.toth();
        this.instance_7.parent = this;
        this.instance_7.setTransform(-9.4, 2.1, 0.9605, 0.9605);

        this.instance_8 = new lib.toth();
        this.instance_8.parent = this;
        this.instance_8.setTransform(-22.15, 2.1, 0.9605, 0.9605);

        this.instance_9 = new lib.toth();
        this.instance_9.parent = this;
        this.instance_9.setTransform(-35.25, 2.1, 0.9605, 0.9605);

        this.instance_10 = new lib.toth();
        this.instance_10.parent = this;
        this.instance_10.setTransform(-48.15, 2.1, 0.9605, 0.9605);

        this.instance_11 = new lib.toth();
        this.instance_11.parent = this;
        this.instance_11.setTransform(-60.9, 2.1, 0.9605, 0.9605);

        this.instance_12 = new lib.toth();
        this.instance_12.parent = this;
        this.instance_12.setTransform(80.75, -56.9, 0.9605, 0.9605);

        this.instance_13 = new lib.toth();
        this.instance_13.parent = this;
        this.instance_13.setTransform(67.95, -56.9, 0.9605, 0.9605);

        this.instance_14 = new lib.toth();
        this.instance_14.parent = this;
        this.instance_14.setTransform(55.1, -56.9, 0.9605, 0.9605);

        this.instance_15 = new lib.toth();
        this.instance_15.parent = this;
        this.instance_15.setTransform(42, -56.9, 0.9605, 0.9605);

        this.instance_16 = new lib.toth();
        this.instance_16.parent = this;
        this.instance_16.setTransform(29.2, -56.9, 0.9605, 0.9605);

        this.instance_17 = new lib.toth();
        this.instance_17.parent = this;
        this.instance_17.setTransform(16.35, -56.9, 0.9605, 0.9605);

        this.instance_18 = new lib.toth();
        this.instance_18.parent = this;
        this.instance_18.setTransform(3.65, -56.9, 0.9605, 0.9605);

        this.instance_19 = new lib.toth();
        this.instance_19.parent = this;
        this.instance_19.setTransform(-9.25, -56.9, 0.9605, 0.9605);

        this.instance_20 = new lib.toth();
        this.instance_20.parent = this;
        this.instance_20.setTransform(-22, -56.9, 0.9605, 0.9605);

        this.instance_21 = new lib.toth();
        this.instance_21.parent = this;
        this.instance_21.setTransform(-35.1, -56.9, 0.9605, 0.9605);

        this.instance_22 = new lib.toth();
        this.instance_22.parent = this;
        this.instance_22.setTransform(-48, -56.9, 0.9605, 0.9605);

        this.instance_23 = new lib.toth();
        this.instance_23.parent = this;
        this.instance_23.setTransform(-60.75, -56.9, 0.9605, 0.9605);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_23
            }, {
                t: this.instance_22
            }, {
                t: this.instance_21
            }, {
                t: this.instance_20
            }, {
                t: this.instance_19
            }, {
                t: this.instance_18
            }, {
                t: this.instance_17
            }, {
                t: this.instance_16
            }, {
                t: this.instance_15
            }, {
                t: this.instance_14
            }, {
                t: this.instance_13
            }, {
                t: this.instance_12
            }, {
                t: this.instance_11
            }, {
                t: this.instance_10
            }, {
                t: this.instance_9
            }, {
                t: this.instance_8
            }, {
                t: this.instance_7
            }, {
                t: this.instance_6
            }, {
                t: this.instance_5
            }, {
                t: this.instance_4
            }, {
                t: this.instance_3
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }, {
                t: this.instance
            }]
        }).wait(1));

        // Layer_3
        this.shape = new cjs.Shape();
        this.shape.graphics.f("#000000").s().p("Ar3ETIAAolIXvAAIAAIlg");
        this.shape.setTransform(10.6, -26.375);

        this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

        // Layer_4
        this.instance_24 = new lib.lights_change();
        this.instance_24.parent = this;
        this.instance_24.setTransform(-44.2, 82.25, 0.6141, 0.6141, 0, -4.0337, 175.9663);

        this.instance_25 = new lib.lights_change();
        this.instance_25.parent = this;
        this.instance_25.setTransform(58.8, 82.25, 0.6141, 0.6141, -175.9663);

        this.instance_26 = new lib.lights_change();
        this.instance_26.parent = this;
        this.instance_26.setTransform(7.8, 82.25, 0.6141, 0.6141, 4.0337);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_26
            }, {
                t: this.instance_25
            }, {
                t: this.instance_24
            }]
        }).wait(1));

        // Layer_5
        this.instance_27 = new lib.rob_1();
        this.instance_27.parent = this;
        this.instance_27.setTransform(-75, -156, 1.02, 1.02);

        this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(1));

        // Layer_1
        this.instance_28 = new lib.arm_3();
        this.instance_28.parent = this;
        this.instance_28.setTransform(-157.9, 9.8, 1.8369, 1.8369, 0, -45.2201, 134.7799, -424.1, -77);

        this.instance_29 = new lib.arm_3();
        this.instance_29.parent = this;
        this.instance_29.setTransform(165.35, 1.65, 1.836, 1.836, 37.1941, 0, 0, -424.1, -77);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_29
            }, {
                t: this.instance_28
            }]
        }).wait(1));

    }).prototype = getMCSymbolPrototype(lib.robot4, new cjs.Rectangle(-287.5, -156, 575.1, 314.2), null);


    (lib.robot_2end = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // timeline functions:
        this.frame_17 = function() {
            playSound("smooth_scroll05");
        }
        this.frame_33 = function() {
            this.stop();
        }

        // actions tween:
        this.timeline.addTween(cjs.Tween.get(this).wait(17).call(this.frame_17).wait(16).call(this.frame_33).wait(1));

        // Layer_5
        this.instance = new lib.Tween7("synched", 0);
        this.instance.parent = this;
        this.instance.setTransform(-0.15, 80.9);

        this.instance_1 = new lib.Tween8("synched", 0);
        this.instance_1.parent = this;
        this.instance_1.setTransform(-0.15, -17.35);
        this.instance_1._off = true;

        this.instance_2 = new lib.Tween9("synched", 0);
        this.instance_2.parent = this;
        this.instance_2.setTransform(-0.15, -17.35);
        this.instance_2._off = true;

        this.instance_3 = new lib.Symbol227("synched", 0);
        this.instance_3.parent = this;
        this.instance_3.setTransform(-0.8, -17.4, 1, 1, 0, 0, 0, -0.8, -17.4);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance
            }]
        }).to({
            state: [{
                t: this.instance_1
            }]
        }, 7).to({
            state: [{
                t: this.instance_2
            }]
        }, 10).to({
            state: [{
                t: this.instance_3
            }]
        }, 7).to({
            state: []
        }, 9).wait(1));
        this.timeline.addTween(cjs.Tween.get(this.instance).to({
            _off: true,
            y: -17.35
        }, 7).wait(27));
        this.timeline.addTween(cjs.Tween.get(this.instance_1).to({
            _off: false
        }, 7).to({
            _off: true
        }, 10).wait(17));
        this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(7).to({
            _off: false
        }, 10).to({
            _off: true,
            regX: -0.8,
            regY: -17.4,
            x: -0.8,
            y: -17.4
        }, 7).wait(10));

        // Layer_6
        this.instance_4 = new lib.toth();
        this.instance_4.parent = this;
        this.instance_4.setTransform(70.1, 3.35, 0.9605, 0.9605);

        this.instance_5 = new lib.toth();
        this.instance_5.parent = this;
        this.instance_5.setTransform(57.3, 3.35, 0.9605, 0.9605);

        this.instance_6 = new lib.toth();
        this.instance_6.parent = this;
        this.instance_6.setTransform(44.45, 3.35, 0.9605, 0.9605);

        this.instance_7 = new lib.toth();
        this.instance_7.parent = this;
        this.instance_7.setTransform(31.35, 3.35, 0.9605, 0.9605);

        this.instance_8 = new lib.toth();
        this.instance_8.parent = this;
        this.instance_8.setTransform(18.55, 3.35, 0.9605, 0.9605);

        this.instance_9 = new lib.toth();
        this.instance_9.parent = this;
        this.instance_9.setTransform(5.7, 3.35, 0.9605, 0.9605);

        this.instance_10 = new lib.toth();
        this.instance_10.parent = this;
        this.instance_10.setTransform(-7, 3.35, 0.9605, 0.9605);

        this.instance_11 = new lib.toth();
        this.instance_11.parent = this;
        this.instance_11.setTransform(-19.9, 3.35, 0.9605, 0.9605);

        this.instance_12 = new lib.toth();
        this.instance_12.parent = this;
        this.instance_12.setTransform(-32.65, 3.35, 0.9605, 0.9605);

        this.instance_13 = new lib.toth();
        this.instance_13.parent = this;
        this.instance_13.setTransform(-45.75, 3.35, 0.9605, 0.9605);

        this.instance_14 = new lib.toth();
        this.instance_14.parent = this;
        this.instance_14.setTransform(-58.65, 3.35, 0.9605, 0.9605);

        this.instance_15 = new lib.toth();
        this.instance_15.parent = this;
        this.instance_15.setTransform(-71.4, 3.35, 0.9605, 0.9605);

        this.instance_16 = new lib.toth();
        this.instance_16.parent = this;
        this.instance_16.setTransform(70.25, -9.65, 0.9605, 0.9605);

        this.instance_17 = new lib.toth();
        this.instance_17.parent = this;
        this.instance_17.setTransform(57.45, -9.65, 0.9605, 0.9605);

        this.instance_18 = new lib.toth();
        this.instance_18.parent = this;
        this.instance_18.setTransform(44.6, -9.65, 0.9605, 0.9605);

        this.instance_19 = new lib.toth();
        this.instance_19.parent = this;
        this.instance_19.setTransform(31.5, -9.65, 0.9605, 0.9605);

        this.instance_20 = new lib.toth();
        this.instance_20.parent = this;
        this.instance_20.setTransform(18.7, -9.65, 0.9605, 0.9605);

        this.instance_21 = new lib.toth();
        this.instance_21.parent = this;
        this.instance_21.setTransform(5.85, -9.65, 0.9605, 0.9605);

        this.instance_22 = new lib.toth();
        this.instance_22.parent = this;
        this.instance_22.setTransform(-6.85, -9.65, 0.9605, 0.9605);

        this.instance_23 = new lib.toth();
        this.instance_23.parent = this;
        this.instance_23.setTransform(-19.75, -9.65, 0.9605, 0.9605);

        this.instance_24 = new lib.toth();
        this.instance_24.parent = this;
        this.instance_24.setTransform(-32.5, -9.65, 0.9605, 0.9605);

        this.instance_25 = new lib.toth();
        this.instance_25.parent = this;
        this.instance_25.setTransform(-45.6, -9.65, 0.9605, 0.9605);

        this.instance_26 = new lib.toth();
        this.instance_26.parent = this;
        this.instance_26.setTransform(-58.5, -9.65, 0.9605, 0.9605);

        this.instance_27 = new lib.toth();
        this.instance_27.parent = this;
        this.instance_27.setTransform(-71.25, -9.65, 0.9605, 0.9605);

        this.shape = new cjs.Shape();
        this.shape.graphics.f().s("#4E5D6F").ss(2, 1, 1).p("AMXCxI4tAAIAAlhIYtAAg");
        this.shape.setTransform(-0.65, -3.125);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#000000").s().p("AsWCxIAAlhIYsAAIAAFhg");
        this.shape_1.setTransform(-0.65, -3.125);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: []
        }).to({
            state: [{
                t: this.shape_1
            }, {
                t: this.shape
            }, {
                t: this.instance_27
            }, {
                t: this.instance_26
            }, {
                t: this.instance_25
            }, {
                t: this.instance_24
            }, {
                t: this.instance_23
            }, {
                t: this.instance_22
            }, {
                t: this.instance_21
            }, {
                t: this.instance_20
            }, {
                t: this.instance_19
            }, {
                t: this.instance_18
            }, {
                t: this.instance_17
            }, {
                t: this.instance_16
            }, {
                t: this.instance_15
            }, {
                t: this.instance_14
            }, {
                t: this.instance_13
            }, {
                t: this.instance_12
            }, {
                t: this.instance_11
            }, {
                t: this.instance_10
            }, {
                t: this.instance_9
            }, {
                t: this.instance_8
            }, {
                t: this.instance_7
            }, {
                t: this.instance_6
            }, {
                t: this.instance_5
            }, {
                t: this.instance_4
            }]
        }, 33).wait(1));

        // Layer_1
        this.instance_28 = new lib.Tween1("synched", 0);
        this.instance_28.parent = this;
        this.instance_28.setTransform(0, 88.15);

        this.instance_29 = new lib.Tween2("synched", 0);
        this.instance_29.parent = this;
        this.instance_29.setTransform(0, -10);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_28
            }]
        }).to({
            state: [{
                t: this.instance_29
            }]
        }, 7).to({
            state: [{
                t: this.instance_29
            }]
        }, 10).wait(17));
        this.timeline.addTween(cjs.Tween.get(this.instance_28).to({
            _off: true,
            y: -10
        }, 7).wait(27));

        // Layer_2
        this.instance_30 = new lib.Tween3("synched", 0);
        this.instance_30.parent = this;
        this.instance_30.setTransform(-2.1, 172.55);

        this.instance_31 = new lib.Tween4("synched", 0);
        this.instance_31.parent = this;
        this.instance_31.setTransform(-2.1, 74.25);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_30
            }]
        }).to({
            state: [{
                t: this.instance_31
            }]
        }, 7).to({
            state: [{
                t: this.instance_31
            }]
        }, 10).wait(17));
        this.timeline.addTween(cjs.Tween.get(this.instance_30).to({
            _off: true,
            y: 74.25
        }, 7).wait(27));

        // Layer_3
        this.instance_32 = new lib.Tween5("synched", 0);
        this.instance_32.parent = this;
        this.instance_32.setTransform(0, 68.8);

        this.instance_33 = new lib.Tween6("synched", 0);
        this.instance_33.parent = this;
        this.instance_33.setTransform(0, -29.5);

        this.instance_34 = new lib.robot_arm_still();
        this.instance_34.parent = this;
        this.instance_34.setTransform(106.5, -19.55, 1, 1, 0, 0, 180);

        this.instance_35 = new lib.robot_arm_still();
        this.instance_35.parent = this;
        this.instance_35.setTransform(-106.5, -24.55);

        this.instance_36 = new lib.robot_eye();
        this.instance_36.parent = this;
        this.instance_36.setTransform(42.6, -44.65);
        this.instance_36.filters = [new cjs.ColorFilter(0, 0, 0, 1, 229, 229, 229, 0)];
        this.instance_36.cache(-35, -6, 71, 12);

        this.instance_37 = new lib.robot_eye();
        this.instance_37.parent = this;
        this.instance_37.setTransform(-47.4, -44.65);
        this.instance_37.filters = [new cjs.ColorFilter(0, 0, 0, 1, 229, 229, 229, 0)];
        this.instance_37.cache(-35, -6, 71, 12);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance_32
            }]
        }).to({
            state: [{
                t: this.instance_33
            }]
        }, 7).to({
            state: [{
                t: this.instance_37
            }, {
                t: this.instance_36
            }, {
                t: this.instance_35
            }, {
                t: this.instance_34
            }]
        }, 10).to({
            state: [{
                t: this.instance_37
            }, {
                t: this.instance_36
            }, {
                t: this.instance_35
            }, {
                t: this.instance_34
            }]
        }, 16).wait(1));
        this.timeline.addTween(cjs.Tween.get(this.instance_32).to({
            _off: true,
            y: -29.5
        }, 7).wait(27));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-160.9, -173.8, 321.9, 459.90000000000003);


    (lib.frog3copy = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_3
        this.instance = new lib.robot4copy();
        this.instance.parent = this;
        this.instance.setTransform(-4.95, 6.05, 0.6, 0.6);

        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FFFFFF").s().p("AAbBTIgbhfIAAAAIgaBfIgHAAIgQiiIAQgDIAIB3IAAAAIAYhUIADAAIAYBUIAAAAIAIh3IAQADIgQCig");
        this.shape.setTransform(27.95, -2.35);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFFFF").s().p("AgVBMQgJgHgFgKQgEgKgCgLQgCgLAAgKIgBgRIABgSIADgVQACgLAFgKQAFgJAIgGQAJgGALAAQANAAAJAHQAJAGAEAKQAFAKACALIACAVIAAAQIAAAQIgCAWQgCALgFAKQgEAKgJAHQgJAGgNAAQgMAAgJgGgAgPg7QgGAHgDALQgCAKAAAMIAAATQAAAWABAPQACAPAHAIQAGAHAKAAQAKAAAGgGQAGgHACgKQACgKABgMIAAgWIAAgWQAAgMgCgKQgDgKgGgGQgGgGgKAAQgKAAgFAHg");
        this.shape_1.setTransform(13.55, -2.375);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#FFFFFF").s().p("AgoBQIAAifIAQAAIAACRIBBAAIAAAOg");
        this.shape_2.setTransform(0.1, -2.35);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#FFFFFF").s().p("AgoBQIAAifIAQAAIAACRIBBAAIAAAOg");
        this.shape_3.setTransform(-14.3, -2.35);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#FFFFFF").s().p("AAVAdIgqAAIgNA0IgPgDIAoifIASAAIApCfIgPADgAASAPIgShKIAAAAIgRBKIAjAAg");
        this.shape_4.setTransform(-29.65, -2.2);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_4
            }, {
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }, {
                t: this.instance
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-177.4, -87.5, 345, 188.5);


    (lib.frog3 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer_3
        this.instance = new lib.robot4();
        this.instance.parent = this;
        this.instance.setTransform(-4.95, 6.05, 0.6, 0.6);

        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FFFFFF").s().p("AAbBTIgbhfIAAAAIgaBfIgHAAIgQiiIAQgDIAIB3IAAAAIAYhUIADAAIAYBUIAAAAIAIh3IAQADIgQCig");
        this.shape.setTransform(27.95, -2.35);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFFFF").s().p("AgVBMQgJgHgFgKQgEgKgCgLQgCgLAAgKIgBgRIABgSIADgVQACgLAFgKQAFgJAIgGQAJgGALAAQANAAAJAHQAJAGAEAKQAFAKACALIACAVIAAAQIAAAQIgCAWQgCALgFAKQgEAKgJAHQgJAGgNAAQgMAAgJgGgAgPg7QgGAHgDALQgCAKAAAMIAAATQAAAWABAPQACAPAHAIQAGAHAKAAQAKAAAGgGQAGgHACgKQACgKABgMIAAgWIAAgWQAAgMgCgKQgDgKgGgGQgGgGgKAAQgKAAgFAHg");
        this.shape_1.setTransform(13.55, -2.375);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#FFFFFF").s().p("AgoBQIAAifIAQAAIAACRIBBAAIAAAOg");
        this.shape_2.setTransform(0.1, -2.35);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#FFFFFF").s().p("AgoBQIAAifIAQAAIAACRIBBAAIAAAOg");
        this.shape_3.setTransform(-14.3, -2.35);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#FFFFFF").s().p("AAVAdIgqAAIgNA0IgPgDIAoifIASAAIApCfIgPADgAASAPIgShKIAAAAIgRBKIAjAAg");
        this.shape_4.setTransform(-29.65, -2.2);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.shape_4
            }, {
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }, {
                t: this.instance
            }]
        }).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-177.4, -87.5, 345, 188.5);


    (lib.meteor_ball_allcopy2 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 1
        this.instance = new lib.metcopy2();
        this.instance.parent = this;
        this.instance.setTransform(81.55, -11.65);

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({
            y: -12
        }, 0).wait(1).to({
            x: 81.5,
            y: -12.3
        }, 0).wait(1).to({
            y: -12.65
        }, 0).wait(1).to({
            y: -13
        }, 0).wait(1).to({
            x: 81.45,
            y: -13.3
        }, 0).wait(1).to({
            y: -13.65
        }, 0).wait(1).to({
            y: -13.3
        }, 0).wait(1).to({
            x: 81.5,
            y: -13
        }, 0).wait(1).to({
            y: -12.65
        }, 0).wait(1).to({
            y: -12.3
        }, 0).wait(1).to({
            x: 81.55,
            y: -12
        }, 0).wait(1).to({
            y: -11.65
        }, 0).wait(1));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-102.6, -164.6, 335.5, 259.5);


    (lib.button = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // Layer 4
        this.instance = new lib.space_all();
        this.instance.parent = this;
        this.instance.setTransform(63.5, 62.75, 1, 1, 0, 0, 0, 0, 0.3);

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-277.5, -77.8, 564.4, 215.3);


    (lib.Symbol64ends = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {
            rollingover: 4
        });

        // timeline functions:
        this.frame_11 = function() {
            this.stop();
        }

        // actions tween:
        this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

        // Layer_11 (mask)
        var mask = new cjs.Shape();
        mask._off = true;
        var mask_graphics_4 = new cjs.Graphics().p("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");

        this.timeline.addTween(cjs.Tween.get(mask).to({
            graphics: null,
            x: 0,
            y: 0
        }).wait(4).to({
            graphics: mask_graphics_4,
            x: 6.775,
            y: -101.14
        }).wait(8));

        // robot
        this.instance = new lib.robot_2end();
        this.instance.parent = this;
        this.instance.setTransform(-6.5, -72.2, 0.6, 0.6, 0, 0, 0, 0, 0.3);
        this.instance._off = true;

        var maskedShapeInstanceList = [this.instance];

        for (var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
            maskedShapeInstanceList[shapedInstanceItr].mask = mask;
        }

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({
            _off: false
        }, 0).wait(8));

        // Layer_3
        this.instance_1 = new lib.Symbol38("synched", 0);
        this.instance_1.parent = this;
        this.instance_1.setTransform(0, -0.8, 1, 1.2162);

        this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(12));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-445, -153, 535, 194.8);


    (lib.Symbol64 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {
            hit: 2,
            popUp: 32,
            rollingout: 42,
            "rollingover": 61,
            whack: 2
        });

        // timeline functions:
        this.frame_0 = function() {
            this.stop();
            var self = this;
            setTimeout(function() {
                self.gotoAndPlay("popUp");
            }, 2000);
        }
        this.frame_2 = function() {
            playSound("Symbol43");
        }
        this.frame_21 = function() {
            playSound("organic_whoosh_01");
        }
        this.frame_30 = function() {
            this.stop();
        }
        this.frame_33 = function() {
            playSound("rise");
        }
        this.frame_52 = function() {
            this.stop();
        }
        this.frame_61 = function() {
            /* stop();*/
        }
        this.frame_73 = function() {
            this.stop();
        }

        // actions tween:
        this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2).call(this.frame_2).wait(19).call(this.frame_21).wait(9).call(this.frame_30).wait(3).call(this.frame_33).wait(19).call(this.frame_52).wait(9).call(this.frame_61).wait(12).call(this.frame_73).wait(95));

        // text
        this.mcAns = new lib.mcAns();
        this.mcAns.name = "mcAns";
        this.mcAns.parent = this;
        this.mcAns.setTransform(776.65, -12.9, 0.781, 0.7573, 0, 0, 0, 40, 34.4);
        this.mcAns._off = true;

        this.timeline.addTween(cjs.Tween.get(this.mcAns).wait(7).to({
            _off: false
        }, 0).to({
            _off: true
        }, 35).wait(126));

        // Layer_7
        this.instance = new lib.spots();
        this.instance.parent = this;
        this.instance.setTransform(-4.75, -54.6, 1, 1, 0, 0, 0, -0.1, -18.9);
        this.instance._off = true;

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(17).to({
            _off: false
        }, 0).to({
            _off: true
        }, 8).wait(143));

        // Layer_11 (mask)
        var mask = new cjs.Shape();
        mask._off = true;
        var mask_graphics_0 = new cjs.Graphics().p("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");

        this.timeline.addTween(cjs.Tween.get(mask).to({
            graphics: mask_graphics_0,
            x: 6.775,
            y: -101.14
        }).wait(164).to({
            graphics: null,
            x: 0,
            y: 0
        }).wait(4));

        // robot
        this.instance_1 = new lib.Symbol61("synched", 0);
        this.instance_1.parent = this;
        this.instance_1.setTransform(-0.3, -35.25);
        this.instance_1._off = true;

        var maskedShapeInstanceList = [this.instance_1];

        for (var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
            maskedShapeInstanceList[shapedInstanceItr].mask = mask;
        }

        this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(25).to({
            _off: false
        }, 0).to({
            _off: true
        }, 1).wait(142));

        // robot
        this.instance_2 = new lib.frog3("synched", 0);
        this.instance_2.parent = this;
        this.instance_2.setTransform(1.85, 1.65, 1, 0.787);

        this.instance_3 = new lib.frog3copy("synched", 0);
        this.instance_3.parent = this;
        this.instance_3.setTransform(-0.45, -61.55, 1, 1.0189);

        this.instance_4 = new lib.frog("synched", 0);
        this.instance_4.parent = this;
        this.instance_4.setTransform(1.2, 0);
        this.instance_4._off = true;

        this.instance_5 = new lib.frog2("synched", 0);
        this.instance_5.parent = this;
        this.instance_5.setTransform(-6.5, -70.65);

        this.instance_6 = new lib.robot_2();
        this.instance_6.parent = this;
        this.instance_6.setTransform(-6.5, -72.2, 0.6, 0.6, 0, 0, 0, 0, 0.3);

        var maskedShapeInstanceList = [this.instance_2, this.instance_3, this.instance_4, this.instance_5, this.instance_6];

        for (var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
            maskedShapeInstanceList[shapedInstanceItr].mask = mask;
        }

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: []
        }).to({
            state: [{
                t: this.instance_2,
                p: {
                    scaleY: 0.787,
                    x: 1.85,
                    y: 1.65
                }
            }]
        }, 2).to({
            state: [{
                t: this.instance_3
            }]
        }, 2).to({
            state: [{
                t: this.instance_2,
                p: {
                    scaleY: 1.0189,
                    x: -0.45,
                    y: -61.55
                }
            }]
        }, 3).to({
            state: [{
                t: this.instance_4
            }]
        }, 10).to({
            state: [{
                t: this.instance_4
            }]
        }, 7).to({
            state: [{
                t: this.instance_4
            }]
        }, 1).to({
            state: []
        }, 1).to({
            state: [{
                t: this.instance_4
            }]
        }, 6).to({
            state: [{
                t: this.instance_4
            }]
        }, 2).to({
            state: [{
                t: this.instance_4
            }]
        }, 1).to({
            state: [{
                t: this.instance_4
            }]
        }, 6).to({
            state: [{
                t: this.instance_5
            }]
        }, 1).to({
            state: [{
                t: this.instance_6
            }]
        }, 19).to({
            state: []
        }, 104).wait(3));
        this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(17).to({
            _off: false
        }, 0).wait(7).to({
            startPosition: 0
        }, 0).to({
            x: 1.45,
            y: 34.95
        }, 1).to({
            _off: true
        }, 1).wait(6).to({
            _off: false,
            x: -4.35,
            y: 19.85
        }, 0).wait(2).to({
            startPosition: 0
        }, 0).to({
            y: -3.05
        }, 1).wait(6).to({
            y: -52.45
        }, 0).to({
            _off: true
        }, 1).wait(126));

        // Layer_12
        this.instance_7 = new lib.Symbol44("synched", 0);
        this.instance_7.parent = this;
        this.instance_7.setTransform(-4.1, -35.85);

        this.instance_8 = new lib.Symbol47("synched", 0);
        this.instance_8.parent = this;
        this.instance_8.setTransform(-16.6, 6.8, 0.4604, 0.2666, 0, -122.1601, 0);
        this.instance_8._off = true;

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: []
        }).to({
            state: [{
                t: this.instance_7
            }]
        }, 4).to({
            state: [{
                t: this.instance_8
            }]
        }, 3).to({
            state: [{
                t: this.instance_8
            }]
        }, 16).to({
            state: []
        }, 2).to({
            state: [{
                t: this.instance_8
            }]
        }, 17).to({
            state: []
        }, 122).wait(4));
        this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(7).to({
            _off: false
        }, 0).to({
            startPosition: 0
        }, 16).to({
            _off: true
        }, 2).wait(17).to({
            _off: false
        }, 0).to({
            _off: true
        }, 122).wait(4));

        // Layer_3
        this.instance_9 = new lib.Symbol38("synched", 0);
        this.instance_9.parent = this;
        this.instance_9.setTransform(0, -0.8, 1, 1.2162);

        this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(24).to({
            regX: -8,
            regY: 35.1,
            scaleY: 1,
            x: -8,
            y: 35.1
        }, 0).to({
            scaleY: 0.9471
        }, 2).wait(6).to({
            scaleY: 1.0324,
            y: 34.05
        }, 0).wait(136));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-445, -177.2, 607.6, 219);


    (lib.meteor_travelcopy2 = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {});

        // timeline functions:
        this.frame_0 = function() {
            playSound("astroid1");
        }

        // actions tween:
        this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(405));

        // Layer 1
        this.instance = new lib.meteor_ball_allcopy2();
        this.instance.parent = this;
        this.instance.setTransform(-66.45, 27.35, 0.475, 0.475, 29.9997);
        this.instance._off = true;

        this.timeline.addTween(cjs.Tween.get(this.instance).wait(75).to({
            _off: false
        }, 0).wait(1).to({
            regX: -0.1,
            regY: 0.1,
            scaleX: 0.4743,
            scaleY: 0.4743,
            rotation: 29.8594,
            x: -90.1,
            y: 19.85
        }, 0).wait(1).to({
            x: -113.7,
            y: 12.3
        }, 0).wait(1).to({
            x: -137.35,
            y: 4.8
        }, 0).wait(1).to({
            regY: -0.1,
            x: -160.95,
            y: -2.8
        }, 0).wait(1).to({
            x: -184.55,
            y: -10.35
        }, 0).wait(1).to({
            x: -208.15,
            y: -17.9
        }, 0).wait(1).to({
            x: -231.8,
            y: -25.4
        }, 0).wait(1).to({
            x: -255.4,
            y: -32.95
        }, 0).wait(1).to({
            x: -279,
            y: -40.5
        }, 0).wait(1).to({
            x: -302.6,
            y: -48.05
        }, 0).wait(1).to({
            x: -326.25,
            y: -55.55
        }, 0).wait(1).to({
            x: -349.85,
            y: -63.1
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            scaleX: 0.475,
            scaleY: 0.475,
            rotation: 29.9997,
            x: -373.4,
            y: -70.65
        }, 0).wait(1).to({
            regX: -0.1,
            regY: -0.1,
            scaleX: 0.4742,
            scaleY: 0.4742,
            rotation: 29.0534,
            x: -393.35,
            y: -72.35
        }, 0).wait(1).to({
            regY: 0.1,
            scaleX: 0.4741,
            scaleY: 0.4741,
            rotation: 28.0586,
            x: -413.15,
            y: -73.95
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            rotation: 27.0632,
            x: -432.95,
            y: -75.6
        }, 0).wait(1).to({
            regX: -0.1,
            regY: 0.1,
            scaleX: 0.474,
            scaleY: 0.474,
            rotation: 26.0701,
            x: -452.8,
            y: -77.25
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            scaleX: 0.4739,
            scaleY: 0.4739,
            rotation: 25.075,
            x: -472.65,
            y: -79
        }, 0).wait(1).to({
            regX: -0.1,
            regY: -0.1,
            rotation: 24.0792,
            x: -492.55,
            y: -80.7
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            scaleX: 0.4738,
            scaleY: 0.4738,
            rotation: 23.0854,
            x: -512.3,
            y: -82.3
        }, 0).wait(1).to({
            regX: -0.1,
            regY: -0.1,
            scaleX: 0.4737,
            scaleY: 0.4737,
            rotation: 22.2802,
            x: -532.2,
            y: -84.05
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            scaleX: 0.4742,
            scaleY: 0.4742,
            rotation: 21.294,
            x: -551.95,
            y: -85.65
        }, 0).wait(1).to({
            scaleX: 0.4738,
            scaleY: 0.4738,
            rotation: 20.5437,
            x: -566.8,
            y: -86.9
        }, 0).wait(1).to({
            regX: -0.1,
            regY: 0.1,
            scaleX: 0.4739,
            scaleY: 0.4739,
            rotation: 19.8001,
            x: -581.75,
            y: -88.05
        }, 0).wait(1).to({
            scaleX: 0.474,
            scaleY: 0.474,
            rotation: 19.0578,
            x: -596.6,
            y: -89.35
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            scaleX: 0.4747,
            scaleY: 0.4747,
            rotation: 18.4332,
            x: -611.4,
            y: -90.65
        }, 0).wait(1).to({
            regX: -0.1,
            regY: -0.1,
            scaleX: 0.4742,
            scaleY: 0.4742,
            rotation: 16.0502,
            x: -622.7,
            y: -85.8
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            rotation: 13.7867,
            x: -633.95,
            y: -80.95
        }, 0).wait(1).to({
            rotation: 11.5225,
            x: -645.15,
            y: -76.1
        }, 0).wait(1).to({
            scaleX: 0.4745,
            scaleY: 0.4745,
            rotation: 9.2694,
            x: -656.4,
            y: -71.3
        }, 0).wait(1).to({
            scaleX: 0.4744,
            scaleY: 0.4744,
            rotation: 6.0618,
            x: -673.95,
            y: -64.85
        }, 0).wait(1).to({
            regY: -0.1,
            scaleX: 0.4745,
            scaleY: 0.4745,
            rotation: 3.0507,
            x: -691.4,
            y: -58.4
        }, 0).wait(1).to({
            regX: -0.1,
            regY: 0,
            scaleX: 0.4747,
            scaleY: 0.4747,
            rotation: 0.0424,
            x: -708.95,
            y: -51.9
        }, 0).wait(1).to({
            scaleX: 0.4746,
            scaleY: 0.4746,
            rotation: -2.7769,
            x: -726.45,
            y: -45.4
        }, 0).wait(1).to({
            regX: 0,
            rotation: -5.7883,
            x: -743.9,
            y: -38.9
        }, 0).wait(1).to({
            rotation: -8.7994,
            x: -761.4,
            y: -32.45
        }, 0).wait(1).to({
            regX: -0.1,
            regY: -0.1,
            rotation: -11.8107,
            x: -778.95,
            y: -26.05
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            scaleX: 0.475,
            scaleY: 0.475,
            rotation: -15.001,
            x: -796.4,
            y: -19.65
        }, 0).wait(1).to({
            regX: -0.1,
            regY: -0.1,
            scaleX: 0.4744,
            scaleY: 0.4744,
            rotation: -16.7757,
            x: -807.35,
            y: -7.75
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            scaleX: 0.4743,
            scaleY: 0.4743,
            rotation: -18.5399,
            x: -818.2,
            y: 4.15
        }, 0).wait(1).to({
            regX: -0.1,
            regY: 0.1,
            scaleX: 0.4742,
            scaleY: 0.4742,
            rotation: -20.3027,
            x: -829.2,
            y: 16.05
        }, 0).wait(1).to({
            scaleX: 0.4741,
            scaleY: 0.4741,
            rotation: -22.0675,
            x: -840.1,
            y: 28
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            scaleX: 0.474,
            scaleY: 0.474,
            rotation: -23.831,
            x: -850.9,
            y: 39.8
        }, 0).wait(1).to({
            regX: -0.1,
            regY: 0.1,
            scaleX: 0.4738,
            scaleY: 0.4738,
            rotation: -25.5963,
            x: -861.85,
            y: 51.75
        }, 0).wait(1).to({
            regY: -0.1,
            scaleX: 0.4737,
            scaleY: 0.4737,
            rotation: -27.548,
            x: -872.75,
            y: 63.5
        }, 0).wait(1).to({
            regY: 0.1,
            scaleX: 0.4736,
            scaleY: 0.4736,
            rotation: -29.3126,
            x: -883.65,
            y: 75.5
        }, 0).wait(1).to({
            scaleX: 0.4735,
            scaleY: 0.4735,
            rotation: -31.0796,
            x: -894.55,
            y: 87.45
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            scaleX: 0.4741,
            scaleY: 0.4741,
            rotation: -32.9071,
            x: -905.4,
            y: 99.3
        }, 0).wait(1).to({
            regX: -0.1,
            regY: 0.1,
            scaleX: 0.4734,
            scaleY: 0.4734,
            rotation: -33.8601,
            x: -919.65,
            y: 118.05
        }, 0).wait(1).to({
            rotation: -35.0628,
            x: -933.9,
            y: 136.6
        }, 0).wait(1).to({
            rotation: -36.0795,
            x: -948.2,
            y: 155.3
        }, 0).wait(1).to({
            regY: 0,
            scaleX: 0.4735,
            scaleY: 0.4735,
            rotation: -37.0963,
            x: -962.5,
            y: 173.8
        }, 0).wait(1).to({
            rotation: -38.113,
            x: -976.7,
            y: 192.5
        }, 0).wait(1).to({
            regY: 0.1,
            rotation: -39.1273,
            x: -990.9,
            y: 211.15
        }, 0).wait(1).to({
            regY: -0.1,
            rotation: -40.3325,
            x: -1005.25,
            y: 229.7
        }, 0).wait(1).to({
            regX: 0,
            regY: 0,
            scaleX: 0.4743,
            scaleY: 0.4743,
            rotation: -41.3181,
            x: -1019.4,
            y: 248.3
        }, 0).to({
            _off: true
        }, 1).wait(273));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(-1058.8, -137.5, 1103.2, 433.7);


    // stage content:
    (lib.popup_verb = function(mode, startPosition, loop) {
        this.initialize(mode, startPosition, loop, {
            choose: 0,
            GAME1: 7,
            newProblem: 17,
            noAnswer: 46,
            congrats: 57
        });

        // timeline functions:
        this.frame_0 = function() {
            this.stop();
            var self = this;
            self.playbtn.cursor = "pointer"
            self.playbtn.addEventListener("click", function(event) {
                self.gotoAndPlay(7);
            });
        }
        this.frame_7 = function() {
            var self = this;
            playSound("MySong11");
            for (var h = 1; h <= 5; h++) {
                self["wrong_" + h].visible = false;
            }

            createjs.randNum;
            var currentBtnId = this;
            createjs.correctCount = 0;
            createjs.wrongCount = 0;
            stage.on("stagemousemove", function(evt) {
                var rect = self.Hammer.parent.globalToLocal(evt.stageX, evt.stageY);
                self.Hammer.x = rect.x;
                self.Hammer.y = rect.y;
                var rectBtn = 90;
                if (rect.y < 90) {
                    self.Hammer.visible = false;
                } else if (rect.y > 90) {
                    self.Hammer.visible = true;
                }
            });

            self.text_1.x = 318;
            self.text_1.y = 115;
            self.text_2.x = 680;
            self.text_2.y = 113;
            self.text_3.x = 152;
            self.text_3.y = 350;
            self.text_4.x = 478;
            self.text_4.y = 358;
            self.text_5.x = 809;
            self.text_5.y = 358;
            self.correctAxis.x = 780;
            self.correctAxis.y = 42;
            self.wrongAxis.x = 898;
            self.wrongAxis.y = 42;


            createjs.verbArray1 = ["giant", "jumping", "girls", "orange", "bread", "jumping"];
            createjs.verbArray2 = ["playing", "green", "summer", "piano", "loud", "playing"];
            createjs.verbArray3 = ["dirty", "yellow", "apple", "dinosaur", "slept", "slept"];
            createjs.verbArray4 = ["sheep", "clown", "pink", "stumbles", "hot dog", "stumbles"];

            createjs.verbArray5 = ["teaches", "salty", "smart", "piglet", "nose", "teaches"];
            createjs.verbArray6 = ["head", "tin can", "pretty", "learn", "snail", "learn"];
            createjs.verbArray7 = ["dark", "horse", "curvy", "sneaker", "laughed", "laughed"];
            createjs.verbArray8 = ["talking", "silent", "hot", "pigs", "fishy", "talking"];
            createjs.verbArray9 = ["mountain", "monkey", "bounced", "purple", "poodle", "bounced"];
            createjs.verbArray10 = ["roof", "tasting", "spider", "tiny", "weird", "tasting"]
            createjs.verbArray11 = ["piano", "bright", "dinner", "guitar", "lifted", "lifted"];

            createjs.verbArray12 = ["hungry", "fishing", "warm", "song", "tongue", "fishing"];
            createjs.verbArray13 = ["grabbed", "honorable", "funny", "walnut", "sound", "grabbed"];
            createjs.verbArray14 = ["jealous", "handy", "laundry", "blanket", "smiling", "smiling"];
            createjs.verbArray15 = ["fuzzy", "loud", "calmed", "triangle", "tropical", "calmed"];

            createjs.verbArray16 = ["large", "sipping", "boys", "black", "ham", "sipping"];
            createjs.verbArray17 = ["swimming", "blue", "morning", "guitar", "soft", "swimming"];
            createjs.verbArray18 = ["poor", "messy", "pear", "beetle", "smiled", "smiled"];
            createjs.verbArray19 = ["dear", "boss", "yellow", "danced", "lasagna", "danced"];

            createjs.verbArray20 = ["crawling", "lady", "tall", "calf", "strawberry", "crawling"];
            createjs.verbArray21 = ["leg", "planet", "beautiful", "studying", "hill", "studying"];
            createjs.verbArray22 = ["bright", "brown", "narrow", "child", "singing", "singing"];
            createjs.verbArray23 = ["snoring", "slippery", "windy", "eyes", "magenta", "snoring"];
            createjs.verbArray24 = ["big", "minty", "clapped", "New York", "necklace", "clapped"];
            createjs.verbArray25 = ["blueberry", "flew", "single", "hamster", "mountain", "flew"];
            createjs.verbArray26 = ["hair", "rainy", "breakfast", "zebra", "relaxed", "relaxed"];

            createjs.verbArray27 = ["small", "running", "friend", "musical", "ear", "running"];
            createjs.verbArray28 = ["gave", "honest", "sweet", "bird", "Broadway", "gave"];
            createjs.verbArray29 = ["warm", "athletic", "hippo", "sneaker", "prayed", "prayed"];
            createjs.verbArray30 = ["cute", "funny", "hugged", "house", "jungle", "hugged"];

            createjs.verbArray31 = ["stale", "trapped", "dogs", "purple", "steak", "trapped"];
            createjs.verbArray32 = ["viewed", "clearly", "roof", "triangle", "itchy", "viewed"];
            createjs.verbArray33 = ["wealthy", "fizzy", "melon", "snail", "exercising", "exercising"];
            createjs.verbArray34 = ["generous", "classmate", "green", "wrote", "knee", "wrote"];

            createjs.verbArray35 = ["reading", "straw", "free", "anteater", "red", "reading"];
            createjs.verbArray36 = ["lip", "office", "stunner", "sang", "bridge", "sang"];
            createjs.verbArray37 = ["colorful", "curly", "cliff", "infant", "told", "told"];
            createjs.verbArray38 = ["yawned", "rubbery", "fickle", "nostril", "electric", "yawned"];
            createjs.verbArray39 = ["mouse", "sour", "smelling", "Alabama", "bracelet", "smelling"];
            createjs.verbArray40 = ["milkshake", "cheered", "sneaky", "bunny", "valley", "cheered"];
            createjs.verbArray41 = ["chin", "cold", "brunch", "post office", "painted", "painted"];

            createjs.verbArray42 = ["dramatic", "signed", "creation", "soda", "crafty", "signed"];
            createjs.verbArray43 = ["took", "orderly", "tart", "officer", "vacation", "took"];
            createjs.verbArray44 = ["dark", "sharp", "penguin", "slipper", "planted", "planted"];
            createjs.verbArray45 = ["glorious", "curious", "falling", "trampoline", "lake", "falling"];

            var arryValue = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45"];
            var newArryVal = [];
            var uniqueChars = new Set();
            var min = 1;
            var max = arryValue.length;

            function generate() {
                randNum = Math.floor(Math.random() * 44) + 1;
                randFunction();
            }
            generate();

            function randFunction() {
                if (uniqueChars.has(randNum)) {
                    generate();
                }
                uniqueChars.add(randNum);

            }

            createjs.randArryValue = arryValue[randNum];
            newArryVal.push(arryValue[createjs.randArryValue]);
            //arryValue.splice(createjs.randArryValue,1);
            createjs.xcount = eval('createjs.verbArray' + randNum);
            self.text_1.text = createjs.xcount[0];
            self.text_2.text = createjs.xcount[1];
            self.text_3.text = createjs.xcount[2];
            self.text_4.text = createjs.xcount[3];
            self.text_5.text = createjs.xcount[4];

            //console.log("arryValue" + arryValue);
            //console.log("createjs.randArryValue" + 'createjs.verbArray' + createjs.randArryValue);




            //////////////************************////////////
            var mouseOutCount = 0;
            for (var i = 1; i <= 5; i++) {
                self["wrong_" + i].visible = false;
                self["mcAns" + i].mouseEnabled = true;
                self["mcAns" + i].mouseChildren = false;
                self["mcAns" + i].cursor = "pointer"
                self["mcAns" + i].addEventListener("click", btnHandler.bind(self["mcAns" + i]));
                self["mcAns" + i].addEventListener("mouseover", btnHandler.bind(self["mcAns" + i]));
                self["mcAns" + i].addEventListener("mouseout", btnHandler.bind(self["mcAns" + i]));
                self["mcAns" + i].addEventListener("mousedown", btnHandler.bind(self["mcAns" + i]));
                self["mcAns" + i].id = i;
                self["mcAns" + i].seen = false;
            }

            function btnHandler(evt) {
                switch (evt.type) {
                    case 'click':
                        self.currentBtnId = evt.target.id;
                        var textValue = self["text_" + evt.target.id].text;
                        var compareValue = createjs.xcount[5];
                        self.Hammer.gotoAndPlay(1);
                        if (textValue == compareValue) {
                            mouseOutCount = 1;
                            createjs.correctCount++;
                            self["mcAns" + evt.target.id].gotoAndPlay("hit");
                            self.Hammer.gotoAndPlay(1);

                            generate();
                            newArryVal.push(arryValue[randNum]);
                            createjs.randArryValue = arryValue[randNum];
                            createjs.xcount = eval('createjs.verbArray' + randNum);

                            setTimeout(function() {
                                self.text_1.text = createjs.xcount[0];
                                self.text_2.text = createjs.xcount[1];
                                self.text_3.text = createjs.xcount[2];
                                self.text_4.text = createjs.xcount[3];
                                self.text_5.text = createjs.xcount[4];
                                for (var k = 1; k <= 5; k++) {
                                    self["text_" + k].visible = true;
                                    self["wrong_" + k].visible = false;
                                    self["mcAns" + k].mouseEnabled = true;
                                    self["mcAns" + k].gotoAndPlay("popUp");
                                }
                                if (createjs.correctCount == 15) {
                                    self.Hammer.visible = false;
                                    self.gotoAndPlay(57);

                                }
                                mouseOutCount = 0;
                            }, 1000);
                        } else {
                            mouseOutCount = 2;
                            self["mcAns" + evt.target.id].mouseEnabled = false;
                            createjs.wrongCount++;
                            self["text_" + evt.target.id].visible = false;
                            self["wrong_" + evt.target.id].visible = true;
                        }

                        self.correctAxis.correctScore.text = createjs.correctCount;
                        self.wrongAxis.wrongScore.text = createjs.wrongCount;
                        break;
                    case 'mouseover':
                        if (evt.target.id != self.currBtnId) {
                            evt.target.gotoAndStop("rollingover");
                        }
                        break;
                    case 'mouseout':
                        if (mouseOutCount == 0 || mouseOutCount == 2) {
                            evt.target.gotoAndPlay("rollingout");
                        }
                        break;
                    case 'mousedown':
                        var rect = self.Hammer.parent.globalToLocal(evt.stageX, evt.stageY);
                        self.Hammer.x = rect.x;
                        self.Hammer.y = rect.y;
                        break;

                }
            }
            var self = this;
            var counts = 0;

            self.sound_mc.cursor = "pointer";
            self.sound_mc.addEventListener("click", function(event) {
                if (counts == 0) {
                    self.sound_mc.gotoAndStop(1);
                    createjs.Sound.volume = 0;
                    counts = 1;
                } else if (counts == 1) {
                    self.sound_mc.gotoAndStop(0);
                    createjs.Sound.volume = 1;
                    counts = 0;
                }
            });
        }
        this.frame_44 = function() {
            this.stop();
        }
        this.frame_55 = function() {
            this.stop();
        }
        this.frame_57 = function() {
            var _self = this;
            _self.Hammer.gotoAndStop(20);
            _self.finalcorrect.x = 460;
            _self.finalwrong.x = 580;
            _self.finalcorrect.y = 116;
            _self.finalwrong.y = 118;
            _self.Hammer.gotoAndStop(20);
            _self.finalcorrect.text = createjs.correctCount;
            _self.finalwrong.text = createjs.wrongCount;
        }
        this.frame_60 = function() {
            this.stop();
            var _self = this;
            _self.playagain_mc.addEventListener("click", function(event) {
                window.location.reload();
            });
            _self.nouns_mc.cursor = "pointer"
            _self.adjective_mc.cursor = "pointer"
            _self.adverb_mc.cursor = "pointer"
            _self.partsofspeech_mc.cursor = "pointer"
            _self.pandaPartsOfSpeech_mc.cursor = "pointer"
            _self.nouns_mc.addEventListener("click", function(event) {
                window.open("https://www.sheppardsoftware.com/grammar/games/nouns/", "_blank");
            });
            _self.adjective_mc.addEventListener("click", function(event) {
                window.open("https://www.sheppardsoftware.com/grammar/games/adjectives/", "_blank");
            });
            _self.adverb_mc.addEventListener("click", function(event) {
                window.open("https://www.sheppardsoftware.com/grammar/games/adverbs/", "_blank");
            });
            _self.partsofspeech_mc.addEventListener("click", function(event) {
                window.open("https://www.sheppardsoftware.com/grammar/tutorial/parts-of-speech/", "_blank");
            });
            _self.pandaPartsOfSpeech_mc.addEventListener("click", function(event) {
                window.open("https://www.sheppardsoftware.com/grammar/games/parts-of-speech/", "_blank");
            });
        }
        this.frame_71 = function() {
            this.stop();
        }

        // actions tween:
        this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(7).call(this.frame_7).wait(37).call(this.frame_44).wait(11).call(this.frame_55).wait(2).call(this.frame_57).wait(3).call(this.frame_60).wait(11).call(this.frame_71).wait(1));

        // end
        this.partsofspeech_mc = new lib.verbs_mccopy2();
        this.partsofspeech_mc.name = "partsofspeech_mc";
        this.partsofspeech_mc.parent = this;
        this.partsofspeech_mc.setTransform(479.75, 356.15);

        this.pandaPartsOfSpeech_mc = new lib.verbs_mccopy();
        this.pandaPartsOfSpeech_mc.name = "pandaPartsOfSpeech_mc";
        this.pandaPartsOfSpeech_mc.parent = this;
        this.pandaPartsOfSpeech_mc.setTransform(467.15, 332.6);

        this.adverb_mc = new lib.nouns_mccopy();
        this.adverb_mc.name = "adverb_mc";
        this.adverb_mc.parent = this;
        this.adverb_mc.setTransform(490.35, 305.85);

        this.adjective_mc = new lib.verbs_mc();
        this.adjective_mc.name = "adjective_mc";
        this.adjective_mc.parent = this;
        this.adjective_mc.setTransform(468.45, 278.5);

        this.nouns_mc = new lib.nouns_mc();
        this.nouns_mc.name = "nouns_mc";
        this.nouns_mc.parent = this;
        this.nouns_mc.setTransform(490.75, 248.5);

        this.shape = new cjs.Shape();
        this.shape.graphics.f("#FFFF00").s().p("AARAwIAAg2QAAgIgDgEQgDgFgGABQgIAAgEAGQgFAGgCAKQgCAJAAAMIAAAbIgeAAIAAhdIAVAAIAGAjQADgQAJgLQAHgKAPAAQARAAAHALQAIALAAATIAAA2g");
        this.shape.setTransform(517.5, 201.85);

        this.shape_1 = new cjs.Shape();
        this.shape_1.graphics.f("#FFFF00").s().p("AgOBDIAAhdIAdAAIAABdgAgOgmIAAgbIAdAAIAAAbg");
        this.shape_1.setTransform(508.7, 199.95);

        this.shape_2 = new cjs.Shape();
        this.shape_2.graphics.f("#FFFF00").s().p("AAQArQgGgEAAgKQgEAIgGAGQgHAFgNABQgOgBgHgGQgIgHAAgLQAAgNAKgGQALgFARAAIAKAAIAIABIAAgLQABgIgEgFQgDgFgHgBQgGABgDACQgEADAAAFIABAHIgaAIIgCgJIgBgHQAAgNALgIQALgHAVgBQAVAAAKALQALAKgBAVIAAAdQAAAEACACQACACAFABIACgBIACAAIAAALQgDADgEACQgEABgFABQgMAAgGgGgAgKANQgGACgCACQgCADAAAEQAAADADADQACACAFAAQAJAAAEgGQAEgGAAgJIAAgBIgRADg");
        this.shape_2.setTransform(500.525, 201.95);

        this.shape_3 = new cjs.Shape();
        this.shape_3.graphics.f("#FFFF00").s().p("AgbBLQgLgCgIgFQgGgFAAgIQAAgFADgFQAFgDAGgCQAIgCAIAAQgMgCgHgEQgGgEgBgJQABgFADgDQADgEAFgCQAEgCAFAAQgHgEgEgGQgEgGAAgIQAAgJAFgHQAGgHAJgEQALgEAMAAIALABQAFABAFACIAAgDIABgDQAAgDgCgCQgCgCgEgBIAJgOQAIAAAFAEQAEAFAAAGQAAAEgCAEQgDAFgGADQAHAEAEAGQADAHAAAHQAAAIgEAIQgFAGgLAEQgJAEgOAAIgLgBIgKgCIgCACQgBABAAAAQAAABgBAAQAAABAAAAQAAAAAAABQAAAEADABQAEACAFAAIAWAAQAVAAALAHQALAIAAAMQAAAPgOAIQgOAIgZAAQgPAAgMgCgAgUAqQgEACAAAGQAAAGAGADQAHADALgBQANAAAGgCQAHgEAAgGQAAgEgEgDQgEgCgIAAIgPAAQgJAAgGACgAgLggQgDAFAAAGQAAAGADAFQAFAFAHAAQAIAAAEgFQADgFAAgGQAAgGgDgFQgEgEgIgBQgHABgFAEg");
        this.shape_3.setTransform(489.15, 202.4);

        this.shape_4 = new cjs.Shape();
        this.shape_4.graphics.f("#FFFF00").s().p("AAQArQgGgEAAgKQgEAIgGAGQgHAFgNABQgOgBgHgGQgIgHAAgLQAAgNAKgGQALgFARAAIAKAAIAIABIAAgLQABgIgEgFQgDgFgHgBQgGABgDACQgEADAAAFIABAHIgaAIIgCgJIgBgHQAAgNALgIQALgHAVgBQAVAAAKALQALAKgBAVIAAAdQAAAEACACQACACAFABIACgBIACAAIAAALQgDADgEACQgEABgFABQgMAAgGgGgAgKANQgGACgCACQgCADAAAEQAAADADADQACACAFAAQAJAAAEgGQAEgGAAgJIAAgBIgRADg");
        this.shape_4.setTransform(478.125, 201.95);

        this.shape_5 = new cjs.Shape();
        this.shape_5.graphics.f("#FFFF00").s().p("AgiA/IgLgDIABgQIAEABIAFABIAEAAQAHgBAEgCQAEgCABgEIADgIIgnhcIAfAAIAWBDIAWhDIAcAAIgkBcQgFAMgFAIQgFAHgHAEQgHAEgLAAIgKgBg");
        this.shape_5.setTransform(507.525, 183.7);

        this.shape_6 = new cjs.Shape();
        this.shape_6.graphics.f("#FFFF00").s().p("AAQAsQgGgFAAgKQgEAJgGAFQgHAGgNAAQgOAAgHgHQgIgGAAgMQAAgNAKgGQALgFARAAIAKAAIAIABIAAgLQABgIgEgFQgDgFgHAAQgGgBgDADQgEADAAAFIABAHIgaAIIgCgIIgBgIQAAgNALgIQALgHAVAAQAVAAAKAKQALALgBATIAAAeQAAAEACACQACADAFAAIACgBIACAAIAAAMQgDADgEABQgEACgFAAQgMgBgGgEgAgKANQgGABgCADQgCACAAAFQAAAEADACQACACAFAAQAJAAAEgGQAEgGAAgJIAAgBIgRADg");
        this.shape_6.setTransform(496.925, 181.95);

        this.shape_7 = new cjs.Shape();
        this.shape_7.graphics.f("#FFFF00").s().p("AgOBCIAAiDIAdAAIAACDg");
        this.shape_7.setTransform(488.15, 179.95);

        this.shape_8 = new cjs.Shape();
        this.shape_8.graphics.f("#FFFF00").s().p("Ag5BCIAAiDIA/AAQARgBALAGQAMAFAGAKQAGAIAAANQAAAMgGAKQgGAIgLAFQgLAGgRAAIghAAIAAAxgAgagCIAdAAQAMgBAGgFQAGgGAAgJQAAgIgGgFQgGgGgMAAIgdAAg");
        this.shape_8.setTransform(479.35, 179.95);

        this.playagain_mc = new lib.nextBT();
        this.playagain_mc.name = "playagain_mc";
        this.playagain_mc.parent = this;
        this.playagain_mc.setTransform(497.45, 189.6);

        this.shape_9 = new cjs.Shape();
        this.shape_9.graphics.f("#FFFF00").s().p("AgOApIAAgeIAdAAIAAAegAgOgKIAAgdIAdAAIAAAdg");
        this.shape_9.setTransform(548.55, 103.2);

        this.shape_10 = new cjs.Shape();
        this.shape_10.graphics.f("#FFFF00").s().p("AgVApQgMgGgFgLQgFgLAAgNQAAgMAFgLQAGgLAKgHQALgGAPgBQATAAAKALQAKALAAATIAAAGIgBAHIg3AAQABALAFAGQAFAHAJAAQAGAAAFgEQAEgCABgKIAVAHQAAAKgFAGQgGAGgIADQgIADgLAAQgQAAgLgIgAgHgYQgEAGgCAJIAfAAIAAgCIAAgCQAAgIgDgEQgDgEgHgBQgHABgFAFg");
        this.shape_10.setTransform(540.575, 102.6);

        this.shape_11 = new cjs.Shape();
        this.shape_11.graphics.f("#FFFF00").s().p("AglAwIAAhdIAUAAIAIApQAAgNADgKQADgJAFgFQAFgGAJAAQALAAAFAHQAGAGgBAKIgBAMIgFALIgSABIACgFIABgIQgBgEgBgDQgCgCgEAAQgFAAgDAHQgDAGgCAKQgCALAAANIAAAXg");
        this.shape_11.setTransform(531.6, 102.5);

        this.shape_12 = new cjs.Shape();
        this.shape_12.graphics.f("#FFFF00").s().p("AgYAqQgMgGgGgLQgHgKAAgPQAAgOAHgKQAGgMAMgFQALgHANAAQAOAAAMAHQALAFAGAMQAHAKAAAOQAAAPgHAKQgGALgLAGQgMAHgOAAQgNAAgLgHgAgNgUQgGAHAAANQAAANAGAIQAFAHAIABQAJgBAGgHQAFgIAAgNQAAgNgFgHQgGgIgJAAQgIAAgFAIg");
        this.shape_12.setTransform(520.975, 102.6);

        this.shape_13 = new cjs.Shape();
        this.shape_13.graphics.f("#FFFF00").s().p("AgWAqQgLgGgFgLQgGgKAAgPQAAgOAGgKQAGgMALgFQAKgHAQAAQARAAAKAJQAKAKACAQIgXAEQAAgHgEgGQgDgGgJAAQgJAAgFAIQgFAHAAANQAAAMAFAJQAGAHAJABQAIgBAEgFQAEgFABgIIAWAGQgCAQgKAJQgKAIgRAAQgRAAgLgHg");
        this.shape_13.setTransform(510.35, 102.6);

        this.shape_14 = new cjs.Shape();
        this.shape_14.graphics.f("#FFFF00").s().p("AgXAqQgLgFgHgJIAOgOQAGAIAIAEQAIAFAGAAQAGgBADgCQACgCAAgEQAAgDgDgDQgEgCgHgCQgNgFgIgEQgHgEgDgGQgDgGAAgIQAAgJAFgGQAFgGAJgDQAIgCAKgBQAMAAALAFQAKAEAIAIIgLAOQgFgFgIgEQgIgDgIgBQgEAAgCACQgCACgBADQAAAEACABQADADADABIALAEQAKAEAGAEQAGADAEAFQAEAGAAAIQAAANgLAIQgKAIgSAAQgPgBgLgGg");
        this.shape_14.setTransform(500.45, 102.6);

        this.shape_15 = new cjs.Shape();
        this.shape_15.graphics.f("#FFFF00").s().p("AglAwIAAhdIAUAAIAIApQAAgNADgKQADgJAFgFQAFgGAJAAQALAAAFAHQAGAGgBAKIgBAMIgFALIgSABIACgFIABgIQgBgEgBgDQgCgCgEAAQgFAAgDAHQgDAGgCAKQgCALAAANIAAAXg");
        this.shape_15.setTransform(487.5, 102.5);

        this.shape_16 = new cjs.Shape();
        this.shape_16.graphics.f("#FFFF00").s().p("AgmAlQgIgLAAgTIAAg2IAeAAIAAA2QAAAHADAFQADAEAHAAQAGAAAFgGQAEgHACgJQADgKAAgMIAAgaIAeAAIAABdIgVAAIgGgkQgDASgJAKQgIAKgOAAQgQgBgIgKg");
        this.shape_16.setTransform(476.45, 102.7);

        this.shape_17 = new cjs.Shape();
        this.shape_17.graphics.f("#FFFF00").s().p("AgYAqQgMgGgGgLQgHgKAAgPQAAgOAHgKQAGgMAMgFQALgHANAAQAOAAAMAHQALAFAGAMQAHAKAAAOQAAAPgHAKQgGALgLAGQgMAHgOAAQgNAAgLgHgAgNgUQgGAHAAANQAAANAGAIQAFAHAIABQAJgBAGgHQAFgIAAgNQAAgNgFgHQgGgIgJAAQgIAAgFAIg");
        this.shape_17.setTransform(464.975, 102.6);

        this.shape_18 = new cjs.Shape();
        this.shape_18.graphics.f("#FFFF00").s().p("AgiA/IgLgDIABgQIAEABIAFABIAEAAQAHgBAEgCQAEgDABgDIADgIIgnhcIAfAAIAWBCIAWhCIAcAAIgkBcQgFAMgFAHQgFAIgHAEQgHAEgLAAIgKgBg");
        this.shape_18.setTransform(454.225, 104.35);

        this.shape_19 = new cjs.Shape();
        this.shape_19.graphics.f("#FFFFFF").s().p("AgJAMIAAgXIATAAIAAAXg");
        this.shape_19.setTransform(682.1, 76.125);

        this.shape_20 = new cjs.Shape();
        this.shape_20.graphics.f("#FFFFFF").s().p("AgIA3QgFgIAAgMIAAg3IgQAAIAAgMIAQAAIAAgbIASgCIAAAdIAZAAIAAAMIgZAAIAAA3QAAAFACADQACADAGABIAIAAIAHgBIAAAMIgIADIgLABQgMAAgHgHg");
        this.shape_20.setTransform(675.8, 71.3);

        this.shape_21 = new cjs.Shape();
        this.shape_21.graphics.f("#FFFFFF").s().p("AAWAwIAAg4QAAgLgEgFQgFgFgIAAQgIAAgGAGQgGAHgDAMQgDAKAAAOIAAAcIgUAAIAAhcIAMAAIAEAiQACgKAEgJQAFgHAGgFQAIgFAIgBQARABAIAJQAJAKAAARIAAA6g");
        this.shape_21.setTransform(666.95, 72.55);

        this.shape_22 = new cjs.Shape();
        this.shape_22.graphics.f("#FFFFFF").s().p("AgTArQgJgGgHgKQgFgMAAgPQAAgOAFgLQAGgKAKgGQAKgGAMgBQARAAALAKQAJAKAAATIAAAHIgCAHIg5AAQgBAOAIAIQAHAHALABQAJgBAEgFQAFgEABgJIAQAEQgBAKgFAHQgFAGgHADQgJACgJAAQgNAAgLgFgAgIgfQgFAFgDAFQgDAHAAAHIApAAIAAgEIAAgDQAAgJgFgGQgFgFgJAAQgGAAgFADg");
        this.shape_22.setTransform(656.25, 72.65);

        this.shape_23 = new cjs.Shape();
        this.shape_23.graphics.f("#FFFFFF").s().p("AgJBDIAAhcIATAAIAABcgAgJgoIAAgaIATAAIAAAag");
        this.shape_23.setTransform(648.775, 70.65);

        this.shape_24 = new cjs.Shape();
        this.shape_24.graphics.f("#FFFFFF").s().p("AgZA8QgJgFgEgMQgFgKABgOQgBgNAFgLQAEgLAIgGQAJgHAMAAQAGAAAHAEQAGADAEAGQAFAFABAFIAAg9IATAAIAACFIgLAAIgFgbQAAAFgEAHQgEAHgGAFQgIAEgIAAQgNABgJgIgAgRgEQgGAIAAAPQAAAPAGAIQAGAKALAAQAGAAAGgEQAFgEAEgHQADgIAAgKQAAgJgDgIQgDgGgGgEQgGgFgGAAQgKAAgHAJg");
        this.shape_24.setTransform(640.25, 70.75);

        this.shape_25 = new cjs.Shape();
        this.shape_25.graphics.f("#FFFFFF").s().p("AgSArQgKgGgHgKQgFgMAAgPQAAgOAFgLQAGgKAKgGQAKgGAMgBQARAAALAKQAJAKAAATIAAAHIgCAHIg5AAQgBAOAIAIQAHAHALABQAJgBAEgFQAFgEABgJIAQAEQgBAKgFAHQgFAGgHADQgJACgJAAQgNAAgKgFgAgIgfQgFAFgDAFQgDAHAAAHIApAAIAAgEIAAgDQAAgJgFgGQgFgFgJAAQgGAAgFADg");
        this.shape_25.setTransform(630.15, 72.65);

        this.shape_26 = new cjs.Shape();
        this.shape_26.graphics.f("#FFFFFF").s().p("AgMA/QgHgFgEgHQgDgHAAgFIgFAbIgMAAIAAiFIAUAAIAAA9QACgFAEgFQADgGAHgDQAGgEAIAAQALAAAJAHQAIAGAEALQAEALABANQgBAOgEAKQgFAMgIAFQgKAIgNgBQgIAAgHgEgAgLgJQgGAEgDAHQgDAHAAAKQAAAKADAIQADAHAGAEQAFAEAGAAQALAAAHgKQAGgIABgPQgBgPgGgIQgHgJgLAAQgGAAgFAEg");
        this.shape_26.setTransform(620.05, 70.75);

        this.shape_27 = new cjs.Shape();
        this.shape_27.graphics.f("#FFFFFF").s().p("AgWAqQgKgGgGgLQgGgLAAgOQAAgNAGgLQAGgLAKgGQALgGALgBQAMABALAGQAKAGAGALQAGALAAANQAAAOgGALQgGALgKAGQgLAGgMAAQgLAAgLgGgAgNgcQgFAEgEAIQgDAIAAAIQAAAKADAHQAEAIAFAEQAGAEAHAAQAIAAAFgEQAGgEAEgIQADgHAAgKQAAgIgDgIQgEgIgGgEQgFgEgIgBQgHABgGAEg");
        this.shape_27.setTransform(608.775, 72.65);

        this.shape_28 = new cjs.Shape();
        this.shape_28.graphics.f("#FFFFFF").s().p("AgZA8QgIgFgFgMQgFgKABgOQgBgNAFgLQAEgLAJgGQAHgHANAAQAGAAAHAEQAGADAFAGQADAFACAFIAAg9IATAAIAACFIgLAAIgEgbQgBAFgEAHQgEAHgGAFQgIAEgIAAQgNABgJgIgAgRgEQgGAIAAAPQAAAPAGAIQAGAKALAAQAGAAAGgEQAFgEAEgHQADgIAAgKQAAgJgDgIQgDgGgGgEQgGgFgGAAQgKAAgHAJg");
        this.shape_28.setTransform(593.2, 70.75);

        this.shape_29 = new cjs.Shape();
        this.shape_29.graphics.f("#FFFFFF").s().p("AAWAwIAAg4QAAgLgEgFQgGgFgIAAQgHAAgGAGQgGAHgDAMQgDAKAAAOIAAAcIgTAAIAAhcIALAAIAFAiQABgKAEgJQAEgHAIgFQAHgFAJgBQAQABAIAJQAIAKAAARIAAA6g");
        this.shape_29.setTransform(582.4, 72.55);

        this.shape_30 = new cjs.Shape();
        this.shape_30.graphics.f("#FFFFFF").s().p("AgmAqQgHgHAAgLQAAgOAMgHQALgGATAAIAHABIAJAAIAAgKQAAgKgEgFQgFgGgJAAQgLAAgFADQgGAEABAFIAAAFIACADIgRAHIgDgHIAAgFQAAgJAEgGQAFgHAJgEQAJgEAMAAQANABAIAFQAJAEAEAJQADAJAAALIAAAhQAAAFABADQACADAGAAIADAAIACgBIAAAKIgEADQgDABgDAAQgKAAgFgFQgGgFAAgJQgEAJgIAGQgGAEgNAAQgNAAgJgGgAgLAKQgIACgEADQgDAFAAAEQAAAFADADQADADAHABQAMgBAGgHQAIgHAAgNIAAgBQgPAAgJADg");
        this.shape_30.setTransform(571.6, 72.65);

        this.shape_31 = new cjs.Shape();
        this.shape_31.graphics.f("#FFFFFF").s().p("AgZA8QgIgFgFgMQgEgKAAgOQAAgNAEgLQAEgLAJgGQAHgHAMAAQAIAAAGAEQAGADAFAGQADAFACAFIAAg9IAUAAIAACFIgMAAIgEgbQgBAFgEAHQgEAHgHAFQgHAEgIAAQgNABgJgIgAgRgEQgGAIgBAPQABAPAGAIQAGAKALAAQAGAAAFgEQAGgEAEgHQADgIAAgKQAAgJgDgIQgEgGgFgEQgGgFgGAAQgKAAgHAJg");
        this.shape_31.setTransform(555.5, 70.75);

        this.shape_32 = new cjs.Shape();
        this.shape_32.graphics.f("#FFFFFF").s().p("AgTArQgJgGgGgKQgGgMAAgPQAAgOAGgLQAFgKAKgGQAKgGAMgBQASAAAKAKQAJAKAAATIAAAHIgBAHIg7AAQAAAOAHAIQAIAHALABQAJgBAFgFQAEgEAAgJIARAEQAAAKgGAHQgEAGgJADQgIACgJAAQgNAAgLgFgAgIgfQgFAFgDAFQgDAHgBAHIAqAAIAAgEIAAgDQAAgJgFgGQgEgFgKAAQgGAAgFADg");
        this.shape_32.setTransform(545.4, 72.65);

        this.shape_33 = new cjs.Shape();
        this.shape_33.graphics.f("#FFFFFF").s().p("AggAmQgJgLAAgRIAAg4IATAAIAAA3QABALAFAFQAEAFAIAAQAIAAAGgHQAGgGADgMQADgJAAgOIAAgcIATAAIAABcIgLAAIgFgkQgBALgEAIQgEAIgIAGQgHAEgJAAQgQABgIgKg");
        this.shape_33.setTransform(534.7, 72.75);

        this.shape_34 = new cjs.Shape();
        this.shape_34.graphics.f("#FFFFFF").s().p("AgZA8QgIgFgFgMQgEgKAAgOQAAgNAEgLQAEgLAJgGQAHgHANAAQAHAAAGAEQAGADAFAGQADAFACAFIAAg9IAUAAIAACFIgMAAIgEgbQgBAFgEAHQgDAHgIAFQgHAEgIAAQgNABgJgIgAgRgEQgGAIgBAPQABAPAGAIQAGAKALAAQAGAAAFgEQAGgEAEgHQADgIAAgKQAAgJgDgIQgEgGgFgEQgGgFgGAAQgKAAgHAJg");
        this.shape_34.setTransform(523.1, 70.75);

        this.shape_35 = new cjs.Shape();
        this.shape_35.graphics.f("#FFFFFF").s().p("AgMA/QgHgFgDgHQgEgHgBgFIgEAbIgMAAIAAiFIAUAAIAAA9QABgFAEgFQAFgGAGgDQAGgEAIAAQAMAAAHAHQAJAGAEALQAEALAAANQAAAOgEAKQgEAMgKAFQgJAIgMgBQgJAAgHgEgAgLgJQgFAEgEAHQgDAHAAAKQAAAKADAIQAEAHAFAEQAFAEAGAAQALAAAGgKQAHgIABgPQgBgPgHgIQgGgJgLAAQgGAAgFAEg");
        this.shape_35.setTransform(512.8, 70.75);

        this.shape_36 = new cjs.Shape();
        this.shape_36.graphics.f("#FFFFFF").s().p("AggAmQgIgLAAgRIAAg4IATAAIAAA3QAAALAEAFQAFAFAJAAQAHAAAGgHQAGgGADgMQADgJAAgOIAAgcIAUAAIAABcIgMAAIgFgkQgBALgEAIQgEAIgIAGQgHAEgJAAQgQABgIgKg");
        this.shape_36.setTransform(501.1, 72.75);

        this.shape_37 = new cjs.Shape();
        this.shape_37.graphics.f("#FFFFFF").s().p("AgNAuQgIgDgHgEQgGgFgEgFIAJgKQAGAGAJAFQAIAFAKAAQAHAAAEgDQAEgDAAgFQAAgCgCgDQgBgDgEgCIgOgFQgNgEgHgEQgIgEgCgFQgDgHAAgHQAAgLAKgIQAKgGAPgBQALAAAKAFQAJAEAJAJIgKAKQgGgFgIgFQgHgEgIAAQgHAAgEADQgEACgBAGQAAAEACADQACACAFACIANAFQALAEAHADQAIADADAGQADAEAAAIQAAAMgJAIQgJAHgSAAQgIAAgHgCg");
        this.shape_37.setTransform(490.75, 72.65);

        this.shape_38 = new cjs.Shape();
        this.shape_38.graphics.f("#FFFFFF").s().p("AAXAvIgXhMIgWBMIgPAAIghhcIASAAIAVBDIAXhDIARAAIAXBDIAVhDIASAAIghBcg");
        this.shape_38.setTransform(474.325, 72.65);

        this.shape_39 = new cjs.Shape();
        this.shape_39.graphics.f("#FFFFFF").s().p("AgWAqQgKgGgGgLQgGgLAAgOQAAgNAGgLQAGgLAKgGQALgGALgBQAMABALAGQAKAGAGALQAGALAAANQAAAOgGALQgGALgKAGQgLAGgMAAQgLAAgLgGgAgNgcQgFAEgEAIQgDAIAAAIQAAAKADAHQAEAIAFAEQAGAEAHAAQAIAAAFgEQAGgEAEgIQADgHAAgKQAAgIgDgIQgEgIgGgEQgFgEgIgBQgHABgGAEg");
        this.shape_39.setTransform(461.775, 72.65);

        this.shape_40 = new cjs.Shape();
        this.shape_40.graphics.f("#FFFFFF").s().p("AAWAwIAAg4QAAgLgFgFQgFgFgHAAQgIAAgGAGQgGAHgDAMQgDAKAAAOIAAAcIgTAAIAAhcIALAAIAFAiQABgKAEgJQAFgHAGgFQAIgFAIgBQARABAIAJQAIAKAAARIAAA6g");
        this.shape_40.setTransform(450.8, 72.55);

        this.shape_41 = new cjs.Shape();
        this.shape_41.graphics.f("#FFFFFF").s().p("AgSArQgLgGgFgKQgGgMAAgPQAAgOAGgLQAFgKAKgGQAKgGAMgBQARAAAKAKQAKAKAAATIgBAHIgBAHIg6AAQABAOAGAIQAIAHALABQAJgBAFgFQAEgEAAgJIARAEQAAAKgFAHQgGAGgIADQgIACgJAAQgNAAgKgFgAgIgfQgFAFgDAFQgDAHgBAHIApAAIABgEIAAgDQAAgJgFgGQgFgFgJAAQgGAAgFADg");
        this.shape_41.setTransform(435.8, 72.65);

        this.shape_42 = new cjs.Shape();
        this.shape_42.graphics.f("#FFFFFF").s().p("AggAwIAAhcIAMAAIAFAlQABgTAHgLQAHgJAMgBQAKABAGAGQAFAGAAAJIgBAKIgEALIgRAAIADgIIABgJQAAgEgCgDQgCgCgEgBQgGAAgDAGQgDAFgDAIQgCAJgBAJIgBAVIAAAVg");
        this.shape_42.setTransform(427.275, 72.55);

        this.shape_43 = new cjs.Shape();
        this.shape_43.graphics.f("#FFFFFF").s().p("AgmAqQgHgHAAgLQAAgOAMgHQALgGATAAIAHABIAJAAIAAgKQAAgKgEgFQgFgGgKAAQgKAAgFADQgGAEABAFIAAAFIACADIgRAHIgDgHIAAgFQAAgJAEgGQAFgHAJgEQAJgEAMAAQANABAJAFQAIAEAEAJQADAJAAALIAAAhQAAAFABADQADADAFAAIADAAIACgBIAAAKIgEADQgDABgDAAQgKAAgGgFQgEgFgBgJQgEAJgIAGQgGAEgNAAQgNAAgJgGgAgLAKQgIACgEADQgDAFAAAEQAAAFADADQADADAHABQAMgBAGgHQAIgHAAgNIAAgBQgOAAgKADg");
        this.shape_43.setTransform(417.35, 72.65);

        this.shape_44 = new cjs.Shape();
        this.shape_44.graphics.f("#FFFFFF").s().p("AgOAuQgHgDgGgEQgHgFgEgFIAJgKQAHAGAIAFQAIAFAJAAQAJAAADgDQAFgDgBgFQAAgCgBgDQgCgDgFgCIgNgFQgNgEgIgEQgGgEgDgFQgDgHABgHQAAgLAJgIQAKgGAPgBQALAAAJAFQALAEAIAJIgKAKQgGgFgIgFQgHgEgIAAQgHAAgFADQgEACAAAGQAAAEACADQACACAFACIANAFQAMAEAGADQAIADADAGQADAEAAAIQAAAMgJAIQgJAHgSAAQgHAAgJgCg");
        this.shape_44.setTransform(402.5, 72.65);

        this.shape_45 = new cjs.Shape();
        this.shape_45.graphics.f("#FFFFFF").s().p("AgIA3QgFgIAAgMIAAg3IgQAAIAAgMIAQAAIAAgbIASgCIAAAdIAZAAIAAAMIgZAAIAAA3QAAAFACADQACADAGABIAIAAIAHgBIAAAMIgIADIgLABQgMAAgHgHg");
        this.shape_45.setTransform(394, 71.3);

        this.shape_46 = new cjs.Shape();
        this.shape_46.graphics.f("#FFFFFF").s().p("AgWAqQgKgGgGgLQgGgLAAgOQAAgNAGgLQAGgLAKgGQALgGALgBQAMABALAGQAKAGAGALQAGALAAANQAAAOgGALQgGALgKAGQgLAGgMAAQgLAAgLgGgAgNgcQgFAEgEAIQgDAIAAAIQAAAKADAHQAEAIAFAEQAGAEAHAAQAIAAAFgEQAGgEAEgIQADgHAAgKQAAgIgDgIQgEgIgGgEQgFgEgIgBQgHABgGAEg");
        this.shape_46.setTransform(385.475, 72.65);

        this.shape_47 = new cjs.Shape();
        this.shape_47.graphics.f("#FFFFFF").s().p("AgMA/QgHgFgDgHQgEgHgBgFIgEAbIgMAAIAAiFIAUAAIAAA9QACgFADgFQAEgGAHgDQAGgEAIAAQAMAAAHAHQAJAGAEALQAEALABANQgBAOgEAKQgEAMgKAFQgIAIgNgBQgJAAgHgEgAgLgJQgFAEgEAHQgDAHAAAKQAAAKADAIQAEAHAFAEQAFAEAGAAQALAAAGgKQAHgIABgPQgBgPgHgIQgGgJgLAAQgGAAgFAEg");
        this.shape_47.setTransform(375, 70.75);

        this.shape_48 = new cjs.Shape();
        this.shape_48.graphics.f("#FFFFFF").s().p("AgWAqQgKgGgGgLQgGgLAAgOQAAgNAGgLQAGgLAKgGQALgGALgBQAMABALAGQAKAGAGALQAGALAAANQAAAOgGALQgGALgKAGQgLAGgMAAQgLAAgLgGgAgNgcQgFAEgEAIQgDAIAAAIQAAAKADAHQAEAIAFAEQAGAEAHAAQAIAAAFgEQAGgEAEgIQADgHAAgKQAAgIgDgIQgEgIgGgEQgFgEgIgBQgHABgGAEg");
        this.shape_48.setTransform(363.725, 72.65);

        this.shape_49 = new cjs.Shape();
        this.shape_49.graphics.f("#FFFFFF").s().p("AggAwIAAhcIAMAAIAFAlQABgTAHgLQAHgJAMgBQAKABAGAGQAFAGAAAJIgBAKIgEALIgRAAIADgIIABgJQAAgEgCgDQgCgCgEgBQgGAAgDAGQgDAFgDAIQgCAJgBAJIgBAVIAAAVg");
        this.shape_49.setTransform(354.825, 72.55);

        this.shape_50 = new cjs.Shape();
        this.shape_50.graphics.f("#FFFFFF").s().p("AgSArQgKgGgHgKQgFgMAAgPQAAgOAFgLQAGgKAKgGQAKgGAMgBQASAAAJAKQAKAKAAATIgBAHIgBAHIg5AAQgBAOAIAIQAHAHALABQAJgBAEgFQAFgEABgJIAQAEQgBAKgFAHQgEAGgIADQgIACgKAAQgNAAgKgFgAgIgfQgFAFgDAFQgDAHAAAHIAoAAIABgEIAAgDQAAgJgFgGQgEgFgKAAQgGAAgFADg");
        this.shape_50.setTransform(340.7, 72.65);

        this.shape_51 = new cjs.Shape();
        this.shape_51.graphics.f("#FFFFFF").s().p("AAWBDIAAg5QAAgKgFgFQgFgFgHAAQgIAAgGAGQgGAFgDALQgDAKAAAPIAAAeIgTAAIAAiFIATAAIAABCQACgLAIgJQAIgHALgBQARABAIAJQAJAKAAAQIAAA7g");
        this.shape_51.setTransform(330.1, 70.65);

        this.shape_52 = new cjs.Shape();
        this.shape_52.graphics.f("#FFFFFF").s().p("AgJBDIAAh0IgvAAIAAgRIBxAAIAAARIgvAAIAAB0g");
        this.shape_52.setTransform(318.6, 70.65);

        this.shape_53 = new cjs.Shape();
        this.shape_53.graphics.f("#FFFFFF").s().p("AguCCIAAhLIBdAAIAABLgAgPAnIgjhLIAAhdIBlAAIAABdIgjBLg");
        this.shape_53.setTransform(609.775, 37.875);

        this.shape_54 = new cjs.Shape();
        this.shape_54.graphics.f("#FFFFFF").s().p("AARCCIgXg2IgMARIAAAlIhmAAIAAkDIBmAAIAACIIAog6IBfAAIg7BKIA+Brg");
        this.shape_54.setTransform(590.95, 37.875);

        this.shape_55 = new cjs.Shape();
        this.shape_55.graphics.f("#FFFFFF").s().p("AhZBdIAAi1IBOAAIARA+IAAgGQAAgcALgQQAMgQAUAAQAOAAAJAHQAJAHAFAMQADALAAAOQABARgGARQgGAQgLAOIgjgEIABgGIABgIQAAgFgCgFQgCgEgEgBQgIAAgDAMQgDANAAAeIAAAwg");
        this.shape_55.setTransform(568.25, 41.575);

        this.shape_56 = new cjs.Shape();
        this.shape_56.graphics.f("#FFFFFF").s().p("Ag8BTQgagLgPgVQgOgWAAgdQAAgdAOgVQAPgVAagLQAagMAiAAQAjAAAaAMQAaALAOAVQAOAVABAdQgBAdgOAWQgOAVgaALQgaAMgjAAQgiAAgagMgAgHgjQgDADgCAIQgCAIAAAQQAAARACAIQACAIADADQADACAEAAQAEAAADgCQAEgDABgIQACgIAAgRQAAgQgCgIQgBgIgEgDQgDgDgEABIgBAAQgDAAgDACg");
        this.shape_56.setTransform(545.925, 41.775);

        this.shape_57 = new cjs.Shape();
        this.shape_57.graphics.f("#FFFFFF").s().p("AAbBbIgZhOIgYBOIhcAAIg8i1IBeAAIASBjIAahjIBQAAIAXBjIAQhjIBcAAIg8C1g");
        this.shape_57.setTransform(516.625, 41.775);

        this.shape_58 = new cjs.Shape();
        this.shape_58.graphics.f("#FFFFFF").s().p("AgnBoQgRgSAAgjIAAhLIgWAAIAAgmIAWAAIAAg1IBkgGIAAA7IAhAAIAAAmIghAAIAABPQAAAJADAFQADAEAJAAIAJAAIAJgCIACAmQgMAHgQADQgPADgSAAQgnAAgSgSg");
        this.shape_58.setTransform(482.7, 39.025);

        this.shape_59 = new cjs.Shape();
        this.shape_59.graphics.f("#FFFFFF").s().p("AAdBVQgOgJgGgQQgHAMgLAIQgLAIgOADQgOAEgPAAQgbAAgOgOQgNgNAAgXQAAgTALgKQALgLASgEQASgDAYAAIAQAAIARACIAAgjQAAgFgCgDQgCgDgEAAQgEAAgCADQgCADAAAFIAAAGIACAGIhXATQgEgIgCgIQgCgHAAgHQAAgRAMgOQAMgNAYgIQAYgIAkAAQAxAAAaASQAaASABAnIAAA4QAAAGACADQABADAFAAIAFgBIAGgCIAAAhQgGAFgKAEQgJAEgLABIgSACQgVAAgOgKgAgTAgQgFAFAAAFQAAAEADADQADADAFAAQAGAAADgEQADgDAAgHIAAgLQgOABgEAEg");
        this.shape_59.setTransform(462.475, 41.7743);

        this.shape_60 = new cjs.Shape();
        this.shape_60.graphics.f("#FFFFFF").s().p("AhOBFQgagZABgsQAAgZALgWQAMgVAZgNQAYgNAlAAQAZAAAWAHQAXAIAOARQAOASABAdIgBANIgCAMIhoAAQAAAPACAHQADAGADACQADACAEAAQAFAAADgDQACgEAAgFIAAgDIgBgDIBQAHIABAHIABAGQgBATgNALQgNALgXAFQgXAFgdAAQg3gBgZgZgAAEgrQgDACgBAHQgCAGAAAOIAWAAIABgGIAAgEQAAgLgDgFQgDgGgFAAQgEAAgCADg");
        this.shape_60.setTransform(438.4495, 41.7734);

        this.shape_61 = new cjs.Shape();
        this.shape_61.graphics.f("#FFFFFF").s().p("AhZBdIAAi1IBOAAIARA+IAAgGQAAgcAMgQQALgQAUAAQAOAAAJAHQAJAHAEAMQAFALAAAOQgBARgFARQgGAQgMAOIgigEIACgGIAAgIQAAgFgCgFQgBgEgFgBQgIAAgDAMQgDANAAAeIAAAwg");
        this.shape_61.setTransform(418, 41.575);

        this.shape_62 = new cjs.Shape();
        this.shape_62.graphics.f("#FFFFFF").s().p("AhOB2QgfgRgPgeQgQgfAAgoQgBgnATgfQATgeAigRQAjgRAwAAQAiAAAbALQAaALAQAVQAQAWACAiIhQAQQgCgSgJgLQgKgLgRAAQgVAAgLARQgLAQAAAaQAAASAEAPQAEAPAKAJQAIAJAPAAQAQAAAIgHQAIgIACgOIgdAAIAAgoIB5AAIAACFIg3AAIgJgoQgFALgMAKQgLAKgRAHQgQAGgTABQgtgBgegQg");
        this.shape_62.setTransform(392.15, 37.875);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: []
        }).to({
            state: [{
                t: this.shape_62
            }, {
                t: this.shape_61
            }, {
                t: this.shape_60
            }, {
                t: this.shape_59
            }, {
                t: this.shape_58
            }, {
                t: this.shape_57
            }, {
                t: this.shape_56
            }, {
                t: this.shape_55
            }, {
                t: this.shape_54
            }, {
                t: this.shape_53
            }, {
                t: this.shape_52
            }, {
                t: this.shape_51
            }, {
                t: this.shape_50
            }, {
                t: this.shape_49
            }, {
                t: this.shape_48
            }, {
                t: this.shape_47
            }, {
                t: this.shape_46
            }, {
                t: this.shape_45
            }, {
                t: this.shape_44
            }, {
                t: this.shape_43
            }, {
                t: this.shape_42
            }, {
                t: this.shape_41
            }, {
                t: this.shape_40
            }, {
                t: this.shape_39
            }, {
                t: this.shape_38
            }, {
                t: this.shape_37
            }, {
                t: this.shape_36
            }, {
                t: this.shape_35
            }, {
                t: this.shape_34
            }, {
                t: this.shape_33
            }, {
                t: this.shape_32
            }, {
                t: this.shape_31
            }, {
                t: this.shape_30
            }, {
                t: this.shape_29
            }, {
                t: this.shape_28
            }, {
                t: this.shape_27
            }, {
                t: this.shape_26
            }, {
                t: this.shape_25
            }, {
                t: this.shape_24
            }, {
                t: this.shape_23
            }, {
                t: this.shape_22
            }, {
                t: this.shape_21
            }, {
                t: this.shape_20
            }, {
                t: this.shape_19
            }, {
                t: this.shape_18
            }, {
                t: this.shape_17
            }, {
                t: this.shape_16
            }, {
                t: this.shape_15
            }, {
                t: this.shape_14
            }, {
                t: this.shape_13
            }, {
                t: this.shape_12
            }, {
                t: this.shape_11
            }, {
                t: this.shape_10
            }, {
                t: this.shape_9
            }, {
                t: this.playagain_mc
            }, {
                t: this.shape_8
            }, {
                t: this.shape_7
            }, {
                t: this.shape_6
            }, {
                t: this.shape_5
            }, {
                t: this.shape_4
            }, {
                t: this.shape_3
            }, {
                t: this.shape_2
            }, {
                t: this.shape_1
            }, {
                t: this.shape
            }, {
                t: this.nouns_mc
            }, {
                t: this.adjective_mc
            }, {
                t: this.adverb_mc
            }, {
                t: this.pandaPartsOfSpeech_mc
            }, {
                t: this.partsofspeech_mc
            }]
        }, 57).wait(15));

        // hammer
        this.Hammer = new lib.Symbol79();
        this.Hammer.name = "Hammer";
        this.Hammer.parent = this;
        this.Hammer.setTransform(898.65, 697.05, 0.8, 0.8);
        this.Hammer._off = true;

        this.timeline.addTween(cjs.Tween.get(this.Hammer).wait(7).to({
            _off: false
        }, 0).wait(50).to({
            alpha: 0
        }, 0).wait(15));

        // scoreBoard
        this.wrongAxis = new lib.Symbol2();
        this.wrongAxis.name = "wrongAxis";
        this.wrongAxis.parent = this;
        this.wrongAxis.setTransform(905.6, 38.1, 1, 1, 0, 0, 0, 21.5, 19.6);

        this.correctAxis = new lib.Symbol1();
        this.correctAxis.name = "correctAxis";
        this.correctAxis.parent = this;
        this.correctAxis.setTransform(785.3, 38, 1, 1, 0, 0, 0, 21.5, 19.6);

        this.sound_mc = new lib.listen2copy();
        this.sound_mc.name = "sound_mc";
        this.sound_mc.parent = this;
        this.sound_mc.setTransform(942.9, 34.05, 1.0142, 1.0142);

        this.shape_63 = new cjs.Shape();
        this.shape_63.graphics.f("#FFFFFF").s().p("AgJDfQgZgOgQgWQgQgWgHgbIggBcIhTAAIAAnRICQAAIAADOQAIgUAOgQQAOgRAUgKQAUgLAaAAQAtABAdAXQAdAYAOAmQAOAnAAAsQAAAsgOAmQgOAnggAZQgfAYgzAAQggAAgYgNgAggAEQgMAWAAAoQAAAnAMAXQALAXAVAAQAVAAAMgWQAMgVAAgqQAAgpgMgWQgLgUgWAAQgVAAgLAVg");
        this.shape_63.setTransform(192.0508, 49.55);

        this.shape_64 = new cjs.Shape();
        this.shape_64.graphics.f("#FFFFFF").s().p("AiWCnIAAlFIBpAAIAaCJQAAgtANggQALggAWgSQAVgRAbgBQAmABATAWQATAWAAAjQgBAZgIAbQgJAcgSAbIhAgFIADgQQACgIgBgIQAAgOgEgJQgFgJgMgBQgYABgJAkQgHAjABA+IAABSg");
        this.shape_64.setTransform(154.3, 55.825);

        this.shape_65 = new cjs.Shape();
        this.shape_65.graphics.f("#FFFFFF").s().p("AhcCUQgogWgSgmQgTgmABgyQAAgtAUgnQAVgmApgXQAogXA8gBQBMABAnAlQAoAlAABAIgBAYIgEAZIi7AAQABAfAMAVQALAUAZABQARAAAHgJQAHgJAAgOIgBgGIgBgHIBuALIABAKIABAJQgBAigTAUQgUAVgjAJQgjAJgtAAQhAAAgogWgAgChNQgKAIgFAOQgFAOgBAPIBHAAQACgNAAgKQAAgRgHgKQgHgKgQAAQgOAAgIAJg");
        this.shape_65.setTransform(116.9243, 56.175);

        this.shape_66 = new cjs.Shape();
        this.shape_66.graphics.f("#FFFFFF").s().p("AhJDpIiynRICmAAIBjExIBikxICMAAIikHRg");
        this.shape_66.setTransform(73.3, 49.2);

        this.shape_67 = new cjs.Shape();
        this.shape_67.graphics.f("#FFFFFF").s().p("AgKArIAAgZIAVAAIAAAZgAgKgRIAAgZIAVAAIAAAZg");
        this.shape_67.setTransform(763.425, 36.125);

        this.shape_68 = new cjs.Shape();
        this.shape_68.graphics.f("#FFFFFF").s().p("AgIA7QgGgIAAgNIAAg7IgSAAIAAgOIASAAIAAgcIAUgDIAAAfIAaAAIAAAOIgaAAIAAA7QAAAFACAEQACAEAHAAIAIAAIAHgBIAAANQgDACgGABIgLABQgOAAgGgIg");
        this.shape_68.setTransform(756.65, 33.925);

        this.shape_69 = new cjs.Shape();
        this.shape_69.graphics.f("#FFFFFF").s().p("AAYBIIAAg9QAAgLgFgFQgFgGgJAAQgIAAgHAHQgGAFgEAMQgDALAAAQIAAAgIgVAAIAAiPIAVAAIAABHQADgNAIgIQAJgJANAAQARAAAJALQAJALAAARIAAA/g");
        this.shape_69.setTransform(747.125, 33.225);

        this.shape_70 = new cjs.Shape();
        this.shape_70.graphics.f("#FFFFFF").s().p("AgaBPQgNgCgGgGQgIgGAAgJQAAgKAJgFQAHgFAOgBQgLgBgHgFQgGgEAAgJQAAgGAGgFQAFgDAJgCQgHgEgDgGQgEgGAAgIQAAgKAGgHQAFgIAKgEQAJgEAMgBIALABIAKADIACgEIABgDQAAgDgCgDQgCgCgDgBIAPgLQAEACACAEQADADAAAFQAAAEgDAFQgDAFgHADQAHAFAEAGQAFAHAAAIQAAAIgGAIQgFAIgJAEQgKAEgOAAQgFAAgFgBQgHAAgEgDIgFADQgCADAAADQAAAFAEACQAGACAHAAIAUAAQAXAAALAIQAJAHABANQAAAKgIAIQgGAHgMADQgNAEgPAAQgPAAgLgDgAgYAqQgHAEAAAHQAAAIAJAFQAIADAOAAQAPABAJgFQAJgFAAgIQgBgHgEgDQgGgDgKAAIgPAAQgNAAgIADgAgKgpQgEADgDAEQgDAEAAAGQAAAFADAFQADAEAEADQAFACAGABQAIgBAEgCQAFgDADgEQADgFAAgFQAAgGgDgEQgDgEgFgDQgEgDgIAAQgGAAgFADg");
        this.shape_70.setTransform(735.25, 36);

        this.shape_71 = new cjs.Shape();
        this.shape_71.graphics.f("#FFFFFF").s().p("AgJBIIAAhkIATAAIAABkgAgJgsIAAgbIATAAIAAAbg");
        this.shape_71.setTransform(726.525, 33.225);

        this.shape_72 = new cjs.Shape();
        this.shape_72.graphics.f("#FFFFFF").s().p("AAkBIIgGgLIgEgNIgCgIIgCgJIgCgHQgBgFgEgCQgDgDgGAAIgrAAIAAA6IgVAAIAAiPIBEAAQASAAALAGQAKAFAFAJQAFAJAAAKQAAAMgFAIQgFAIgJAEQgJAEgMACQAJABAFADQAFADADAHIAFARIAGAUQACAIAFAHgAglgCIArAAQALgBAHgDQAHgEADgGQAEgGAAgHQAAgLgHgGQgIgHgRAAIgrAAg");
        this.shape_72.setTransform(716.725, 33.225);

        this.shape_73 = new cjs.Shape();
        this.shape_73.graphics.f("#FFFFFF").s().p("AgKArIAAgZIAVAAIAAAZgAgKgRIAAgZIAVAAIAAAZg");
        this.shape_73.setTransform(883.125, 36.025);

        this.shape_74 = new cjs.Shape();
        this.shape_74.graphics.f("#FFFFFF").s().p("AgaBPQgNgCgGgGQgIgGABgJQgBgKAJgFQAHgFAOgBQgLgCgHgEQgGgEAAgJQAAgGAGgEQAFgEAJgCQgHgDgDgHQgEgGAAgIQAAgKAGgHQAFgIAJgEQAKgEAMAAIALAAIAKADIACgDIABgEQAAgDgCgCQgBgDgDgBIANgLQAFACACAEQADACAAAGQAAAEgDAFQgDAFgHADQAHAFAEAGQAFAGAAAJQAAAIgGAIQgFAIgJAEQgKAEgOAAQgFAAgFgBQgHAAgEgDIgFADQgCADAAADQAAAFAEACQAGACAHAAIAVAAQAWAAALAIQAJAHABANQgBALgHAHQgHAHgLADQgNAEgPAAQgPAAgLgDgAgYAqQgHAEAAAHQAAAIAJAFQAIADAPAAQAOAAAJgEQAJgFgBgIQAAgHgEgDQgGgDgKAAIgPAAQgNAAgIADgAgKgpQgEADgDAEQgDAFAAAFQAAAFADAFQADAEAEADQAFACAGABQAHgBAFgCQAFgDADgEQACgFAAgFQAAgFgCgFQgDgEgFgDQgFgDgHAAQgGAAgFADg");
        this.shape_74.setTransform(874.65, 35.9);

        this.shape_75 = new cjs.Shape();
        this.shape_75.graphics.f("#FFFFFF").s().p("AAYAzIAAg8QAAgLgFgGQgFgGgJAAQgIAAgHAIQgGAHgEAMQgDALAAAPIAAAeIgVAAIAAhkIANAAIAFAmQABgLAFgJQAEgJAIgFQAIgFAKAAQARgBAJALQAJALAAASIAAA+g");
        this.shape_75.setTransform(862.625, 35.2);

        this.shape_76 = new cjs.Shape();
        this.shape_76.graphics.f("#FFFFFF").s().p("AgXAuQgLgHgHgLQgGgNgBgPQABgOAGgMQAHgMALgGQALgIAMABQANgBAMAIQALAGAGAMQAHAMAAAOQAAAPgHANQgGALgLAHQgMAGgNABQgMgBgLgGgAgOgeQgGAEgDAJQgEAHAAAKQAAAKAEAJQADAHAGAFQAHAFAHAAQAIAAAHgFQAGgFAEgHQADgJABgKQgBgKgDgHQgEgJgGgEQgHgFgIAAQgHAAgHAFg");
        this.shape_76.setTransform(850.6, 35.3);

        this.shape_77 = new cjs.Shape();
        this.shape_77.graphics.f("#FFFFFF").s().p("AgiAzIAAhkIAMAAIAGAqQABgWAHgLQAIgLAMABQAMAAAFAGQAHAHAAAKIgCALQgBAFgDAGIgTABIAEgJQABgFAAgFQAAgFgCgDQgCgCgFAAQgGAAgDAFQgEAGgCAJQgDAKgCAKIgBAWIAAAWg");
        this.shape_77.setTransform(841, 35.2);

        this.shape_78 = new cjs.Shape();
        this.shape_78.graphics.f("#FFFFFF").s().p("AAjBIIgjh4IgiB4IgYAAIgpiPIAVAAIAhB2IAjh2IAVAAIAkB2IAgh2IAVAAIgpCPg");
        this.shape_78.setTransform(825.25, 33.125);

        this.finalwrong = new cjs.Text("0", "32px 'Maple Regular'", "#FFFF99");
        this.finalwrong.name = "finalwrong";
        this.finalwrong.textAlign = "center";
        this.finalwrong.lineHeight = 39;
        this.finalwrong.lineWidth = 56;
        this.finalwrong.parent = this;
        this.finalwrong.setTransform(588.7, 111.8, 0.7123, 0.72);

        this.finalcorrect = new cjs.Text("0", "32px 'Maple Regular'", "#FFFF99");
        this.finalcorrect.name = "finalcorrect";
        this.finalcorrect.textAlign = "center";
        this.finalcorrect.lineHeight = 39;
        this.finalcorrect.lineWidth = 56;
        this.finalcorrect.parent = this;
        this.finalcorrect.setTransform(468.4, 111.7, 0.7123, 0.72);

        this.shape_79 = new cjs.Shape();
        this.shape_79.graphics.f("#FFFFFF").s().p("AgIA7QgGgIAAgNIAAg7IgSAAIAAgOIASAAIAAgcIAUgDIAAAfIAaAAIAAAOIgaAAIAAA7QAAAFACAEQACAEAHAAIAIAAIAHgBIAAANQgDACgGABIgLABQgNAAgHgIg");
        this.shape_79.setTransform(439.75, 125.775);

        this.shape_80 = new cjs.Shape();
        this.shape_80.graphics.f("#FFFFFF").s().p("AgaBQQgNgDgGgGQgIgFABgLQgBgIAJgFQAHgGAOgBQgLgCgHgEQgGgFAAgHQAAgHAGgEQAFgFAJgBQgHgEgDgGQgEgGAAgIQAAgKAGgIQAFgHAJgEQAKgFAMABIALABIAKADIACgEIABgEQAAgEgCgBQgBgDgDgBIANgLQAFACACAEQADADAAAEQAAAFgDAFQgDAFgHADQAHAFAEAGQAFAHAAAIQAAAIgGAIQgFAIgJADQgKAFgOAAQgFAAgFgBQgHgBgEgCIgFAEQgCACAAADQAAAFAEACQAGACAHAAIAUAAQAXAAALAHQAJAIABANQAAALgIAHQgHAHgLAEQgNADgPAAQgPAAgLgCgAgYArQgHADAAAHQAAAJAJADQAIAFAPAAQAOgBAJgEQAJgFgBgIQAAgGgEgDQgGgEgKAAIgPAAQgNAAgIAEgAgKgpQgEACgDAFQgDAEAAAGQAAAFADAEQADAFAEADQAFADAGAAQAHAAAFgDQAFgDADgFQACgEAAgFQAAgGgCgEQgDgFgFgCQgFgDgHAAQgGAAgFADg");
        this.shape_80.setTransform(418.35, 127.85);

        this.shape_81 = new cjs.Shape();
        this.shape_81.graphics.f("#FFFFFF").s().p("AgaBQQgNgDgGgGQgIgFABgLQgBgJAJgEQAHgGAOAAQgLgCgHgFQgGgFAAgHQAAgHAGgEQAFgEAJgCQgHgDgEgHQgDgGAAgIQAAgKAGgIQAFgHAJgEQAKgFANAAIAKACIAKADIACgFIAAgDQAAgDgBgDQgBgCgDgBIANgLQAFACACADQADAEAAAEQAAAFgDAFQgDAFgHADQAIAFADAGQAEAGABAJQgBAIgFAIQgEAIgLADQgJAFgOABQgFgBgFgBQgHgBgEgCIgFAEQgCACAAADQAAAFAEACQAFACAIAAIAVAAQAWAAALAHQAJAIABANQgBAKgGAIQgIAHgLAEQgNADgPAAQgPAAgLgCgAgYArQgHADAAAIQABAHAIAEQAIAFAPAAQAOAAAJgFQAJgFgBgIQAAgGgEgDQgGgEgKAAIgPAAQgOAAgHAEgAgKgpQgEACgDAFQgDAEAAAGQAAAFADAEQADAFAEADQAFADAHAAQAGAAAFgDQAFgDADgFQACgEAAgFQAAgGgCgEQgDgFgFgCQgFgDgGAAQgHAAgFADg");
        this.shape_81.setTransform(557.75, 127.75);

        this.shape_82 = new cjs.Shape();
        this.shape_82.graphics.f("#FFFFFF").s().p("AAYA0IAAg9QAAgMgFgFQgFgGgJAAQgIABgHAGQgGAIgEAMQgDALAAAPIAAAfIgVAAIAAhkIANAAIAFAlQABgLAFgJQAEgJAIgFQAIgGAKAAQARAAAJAMQAJAKAAATIAAA+g");
        this.shape_82.setTransform(545.725, 127.05);

        this.shape_83 = new cjs.Shape();
        this.shape_83.graphics.f("#FFFFFF").s().p("AgXAtQgLgGgHgMQgGgMgBgPQABgOAGgNQAHgLALgHQALgGAMgBQANABAMAGQALAHAGALQAHANAAAOQAAAPgHAMQgGAMgLAGQgMAIgNgBQgMABgLgIgAgNgeQgHAFgDAHQgEAJAAAJQAAALAEAHQADAJAHAEQAGAFAHAAQAJAAAGgFQAGgEAEgJQAEgHAAgLQAAgJgEgJQgEgHgGgFQgGgFgJAAQgHAAgGAFg");
        this.shape_83.setTransform(533.7, 127.15);

        this.shape_84 = new cjs.Shape();
        this.shape_84.graphics.f("#FFFFFF").s().p("AgiA0IAAhkIAMAAIAGAoQABgVAIgKQAHgMAMAAQAMAAAFAHQAHAGAAALIgCAKQgBAGgDAGIgTABIADgJQACgFAAgFQAAgEgCgDQgCgEgFAAQgGABgDAFQgEAGgCAKQgDAJgCAKIgBAVIAAAYg");
        this.shape_84.setTransform(524.1, 127.05);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: []
        }).to({
            state: [{
                t: this.shape_78,
                p: {
                    x: 825.25,
                    y: 33.125
                }
            }, {
                t: this.shape_77
            }, {
                t: this.shape_76
            }, {
                t: this.shape_75
            }, {
                t: this.shape_74
            }, {
                t: this.shape_73,
                p: {
                    x: 883.125,
                    y: 36.025
                }
            }, {
                t: this.shape_72,
                p: {
                    x: 716.725,
                    y: 33.225
                }
            }, {
                t: this.shape_71,
                p: {
                    x: 726.525,
                    y: 33.225
                }
            }, {
                t: this.shape_70
            }, {
                t: this.shape_69,
                p: {
                    x: 747.125,
                    y: 33.225
                }
            }, {
                t: this.shape_68
            }, {
                t: this.shape_67,
                p: {
                    x: 763.425,
                    y: 36.125
                }
            }, {
                t: this.shape_66
            }, {
                t: this.shape_65
            }, {
                t: this.shape_64
            }, {
                t: this.shape_63
            }, {
                t: this.sound_mc
            }, {
                t: this.correctAxis
            }, {
                t: this.wrongAxis
            }]
        }, 7).to({
            state: [{
                t: this.shape_78,
                p: {
                    x: 508.35,
                    y: 124.975
                }
            }, {
                t: this.shape_84
            }, {
                t: this.shape_83
            }, {
                t: this.shape_82
            }, {
                t: this.shape_81
            }, {
                t: this.shape_73,
                p: {
                    x: 566.225,
                    y: 127.875
                }
            }, {
                t: this.shape_72,
                p: {
                    x: 399.825,
                    y: 125.075
                }
            }, {
                t: this.shape_71,
                p: {
                    x: 409.625,
                    y: 125.075
                }
            }, {
                t: this.shape_80
            }, {
                t: this.shape_69,
                p: {
                    x: 430.225,
                    y: 125.075
                }
            }, {
                t: this.shape_79
            }, {
                t: this.shape_67,
                p: {
                    x: 446.525,
                    y: 127.975
                }
            }, {
                t: this.finalcorrect
            }, {
                t: this.finalwrong
            }]
        }, 50).wait(15));

        // Layer_3
        this.wrong_2 = new cjs.Text("x", "30px 'Maple Regular'", "#FF0000");
        this.wrong_2.name = "wrong_2";
        this.wrong_2.textAlign = "center";
        this.wrong_2.lineHeight = 37;
        this.wrong_2.lineWidth = 64;
        this.wrong_2.parent = this;
        this.wrong_2.setTransform(677.15, 98.05);

        this.wrong_5 = new cjs.Text("x", "30px 'Maple Regular'", "#FF0000");
        this.wrong_5.name = "wrong_5";
        this.wrong_5.textAlign = "center";
        this.wrong_5.lineHeight = 37;
        this.wrong_5.lineWidth = 100;
        this.wrong_5.parent = this;
        this.wrong_5.setTransform(806.75, 335.2);

        this.wrong_4 = new cjs.Text("x", "30px 'Maple Regular'", "#FF0000");
        this.wrong_4.name = "wrong_4";
        this.wrong_4.textAlign = "center";
        this.wrong_4.lineHeight = 37;
        this.wrong_4.lineWidth = 100;
        this.wrong_4.parent = this;
        this.wrong_4.setTransform(478.15, 335.2);

        this.wrong_3 = new cjs.Text("x", "30px 'Maple Regular'", "#FF0000");
        this.wrong_3.name = "wrong_3";
        this.wrong_3.textAlign = "center";
        this.wrong_3.lineHeight = 37;
        this.wrong_3.lineWidth = 100;
        this.wrong_3.parent = this;
        this.wrong_3.setTransform(154.2, 335.2);

        this.wrong_1 = new cjs.Text("x", "30px 'Maple Regular'", "#FF0000");
        this.wrong_1.name = "wrong_1";
        this.wrong_1.textAlign = "center";
        this.wrong_1.lineHeight = 37;
        this.wrong_1.lineWidth = 100;
        this.wrong_1.parent = this;
        this.wrong_1.setTransform(315.4, 98.05);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: []
        }).to({
            state: [{
                t: this.wrong_1
            }, {
                t: this.wrong_3
            }, {
                t: this.wrong_4
            }, {
                t: this.wrong_5
            }, {
                t: this.wrong_2
            }]
        }, 7).to({
            state: []
        }, 50).wait(15));

        // Layer_2
        this.text_5 = new cjs.Text("text5", "22px 'Maple Regular'", "#FFFFFF");
        this.text_5.name = "text_5";
        this.text_5.textAlign = "center";
        this.text_5.lineHeight = 27;
        this.text_5.lineWidth = 121;
        this.text_5.parent = this;
        this.text_5.setTransform(838.25, 335.2);

        this.text_4 = new cjs.Text("post fooice", "22px 'Maple Regular'", "#FFFFFF");
        this.text_4.name = "text_4";
        this.text_4.textAlign = "center";
        this.text_4.lineHeight = 27;
        this.text_4.lineWidth = 121;
        this.text_4.parent = this;
        this.text_4.setTransform(509.65, 335.2);

        this.text_3 = new cjs.Text("text3", "22px 'Maple Regular'", "#FFFFFF");
        this.text_3.name = "text_3";
        this.text_3.textAlign = "center";
        this.text_3.lineHeight = 27;
        this.text_3.lineWidth = 121;
        this.text_3.parent = this;
        this.text_3.setTransform(185.7, 335.2);

        this.text_2 = new cjs.Text("text2", "22px 'Maple Regular'", "#FFFFFF");
        this.text_2.name = "text_2";
        this.text_2.textAlign = "center";
        this.text_2.lineHeight = 27;
        this.text_2.lineWidth = 121;
        this.text_2.parent = this;
        this.text_2.setTransform(705.5, 98.05);

        this.text_1 = new cjs.Text("text1", "22px 'Maple Regular'", "#FFFFFF");
        this.text_1.name = "text_1";
        this.text_1.textAlign = "center";
        this.text_1.lineHeight = 27;
        this.text_1.lineWidth = 121;
        this.text_1.parent = this;
        this.text_1.setTransform(313.9, 98.05);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: []
        }).to({
            state: [{
                t: this.text_1
            }, {
                t: this.text_2
            }, {
                t: this.text_3
            }, {
                t: this.text_4
            }, {
                t: this.text_5
            }]
        }, 7).to({
            state: []
        }, 50).wait(15));

        // holes1
        this.mcAns5 = new lib.Symbol64();
        this.mcAns5.name = "mcAns5";
        this.mcAns5.parent = this;
        this.mcAns5.setTransform(816.9, 577.35, 1.1911, 1.1911);

        this.mcAns4 = new lib.Symbol64();
        this.mcAns4.name = "mcAns4";
        this.mcAns4.parent = this;
        this.mcAns4.setTransform(488.4, 577.55, 1.1929, 1.1929);

        this.mcAns3 = new lib.Symbol64();
        this.mcAns3.name = "mcAns3";
        this.mcAns3.parent = this;
        this.mcAns3.setTransform(160.1, 570.85, 1.1896, 1.1896);

        this.mcAns1 = new lib.Symbol64();
        this.mcAns1.name = "mcAns1";
        this.mcAns1.parent = this;
        this.mcAns1.setTransform(323.65, 318.4, 1.0819, 1.0819);

        this.mcAns2 = new lib.Symbol64();
        this.mcAns2.name = "mcAns2";
        this.mcAns2.parent = this;
        this.mcAns2.setTransform(687.5, 323.05, 1.134, 1.134);

        this.mcAns1_1 = new lib.Symbol64ends();
        this.mcAns1_1.name = "mcAns1_1";
        this.mcAns1_1.parent = this;
        this.mcAns1_1.setTransform(159.25, 573.95, 1.2097, 1.2996);

        this.mcAns1_2 = new lib.Symbol64ends();
        this.mcAns1_2.name = "mcAns1_2";
        this.mcAns1_2.parent = this;
        this.mcAns1_2.setTransform(488.6, 580.55, 1.2097, 1.2996);

        this.mcAns1_3 = new lib.Symbol64ends();
        this.mcAns1_3.name = "mcAns1_3";
        this.mcAns1_3.parent = this;
        this.mcAns1_3.setTransform(816.5, 580, 1.1522, 1.2377);

        this.mcAns1_4 = new lib.Symbol64ends();
        this.mcAns1_4.name = "mcAns1_4";
        this.mcAns1_4.parent = this;
        this.mcAns1_4.setTransform(688.15, 327.1, 1.1133, 1.136);

        this.mcAns1_5 = new lib.Symbol64ends();
        this.mcAns1_5.name = "mcAns1_5";
        this.mcAns1_5.parent = this;
        this.mcAns1_5.setTransform(324.4, 320.7, 1.0819, 1.0819);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: []
        }).to({
            state: [{
                t: this.mcAns2
            }, {
                t: this.mcAns1
            }, {
                t: this.mcAns3
            }, {
                t: this.mcAns4
            }, {
                t: this.mcAns5
            }]
        }, 7).to({
            state: [{
                t: this.mcAns1_5
            }, {
                t: this.mcAns1_4
            }, {
                t: this.mcAns1_3
            }, {
                t: this.mcAns1_2
            }, {
                t: this.mcAns1_1
            }]
        }, 50).wait(15));

        // intro
        this.shape_85 = new cjs.Shape();
        this.shape_85.graphics.f("#FFFFFF").s().p("AAHA2IAAg4QAAgEgCgCQAAAAAAgBQgBAAAAAAQgBgBgBAAQAAAAgBAAQgDAAgCAEQgCAEAAAHIAAAxIg8AAIAAhpIAuAAIAJAfQADgKAFgIQAEgGAJgFQAHgEALgBQAUABAKAOQAJANgBAaIAAA2g");
        this.shape_85.setTransform(396.1, 101.95);

        this.shape_86 = new cjs.Shape();
        this.shape_86.graphics.f("#FFFFFF").s().p("AgdBMIAAhpIA7AAIAABpgAgdglIAAgmIA7AAIAAAmg");
        this.shape_86.setTransform(384.875, 99.775);

        this.shape_87 = new cjs.Shape();
        this.shape_87.graphics.f("#FFFFFF").s().p("AiSCmIAClOIEiACIAABcIiagCIgBAlIB5ABIAABLIh5gBIgBAnICdACIAABcg");
        this.shape_87.setTransform(468.975, 136.55);

        this.shape_88 = new cjs.Shape();
        this.shape_88.graphics.f("#FFFFFF").s().p("AhfCWQgpgWgTgoQgTgnAAgyQAAgiANgfQALgfAYgYQAYgZAkgNQAjgOAvAAQAtABAiAPQAhAPATAdQATAeACAuIhkAQQAAgZgMgOQgMgQgXAAQgUAAgKALQgMALgGARQgFASABATQgBAUAEASQAFARAMAMQALAKAVABQASgBALgHQALgIAGgMQAGgNACgPIBkAaQgDAigTAcQgVAdgkASQgjARg0AAQg/gBgpgXg");
        this.shape_88.setTransform(433.8744, 136.25);

        this.shape_89 = new cjs.Shape();
        this.shape_89.graphics.f("#FFFFFF").s().p("AA7CoIgPgvIh3gBIgPAvIhvgBIB+lOICcABIB6FQgAAXAxIgkhzIgmByIBKABg");
        this.shape_89.setTransform(394.7, 136.025);

        this.shape_90 = new cjs.Shape();
        this.shape_90.graphics.f("#FFFFFF").s().p("AivCnIADlOIDAABQA3ABAiAPQAjAOAQAbQAQAZgBAhQAAAegPAXQgQAXgiAOQghANg2AAIg9gBIgBB1gAglgHIAmAAQAUAAAJgJQAJgKAAgNQAAgOgKgIQgKgJgSgBIgmAAg");
        this.shape_90.setTransform(356.3508, 135.575);

        this.shape_91 = new cjs.Shape();
        this.shape_91.graphics.f("#FFFFFF").s().p("AAECuQgdgBgggFQgfgGgdgMQgdgLgYgRIAmhIQAeARAiALQAjALApABQAOAAAGgEQAGgEAAgGQABgGgFgEQgFgEgOgEIgpgKQgwgJgcgRQgcgQgMgXQgMgXAAgeQAAgwAogbQAngcBVAAQAfAAAcAGQAdAFAaAKQAbAJAUAMIgfBKQgkgRgjgIQgjgIgcAAQgKAAgHACQgHADAAAGQAAAFAFAFQADAEAMADQAMAEAZAGQBHAPAhAaQAgAaAAAtQgBAjgSAZQgSAaglAOQgjAOg2AAIgEAAg");
        this.shape_91.setTransform(318.7004, 135.3508);

        this.shape_92 = new cjs.Shape();
        this.shape_92.graphics.f("#FFFF33").s().p("AAFB6QgnAAgfgKQgfgKgZgRIAbg6QAJAHANAGQANAHAOAEQAOAEALAAQAJAAAEgBQAEgCAAgFQAAgDgCgDQgDgCgHgBQgkgJgUgLQgVgKgJgQQgJgPABgYQAAgVANgRQAOgRAagKQAbgJAmgBQAfABAcAHQAdAIAZAPIgYA5QgKgGgNgEQgNgFgMgDQgNgCgKgBQgLAAAAAGQAAADACACIAJAEIAXAHQAnAKARASQARARgBAeQAAAXgMASQgNATgaAKQgZALgmAAIgDgBg");
        this.shape_92.setTransform(354.5257, 96.3511);

        this.shape_93 = new cjs.Shape();
        this.shape_93.graphics.f("#FFFF33").s().p("AgUCZQgUgSgHgbIgaA5IhMgBIADlOICDABIgBCSQAJgXASgNQASgOAaAAQAhABAVARQAVAQAKAcQAKAbAAAhQgBAjgMAbQgMAcgZAQQgYAQglAAQgnAAgUgSgAgNALQgEANAAAYQAAAaAEAMQADAMAKAAQAJAAAFgLQAEgMABgbQAAgZgEgMQgEgLgKAAIgBAAQgJAAgEALg");
        this.shape_93.setTransform(325.875, 91.3);

        this.shape_94 = new cjs.Shape();
        this.shape_94.graphics.f("#FFFF33").s().p("AhzB3IABjqIBlABIAVBQIAAgIQABgkAOgUQAPgUAbgBQARABAMAJQALAJAGAPQAGAPAAASQgBAWgHAVQgIAVgQASIgsgEIACgJIABgKQAAgHgDgGQgCgGgFAAQgLgBgDAQQgEAQgBAnIgBA+g");
        this.shape_94.setTransform(297.2, 95.675);

        this.shape_95 = new cjs.Shape();
        this.shape_95.graphics.f("#FFFF33").s().p("AACB6QhIgBghggQggghABg4QAAgiAQgcQAPgbAggQQAggQAwgBQAgABAdAJQAdAKASAXQASAWAAAnIAAAQIgDAQIiHgBQABATACAJQADAJAEACQAEADAFAAQAHAAADgFQAEgEgBgGIAAgEIgBgFIBnAKIACAJIAAAIQAAAZgSAOQgRAOgeAGQgZAGgfAAIgKgBgAAFg4QgDADgCAIQgCAJgBARIAdABIABgHIAAgGQABgOgFgHQgEgHgGAAQgEAAgEADg");
        this.shape_95.setTransform(269.2485, 95.6571);

        this.shape_96 = new cjs.Shape();
        this.shape_96.graphics.f("#FFFF33").s().p("AhECoIh9lQICVABIA7C7IA+i6IB1ABIh3FOg");
        this.shape_96.setTransform(235.425, 90.325);

        this.playbtn = new lib.button();
        this.playbtn.name = "playbtn";
        this.playbtn.parent = this;
        this.playbtn.setTransform(682.95, 488.65, 0.6117, 0.6117);
        new cjs.ButtonHelper(this.playbtn, 0, 1, 2, false, new lib.button(), 3);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.playbtn
            }, {
                t: this.shape_96
            }, {
                t: this.shape_95
            }, {
                t: this.shape_94
            }, {
                t: this.shape_93
            }, {
                t: this.shape_92
            }, {
                t: this.shape_91
            }, {
                t: this.shape_90
            }, {
                t: this.shape_89
            }, {
                t: this.shape_88
            }, {
                t: this.shape_87
            }, {
                t: this.shape_86
            }, {
                t: this.shape_85
            }]
        }).to({
            state: []
        }, 1).wait(71));

        // flash0_ai
        this.instance = new lib.background_all();
        this.instance.parent = this;
        this.instance.setTransform(625.65, 1648.95, 1, 1, 0, 0, 0, -0.1, 0);

        this.instance_1 = new lib.Bitmap1();
        this.instance_1.parent = this;
        this.instance_1.setTransform(-119, 248);

        this.instance_2 = new lib.text();
        this.instance_2.parent = this;
        this.instance_2.setTransform(560.9, -743.15);

        this.instance_3 = new lib.stars();
        this.instance_3.parent = this;
        this.instance_3.setTransform(500.2, -1084.45, 1, 1, 0, 0, 0, -201.3, -11.8);

        this.shape_97 = new cjs.Shape();
        this.shape_97.graphics.f("#000000").s().p("EhlPAmhMAAAhNBMDKfAAAMAAABNBg");
        this.shape_97.setTransform(548.95, -823.5);

        this.timeline.addTween(cjs.Tween.get({}).to({
            state: [{
                t: this.instance
            }]
        }).to({
            state: [{
                t: this.instance
            }]
        }, 5).to({
            state: [{
                t: this.instance
            }]
        }, 2).to({
            state: [{
                t: this.shape_97
            }, {
                t: this.instance_3
            }, {
                t: this.instance_2
            }, {
                t: this.instance_1
            }]
        }, 1).wait(64));
        this.timeline.addTween(cjs.Tween.get(this.instance).to({
            y: 769.1
        }, 5).to({
            y: 579.95
        }, 2).to({
            _off: true
        }, 1).wait(64));

        // meteor
        this.instance_4 = new lib.meteor_travelcopy2();
        this.instance_4.parent = this;
        this.instance_4.setTransform(1048.9, 133.7);
        this.instance_4._off = true;

        this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(11).to({
            _off: false
        }, 0).wait(61));

    }).prototype = p = new cjs.MovieClip();
    p.nominalBounds = new cjs.Rectangle(380.8, -1040.2, 989.2, 3021.2);
    // library properties:
    lib.properties = {
        id: 'DF89E7DDF2F2FA44918A1A17C70210B3',
        width: 1000,
        height: 700,
        fps: 24,
        color: "#003366",
        opacity: 1.00,
        manifest: [{
                src: "images/arm_1.png?1607423375450",
                id: "arm_1"
            },
            {
                src: "images/arm_2.png?1607423375450",
                id: "arm_2"
            },
            {
                src: "images/bg_img_1.png?1607423375450",
                id: "bg_img_1"
            },
            {
                src: "images/bimg_18.png?1607423375450",
                id: "bimg_18"
            },
            {
                src: "images/bimg_28.png?1607423375450",
                id: "bimg_28"
            },
            {
                src: "images/bimg_36.png?1607423375450",
                id: "bimg_36"
            },
            {
                src: "images/bimg_44.png?1607423375450",
                id: "bimg_44"
            },
            {
                src: "images/bimg_53.png?1607423375450",
                id: "bimg_53"
            },
            {
                src: "images/bimg_60.png?1607423375450",
                id: "bimg_60"
            },
            {
                src: "images/Bitmap1.png?1607423375450",
                id: "Bitmap1"
            },
            {
                src: "images/Bitmap3.png?1607423375450",
                id: "Bitmap3"
            },
            {
                src: "images/light_1.png?1607423375450",
                id: "light_1"
            },
            {
                src: "images/light_2.png?1607423375450",
                id: "light_2"
            },
            {
                src: "images/light_3.png?1607423375450",
                id: "light_3"
            },
            {
                src: "images/light_4.png?1607423375450",
                id: "light_4"
            },
            {
                src: "images/light_5.png?1607423375450",
                id: "light_5"
            },
            {
                src: "images/rob_1.png?1607423375450",
                id: "rob_1"
            },
            {
                src: "images/robo_1.png?1607423375450",
                id: "robo_1"
            },
            {
                src: "sounds/organic_whoosh_01.mp3?1607174148518",
                id: "organic_whoosh_01"
            },
            {
                src: "sounds/MySong11.mp3?1607174148518",
                id: "MySong11"
            },
            {
                src: "sounds/astroid1.mp3?1607174148518",
                id: "astroid1"
            },
            {
                src: "sounds/rise.mp3?1607174148518",
                id: "rise"
            },
            {
                src: "sounds/smooth_scroll05.mp3?1607174148518",
                id: "smooth_scroll05"
            },
            {
                src: "sounds/Symbol43.mp3?1607174148518",
                id: "Symbol43"
            },
            {
                src: "sounds/Symbol78.mp3?1607174148518",
                id: "Symbol78"
            }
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
    p.play = function() {
        this.tickEnabled = true;
        this.getChildAt(0).gotoAndPlay(this.getTimelinePosition())
    }
    p.stop = function(ms) {
        if (ms) this.seek(ms);
        this.tickEnabled = false;
    }
    p.seek = function(ms) {
        this.tickEnabled = true;
        this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000);
    }
    p.getDuration = function() {
        return this.getChildAt(0).totalFrames / lib.properties.fps * 1000;
    }

    p.getTimelinePosition = function() {
        return this.getChildAt(0).currentFrame / lib.properties.fps * 1000;
    }

    an.bootcompsLoaded = an.bootcompsLoaded || [];
    if (!an.bootstrapListeners) {
        an.bootstrapListeners = [];
    }

    an.bootstrapCallback = function(fnCallback) {
        an.bootstrapListeners.push(fnCallback);
        if (an.bootcompsLoaded.length > 0) {
            for (var i = 0; i < an.bootcompsLoaded.length; ++i) {
                fnCallback(an.bootcompsLoaded[i]);
            }
        }
    };

    an.compositions = an.compositions || {};
    an.compositions['DF89E7DDF2F2FA44918A1A17C70210B3'] = {
        getStage: function() {
            return exportRoot.getStage();
        },
        getLibrary: function() {
            return lib;
        },
        getSpriteSheet: function() {
            return ss;
        },
        getImages: function() {
            return img;
        }
    };

    an.compositionLoaded = function(id) {
        an.bootcompsLoaded.push(id);
        for (var j = 0; j < an.bootstrapListeners.length; j++) {
            an.bootstrapListeners[j](id);
        }
    }

    an.getComposition = function(id) {
        return an.compositions[id];
    }


    an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {
        var lastW, lastH, lastS = 1;
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        function resizeCanvas() {
            var w = lib.properties.width,
                h = lib.properties.height;
            var iw = window.innerWidth,
                ih = window.innerHeight;
            var pRatio = window.devicePixelRatio || 1,
                xRatio = iw / w,
                yRatio = ih / h,
                sRatio = 1;
            if (isResp) {
                if ((respDim == 'width' && lastW == iw) || (respDim == 'height' && lastH == ih)) {
                    sRatio = lastS;
                } else if (!isScale) {
                    if (iw < w || ih < h)
                        sRatio = Math.min(xRatio, yRatio);
                } else if (scaleType == 1) {
                    sRatio = Math.min(xRatio, yRatio);
                } else if (scaleType == 2) {
                    sRatio = Math.max(xRatio, yRatio);
                }
            }
            domContainers[0].width = w * pRatio * sRatio;
            domContainers[0].height = h * pRatio * sRatio;
            domContainers.forEach(function(container) {
                container.style.width = w * sRatio + 'px';
                container.style.height = h * sRatio + 'px';
            });
            stage.scaleX = pRatio * sRatio;
            stage.scaleY = pRatio * sRatio;
            lastW = iw;
            lastH = ih;
            lastS = sRatio;
            stage.tickOnUpdate = false;
            stage.update();
            stage.tickOnUpdate = true;
        }
    }


})(createjs = createjs || {}, AdobeAn = AdobeAn || {});
var createjs, AdobeAn;