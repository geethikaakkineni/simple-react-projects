import { useState,useEffect } from "react";

function DigitalClock(){

    const [time,setTime]=useState(new Date());


    useEffect(()=>{
         const intervalId=setInterval(()=>{
            setTime(new Date());
         },1000)
         console.log("yes");

         return()=>{
            clearInterval(intervalId);
         }
    },[]);

    function formatTime(){
        let hours=time.getHours();
        const minutes=time.getMinutes();
        const seconds=time.getSeconds();
        const meridian=hours>=12? "PM" : "AM" ;

        const date=time.getDate();
        const month=time.getMonth()+1;
        const year=time.getFullYear();
        const day=time.getDay();
        
        const t=`${addZero(hours)}:${addZero(minutes)}:${addZero(seconds)} ${meridian}`;
        const d=`${addZero(date)} | ${addZero(month)} | ${addZero(year)}` ;
        // hours=hours % 12 || 12 ;     //for 12-hour formatting

        return {t,d};
    }

    function addZero(number){
        return (number<10? "0" : "")+number;
    }
    return(
        <>
            <div className="container">
                <p>{formatTime().t}</p>
                <p>{formatTime().d}</p>

            </div>
        </>
    );
}
export default DigitalClock;