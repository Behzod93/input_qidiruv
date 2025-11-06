const Avtomobillar = [
  { id:1,
    img: "https://lionmotors.uz/wp-content/uploads/2020/11/malibuwhite2.jpg",
    brendi: "Chevrolet",
    model: "Malibu",
    rangi: "Oq",
    yili: 2023
  },
  { id:2,
    img: "https://orientrentcar.uz/wp-content/uploads/2024/10/4-2.jpg",
    brendi: "Kia",
    model: "K5",
    rangi: "Qora",
    yili: 2022
  },
  { id:3,
    img: "https://drive.place/images/toyota/toyota_land_cruiser_prado_120-series_offroad_5d_1.jpg",
    brendi: "Toyota",
    model: "Camry",
    rangi: "Kulrang",
    yili: 2021
  },
  { id:4,
    img: "https://chevrolet.uz/assets/images/cobalt/colours/6.png",
    brendi: "Chevrolet",
    model: "Cobalt",
    rangi: "Ko‘k",
    yili: 2024
  },
  { id:5,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn4udm-Lm0maEtai7Z5HTlPjTf8AR6FxjQSQ&s",
    brendi: "Hyundai",
    model: "Sonata",
    rangi: "Qizil",
    yili: 2020
  },
  { id:6,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFLjWffk_BQaGCdMjduwzxOCFq8X8t7vsrpA&s",
    brendi: "Tesla",
    model: "Model S",
    rangi: "Oq",
    yili: 2024
  },
  { id:7,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaIFD2u-C4wv9Lg7kvlR7kfmX1AyM-QUiFfg&s",
    brendi: "BMW",
    model: "5 Series",
    rangi: "Ko‘k",
    yili: 2023
  },
  { id:8,
    img: "https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
    brendi: "Mercedes-Benz",
    model: "E-Class",
    rangi: "Kumush",
    yili: 2022
  },
  { id:9,
    img: "https://freepngimg.com/thumb/audi/36650-4-audi-car-thumb.png",
    brendi: "Audi",
    model: "A6",
    rangi: "Kulrang",
    yili: 2023
  }
 
];

function working (){
  let inp =document.querySelector(".inp")
   let inpValue =inp.value
   const filtered = Avtomobillar.filter(item=>{
    console.log(item)
    console.log(item.model.includes(inpValue));
   })
   console.log(filtered);
} 


const alldata = () => {
  let name = document.querySelector(".box");
 
  function alldata(){}
  Avtomobillar.map(item => {
    const newCard = document.createElement("div");
    newCard.classList.add("card");
    newCard.innerHTML = `
    <div class="child">
    <a href="./single.html?rasm-id=${item.id}"></a>
   <img src="${item.img}" alt="">
  <h2>${item.brendi}</h2>
  <h3>${item.model}</h3>
  <p>Rangi: ${item.rangi}</p>
  <p>Yili: ${item.yili}</p>
</div>
    `;
    name.appendChild(newCard);
  });
  name.value = "";
}
  alldata();
// const numbers = [1,3,5,6,7]
// console.log(numbers.filter(item => item > 5))
