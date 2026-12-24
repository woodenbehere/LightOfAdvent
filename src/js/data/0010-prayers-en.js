/* English prayer texts (EDIT PRAYERS HERE) */
/* =====================================================================
   ✎  EDIT PRAYERS HERE
   Every text is traditional and public domain: Douay-Rheims and the
   Clementine Vulgate for Scripture; the traditional Roman Missal and
   Breviary for the collects, versicles, O Antiphons and Alma Redemptoris
   Mater. English for the Latin prayers is a fresh literal translation.
   Each prayer is a list of lines: [who, text]
     "all"  = everyone        "lead" = the leader      "read" = the reader
     "v"    = versicle (leader)  "r" = response (all)  "rub" = small gray note
   In Family mode the app shows Leader / All / Reader before each line;
   otherwise versicles show V. and R.
   ===================================================================== */
const PRAYERS = {
  signOfCross: [['all', 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.']],
  blessing: [
    [
      'rub',
      'The First Sunday of Advent (or the evening before). The leader blesses the wreath before the first candle is lit.',
    ],
    ['v', 'Our help is in the name of the Lord.'],
    ['r', 'Who made heaven and earth.'],
    [
      'lead',
      'Let us pray. O God, by whose word all things are made holy, pour forth Thy blessing upon this wreath, and grant that we who use it may prepare our hearts for the coming of Christ, and may receive from Thee abundant graces. Through Christ our Lord.',
    ],
    ['r', 'Amen.'],
    ['rub', 'The wreath may be sprinkled with holy water.'],
  ],
  candleRubric: {
    1: 'Light the first violet candle.',
    2: 'Light the first two violet candles.',
    3: 'Light the two violet candles and the rose candle.',
    4: 'Light all four candles.',
    5: 'Light all four candles and the white Christ candle in the center.',
  },
  candle: {
    1: [
      ['v', 'Drop down dew, ye heavens, from above, and let the clouds rain the just.'],
      ['r', 'Let the earth be opened, and bud forth a Saviour.'],
    ],
    2: [
      ['v', 'Out of Sion the loveliness of His beauty.'],
      ['r', 'God shall come manifestly.'],
    ],
    3: [
      ['v', 'Stir up Thy might, O Lord.'],
      ['r', 'And come to save us.'],
    ],
    4: [
      ['v', 'The Lord is nigh unto all them that call upon Him.'],
      ['r', 'To all that call upon Him in truth.'],
    ],
    5: [
      ['v', 'The Word was made flesh, alleluia.'],
      ['r', 'And dwelt among us, alleluia.'],
    ],
  },
  comeLord: [['all', 'Come, Lord Jesus.']],
  collect: {
    1: 'Let us pray. Stir up Thy power, we beseech Thee, O Lord, and come: that from the threatening dangers of our sins we may be rescued by Thy protection, and saved by Thy deliverance: Who livest and reignest with God the Father, in the unity of the Holy Ghost, God, world without end.',
    2: 'Let us pray. Stir up our hearts, O Lord, to make ready the ways of Thine only-begotten Son: that through His coming we may be worthy to serve Thee with purified minds: Who liveth and reigneth with Thee, in the unity of the Holy Ghost, God, world without end.',
    3: 'Let us pray. Incline Thine ear, we beseech Thee, O Lord, to our prayers: and enlighten the darkness of our minds by the grace of Thy visitation: Who livest and reignest with God the Father, in the unity of the Holy Ghost, God, world without end.',
    4: 'Let us pray. Stir up Thy power, we beseech Thee, O Lord, and come, and succor us with great might: that by the help of Thy grace, what our sins hinder, the mercy of Thy forgiveness may hasten: Who livest and reignest with God the Father, in the unity of the Holy Ghost, God, world without end.',
    5: 'Let us pray. O God, who hast made this most holy night to shine with the brightness of the true Light: grant, we beseech Thee, that we who have known the mysteries of that Light on earth may also come to the enjoyment of its joys in heaven: Who liveth and reigneth with Thee, in the unity of the Holy Ghost, God, world without end.',
  },
  amen: 'Amen.',
  oAntiphon: {
    17: [
      'O Wisdom',
      'O Wisdom, who camest forth from the mouth of the Most High, reaching from end to end, and ordering all things mightily and sweetly: come, and teach us the way of prudence.',
    ],
    18: [
      'O Adonai',
      'O Adonai, and Leader of the house of Israel, who didst appear to Moses in the flame of the burning bush, and didst give him the law on Sinai: come, and redeem us with an outstretched arm.',
    ],
    19: [
      'O Root of Jesse',
      'O Root of Jesse, who standest for an ensign of the peoples, before whom kings shall keep silence, unto whom the Gentiles shall make supplication: come to deliver us, and tarry not.',
    ],
    20: [
      'O Key of David',
      'O Key of David, and Sceptre of the house of Israel, who openest and no man shutteth, who shuttest and no man openeth: come, and bring forth from the prison house the captive who sitteth in darkness and in the shadow of death.',
    ],
    21: [
      'O Dayspring',
      'O Dayspring, brightness of the light eternal, and Sun of justice: come, and enlighten them that sit in darkness and in the shadow of death.',
    ],
    22: [
      'O King of the Gentiles',
      'O King of the Gentiles and their Desired One, the Cornerstone that makest both one: come, and save man, whom Thou didst form out of the slime of the earth.',
    ],
    23: [
      'O Emmanuel',
      'O Emmanuel, our King and Lawgiver, the Expected of the nations and their Saviour: come to save us, O Lord our God.',
    ],
  },
  ourFather: [
    [
      'lead',
      'Our Father, who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven.',
    ],
    [
      'all',
      'Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.',
    ],
  ],
  hailMary: [
    [
      'lead',
      'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus.',
    ],
    ['all', 'Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.'],
  ],
  gloryBe: [
    ['lead', 'Glory be to the Father, and to the Son, and to the Holy Spirit.'],
    ['all', 'As it was in the beginning, is now, and ever shall be, world without end. Amen.'],
  ],
  closing: [
    [
      'all',
      'Loving Mother of the Redeemer, who remainest the open gate of heaven and star of the sea, help thy fallen people who strive to rise: thou who, while nature marvelled, didst bear thy holy Creator, Virgin before and after, receiving from the mouth of Gabriel that Ave, have mercy on sinners.',
    ],
    ['v', 'The Angel of the Lord declared unto Mary.'],
    ['r', 'And she conceived of the Holy Ghost.'],
    [
      'lead',
      'Let us pray. O God, who didst will that Thy Word should take flesh, at the message of an Angel, in the womb of the Blessed Virgin Mary: grant to us Thy suppliants, that we who believe her to be truly the Mother of God may be helped by her intercession with Thee. Through the same Christ our Lord.',
    ],
    ['r', 'Amen.'],
    ['v', 'May the divine assistance remain always with us.'],
    ['r', 'Amen.'],
    ['all', 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.'],
  ],
  // from Christmas on, the Alma Redemptoris Mater takes the Christmas versicle and prayer
  closingChristmas: [
    [
      'all',
      'Loving Mother of the Redeemer, who remainest the open gate of heaven and star of the sea, help thy fallen people who strive to rise: thou who, while nature marvelled, didst bear thy holy Creator, Virgin before and after, receiving from the mouth of Gabriel that Ave, have mercy on sinners.',
    ],
    ['v', 'After childbirth, O Virgin, thou didst remain inviolate.'],
    ['r', 'Mother of God, intercede for us.'],
    [
      'lead',
      'Let us pray. O God, who by the fruitful virginity of blessed Mary hast bestowed upon mankind the rewards of eternal salvation: grant, we beseech Thee, that we may feel the help of her intercession, through whom we were made worthy to receive the Author of life, our Lord Jesus Christ, Thy Son.',
    ],
    ['r', 'Amen.'],
    ['v', 'May the divine assistance remain always with us.'],
    ['r', 'Amen.'],
    ['all', 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.'],
  ],
  andrew:
    'Hail and blessed be the hour and moment in which the Son of God was born of the most pure Virgin Mary, at midnight, in Bethlehem, in piercing cold. In that hour vouchsafe, O my God, to hear my prayer and grant my desires, through the merits of Our Saviour Jesus Christ, and of His blessed Mother. Amen.',
  andrewRubric:
    'From the Feast of St. Andrew (November 30) until Christmas, this prayer is said fifteen times a day. Tap a cross, or swipe the box, each time.',
};
