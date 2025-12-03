document.addEventListener('DOMContentLoaded', () => {
    const container=document.querySelector('.container');
    const searchbutton=document.querySelector('.search-box .search-btn');
    const searchinput=document.querySelector('.search-box input');
    const weatherbox=document.querySelector('.weather-box');
    const weatherdetails=document.querySelector('.weather-details');
    const loadIndicator=document.querySelector('.load');
    const weatherimage=document.querySelector('.weather-box img');

    searchbutton.addEventListener('click',() => {
        const apikey = '29d9ba99148b3f266a7035da706eebc1'
        const location = searchinput.value.trim();

        if(location === '') return;

        weatherimage.src = ''
   
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apikey}&units=metric`)

        .then(response => response.json())
        .then(data => handleweatherdata(data))
        .catch(error => {
            console.error("error fetching weather data:",error);
            alert("something went wrong");
        });
    });

    function handleweatherdata(data){
        if(data.cod === '404'){
            alert("city not found");
            return;
        }
            updateweatherui(data);
    }


    function updateweatherui(data){
        const temperature = document.querySelector('.weather-box .temperature');
        const description = document.querySelector('.weather-box .description');
        const humidity = document.querySelector('.weather-details .humidity span');
        const wind = document.querySelector('.weather-details .wind span');
        
       switch(data.weather[0].main.toLowerCase()){
        case 'rain':
            weatherimage.src='images/rain.jpg';
            break;
        case 'snow':
            weatherimage.src='images/snow.jpg';
            break;
         case 'sun':
            weatherimage.src='images/sun.jpg';
            break;
         case 'smoke':
            weatherimage.src='images/smoke.jpg';
            break;
         case 'mist':
            weatherimage.src='images/mist.jpg';
            break;
         case 'stormy':
            weatherimage.src='images/stormy.jpg';
            break;
        default:
            weatherimage.src = '';
       }
        
       temperature.innerHTML = `${parseInt(data.main.temp)}<span>C</span>`;
       description.innerHTML = `${data.weather[0].description}`;
       humidity.innerHTML = `${data.main.humidity}%`;
       wind.innerHTML = `${parseInt(data.wind.speed)}km/hr`;


       weatherbox.style.display = 'block';
       weatherdetails.style.display = 'flex';
       weatherbox.classList.add("fadeIn");
       weatherdetails.classList.add("fadeIn");
       container.style.height = '500px';

       console.log(data);
    }
});