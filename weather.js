const apiKey="49ef3e4936d51c0f91b08a6210ffe4da";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric";

const searchBox=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button");
const weatherIcon=document.querySelector(".weather-icon");

async function search(city){
    const response = await fetch(`${apiUrl}&q=${city}&appid=${apiKey}`);

    if(response.status==404){
        document.querySelector(".error").style.display="block";
        document.querySelector(".weather").style.display="none";
    }else{
        const data=await response.json();
        console.log(data);
        document.querySelector(".city").innerHTML=data.name;
        document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°C";
        document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
        document.querySelector(".wind").innerHTML=data.wind.speed+"km/h";
        document.querySelector(".weather").style.display="block";
        document.querySelector(".error").style.display="none";

    }
    }
    searchBtn.addEventListener("click",()=>{
        search(searchBox.value);
    });
