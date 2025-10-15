import React, { useState, useEffect } from 'react';
import { Bell, Image, Sparkles, Heart } from 'lucide-react';
import { toast } from 'react-toastify';

const HomeScreen = ({ onNavigate, userData }) => {
  const [likedLooks, setLikedLooks] = useState([]);

  // Load liked looks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('likedLooks');
    if (saved) {
      setLikedLooks(JSON.parse(saved));
    }
  }, []);

  // Save liked looks to localStorage
  const saveLikedLooks = (newLiked) => {
    setLikedLooks(newLiked);
    localStorage.setItem('likedLooks', JSON.stringify(newLiked));
  };

  const looks = [
    // { 
    //   id: 1, 
    //   name: 'Festive', 
    //   desc: 'Traditional Indian', 
    //   // img: '🎊',
    //   image: 'https://media.istockphoto.com/id/1139328205/photo/burning-oil-lamp-on-festive-abstract-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=8YtZPDYAp-IO8dzUsaXQwvluvYq4iwUCj6-hj-MjPsA='
    // },
    { 
      id: 1, 
      name: 'Festive', 
      desc: 'Traditional Indian', 
      // img: '🎊',
      image: 'https://media.istockphoto.com/id/1139328205/photo/burning-oil-lamp-on-festive-abstract-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=8YtZPDYAp-IO8dzUsaXQwvluvYq4iwUCj6-hj-MjPsA='
    },
    { 
      id: 2, 
      name: 'Casual', 
      desc: 'Everyday wear', 
      // img: '☀️',
      image: 'https://images.unsplash.com/photo-1697525452203-141e3dd3a061?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Z2lybCUyMGluJTIwY2FzdWFsJTIwbG9va3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600'
    },
    { 
      id: 3, 
      name: 'Professional', 
      desc: 'Office & meetings', 
      // img: '💼',
      image: 'https://plus.unsplash.com/premium_photo-1661730089197-7cc781373645?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njl8fHdvbWFuJTIwb2ZmaWNlJTIwbG9va3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600'
    },
    { 
      id: 4, 
      name: 'Evening', 
      desc: 'Dinner & dates', 
      // img: '🌙',
      image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=400&h=300&fit=crop'
    },
    { 
      id: 5, 
      name: 'Bridal', 
      desc: 'Wedding special', 
      // img: '👰',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop'
    },
    { 
      id: 6, 
      name: 'Party', 
      desc: 'Night out', 
      // img: '🎉',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBhcnR5fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=1000'
    },
    { 
      id: 7, 
      name: 'Natural', 
      desc: 'Minimal look', 
      // img: '🌿',
      image: 'https://images.unsplash.com/photo-1515688594390-b649af70d282?w=400&h=300&fit=crop'
    },
    { 
      id: 8, 
      name: 'Glamorous', 
      desc: 'Bold & beautiful', 
      // img: '✨',
      image: 'https://images.unsplash.com/photo-1758749241143-c8cc483d27ac?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJvbGQlMjBtYWtldXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600'
    }
  ];

  const handleLike = (lookId, e) => {
    e.stopPropagation(); // Prevent card click
    
    const isLiked = likedLooks.includes(lookId);
    let newLiked;
    
    if (isLiked) {
      newLiked = likedLooks.filter(id => id !== lookId);
      toast.info('Removed from liked looks');
    } else {
      newLiked = [...likedLooks, lookId];
      toast.success('Added to liked looks! ❤️');
    }
    
    saveLikedLooks(newLiked);
  };

  const isLiked = (lookId) => likedLooks.includes(lookId);

  return (
    <div className="screen">
      <div className="home-header">
        <div>
          <p className="greeting">Namaste, {userData?.fullName?.split(' ')[0] || 'User'}! 🙏</p>
          <h2 className="home-title">Ready to try a new look?</h2>
        </div>
        <button className="icon-btn">
          <Bell size={24} />
        </button>
      </div>

      <div className="looks-grid">
        {looks.map(look => (
          <div 
            key={look.id} 
            className="look-card look-card-small"
            onClick={() => onNavigate('makeup')}
          >
            <img 
              src={look.image} 
              alt={look.name}
              className="look-card-image"
            />
            <div className="look-card-content">
              <div className="look-card-header">
                <h3 className="look-name">{look.name}</h3>
                <button 
                  className={`like-btn ${isLiked(look.id) ? 'liked' : ''}`}
                  onClick={(e) => handleLike(look.id, e)}
                >
                  <Heart size={20} />
                </button>
              </div>
              <p className="look-desc">{look.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="action-btn brown" onClick={() => onNavigate('makeup')}>
            <Image size={28} />
            <span>Upload Photo</span>
          </button>
          <button className="action-btn golden" onClick={() => onNavigate('saved')}>
            <Sparkles size={28} />
            <span>Saved Looks</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;





// import React, { useState } from 'react';
// import { Bell, Image, Sparkles, Heart } from 'lucide-react';

// const HomeScreen = ({ onNavigate, userData }) => {
//   const [likedLooks, setLikedLooks] = useState({});

//   const looks = [
//     { 
//       id: 1, 
//       name: 'Festive', 
//       desc: 'Traditional Indian', 
//       img: '🎊',
//       imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=300&fit=crop&q=80'
//     },
//     { 
//       id: 2, 
//       name: 'Casual', 
//       desc: 'Everyday wear', 
//       img: '☀️',
//       imageUrl: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=400&h=300&fit=crop&q=80'
//     },
//     { 
//       id: 3, 
//       name: 'Professional', 
//       desc: 'Office & meetings', 
//       img: '💼',
//       imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop&q=80'
//     },
//     { 
//       id: 4, 
//       name: 'Evening', 
//       desc: 'Dinner & dates', 
//       img: '🌙',
//       imageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=300&fit=crop&q=80'
//     },
//     { 
//       id: 5, 
//       name: 'Bridal', 
//       desc: 'Wedding special', 
//       img: '👰',
//       imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop&q=80'
//     },
//     { 
//       id: 6, 
//       name: 'Party', 
//       desc: 'Night out', 
//       img: '🎉',
//       imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=300&fit=crop&q=80'
//     },
//     { 
//       id: 7, 
//       name: 'Natural', 
//       desc: 'Minimal look', 
//       img: '🌿',
//       imageUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=300&fit=crop&q=80'
//     },
//     { 
//       id: 8, 
//       name: 'Glamorous', 
//       desc: 'Bold & beautiful', 
//       img: '✨',
//       imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=300&fit=crop&q=80'
//     }
//   ];

//   const toggleLike = (lookId, e) => {
//     e.stopPropagation();
//     setLikedLooks(prev => ({
//       ...prev,
//       [lookId]: !prev[lookId]
//     }));
//   };

//   return (
//     <div className="screen">
//       <div className="home-header">
//         <div>
//           <p className="greeting">Namaste, {userData?.fullName?.split(' ')[0] || 'User'}! 🙏</p>
//           <h2 className="home-title">Ready to try a new look?</h2>
//         </div>
//         <button className="icon-btn">
//           <Bell size={24} />
//         </button>
//       </div>

//       <div className="looks-grid">
//         {looks.map(look => (
//           <div 
//             key={look.id} 
//             className="look-card"
//             onClick={() => onNavigate('makeup')}
//           >
//             <img 
//               src={look.imageUrl} 
//               alt={look.name}
//               className="look-card-image"
//             />
//             <div className="look-card-content">
//               <div className="look-card-header">
//                 <div className="look-card-info">
//                   <div className="look-emoji">{look.img}</div>
//                   <h3 className="look-name">{look.name}</h3>
//                   <p className="look-desc">{look.desc}</p>
//                 </div>
//                 <button 
//                   className={`like-btn ${likedLooks[look.id] ? 'liked' : ''}`}
//                   onClick={(e) => toggleLike(look.id, e)}
//                 >
//                   <Heart 
//                     size={20} 
//                     fill={likedLooks[look.id] ? 'currentColor' : 'none'}
//                   />
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="quick-actions">
//         <h3>Quick Actions</h3>
//         <div className="action-buttons">
//           <button className="action-btn brown" onClick={() => onNavigate('makeup')}>
//             <Image size={22} />
//             Upload Photo
//           </button>
//           <button className="action-btn golden" onClick={() => onNavigate('saved')}>
//             <Sparkles size={22} />
//             Saved Looks
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomeScreen;