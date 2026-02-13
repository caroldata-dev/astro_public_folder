var owl = $(".owl-carousel");
owl.owlCarousel({
items: 2,
margin: 20,
loop: true,
nav: true,
 responsiveClass: true,
       responsive: {
           0:{
             items: 1
           },
           480:{
             items: 1
           },
           769:{
             items: 2
           }
       }
});



