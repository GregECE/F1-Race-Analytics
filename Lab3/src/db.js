const db = {
  articles: [
    {
      id: '34e580f2-cd4a-446f-b5d0-f38fefa11520',
      title: 'Victoire du PSG en Ligue des champions',
      content:
        'Le PSG remporte a remporte la finale 5-0 contre L inter de Milan  et décroche enfin la Ligue des champions.',
      date: '01/06/2025',
      author: 'Le Figaro'
    }
  ],
  comments: [
    {
      id: '9ffafeb6-545f-402f-af3b-767b1ae58b3c',
      timestamp: 1758289656089,
      content: 'Quelle victoire incroyable du PSG !',
      articleId: '34e580f2-cd4a-446f-b5d0-f38fefa11520',
      author: 'Michel Grand'
    }
  ]
}

module.exports = db
