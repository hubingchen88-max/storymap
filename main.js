// 创建地图

let map = L.map('map')
.setView([35,105],5);



// 添加地图底图

L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution:'© OpenStreetMap'
    }
)
.addTo(map);




// 保存城市数据

let places = {};




// 读取 Spring Boot 数据库接口

fetch("http://localhost:8080/places")

.then(function(response){

    return response.json();

})


.then(function(data){


    console.log(data);



    data.forEach(function(place){



        // 保存地点数据

        places[place.name] = place;



        // 添加地图标点

        L.marker(
            [
                place.latitude,
                place.longitude
            ]
        )
        .addTo(map)
        .bindPopup(
            `
            <h3>${place.name}</h3>

            <img 
            src="${place.image}"
            width="200"
            >

            <p>
            ${place.description || "暂无介绍"}
            </p>
            `
        );




        // 自动生成左侧故事


        let story =
        document.querySelector(".story");



        story.innerHTML +=
        `

        <div class="chapter"
        data-city="${place.name}">



        <h2>
        ${place.name}
        </h2>




        <img 
        src="${place.image}"
        style="
        width:100%;
        border-radius:10px;
        margin-bottom:20px;
        "
        >




        <p>
        ${place.description || "暂无介绍"}
        </p>




        <button onclick="moveCity('${place.name}')">

        查看${place.name}

        </button>




        </div>

        `;



    });



})



.catch(function(error){


    console.log(
        "读取地点失败",
        error
    );


});









// 地图移动函数

function moveCity(city){



    if(!places[city]){


        console.log("没有这个城市");


        return;


    }



    map.flyTo(

        [
            places[city].latitude,
            places[city].longitude
        ],

        10,

        {

            duration:2

        }

    );


}









// 滚动控制


let currentCity = "";



window.addEventListener(

"scroll",

function(){



    let chapters =
    document.querySelectorAll(".chapter");



    chapters.forEach(

    function(chapter){



        let rect =
        chapter.getBoundingClientRect();




        if(

        rect.top < window.innerHeight / 2 &&

        rect.bottom > window.innerHeight / 2

        ){



            let city =
            chapter.dataset.city;



            if(

            city &&

            city !== currentCity

            ){



                currentCity = city;



                moveCity(city);



            }



        }



    });



});