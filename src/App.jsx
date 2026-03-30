import { quizData } from "/src/data";
import { useState, useEffect } from "react";

function Quiz({index, setindex, correctAnswer, setcorrectAnswer})
{
  
  const [selected, setselected] = useState("");
  
  function clickSubmit() {
    if(selected == "") 
    {
      return ;
    }
    if(selected == quizData[index].correct) setcorrectAnswer(correctAnswer=>correctAnswer+1);
    setindex(index => index+1);
  }


   useEffect(()=>{
    setselected("");
  },[index])



  if(index==quizData.length)
    {
      return(
        <div className="flex flex-col justify-center gap-10">
          <div className="flex justify-center font-bold text-6xl text-amber-400">
            <div>Result</div>
          </div>
          <span className="font-bold text-4xl text-white flex justify-center">Hurray! You have {correctAnswer} answer(s) correct out of {quizData.length} questions.</span>
        </div>
      )
    }
   
  


  return (
    <div className="font-bold w-1/2 p-8 gap-10 text-white rounded-xl">
      <div className="text-2xl gap-2 flex flex-col">
        <div text-bold>Question. {index+1} {quizData[index].question}</div>
        <div>
          <label>
            <input type="radio" 
            name="option" 
            value="a" 
            onChange={(e) => setselected(e.target.value)}
            checked={selected === "a"}
            /> A. {quizData[index].a}
          </label>
        </div>
        <div>
          <label>
            <input type="radio" 
            name="option" 
            value="b" onChange={(e) => setselected(e.target.value)}
            checked={selected === "b"}
            /> B. {quizData[index].b}
          </label>
        </div>
        <div>
          <label>
            <input type="radio" 
            name="option" value="c" 
            onChange={(e) => setselected(e.target.value)}
            checked={selected === "c"}
            /> C. {quizData[index].c}
          </label>
        </div>
        <div>
          <label>
            <input type="radio" 
            name="option" 
            value="d" onChange={(e) => setselected(e.target.value)}
            checked={selected === "d"}
            /> D. {quizData[index].d}
          </label>
        </div>
      </div>
      <div className="flex justify-center m-3">
        {index<quizData.length-1 ? 
        (<button className="border-2 font-bold rounded-xl px-4 py-2" type="submit" onClick={clickSubmit}>Next</button>) : 
        (<button className="border-2 font-bold rounded-xl px-4 py-2" type="submit" onClick={clickSubmit}>Submit</button>)
        }
      </div>

    </div>
  )
}


function HomePage({start, setstart})
{
  function startQuiz()
  {
    setstart(start => !start);
  }
  return(
    
      <div className="flex flex-col gap-10">
        <div className="flex font-bold">
          <span className="text-4xl text-white flex justify-center">Wanna test your coding knowledge</span>
          <span className="text-4xl text-amber-400 flex justify-center">, start the quiz right away</span>
        </div>
        <div className="flex justify-center text-white">
         <button className="border-2 font-bold rounded-xl p-2" onClick={startQuiz}>Start quiz</button>
        </div>
    </div>
  )
}



function App() {
  const [index, setindex] = useState(0);
  const [start, setstart] = useState(false);
  const [correctAnswer, setcorrectAnswer] = useState(0);
  
  
  return (
    <div className="flex justify-center items-center h-screen w-full bg-blue-700">
      {(!start) ? 
      (<HomePage 
      start = {start}
      setstart = {setstart}
      />) : 
      (<Quiz 
      index = {index}
      setindex = {setindex}
      correctAnswer = {correctAnswer}
      setcorrectAnswer={setcorrectAnswer}
      />)
      }
    </div>
  )
}

export default App;