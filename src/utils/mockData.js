// src/utils/mockData.js
export const generateMockPhotos = (page, limit) => {
  const authors = [
    'Alejandro Escamilla', 'Paul Jarvis', 'Vadim Sherbakov', 
    'Yoni Kaplan-Nadel', 'Lukas Budimaier', 'Samuel Rohl',
    'Annie Spratt', 'Jeremy Bishop', 'Federico Beccari',
    'Tina Rataj', 'Tyler Nix', 'Erik Mclean', 'Ryan Moreno'
  ];
  
  const startId = (page - 1) * limit;
  return Array.from({ length: limit }, (_, i) => ({
    id: startId + i,
    author: authors[Math.floor(Math.random() * authors.length)],
    width: 5000,
    height: 3333,
    url: `https://unsplash.com/photos/photo-${startId + i}`,
    download_url: `https://picsum.photos/id/${startId + i}/5000/3333`
  }));
};