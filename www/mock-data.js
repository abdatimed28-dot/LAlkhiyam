/* Alkhiyam — versioned local feed fixtures.
   Friend IDs in the default demo account: 1 (Mohamed) and 2 (Mariam).
   These are local examples only; they do not create real cross-user activity. */
(function(root){
 'use strict';
 root.ALKHIYAM_DEMO_POSTS=[
  {
   id:107,u:4,
   t:'هدوء آدرار بعد المطر 💚 هل زرتم هذه المنطقة من قبل؟',
   img:'assets/demo/oasis.webp',
   rx:{'أحببته':18,'أعجبني':7},my:null,sh:3,ts:'منذ 25 دقيقة',
   createdAt:Date.now()-25*60000,demo:true,
   c:[{
    id:'demo-107-comment-1',u:3,t:'من أجمل الأماكن التي زرتها في موريتانيا.',
    likes:2,likeEmoji:'😄',ts:'منذ 40 دقيقة',createdAt:Date.now()-40*60000,
    replies:[{
     id:'demo-107-reply-1',u:2,t:'أتفق معك، خصوصاً وقت الغروب!',
     likes:1,likeEmoji:'😄',ts:'منذ 35 دقيقة',createdAt:Date.now()-35*60000
    }]
   }]
  },
  {
   id:108,u:3,
   t:'جلسة أصدقاء في الهواء الطلق ☀️ ما أجمل البساطة.',
   img:'assets/demo/friends.webp',
   rx:{'أحببته':11,'أضحكني':4},my:null,sh:1,ts:'منذ 50 دقيقة',
   createdAt:Date.now()-50*60000,demo:true,
   c:[{
    id:'demo-108-comment-1',u:5,t:'أجواء رائعة، يعطيكم العافية.',
    likes:1,likeEmoji:'👍',ts:'منذ 48 دقيقة',createdAt:Date.now()-48*60000,
    replies:[{
     id:'demo-108-reply-1',u:6,t:'فعلاً، يوم جميل.',
     likes:0,ts:'منذ 45 دقيقة',createdAt:Date.now()-45*60000
    }]
   }]
  },
  {
   id:109,u:6,
   t:'صباح جديد وفرصة جديدة للإنجاز. يوم موفق للجميع 🌿',
   img:'assets/demo/cafe.webp',
   rx:{'أعجبني':9},my:null,sh:0,ts:'منذ ساعة',
   createdAt:Date.now()-60*60000,demo:true,c:[]
  }
 ];
})(window);
