let video=document.querySelector("video"); //querySelector is used to select the first matching element in the document
let recordBtnCont=document.querySelector(".record-btn-container");
let recordBtn=document.querySelector(".record-btn");
let captureBtnCont=document.querySelector(".capture-btn-container");
let captureBtn=document.querySelector(".capture-btn");
let transparentColor="transparent"; //transparent color is used to set the background color of the buttons
let recorder; //MediaRecorder is used to record media streams
let recordFlag=false; //flag to check if recording is in progress
let chunks=[]; //chunks are used to store the recorded data
//constraints is an object that defines the media types and their properties
let constraints={ 
    video:true,
    audio:false, 
}

// //Navigator is a global object that gives access to the browser's capabilities
navigator.mediaDevices.getUserMedia(constraints)
//.then is used to handle the promise returned by getUserMedia
.then((stream)=>{
    console.log(stream);
    video.srcObject=stream; // src and srcObject are two different things src takes url while srcObject takes media stream
    recorder=new MediaRecorder(stream);
    recorder.addEventListener("start",(e)=>{
        chunks=[];
    })
    recorder.addEventListener("dataavailable",(e)=>{
        chunks.push(e.data);
    })
    recorder.addEventListener("stop",(e)=>{
        //convert the media chunks into a video file
        //blob is used to create a file-like object of immutable, raw data
        let blob=new Blob(chunks, { type :"video/mp4;"});
        //videourl is used to create a url for the blob object
        let videoURL=URL.createObjectURL(blob);
        let a=document.createElement("a");
        a.href=videoURL;
        a.download="stream.mp4"; 
        a.click();//click method is used to simulate a click on the anchor element to download the video file
    });
    recordBtnCont.addEventListener("click",()=>{
        if(!recorder) return;
        recordFlag=!recordFlag;
        //start
        if(recordFlag){
            recorder.start();
            recordBtn.classList.add("scale-record");
            startTimer();
        }
        else{  //stop
            recorder.stop();
            recordBtn.classList.remove("scale-record");
            stopTimer();
            
        }
    })
})
// video is  actually captured  as chunks but what are these chunks have
//each chunk is having a frame,image is actually a frame
captureBtnCont.addEventListener("click",(e)=>{
    captureBtn.classList.add("scale-capture"); //adding animation
    let canvas=document.createElement("canvas");//canvas is used to capture entire video
    canvas.width=video.videoWidth;
    canvas.height=video.videoHeight;
    let imageURL=canvas.toDataURL(); //toDataURL is used to convert the canvas data to a data URL
    let tool=canvas.getContext("2d");//getContext is used to get 2d data of the canvas
    //filtering 
    tool.fillStyle=transparentColor;  //fillStyle is used to set the color of the canvas
    tool.fillRect(0,0,canvas.width,canvas.height);//fillRect is used to fill the canvas with the specified color
    tool.drawImage(video,0,0,canvas.width,canvas.height);//drawImage is used to draw the video on the canvas
    let a=document.createElement("a");
        a.href=imageURL;
        a.download="image.jpg"; 
        a.click();


    //remove animation
    setTimeout(()=>{
        captureBtn.classList.remove("scale-capture");
    },500);
})
// filtering logic
let filter=document.querySelector(".filter-layer");
 
let allfilters=document.querySelectorAll(".filter");

allfilters.forEach((filterElem)=>{
     filterElem.addEventListener("click",(e)=>{

        //get style
        transparentColor=getComputedStyle(filterElem).getPropertyValue("background-color");
        filter.style.backgroundColor=transparentColor;
     })


}) 
// good filters colors can i apply are rgba(255,0,0,0.3) , rgba(0,255,0,0.3) , rgba(0,0,255,0.3) , rgba(255,255,0,0.3) , rgba(255,0,255,0.3) , rgba(0,255,255,0.3)





















let timerID;
let counter=0;
let timer=document.querySelector(".timer");
function startTimer(){
    timer.style.display="block";
    function displayTimer(){
        //how to calculate timer
        //1.Intialise a variable that actually stores no of seconds
        //2.whenever this displayTimer is called we will increment the counter variable each call function is considered as 1 second in regular time.
        //why?bcz we need to get the actual time when the things counted
        //3.how to count minutes,hours and seconds from the counter variable
        // counter=3725;
        // we know 1 hour=3600 seconds
        //to count 1 hour using counter we will do //(division operator) between counter and 3600sec
        //division is used to perform floor division
        //3725//3600=1 we will take only the integer part that is 1 hour
        //remainder 3725%3600 =>  no of minutes calculation so we need convert them back to minutes we know that
        //1 minute=60 seconds
       let totalSeconds=counter;
       let hours=Number.parseInt(totalSeconds/3600); //parseInt is used to convert string to integer example parseInt("12")=12
       totalSeconds=totalSeconds%3600;
       let minutes=Number.parseInt(totalSeconds/60);
       totalSeconds=totalSeconds%60;
       let seconds=totalSeconds;
       hours=(hours < 10) ? `0${hours}`:hours;
       minutes=(minutes < 10) ? `0${minutes}` : minutes;
       seconds=(seconds < 10) ? `0${seconds}` : seconds;
       timer.innerText=`${hours}:${minutes}:${seconds}`;
        counter++;
    }
    timerID=setInterval(displayTimer,1000); // we are calling this function displayTimer() for every 1 second
    
}

    function stopTimer(){
        clearInterval(timerID);
        timer.innerText="00:00:00";
        timer.style.display="none";
    }