import book from '../assets/images/book.webp';
import notebook from '../assets/images/notebook.webp';
import pencil from '../assets/images/pencil.webp';
import pen from '../assets/images/pen.webp';
import desk from '../assets/images/desk.webp';
import door from '../assets/images/door.webp';
import professor from '../assets/images/professor.webp';
import student from '../assets/images/student.webp';
import boy from '../assets/images/boy.webp';
import girl from '../assets/images/girl.webp';
import man from '../assets/images/man.webp';
import woman from '../assets/images/woman.webp';
import house from '../assets/images/house.webp';
import room from '../assets/images/room.webp';
import bag from '../assets/images/bag.webp';
import father from '../assets/images/father.webp';
import mother from '../assets/images/mother.webp';
import classroom from '../assets/images/classroom.webp';
import friend from '../assets/images/friend.webp';
import femaleTeacher from '../assets/images/female_teacher.webp';
import homemaker from '../assets/images/homemaker.webp';
import schoolBuilding from '../assets/images/school_building.webp';
import spouse from '../assets/images/spouse.webp';

// Chapter 3 vocabulary illustrations
import factory from '../assets/images/factory.webp';
import office from '../assets/images/office.webp';
import lane from '../assets/images/lane.webp';
import comb from '../assets/images/comb.webp';
import baker from '../assets/images/baker.webp';
import doctor from '../assets/images/doctor.webp';

// Scene images for Lesson 2 pattern sentences
import bookOnTable from '../assets/images/book_on_table.webp';
import pencilOnNotebook from '../assets/images/pencil_on_notebook.webp';
import bagOnTable from '../assets/images/bag_on_table.webp';
import notebookUnderTable from '../assets/images/notebook_under_table.webp';
import girlUnderTable from '../assets/images/girl_under_table.webp';
import boyAtSchool from '../assets/images/boy_at_school.webp';
import girlInClassroom from '../assets/images/girl_in_classroom.webp';
import bagInClassroom from '../assets/images/bag_in_classroom.webp';
import pencilInBag from '../assets/images/pencil_in_bag.webp';
import girlInRoom from '../assets/images/girl_in_room.webp';
import boyAtHome from '../assets/images/boy_at_home.webp';
import womanAtHome from '../assets/images/woman_at_home.webp';
import oldManInRoom from '../assets/images/old_man_in_room.webp';
import notebookInBag from '../assets/images/notebook_in_bag.webp';
import professorInClassroom from '../assets/images/professor_in_classroom.webp';

// Map English words to their vector illustration
const imageMap = {
  'book': book,
  'notebook': notebook,
  'pencil': pencil,
  'pen': pen,
  'desk': desk,
  'desk / table': desk,
  'table': desk,
  'table / desk': desk,
  'door': door,
  'professor': professor,
  'professor / teacher': professor,
  'teacher': professor,
  'student': student,
  'boy': boy,
  'boy / son': boy,
  'son': boy,
  'girl': girl,
  'girl / daughter': girl,
  'daughter': girl,
  'man': man,
  'woman': woman,
  'house': house,
  'house / home': house,
  'home': house,
  'room': room,
  'school': schoolBuilding,
  // Chapter 2 new vocabulary
  'bag': bag,
  'father': father,
  'mother': mother,
  'spouse': spouse,
  'spouse / husband / wife': spouse,
  'husband': spouse,
  'wife': spouse,
  'friend': friend,
  'pupil': student,
  'pupil / school student': student,
  'school student': student,
  'high school teacher': professor,
  'elementary school teacher': femaleTeacher,
  'homemaker': homemaker,
  'homemaker / housewife': homemaker,
  'housewife': homemaker,
  'mr.': man,
  'mr. / sir / gentleman': man,
  'sir': man,
  'gentleman': man,
  'mrs.': woman,
  'mrs. / ms. / lady': woman,
  'ms.': woman,
  'lady': woman,
  'classroom': classroom,
  'classroom / class': classroom,
  'class': classroom,
  'high school': schoolBuilding,
  'elementary school': schoolBuilding,
  'elementary school / primary school': schoolBuilding,
  'primary school': schoolBuilding,
  // Chapter 3 new vocabulary
  'factory': factory,
  'office': office,
  'lane': lane,
  'lane / alley / narrow street': lane,
  'alley': lane,
  'comb': comb,
  'baker': baker,
  'doctor': doctor,
  'doctor / physician': doctor,
  'physician': doctor,
  'university student': student,
  'professor / university teacher': professor,
  'university teacher': professor,
};

