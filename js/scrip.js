const rankings = [

  {
    rank: 1,
    title: "ねぎ玉牛丼",
    price: "660円",
    description: "ねシャキシャキの青ねぎとまろやかな玉子が牛丼に絶妙にマッチ。コクとさっぱり感のバランスが良く、最後まで飽きずに楽しめる人気メニュー。",
    image: "images/suki1.avif"
  },
  {
    rank: 2,
    title: "とろ〜り３種のチーズ牛丼",
    price: "660円",
    description: "コクがあってクセになるとろけるチーズが熱々の牛丼に絡み、濃厚で満足感の高い一杯。ボリューム感があり、がっつり食べたい人や若者に特に人気のメニュー。",
    image: "images/suki2.avif"
  },
  
  {
    rank: 3,
    title: "牛丼（並）",
    price: "450円",
    description: "すき家の定番中の定番すき家の定番中の定番。やわらかく煮込まれた牛肉と玉ねぎが、甘辛いタレと絡み合い、ご飯が止まらなくなる王道の味。初めての人にもおすすめ。",
    image: "images/suki3.avif"
  },
];

let current = 0;
const area = document.getElementById("rank-area");

function showRank() {
  const r = rankings[current];
  area.innerHTML = `
    <h2>${r.rank} 位${r.title}</h2>
    <img src="${r.image}" alt="${r.title}">
    <p>価格: ${r.price}</p>
    <p>${r.description}</p>
  `;
}

showRank();

document.getElementById("next").onclick = () => {
  current = (current + 1) % rankings.length;
  showRank();
};

document.getElementById("prev").onclick = () => {
  current = (current - 1 + rankings.length) % rankings.length;
  showRank();
};
