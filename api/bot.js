export default async function handler(request, response) {
  // Твои настройки Firebase
  const firebaseConfig = {
    apiKey: "AIzaSyCZIqRez9w5PJJeot80CZfuvXpCLy0FRrU",
    authDomain: "my-werncchat.firebaseapp.com",
    projectId: "my-werncchat",
    storageBucket: "my-werncchat.firebasestorage.app",
    messagingSenderId: "273077060316",
    appId: "1:273077060316:web:19bb5e62b53316b8aaea19"
  };

  // Список имен ботов
  const botNames = ["Кот", "солнечный", "your love", "НнЧел", "fan_1", "⚠️Ваше сообщение не было доставлено"];

  // База слов для генератора бреда
  const part1 = ["Ребят,", "Кто знает,", "Чисто мысль возникла:", "Блин,", "Короче,", "Опять я", "Прикиньте,"];
  const part2 = ["зачем люди", "почему мой кот", "как быстро я", "вчера я пытался", "кто-то вообще", "разрабы", "интернет"];
  const part3 = ["играет в кубы", "крашит сервера", "смотрит мемы", "пишет код ночью", "купил странный девайс", "ищет тиммейтлв", "удадил базу данных"];
  const part4 = ["без остановки...", "и это странно.", "целый час лол.", "и застрял там.", "🤯", "🤪", "чисто рофл."];

  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
  
  const botName = "🤖 " + rand(botNames);
  const generatedText = `${rand(part1)} ${rand(part2)} ${rand(part3)} ${rand(part4)}`;

  try {
    // Отправляем данные в Firebase через REST API
    const url = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/messages`;
    
    const bodyData = {
      fields: {
        username: { stringValue: botName },
        text: { stringValue: generatedText },
        image: { stringValue: "" },
        groupId: { stringValue: "global" }, // ТЕПЕРЬ ЖЕСТКО ТОЛЬКО В ОБЩИЙ ЧАТ
        createdAt: { timestampValue: new Date().toISOString() }
      }
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyData)
    });

    if (!res.ok) {
      throw new Error(`Firebase ответил ошибкой: ${res.statusText}`);
    }

    return response.status(200).json({ success: true, message: `Бот успешно написал в общий чат!` });
  } catch (error) {
    return response.status(500).json({ success: false, error: error.message });
  }
}
