let tl = gsap.timeline();

tl.from("#shoe",{
    xPercent:"-100",
    opacity:0,
    duration:1,
    delay:0.5
})

tl.from("nav",{
    opacity:0,
})

tl.from(".details .dets",{
    opacity:0,
    y:20,
    stagger:0.2
})

tl.from("footer",{
    opacity:0
})

tl.from("#shoe",{
    x:20,
    duration:2,
    yoyo:true,
    repeat:-1
})