// Emoji fallbacks for words without images
const emojiFallback = {
  'book': '📕',
  'notebook': '📓',
  'pencil': '✏️',
  'pen': '🖊️',
  'desk': '🪑',
  'desk / table': '🪑',
  'table / desk': '🪑',
  'door': '🚪',
  'professor': '👨‍🏫',
  'professor / teacher': '👨‍🏫',
  'student': '🎓',
  'boy': '👦',
  'boy / son': '👦',
  'girl': '👧',
  'girl / daughter': '👧',
  'man': '👨',
  'woman': '👩',
  'house': '🏠',
  'house / home': '🏠',
  'room': '🏠',
  'school': '🏫',
  'this': '👉',
  'that': '👈',
  'is (3rd person singular copula)': '✅',
  'is not (negative copula)': '❌',
  'yes': '✅',
  'no': '❌',
  'question particle (yes/no marker)': '❓',
  'one / a (indefinite article)': '1️⃣',
  'big / large': '⬆️',
  'small / little': '⬇️',
  'tall / long / high': '📏',
  'short': '📐',
  'heavy': '🏋️',
  'light (weight)': '🪶',
  'beautiful': '✨',
  'ugly': '💩',
  'young': '👶',
  'old (person)': '👴',
  'healthy': '💪',
  'sick / ill': '🤒',
  'chic / trendy': '💎',
  'simple / plain': '📄',
  'old / ancient (things/places)': '🏛️',
  // Chapter 2 new
  'bag': '🎒',
  'father': '👨',
  'mother': '👩',
  'spouse': '💑',
  'spouse / husband / wife': '💑',
  'friend': '🤝',
  'pupil / school student': '🎓',
  'high school teacher': '👨‍🏫',
  'elementary school teacher': '👩‍🏫',
  'homemaker / housewife': '🏠',
  'homemaker': '🏠',
  'mr. / sir / gentleman': '🤵',
  'mrs. / ms. / lady': '👩',
  'classroom / class': '🏫',
  'classroom': '🏫',
  'high school': '🏫',
  'elementary school / primary school': '🏫',
  'on / on top of (preposition)': '⬆️',
  'under / below (preposition)': '⬇️',
  'in / at (preposition)': '📍',
  'and (conjunction)': '➕',
  'here': '📍',
  'name': '🏷️',
  'i / me / my': '👤',
  'you / your (informal singular)': '👆',
  'he / she / him / her / his / her': '👤',
  'we / us / our': '👥',
  'you / your (formal or plural)': '👆',
  'they / them / their': '👥',
  'physics': '⚛️',
  'new': '🆕',
  'old (things)': '🏛️',
  'old / antique (for objects/places)': '🏛️',
  'bright / lit / light': '☀️',
  'dark': '🌙',
  'tall / long': '📏',
  // Chapter 3 new
  'factory': '🏭',
  'pharmacy / drugstore': '💊',
  'pharmacy': '💊',
  'drugstore': '💊',
  'office': '🏢',
  'primary school': '🏫',
  'lane / alley / narrow street': '🏘️',
  'lane': '🏘️',
  'baker': '🧑‍🍳',
  'nurse': '🧑‍⚕️',
  'doctor / physician': '👨‍⚕️',
  'doctor': '👨‍⚕️',
  'police officer': '👮',
  'mail carrier / postman': '📬',
  'mail carrier': '📬',
  'factory owner': '🏭',
  'businessman / merchant': '💼',
  'businessman': '💼',
  'principal / manager': '🧑‍💼',
  'principal': '🧑‍💼',
  'vice principal (school discipline officer)': '📋',
  'vice principal': '📋',
  'colleague / co-worker': '🤝',
  'colleague': '🤝',
  'university student': '🎓',
  'professor / university teacher': '👨‍🏫',
  'comb': '🪮',
  'noon / midday': '☀️',
  'noon': '☀️',
  'where (kojast = where is)': '📍',
  'where': '📍',
  'what occupation / what do you do (lit. \'what work\')': '💼',
  'what is (چی + است)': '❓',
  'question particle for yes/no questions': '❓',
  'there': '👉',
  'but': '↔️',
  'still / yet': '⏳',
  'still': '⏳',
  'now / right now': '⏰',
  'now': '⏰',
  'i am': '✅',
  'you are (singular)': '✅',
  'he / she / it is': '✅',
  'we are': '✅',
  'you are (plural / formal)': '✅',
  'they are': '✅',
  'i am not': '❌',
  'you are not (singular)': '❌',
  'he / she / it is not': '❌',
  'we are not': '❌',
  'you are not (plural / formal)': '❌',
  'they are not': '❌',
  'chemistry': '🧪',
  'wide / broad': '↔️',
  'wide': '↔️',
  'bright / shining / brilliant': '✨',
  'hungry': '🍽️',
  'thirsty': '💧',
  'tired': '😴',
  'waiting / expecting': '⏳',
  'waiting': '⏳',
  'near / close (to)': '📍',
  'near': '📍',
  // Chapter 4 new
  'glass / cup': '🥛',
  'glass': '🥛',
  'cup': '🥛',
  'key': '🔑',
  'coat / jacket': '🧥',
  'coat': '🧥',
  'jacket': '🧥',
  'car / machine': '🚗',
  'car': '🚗',
  'apple': '🍎',
  'chair': '🪑',
  'soap': '🧼',
  'pastry / sweet': '🧁',
  'pastry': '🧁',
  'bookcase / library': '📚',
  'bookcase': '📚',
  'library': '📚',
  'heater / stove': '🔥',
  'heater': '🔥',
  'stove': '🔥',
  'bed': '🛏️',
  'window': '🪟',
  'cream': '🥛',
  'hallway / corridor': '🚪',
  'hallway': '🚪',
  'hospital': '🏥',
  'sister': '👧',
  'brother': '👦',
  'classmate': '🧑‍🎓',
  'neighbour': '🏘️',
  'person (counting word for people)': '👤',
  'person': '👤',
  'hand': '✋',
  'finger': '☝️',
  'year (also used for age)': '📅',
  'year': '📅',
  'season': '🍂',
  'summer': '☀️',
  'winter': '❄️',
  'weather / air': '🌤️',
  'weather': '🌤️',
  'sound / voice': '🔊',
  'sound': '🔊',
  'sleep / asleep': '😴',
  'sleep': '😴',
  'asleep': '😴',
  'one (۱)': '1️⃣',
  'two (۲)': '2️⃣',
  'three (۳)': '3️⃣',
  'four (۴)': '4️⃣',
  'five (۵)': '5️⃣',
  'six (۶)': '6️⃣',
  'seven (۷)': '7️⃣',
  'eight (۸)': '8️⃣',
  'nine (۹)': '9️⃣',
  'ten (۱۰)': '🔟',
  'belonging to / property of': '🏷️',
  'belonging to': '🏷️',
  'how many': '🔢',
  'also / too': '➕',
  'also': '➕',
  'there is / there exists': '✅',
  'there is': '✅',
  'to have (infinitive)': '🤲',
  'i have': '🤲',
  'you have (singular)': '🤲',
  'he / she / it has': '🤲',
  'we have': '🤲',
  'you have (plural / formal)': '🤲',
  'they have': '🤲',
  'i do not have': '🚫',
  'you do not have (singular)': '🚫',
  'he / she / it does not have': '🚫',
  'we do not have': '🚫',
  'you do not have (plural / formal)': '🚫',
  'they do not have': '🚫',
  'hot / warm': '🌡️',
  'hot': '🌡️',
  'cold': '🥶',
  'awake': '👀',
  // Chapter 5 new
  'head': '🧑',
  'hair': '💇',
  'ear': '👂',
  'face': '😊',
  'eye': '👁️',
  'eyebrow': '🤨',
  'nose': '👃',
  'lip': '👄',
  'chin': '🧔',
  'picture / image': '🖼️',
  'picture': '🖼️',
  'image': '🖼️',
  'glove': '🧤',
  'sock': '🧦',
  'trousers / pants': '👖',
  'trousers': '👖',
  'pants': '👖',
  'black': '⬛',
  'white': '⬜',
  'blue': '🟦',
  'brown': '🟫',
  'city / town': '🏙️',
  'city': '🏙️',
  'town': '🏙️',
  'bazaar / market': '🏪',
  'bazaar': '🏪',
  'market': '🏪',
  'who is (کی + است)': '❓',
  'who is': '❓',
  'what colour': '🎨',
  'very': '✨',
  'a pair': '👯',
  'marker of a definite direct object': '🎯',
  'to like (lit. \'to have a friend\')': '❤️',
  'to like': '❤️',
  'round': '⭕',
  'tiny / small / fine': '🔍',
  'tiny': '🔍',
  'clever / smart': '🧠',
  'clever': '🧠',
  'kind': '💛',
};

