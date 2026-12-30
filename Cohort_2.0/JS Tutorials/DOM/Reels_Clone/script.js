const reels = [
  {
    username: "aarav.codes",
    userProfile: "https://i.pravatar.cc/150?img=11",
    likeCount: 12400,
    isLiked: false,
    commentCount: 312,
    shareCount: 145,
    remixCount: 23,
    caption: "POV: your code runs on the first try 😳 #coderlife",
    isFollowed: false,
    video: "./Sewing.mp4",
  },
  {
    username: "priya.travels",
    userProfile: "https://i.pravatar.cc/150?img=5",
    likeCount: 48200,
    isLiked: true,
    commentCount: 890,
    shareCount: 1200,
    remixCount: 76,
    caption: "Sunrise in the hills hits different 🌄 #travel",
    isFollowed: true,
    video: "./Dog.mp4",
  },
  {
    username: "chef_rohan",
    userProfile: "https://i.pravatar.cc/150?img=12",
    likeCount: 23100,
    isLiked: false,
    commentCount: 540,
    shareCount: 2300,
    remixCount: 41,
    caption: "5 minute hostel maggi, but make it fancy 🍜",
    isFollowed: true,
    video: "./Shanghai.mp4",
  },
  {
    username: "fitwithneha",
    userProfile: "https://i.pravatar.cc/150?img=9",
    likeCount: 9700,
    isLiked: false,
    commentCount: 128,
    shareCount: 310,
    remixCount: 12,
    caption: "No gym? No problem. 10 min home workout 💪",
    isFollowed: true,
    video: "https://www.pexels.com/download/video/34453032/",
  },
  // {
  //   username: "kabir.beats",
  //   userProfile: "https://i.pravatar.cc/150?img=15",
  //   likeCount: 87600,
  //   isLiked: true,
  //   commentCount: 2100,
  //   shareCount: 5400,
  //   remixCount: 930,
  //   caption: "Made this beat at 3 AM 🎧 use it in your reels",
  //   isFollowed: false,
  //   video: "https://www.pexels.com/download/video/6731480/",
  // },
  // {
  //   username: "sneha.sketches",
  //   userProfile: "https://i.pravatar.cc/150?img=20",
  //   likeCount: 15800,
  //   isLiked: false,
  //   commentCount: 264,
  //   shareCount: 420,
  //   remixCount: 18,
  //   caption: "Turning a coffee stain into art ☕🎨",
  //   isFollowed: false,
  //   video: "https://www.pexels.com/download/video/12183662/",
  // },
  // {
  //   username: "techie.vikram",
  //   userProfile: "https://i.pravatar.cc/150?img=33",
  //   likeCount: 31500,
  //   isLiked: false,
  //   commentCount: 705,
  //   shareCount: 1800,
  //   remixCount: 54,
  //   caption: "3 VS Code extensions you'll actually use 🚀",
  //   isFollowed: true,
  //   video: "https://www.pexels.com/download/video/6221663/",
  // },
  // {
  //   username: "meera.dances",
  //   userProfile: "https://i.pravatar.cc/150?img=25",
  //   likeCount: 64300,
  //   isLiked: true,
  //   commentCount: 1340,
  //   shareCount: 2750,
  //   remixCount: 610,
  //   caption: "Learnt this step in one evening 💃 your turn!",
  //   isFollowed: true,
  //   video: "https://www.pexels.com/download/video/38106335/",
  // },
  // {
  //   username: "doggo.bruno",
  //   userProfile: "https://i.pravatar.cc/150?img=52",
  //   likeCount: 102500,
  //   isLiked: true,
  //   commentCount: 3200,
  //   shareCount: 8900,
  //   remixCount: 270,
  //   caption: "He heard the word 'walk' 🐶",
  //   isFollowed: false,
  //   video: "https://www.pexels.com/download/video/41323417/",
  // },
  // {
  //   username: "campus.diaries",
  //   userProfile: "https://i.pravatar.cc/150?img=60",
  //   likeCount: 7600,
  //   isLiked: false,
  //   commentCount: 189,
  //   shareCount: 960,
  //   remixCount: 33,
  //   caption: "Attendance 74.9% and the panic is real 😭 #college",
  //   isFollowed: false,
  //   video: "https://www.pexels.com/download/video/30236539/",
  // },
];

var all_reels = document.querySelector(".reels");
function addData() {
  var sum = "";
  reels.forEach(function (elem, idx) {
    sum += `
                <div class="reel">
                <video class="reel_bg" src="${elem.video}" autoplay muted loop ></video>

                <aside class="right_action_bar">
                    <div id=${idx}  class="like_action">
                      <h6>${elem.isLiked ? '<i class= "love ri-heart-fill">' : '<i class= "ri-heart-line">'}</i></h6>
                      <span class="likes">${elem.likeCount}</span>
                    </div>
                    <div class="action">
                        <button><i class="ri-chat-3-line"></i></button>
                        <span>${elem.commentCount}</span>
                    </div>
                    <div class="action">
                        <button><i class="ri-repeat-2-line"></i></button>
                        <span>${elem.remixCount}</span>
                    </div>
                    <div class="action">
                        <button><i class="ri-send-plane-line"></i></button>
                        <span>${elem.shareCount}</span>
                    </div>
                    <div class="action">
                        <button><i class="ri-bookmark-line"></i></button>
                        <span>6,186</span>
                    </div>
                    <div class="action">
                        <button><i class="ri-equal-line"></i></button>
                    </div>
                </aside>

                <section class="bottom_creator_info">
                    <div class="creator_row">
                        <img src="${elem.userProfile}" alt="creator avatar">
                        <span>${elem.username}</span>
                        <button id=${idx} class="follow" >${elem.isFollowed ? "Following" : "Follow"}</button>
                    </div>
                    <p class="caption">${elem.caption}</p>
                </section>
            </div>
        `;
  });
  all_reels.innerHTML = sum;
}

addData();

all_reels.addEventListener("click", function (dets) {
  
    if(dets.target.className==='like_action'){
      if(reels[dets.target.id].isLiked){
        reels[dets.target.id].likeCount--;
        reels[dets.target.id].isLiked=false;
      }
      else{
        reels[dets.target.id].likeCount++;
        reels[dets.target.id].isLiked=true;
      }
      addData();
    }

  if (dets.target.className === "follow") {
    if(reels[dets.target.id].isFollowed){
      reels[dets.target.id].isFollowed=false;
    }
    else {
      reels[dets.target.id].isFollowed = true;
    }
    addData();
  }

   if (dets.target.className === "reel_bg") {
    dets.target.muted = !dets.target.muted;
    return;
  }
  
});
