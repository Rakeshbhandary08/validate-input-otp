import "./index.css";
import { useState, useRef, useEffect } from "react";

const OTP_DIGITS_COUNT = 5;

export default function App() {
  const [inputArr, setInputArr] = useState(
    new Array(OTP_DIGITS_COUNT).fill("")
  );
  const inputRefs = useRef([]);
  console.log(inputRefs);

  //create a function
  function handleOnChange(value, index) {
    if (isNaN(value)) return;
    let newArr = [...inputArr]; //new reference=value

    newArr[index] = value;
    setInputArr(newArr);

    if(value && index < OTP_DIGITS_COUNT - 1){
       inputRefs.current[index+1].focus()
    }
    // move focus to next input if a digit was entered
    // if (value && index < OTP_DIGITS_COUNT - 1) {
    //   inputRefs.current[index + 1].focus();
    // }
  }

  function handleOnKeyDown(e,index){

    if(e.key === "Backspace"){

      if(inputArr[index]){
      let newArr2=[...inputArr];
      newArr2[index]="";
      setInputArr(newArr2)
    }
    else if (index > 0 ){
      inputRefs.current[index-1].focus()
    }
  }
    console.log(typeof e.key)
  }

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);
  
  function handleSubmit(){
    if(inputArr.some((item)=>item === "")) return;
    let otp=inputArr.join("");
    alert("Your OTP submitted successfully💕")
    setInputArr(new Array(OTP_DIGITS_COUNT).fill(""))
    inputRefs.current[0].focus();
    console.log(otp)
  }

  return (
    <div className="App">
      <h1>Validate OTP</h1>
      <div className="input-div">
      {inputArr.map((input, index) => {
        return (
          <input
            className="otp-input"
            type="text"
            maxLength={1}
            key={index}
            value={inputArr[index]}
            onChange={(e) => handleOnChange(e.target.value, index)}
            ref={(input) => (inputRefs.current[index] = input)}
            onKeyDown={(e)=>(handleOnKeyDown(e,index))}
          />
        );
        
      })}
      </div>
      <button className="btn-sub" onClick={handleSubmit}>Submit</button>
    </div>
  );
}
