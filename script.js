const quizData = [
      {q:"Which language runs in a web browser?",o:["Java","C","Python","JavaScript"],a:"JavaScript"},
      {q:"What does CSS stand for?",o:["Creative Style Sheets","Cascading Style Sheets","Colorful Style System","Computer Style Sheet"],a:"Cascading Style Sheets"},
      {q:"What does HTML stand for?",o:["Hyper Text Markup Language","Home Tool Markup Language","High Text Machine Language","Hyperlinks and Text Markup Language"],a:"Hyper Text Markup Language"},
      {q:"When was JavaScript created?",o:["1992","1995","1998","2000"],a:"1995"},
      {q:"Who developed JavaScript?",o:["Tim Berners-Lee","Brendan Eich","Dennis Ritchie","James Gosling"],a:"Brendan Eich"},
      {q:"Which HTML tag links a stylesheet?",o:["<css>","<style>","<link>","<script>"],a:"<link>"},
      {q:"Which CSS property changes text color?",o:["font-color","color","text-style","font-style"],a:"color"},
      {q:"What symbol starts a comment in JavaScript?",o:["//","#","/*","--"],a:"//"},
      {q:"Which HTML tag defines a paragraph?",o:["<p>","<para>","<text>","<paragraph>"],a:"<p>"},
      {q:"Which company created JavaScript?",o:["Microsoft","Netscape","Apple","Google"],a:"Netscape"},
      {q:"Which attribute is used for an image URL in HTML?",o:["href","src","alt","link"],a:"src"},
      {q:"What does the 'alt' attribute do in <img> tag?",o:["Adds a title","Specifies height","Provides alternate text","Links image"],a:"Provides alternate text"},
      {q:"Which CSS property is used to set background color?",o:["bgcolor","background","background-color","color-bg"],a:"background-color"},
      {q:"In JavaScript, arrays are written with?",o:["{}","[]","()","<>"],a:"[]"},
      {q:"Which HTML element is used for the largest heading?",o:["<h6>","<heading>","<head>","<h1>"],a:"<h1>"},
      {q:"Which CSS property controls the text size?",o:["font-size","text-size","font-weight","size"],a:"font-size"},
      {q:"Which HTML tag is used to make text bold?",o:["<strong>","<bold>","<bld>","<black>"],a:"<strong>"},
      {q:"Which method is used to print in JavaScript?",o:["document.write()","console.print()","log.print()","echo()"],a:"document.write()"},
      {q:"Which tag creates a line break?",o:["<lb>","<break>","<br>","<ln>"],a:"<br>"},
      {q:"Which symbol is used for ID selector in CSS?",o:[".","#","@","$"],a:"#"}
    ];

    const loginContainer=document.getElementById("login-container");
    const quizContainer=document.getElementById("quiz-container");
    const questionEl=document.getElementById("question");
    const optionsEl=document.getElementById("options");
    const nextBtn=document.getElementById("next-btn");
    const progressBar=document.getElementById("progress-bar");
    const correctSound=document.getElementById("correct-sound");
    const wrongSound=document.getElementById("wrong-sound");
    let current=0,score=0,selected=null;

    function startQuiz(){
      const name=document.getElementById("name").value.trim();
      const pass=document.getElementById("password").value.trim();
      if(name===""||pass===""){alert("Please enter your name and password!");return;}
      loginContainer.style.display="none";quizContainer.style.display="flex";loadQuestion();
    }

    function loadQuestion(){
      const q=quizData[current];
      questionEl.textContent=`${current+1}. ${q.q}`;
      optionsEl.innerHTML="";
      q.o.forEach(text=>{
        const div=document.createElement("div");
        div.textContent=text;
        div.classList.add("option");
        div.addEventListener("click",()=>selectOption(div));
        optionsEl.appendChild(div);
      });
      progressBar.style.width=(current/quizData.length)*100+"%";
      nextBtn.textContent=current===quizData.length-1?"Submit":"Next";
    }

    function selectOption(opt){
      document.querySelectorAll(".option").forEach(o=>o.classList.remove("selected"));
      opt.classList.add("selected");
      selected=opt.textContent;
    }

    nextBtn.addEventListener("click",()=>{
      if(!selected)return alert("Please select an answer!");
      if(selected===quizData[current].a){score++;correctSound.play();}else{wrongSound.play();}
      current++;selected=null;
      if(current<quizData.length)loadQuestion();else showScore();
    });

    function showScore(){
      progressBar.style.width="100%";
      quizContainer.innerHTML=`
        <div class="score-box">
          <h2>🎉 Congratulations!</h2>
          <p>You scored <b>${score}</b> out of <b>${quizData.length}</b></p>
          <button class="btn" onclick="location.reload()">Restart Quiz</button>
        </div>
      `;
      startConfetti();
    }

    // 🎈 Confetti
    const canvas=document.getElementById("confetti");
    const ctx=canvas.getContext("2d");
    let confetti=[];
    canvas.width=window.innerWidth;canvas.height=window.innerHeight;

    function ConfettiParticle(){this.x=Math.random()*canvas.width;this.y=Math.random()*canvas.height-canvas.height;
      this.color=`hsl(${Math.random()*360},100%,70%)`;this.size=Math.random()*8+2;this.speed=Math.random()*3+2;}

    function drawConfetti(){ctx.clearRect(0,0,canvas.width,canvas.height);
      confetti.forEach(p=>{ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,p.size,p.size);});}

    function updateConfetti(){confetti.forEach(p=>{p.y+=p.speed;if(p.y>canvas.height)p.y=0;});}

    function loop(){drawConfetti();updateConfetti();requestAnimationFrame(loop);}

    function startConfetti(){confetti=Array.from({length:250},()=>new ConfettiParticle());loop();}