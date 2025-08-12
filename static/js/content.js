 $(document).ready(function(){
	  var paths = "uploadFiles/uploadImgs";
	 
	  var imgs = $(".cont-box img");
	  for(var i=0;i<imgs.length;i++){
		  var s = $(imgs[i]).attr("src");
		  var imgType = s.substring(s.lastIndexOf(".")+1);
		 
		  if(s.indexOf("Library")>-1){
			  var ylj = s.substring(s.indexOf("Library")-1);
			  // $(imgs[i]).attr("src",''+accessurl+''+paths+''+ylj+'');
		  }else if(s.indexOf("uploadFiles")>-1){
			  //if(imgType != 'gif'){
				  var imgTyp = s.substring(s.indexOf("uploadFiles")-1);
					  $(imgs[i]).attr("src",''+accessurl+''+imgTyp+'');
			  //}
		  }
		  if(imgType   != 'gif'){
			  $(imgs[i]).css("width","100%")
		  }
	  }
	  
			var as = $(".cont-box a");
			if(as.length >0){
				 for(var i=0;i<as.length;i++){
					 var s = $(as[i]).attr("href");
					 var type = s.substring(s.lastIndexOf(".")+1);
					 if(type == 'pdf' || type == 'docx' || type == 'doc' || type == 'zip' || type == 'rar' || type == 'xls' || type == 'xlsx'){
						 if(s.indexOf("Library") > -1){
							 var ylj = s.substring(s.indexOf("Library")-1);
							 $(as[i]).attr("href",''+accessurl+''+paths+''+ylj+'');
						 }else if(s.indexOf("uploadFiles") > -1){
							 var ylj = s.substring(s.indexOf("uploadFiles"));
							 $(as[i]).attr("href",''+accessurl+''+ylj+'');
						 }
					 }
					 
					/*  var type = s.substring(s.lastIndexOf(".")+1);
					 if(type == 'pdf' || type == 'docx' || type == 'doc'){
						 var path = s.substring(s.indexOf("l")-3);
						 $(as[i]).attr("href",''+accessurl+''+path+'');
					 } */
				 }
			}
			
	
  });