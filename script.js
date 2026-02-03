


function locomotiveAnimation(){
    gsap.registerPlugin(ScrollTrigger);

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,

  // for tablet smooth
  tablet: { smooth: true },

  // for mobile
  smartphone: { smooth: true }
});
locoScroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length
      ? locoScroll.scrollTo(value, 0, 0)
      : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight
    };
  }
});

ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

ScrollTrigger.refresh();

}



function navAnimation(){
    let nav = document.querySelector("nav");

nav.addEventListener("mouseenter", function(){

    let t1 = gsap.timeline()

    t1.to("#nav-bottom",{
        height: "25vh"
    })

    t1.to(".nav-part2 h5",{
        display:"block"
    })

    t1.to(".nav-part2 h5 span",{
        y:0,
        stagger:{
            amount:0.6
        }
    })
})

nav.addEventListener("mouseleave", function(){

    let t1 = gsap.timeline()

    t1.to(".nav-part2 h5 span",{
        y: 25,
        stagger:{
            amount:0.2
            
        }
    })

    t1.to(".nav-part2 h5",{
        display:"none",
        duration:0.1
    })

    t1.to("#nav-bottom",{
        height:0,
        duration:0.2
    })
})
}

locomotiveAnimation();

navAnimation();

function page2Animation(){
    let relem = document.querySelectorAll(".right-elem");

relem.forEach(function(elem){
    elem.addEventListener("mouseenter", function(){

        gsap.to(elem.childNodes[3],{
            opacity:1,
            scale:1
        })
    })

    elem.addEventListener("mouseleave", function(){
        gsap.to(elem.childNodes[3],{
            opacity:0,
            scale:0
        })
    })
    elem.addEventListener("mousemove", function(dets){
            
        gsap.to(elem.childNodes[3],{
            x:dets.x - elem.getBoundingClientRect().x - 90,
            y:dets.y - elem.getBoundingClientRect().y - 215
        })
    })
})
}
page2Animation();

function page3VideoAnimation(){
    let page3center = document.querySelector(".page3-center");
let video = document.querySelector("#page3 video");

page3center.addEventListener("click", function(){
    video.play()
    gsap.to(video, {
        transform: "scaleX(1) scaleY(1)",
        opacity:1,
        borderRadius:0
    })
})

video.addEventListener("click",function(){
    video.pause()
     gsap.to(video, {
        transform: "scaleX(0.7) scaleY(0)",
        opacity:0,
        borderRadius:"30px"
    })

})

let sections = document.querySelectorAll(".sec-right");

sections.forEach(function(elem){
    elem.addEventListener("mouseenter", function(){
        elem.childNodes[3].style.opacity = 1
        elem.childNodes[3].play()
    })

    elem.addEventListener("mouseleave", function(){
        elem.childNodes[3].style.opacity = 0
        elem.childNodes[3].load()
    })
})
}

page3VideoAnimation();



function page7Animation(){
    gsap.from("#btm7-part2 h4",{
    x:0,
    duration:1,
    scrollTrigger:{
        trigger:"#btm7-part2",
        scroller:"body",
        // markers:true,
        start:"top 80%",
        end:"top 10%",
        scrub:true
    }
})

}

page7Animation();

function loadingAnimation(){
    
let tl = gsap.timeline()
tl.from("#page1",{
    opacity:0,
    duration:0.1,
    delay:0.2
    
})

tl.from("#page1",{
    transform:"scaleX(0.7) scaleY(0.2) translateY(80%)",
    borderRadius:"150px",
    duration:2,
    ease:"expo.out"
})

tl.from("nav",{
    opacity:0,
    delay:-0.2
})

tl.from("#page1 h1, #page1 p, #page1 div",{
    opacity:0,
    duration:0.5,
    stagger:0.2
})
}

loadingAnimation();