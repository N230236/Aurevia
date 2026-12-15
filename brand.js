            let video=document.getElementById("introvideo");
            let music=document.getElementById("bgmusic");
            document.addEventListener("click",function(){
                music.play();
            },{once:true
            });
            let intro=document.getElementById("intro");
            let content=document.getElementById("maincontent");
            let skip=document.getElementById("skipbtn");
            let alredyShown=false;
            video.addEventListener("play",function(){
                music.play().catch(function(error){
                    console.log("audio playback blocked");
                });
            });
            function showWebsite(){
                if(alredyShown) return;
                alredyShown=true;
                video.pause();
                music.pause();
                music.currentTime=0;
                content.classList.add("show");
                intro.classList.add("hide");
                setTimeout(function(){
                    intro.style.display="none";
                },1500);
            }
            video.addEventListener("ended",showWebsite);
            skip.addEventListener("click",function(){
                video.pause();
                showWebsite();
            });
            video.addEventListener("error",showWebsite);