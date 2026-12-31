$(document).ready(function () {
  setInterval(() => {
    if (window.scrollY >= 15) {
      $(".navbar").addClass("scrolled");
    } else {
      $(".navbar").removeClass("scrolled");
    }
  }, 10);

  setInterval(() => {
    $(".reveal").each(function () {
      let position = $(this).offset().top;
      let scroll = $(window).scrollTop();
      let screen = $(window).height();

      if (scroll + screen > position + 25) {
        $(this).addClass("active");
      }
    });
  }, 200);

  
});
$(".cart").click(function () { 
    let id =$(this).data("id");
    let name =$(this).data("name");
    let pic =$(this).data("pic");
    let price =$(this).data("price");

    let userCart = JSON.parse(localStorage.getItem("userCart")) || [];
    let produc = userCart.find((item)=> item.id == id)

    
    
    if (produc) {
      produc.quantity++;
      console.log("NEW QUANTITY:", produc.quantity);
      
    }else{
      userCart.push({
        id:id,
        name:name,
        pic:pic,
        price:price,
        quantity:1
      })
    }
    localStorage.setItem("userCart", JSON.stringify(userCart));
    console.log(JSON.parse(localStorage.getItem("userCart")));
    $(this).next(".text-success").show(500, function () { 
      $(".text-success").fadeOut(1500)
     })
  });
 