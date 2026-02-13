
var urlString='https://api.connectaastro.com:443';   
var socket = io(urlString, {secure: true,
   reconnection: true,
   reconnectionAttempts: 10,
   transports: ["polling"]});
console.log(socket);
var new_url="https://connectaastro.com/"
socket.on('connect', function() {

    var  data={id:user,status:'Online'}
    socket.emit("user_status_web",data) 
    console.log('connected to serve')
})

check_is_busy()

function check_is_busy()
{
   socket.emit("check_is_busy",{id:user,user_type:user_type,type:user_type}) 
}

socket.on('chat_busy', function(data) {
   if(data.id==user)
   {

      $('#busy_footer').show()
      $('#busy_user_id').val(data.to_user_id)
      $("#busy_img").attr("src","https://connectaastro.com//images/profile_image/"+data.profile_image);
      $('#busy_name').html(data.name)
      $('#busy_type').html(data.user_type)
      if(data.user_type=='Chat')
      {
         $("#busy_url").attr("href", new_url+"chat-with-astrologer/"+data.to_user_id+'?token='+data.key);

      }
      if(data.user_type=='Call')
      {
         
         $("#busy_url").attr("href", new_url+"call-with-astrologer/"+data.to_user_id+'?token='+data.key);

      }
   }

})
function user_logout()
{
   var  data={id:user,status:'Offline'}
    socket.emit("user_status_web",data) 

}

function submit_chat_request(astro_id)
{

   if($("select[name='topic_concern']").val()!='' && $("select[name='occupation']").val()!='' && $("select[name='marital_status']").val()!='')
   {
     var  data={user_id:user,name:user_name,profile_image:user_profile,astro_id:astro_id,type:'Chat'}  
     socket.emit("send_request",data) 
   }   

}


function submit_call_request(astro_id)
{
   if($("select[name='topic_concern']").val()!='' && $("select[name='occupation']").val()!='' && $("select[name='marital_status']").val()!='')
   {
     var  data={user_id:user,name:user_name,profile_image:user_profile,astro_id:astro_id,type:'Call'}  
     socket.emit("send_request",data) 
   }   

}

// socket.on('user_status', function(data) {
//  if(data.id==user && data.is_busy==0)
//  {
//    $("#busy_footer").css("display", "none");
//  }

//  if($("#busy_user_id").val()==data.id && data.is_busy==0)
//  {
//    $("#busy_footer").css("display", "none");

//  }
//        if(data.status=='Online')
//        {
//          if(data.is_busy==1)
//          {
//             $('#chat_intake'+data.id).addClass('busy_active')
//            $('#call_intake'+data.id).addClass('busy_active')          
//          }

//          if(data.is_busy==0)
//          {
//             $('#chat_intake'+data.id).removeClass('busy_active')
//            $('#call_intake'+data.id).removeClass('busy_active')          
//          }

//          $("#chat_intake"+data.id).attr("href", new_url+"user/chat-intake/"+data.id).attr("onClick", "");
//          $("#call_intake"+data.id).attr("href", new_url+"user/call-intake/"+data.id).attr("onClick", "");
//        }else{

//          $("#chat_intake"+data.id).attr("href", "#").attr("onClick", "Swal.fire('Astrologer is Offline')");
//          $("#call_intake"+data.id).attr("href", "#").attr("onClick", "Swal.fire('Astrologer is Offline')");
//        }
//        $('#online_'+data.id).removeAttr('class')
//        $('#online_'+data.id).addClass(data.status)
// })


socket.on('incoming_request', function(data) {

   if(data.astro_id==user)
   {

    html=`<div class="modal-body text-center">
    <h5 class="modal-title">Incoming `+data.type+` request form  Astrology</h5>
       <div class="request_user mt-4">
            <img src="https://connectaastro.com/images/profile_image/`+data.profile_image+`" class="chatuserImg">
            <h5>`+data.name+`</h5>
            <a class="btn btn-secondary chatBtn mt-3" href="`+new_url+`user/notification"><i class="fas fa-times"></i></a>
            <a class="btn btn-primary chatBtn mt-3" href="`+new_url+`user/notification"><i class="fas fa-eye"></i></a>
            <!--<p class="text-danger mt-2">Incoming `+data.type+` request</p>-->
       </div>
    </div>`

    $('#request').find('.modal-content').html(html);

    $('#request').modal('show'); 

   }
})

socket.on('accept_request_response', function(data) {
  
   console.log('ok')
   if(data.user_id==user)
   {

      
      if(data.status=='Approve'&& data.type=='Chat')
      {
         window.location = '/chat-with-astrologer/'+data.astro_id+'?token='+data.key;

      }

       
      if(data.status=='Approve' && data.type=='Call')
      {
      
         window.location = '/call-with-astrologer/'+data.astro_id+'?token='+data.key;
       
      }

      if(data.status=='Reject' )
      {
         Swal.fire('Astrologer reject you request')
         window.location ='/all'
      }

       
   }

})

socket.on('accept_astro_request_response', function(data) {
   if(data.astro_id==user)
   {

      if(data.status=='Reject')
      {
         Swal.fire('Your request is reject by User');
      }

      if(data.status=='Approve'&& data.type=='Chat')
      {
         window.location = '/chat-with-astrologer/'+data.user_id+'?token='+data.key;
      }

      if(data.status=='Approve' && data.type=='Call')
      {
         window.location = '/call-with-astrologer/'+data.astro_id+'?token='+data.key;

      }
   }

})
socket.on('approve_waiting_resp', function(data) {
   if(data.user_id==user)
   {
      if(data.status=='Reject')
      {
         Swal.fire('Your request is reject by Astrologer');

      }
      if(data.status=='Approve'){
  

         if(data.user_id==user)
         {
      
          html=`<div class="modal-body text-center">
          <h5 class="modal-title">Incoming Request form  Astrologer</h5>
             <div class="request_user mt-4">
                  <img src="https://connectaastro.com/images/profile_image/`+data.profile_image+`" class="chatuserImg">
                  <h5>`+data.name+`</h5>

                  <a class="btn btn-secondary chatBtn mt-3" href="`+new_url+`user/notification"><i class="fas fa-times"></i></a>
            <a class="btn btn-primary chatBtn mt-3" href="`+new_url+`user/notification"><i class="fas fa-eye"></i></a>
            <!--<p class="text-danger mt-2">Incoming `+data.type+` request</p>-->

                  
             </div>
          </div>`
      
          $('#request').find('.modal-content').html(html);
      
          $('#request').modal('show'); 
      
         }

      }
   }
})

function astrologer_busy()
{
   Swal.fire('Astrologer is Offline')
}

function accept_request(user_id,status,type)
{
   console.log('ok')
   var  data={user_id:user_id,astro_id:user,status:status,type:type}  
   socket.emit("accept_request",data) 
}


function approve_waiting_status(astro_id,user_id,status)
{
   var  data={user_id:user_id,astro_id:astro_id,status:status}  
   socket.emit("approve_waiting_status",data) 
}


function accept_astro_request(astro_id,status,type)
{

   var  data={user_id:user,astro_id:astro_id,status:status,type:type}  
   socket.emit("accept_astro_request",data) 
}

function stringGen(){
   input = document.getElementById("num");
   var result = '';
   var input_length = 2;
   chars ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
 for (var i = 0; i < input_length; i++){
     result += chars.charAt(Math.floor(Math.random() * chars.length));
 }
   document.getElementById("result").innerHTML = result;
   return result;
 };

 