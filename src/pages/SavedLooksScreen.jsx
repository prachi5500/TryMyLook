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
import { Heart, Trash2 } from 'lucide-react';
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
    { id: 1, name: 'Festive', emoji: '🎊' },
    { id: 2, name: 'Casual', emoji: '☀️' },
    { id: 3, name: 'Professional', emoji: '💼' },
    { id: 4, name: 'Evening', emoji: '🌙' },
    { id: 5, name: 'Bridal', emoji: '👰' },
    { id: 6, name: 'Party', emoji: '🎉' },
    { id: 7, name: 'Natural', emoji: '🌿' },
    { id: 8, name: 'Glamorous', emoji: '✨' }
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
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
            gap: '1.25rem'
          }}>
            {likedCategories.map(look => (
              <div 
                key={look.id}
                style={{
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, #FFF8F0 0%, #FFE4D1 100%)',
                  borderRadius: '20px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  border: '3px solid #F5E6D3',
                  boxShadow: '0 4px 12px rgba(139, 69, 19, 0.1)'
                }}
                onClick={() => onNavigate('makeup')}
              >
                <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>
                  {look.emoji}
                </div>
                <h4 style={{ 
                  fontSize: '1.1rem', 
                  fontWeight: '700',
                  color: '#3E2723'
                }}>
                  {look.name}
                </h4>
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