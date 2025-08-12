$(".weixin-close").click(function(){
    	$(".weixin-box").css("display","none");
    	return false;
    });
    function shareTo(stype){
    	
    	if(stype=='sina'){
            window.open('http://service.weibo.com/share/share.php?url='+document.location.href+'?sharesource=weibo&title=中央美术学院&appkey=2706825840');
    	}
    	
    	//生成二维码给微信扫描分享
        if(stype == 'wechat'){
        	$(".weixin-box img").attr('src','http://qr.liantu.com/api.php?w=225&m=0&text='+document.location.href+'');
        	$(".weixin-box").css("display","block");
        }
    	
        if(stype == 'tw'){
            window.open('https://twitter.com/intent/tweet?url='+document.location.href+'');
        }
        
        if(stype == 'fk'){
            window.open('http://www.facebook.com/sharer/sharer.php?url='+document.location.href+'');
        }
    }