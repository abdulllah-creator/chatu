import Message from './Message';
import { useState } from 'react';
function ChatWindow(){
    const [messages, setMessages] = useState([{
    Text:"hello",
    sender:"bot",
    
}]);
const [input, setInput] = useState('');
const sendMessage = () => {
  if (input.trim() !== '') 
    return;
setMessages([...messages, {Text: input, sender: "user"}]);
setInput('');
  };
  return (
    <div>
        <div>
            {
            messages.map((message, index)=>(
                <Message key={index} text={message.text} sender={message.sender} />

            )

            )}

        </div>
        <div className="buton-input">
            <input type="text" placeholder="Type your message..." value={input} onChange={(e) => setInput(e.target.value)} />
            <button onClick={sendMessage}>Send</button>
        </div>

    </div>
  );
}
export default ChatWindow;