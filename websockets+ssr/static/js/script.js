(() => {
  const socket = io('http://localhost:3032');
  const msgInput = document.querySelector('.message-input');
  const msgList = document.querySelector('.messages-list');
  const sendBtn = document.querySelector('.send-btn');
  const usernameInput = document.querySelector('.username-input');
  const messages = [];

  const getMessages = async () => {
    try {
      const { data } = await axios.get(
        'http://localhost:3000/messages'
      );

      renderMessages(data);

      data.forEach((item) => messages.push(item));
    } catch (error) {
      console.log(error);
    }
  };

  getMessages();

  const handleSendMessage = (text) => {
    if (!text || !usernameInput.value) {
        return;
    }
    sendMessage({
      username: usernameInput.value,
      text: text.trim(),
      createdAt: new Date(),
    });

    msgInput.value = '';
  };

  msgInput.addEventListener(
    'keydown',
    (e) => e.keyCode === 13 && handleSendMessage(e.target.value),
  );

  sendBtn.addEventListener('click', () => handleSendMessage(msgInput.value));

  const renderMessages = (data) => {
    let messages = '';

    data.forEach(
      (message) =>
        (messages += `
        <li class="bg-gray-200 p-2 rounded-md mb-2 flex justify-between">
            <div class="mr-2">
                <span class="text-indigo-500">${message.username}</span>
                <p>${message.text}</p>
            </div>
            <span class="text-muted">
                ${new Date(message.createdAt)}
            </span>
        </li>`),
    );

    msgList.innerHTML = messages;
  };

  const sendMessage = (message) => socket.emit('newMessage', message)

  socket.on('reply', (message) => {
    messages.push(message);
    renderMessages(messages);
  });
})();