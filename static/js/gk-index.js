$(document).ready(function(){
    /*鼠标下滑隐藏导航*/
	$(window).scroll(function(){
        var scrollY = $(document).scrollTop();
        if (scrollY > 50){
            $(".logo-wrap").css({lineHeight:"50px"});
            $(".filling").css("height","50px");
            $(".search_pic_wrap").css("line-height","50px");
            $(".search-button").css("line-height","50px");
            $(".bt-close").css({height:"57px",marginTop:"-7px",top: "-7px"});
            $(".navbar-title li a").css("line-height","50px");
            $(".right ul li a").css("line-height","50px");
            $(".navbar-toggle").css("margin-top","10px");

        }
        else {
            $(".logo-wrap").css({lineHeight:"80px"});
            $(".filling").css("height","80px");
            $(".search_pic_wrap").css("line-height","80px");
            $(".bt-close").css({height:"80px",marginTop:"0px",top: "0px"});
            $(".search-button").css("line-height","80px");
            $(".navbar-title li a").css("line-height","80px");
            $(".right ul li a").css("line-height","80px");
            $(".navbar-toggle").css("margin-top","24px");

        }


    });
    /*点击入口按钮触发事件*/
    $(".entrance-button").hover(function(){
        $(".list-ul").css("display","block");
    },function(){
        $(".list-ul").css("display","none");
    });

    /*屏幕变小点击菜单按钮显示导航*/
    var narrowNavbarWrap=false;
    $(".navbar-toggle").click(function(){
        narrowNavbarWrap = !narrowNavbarWrap;
        if(narrowNavbarWrap){
            $(".narrow-navbar-wrap").addClass("navbar-wrap")
        }else{
            $(".narrow-navbar-wrap").removeClass("navbar-wrap")
        }
    });

    /*点击搜索图表显示搜索框*/
    $(".search_pic_wrap").click(function(){
        $(".search").addClass("showed");
        /*input框自动聚焦*/
        $(".keyword").focus();
        /*给input框绑定input事件,在它的value值发表变化时触发*/
        $('.keyword').bind('input propertychange', function()
        {
            if($(".keyword").val() == ''){
                $(".bt-close").css("display","block");
                $(".search-button").css("display","none");
            }else{
               $(".bt-close").css("display","none");
               $(".search-button").css("display","block");
            }
        });
    });

    /*导航下拉列表*/
   /* $(".navbar-title > li").hover(function(){
        $(this).find("a:first").css("color","#fb7658");
    },function(){
        $(this).find("a:first").css("color","#333");
    });*/

    //暂时注销
    /*var dropDownMenu = false;
    $(".navbar-title > li").hover(function(){
        dropDownMenu = !dropDownMenu;
        if(dropDownMenu){
            $(this).find(".drop-down-menu").fadeIn(200);
            $(this).find("a:first").css("color","#fb7658");
        }
    },function(){
        dropDownMenu = false;
        $(this).find(".drop-down-menu").fadeOut(200);
        $(this).find("a:first").css("color","#333");
    });*/
    /*首页导航下拉菜单鼠标移动到底部,隐藏*/
    $(".b-menu").hover(function(){
        dropDownMenu = false;
        $(".drop-down-menu").fadeOut(200);
    });


    /*关闭搜索框*/
    $(".bt-close").click(function(){
        $(".search").removeClass("showed");
    });

    /*底部链接事件*/
    $(window).resize(function () {
        var link = false;
        if ($(window).width() < 750) {
            $(".link").click(function(){
                link = !link;
                if (link){
                    $(this).find("h2").removeClass("collapsed");
                    $(this).find("ul").css("display","block");
                }else{
                    $(this).find("h2").addClass("collapsed");
                    $(this).find("ul").css("display","none");
                }
            });
        }
    });

    /*给第一个内容类表添加底部条颜色*/
    $(".content-list-wrap").eq(0).css("border-top","4px solid rgb(251, 51, 75)");


    /*------社会 链接---------*/
    $(".social-icons-wrap li").hover(function(){
        if($(this).index() ==0){
            $(this).find("img").attr("src",'../../library/image/weibo_.png');
        }else if($(this).index() ==1){
            $(this).find("img").attr("src",'../../library/image/weixin_.png');
        }else if($(this).index() ==2){
            $(this).find("img").attr("src",'../../library/image/twitter_.png');
        }else{
            $(this).find("img").attr("src", '../../library/image/facebook_.png');
        }

    },function(){
        if($(this).index() ==0){
            $(this).find("img").attr("src",'../../library/image/weibo.png');
        }else if($(this).index() ==1){
            $(this).find("img").attr("src",'../../library/image/weixin.png');
        }else if($(this).index() ==2){
            $(this).find("img").attr("src",'../../library/image/twitter.png');
        }else{
            $(this).find("img").attr("src", '../../library/image/facebook.png');
        }

    });
    
    /*首页视屏播放事件*/
    $(".play-button").click(function(){
        var playVideo = $(".video-pic").find("video");
        playVideo[0].play();
        $(".play-button").css("display","none");
        playVideo.on('ended', function() {
            $(".play-button").css("display","block");
        });
    });
    
    /*点击页面区域关闭搜索框*/
    $(".page-box").click(function(){
        $(".search").removeClass("showed");
    });
});