export function getImage(englishWord) {
  if (!englishWord) return null;
  const lower = englishWord.toLowerCase();
  return imageMap[lower] || imageMap[lower.split(' / ')[0]] || null;
}

export function getEmoji(englishWord) {
  if (!englishWord) return '📚';
  const lower = englishWord.toLowerCase();
  return emojiFallback[lower] || emojiFallback[lower.split(' / ')[0]] || '📚';
}

// Scene image map for Lesson 2 pattern sentences (maps English sentence to scene image)
const sceneImageMap = {
  // Pattern 1: X on Y
  'the book is on the table.': bookOnTable,
  'the pencil is on the notebook.': pencilOnNotebook,
  'the bag is on the table.': bagOnTable,
  'the small bag is on the table.': bagOnTable,
  // Pattern 2: X under Y
  'the notebook is under the table.': notebookUnderTable,
  'the pen is under the book.': pen,
  'the little girl is under the table.': girlUnderTable,
  'your small pencil is under the book.': pencil,
  // Pattern 3: Ezafe noun+adj
  'the small book is under the table.': notebookUnderTable,
  'the big book is on the table.': bookOnTable,
  'the short pen is under the book.': pen,
  'the long pencil is on the notebook.': pencilOnNotebook,
  'the big notebook is in the bag.': notebookInBag,
  'the old bag is on the table.': bagOnTable,
  // Pattern 4: X in/at Y
  'the boy is at school.': boyAtSchool,
  'the girl is in the classroom.': girlInClassroom,
  'the bag is in the classroom.': bagInClassroom,
  'the pencil is in the bag.': pencilInBag,
  'the little girl is in the room.': girlInRoom,
  'the little boy is at home.': boyAtHome,
  'the young woman is at home.': womanAtHome,
  'the old man is in the room.': oldManInRoom,
  // Pattern 5: Possession (all about "this book")
  'this book is mine.': book,
  'this book is yours.': book,
  'this book is his or hers.': book,
  'this book is ours.': book,
  'this book is yours (formal/plural).': book,
  'this book is theirs.': book,
  // Pattern 6: Full noun phrase
  'this big book is mine.': book,
  'my big book is on the table.': bookOnTable,
  'this big notebook is his or hers.': notebook,
  'his or her big notebook is in the bag.': notebookInBag,
  'this small pencil is yours.': pencil,
  'your small pencil is under the book.': pencil,
  'our young professor is in the classroom.': professorInClassroom,
};

export function getSceneImage(englishSentence) {
  if (!englishSentence) return null;
  const lower = englishSentence.toLowerCase();
  return sceneImageMap[lower] || null;
}

export default imageMap;

