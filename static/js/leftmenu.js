$(document).ready(function(){
	$(window).scroll(function(){
		var mHeight  = $(".VerticalMenu").height()+80;
		var elHeight = $(".main_r").height()-mHeight;
		if($(window).scrollTop() > 10 && $(window).scrollTop() < elHeight){
			$(".menu-wrap").css({"position": "fixed","top":"50px"})
		}else if($(window).scrollTop() > elHeight){
			$(".menu-wrap").css({"position":"absolute","top":elHeight+80})
		}else{
			$(".menu-wrap").css({"position":"relative","top":"0px"})
		}
	});

	/*屏幕缩小到768px事件*/
    var i=1;
	var respondMenu=false;
	$(".respong-title a").click(function(){
        respondMenu = !respondMenu;
        if(respondMenu){
        	$(".VerticalMenu").animate({left:"0"},500)
		}else{
            $(".VerticalMenu").animate({left:"-100%"},500)
		}
		return false;
	});

    $(window).resize(function (){
		/*页面左侧菜单*/
        if ($(window).width() > 768){
            $(".VerticalMenu").css("left","0px");
            /*$(".menu-wrap").css({"left":"-20px"})*/
            i=1;
        }else{
            if(i==1){
                respondMenu=false;
                $(".VerticalMenu").css("left","-100%");
                /*$(".menu-wrap").css({"left":"0px"})*/
                i++;
            }
        }
    });


    $(".close").click(function(){
        $(".VerticalMenu").animate({left:"-100%"},500)
        respondMenu=false;
    });
});