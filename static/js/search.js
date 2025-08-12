$(document).ready(function(){
		function submit(){
			if($(".keyword").val() !== ''){
				   var s_value = $(".keyword").val();
				   $(document.forms[0]).attr("action",'/search');
				  
				   $(document.forms[0]).submit();
			}
		};
		function submits(){ //搜索列表页面区域搜索框
			if($(".keyname").val() !== ''){
				   var s_value = $(".keyname").val();
				   $(document.forms[1]).attr("action",'/search');
				   $(document.forms[1]).submit();
		   }
		};
		
		$(".search-button a").click(function(){
			submit();
			 return false;
		});
		
		$(".keyword").bind('keypress',function(event){
			 if(event.keyCode == 13){
				 submit();
			 }   
		});
		
		//搜索列表页面区域搜索框
		$(".search-btn").click(function(){
			submits();
		});
		
		$(".keyname").bind('keypress',function(event){
			 if(event.keyCode == 13){
				 submits();
			 }   
		});
});