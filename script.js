function checkWeather(){
    let city=document.getElementById('inp').value
    
    fetch(`https://api.weatherapi.com/v1/current.json?key=0755472afcd14f6aa08162821252108&q=${city}`)
    .then((res)=>res.json())
    .then((data)=>{
        console.log(data)
        document.getElementById('location').innerHTML=`${data.location.name},${data.location.region},${data.location.country},${data.location.localtime}`
        document.getElementById('icon').src=`${data.current.condition.icon}`
        document.getElementById('icon').style.width="130px"
        document.getElementById('tempc').innerHTML=`Temperature in C=${data.current.temp_c}`
        document.getElementById('wind').innerHTML=`Wind speed = ${data.current.wind_kph}`
        document.getElementById('humidity').innerHTML=`Humidity =${data.current.humidity}`
    
    })

}