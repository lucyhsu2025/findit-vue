export const endingNodes = {
  start: {
    text: '你找齊了線索！選一個獎勵：',
    choices: [
      { label: 'A. 商隊詩籤', next: 'poem' },
      { label: 'B. 商貨圖鑑', next: 'book' },
    ],
  },
  poem: { text: '詩籤：潮風載香，市井留名。恭喜通關！' },
  book: { text: '你解鎖了「香料頁」與「商路頁」。恭喜通關！' },
}
