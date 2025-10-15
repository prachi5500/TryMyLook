// import React from 'react';

// const SavedLooksScreen = () => {
//   return (
//     <div className="screen">
//       <div className="section-header">
//         <h2>💖 Saved Looks</h2>
//         <p>Your favorite makeup looks collection</p>
//       </div>
      
//       <div className="saved-list">
//         <p className="empty-state">
//           No saved looks yet! 
//           <br />
//           <br />
//           Try creating some amazing makeup looks and save them here for quick access.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default SavedLooksScreen;


import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

const SavedLooksScreen = ({ onNavigate }) => {
  const [savedResults, setSavedResults] = useState([]);
  const [likedLooks, setLikedLooks] = useState([]);

  useEffect(() => {
    // Load saved makeup results
    const saved = localStorage.getItem('savedMakeupResults');
    if (saved) {
      setSavedResults(JSON.parse(saved));
    }

    // Load liked look categories
    const liked = localStorage.getItem('likedLooks');
    if (liked) {
      setLikedLooks(JSON.parse(liked));
    }
  }, []);

  const handleDelete = (id) => {
    const updated = savedResults.filter(item => item.id !== id);
    setSavedResults(updated);
    localStorage.setItem('savedMakeupResults', JSON.stringify(updated));
    toast.success('Removed from saved looks');
  };

  const lookCategories = [
  //   { id: 1, name: 'Festive', emoji: '🎊' },
  //   { id: 2, name: 'Casual', emoji: '☀️' },
  //   { id: 3, name: 'Professional', emoji: '💼' },
  //   { id: 4, name: 'Evening', emoji: '🌙' },
  //   { id: 5, name: 'Bridal', emoji: '👰' },
  //   { id: 6, name: 'Party', emoji: '🎉' },
  //   { id: 7, name: 'Natural', emoji: '🌿' },
  //   { id: 8, name: 'Glamorous', emoji: '✨' }
  // ];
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

  const likedCategories = lookCategories.filter(look => likedLooks.includes(look.id));

  return (
    <div className="screen">
      <div className="section-header">
        <h2>💖 Saved Looks</h2>
        <p>Your favorite makeup collections</p>
      </div>
      
      {/* Liked Look Categories */}
      {likedCategories.length > 0 && (
        <div style={{ padding: '2rem' }}>
          <h3 style={{
            fontSize: '1.4rem',
            fontWeight: '800',
            marginBottom: '1.5rem',
            color: '#8B4513'
          }}>
            Liked Categories
          </h3>
          <div className="looks-grid">
            {likedCategories.map(look => (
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
                  </div>
                  <p className="look-desc">{look.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Saved Makeup Results */}
      <div className="saved-list" style={{ padding: '2rem' }}>
        <h3 style={{ 
          fontSize: '1.4rem', 
          fontWeight: '800', 
          marginBottom: '1.5rem',
          color: '#8B4513'
        }}>
          Saved Results
        </h3>
        
        {savedResults.length === 0 ? (
          <p className="empty-state">
            No saved makeup results yet! 
            <br /><br />
            Apply makeup and save your favorite looks here.
          </p>
        ) : (
          <div style={{ 
            display: 'grid', 
            gap: '1.5rem'
          }}>
            {savedResults.map(result => (
              <div 
                key={result.id}
                style={{
                  background: 'white',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 24px rgba(139, 69, 19, 0.15)',
                  border: '3px solid #F5E6D3'
                }}
              >
                <img 
                  src={result.image} 
                  alt="Saved makeup"
                  style={{
                    width: '100%',
                    height: '250px',
                    objectFit: 'cover'
                  }}
                />
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div>
                      <p style={{ 
                        fontSize: '0.9rem', 
                        color: '#8D6E63',
                        marginBottom: '0.25rem'
                      }}>
                        {new Date(result.timestamp).toLocaleDateString()}
                      </p>
                      <p style={{ 
                        fontSize: '1.1rem', 
                        fontWeight: '700',
                        color: '#3E2723'
                      }}>
                        {result.makeup} • {result.shade}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(result.id)}
                      style={{
                        background: 'linear-gradient(135deg, #DC143C 0%, #8B0000 100%)',
                        border: 'none',
                        color: 'white',
                        padding: '0.75rem',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedLooksScreen;