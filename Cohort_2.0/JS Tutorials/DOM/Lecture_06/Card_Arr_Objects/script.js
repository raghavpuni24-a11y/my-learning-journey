let person = [
  {
    fullName: "Aarav Sharma",
    profession: "Frontend Developer",
    experience: 3,
    location: "India",
    img: "https://i.pravatar.cc/300?img=12",
  },
  {
    fullName: "Emily Carter",
    profession: "Data Scientist",
    experience: 6,
    location: "United States",
    img: "https://i.pravatar.cc/300?img=47",
  },
  {
    fullName: "Liam O'Connor",
    profession: "Backend Engineer",
    experience: 5,
    location: "Ireland",
    img: "https://i.pravatar.cc/300?img=33",
  },
  {
    fullName: "Sofia Martinez",
    profession: "UI/UX Designer",
    experience: 4,
    location: "Spain",
    img: "https://i.pravatar.cc/300?img=45",
  },
  {
    fullName: "Kenji Tanaka",
    profession: "ML Engineer",
    experience: 7,
    location: "Japan",
    img: "https://i.pravatar.cc/300?img=15",
  },
];

let main =document.querySelector('main')
person.forEach(person => {
        main.innerHTML+=` <div class="card">
            <img src="${person.img}" alt="${person.fullName}" />
            <h2>${person.fullName}</h2>
            <p class="profession">${person.profession}</p>
            <div class="meta">
                <span>${person.experience} yrs</span>
                <button>Follow</button>
                <span>${person.location}</span>
            </div>
            </div>
        `;
    }
);