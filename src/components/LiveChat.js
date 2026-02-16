import React, { useEffect, useState } from 'react';
import ChatMessage from './ChatMessage';
import { useDispatch, useSelector } from 'react-redux';
import { addMessage } from '../utils/chatSlice';
import { generateRandomName, randomTextGenerator } from '../utils/helper';

const LiveChat = () => {
	const [liveMessage, setLiveMessage] = useState('');

	const dispatch = useDispatch();

	const chatMessages = useSelector((store) => store.chat.messages);

	useEffect(() => {
		const i = setInterval(() => {
			console.log('API Polling!!');

			dispatch(
				addMessage({
					name: generateRandomName(),
					message: randomTextGenerator(21),
				}),
			);
		}, 400);

		return () => clearInterval(i);
	}, []);

	return (
		<>
			<div className="flex flex-col-reverse overflow-y-scroll w-full bg-slate-100 rounded-lg h-[650px] p-2 mx-2 border border-black">
				{/* <ChatMessage name="Achyut" message="This is namaste react live" /> */}
				{chatMessages.map((c, i) => (
					<ChatMessage key={i} name={c.name} message={c.message} />
				))}
			</div>
			<form
				className="w-full p-2 m-2 border border-black flex "
				onSubmit={(e) => {
					e.preventDefault();

					dispatch(
						addMessage({
							name: 'Achyut',
							message: liveMessage,
						}),
					);
					setLiveMessage('');
				}}
			>
				<input
					type="text"
					className="w-98"
					value={liveMessage}
					onChange={(e) => setLiveMessage(e.target.value)}
				/>
				<button className="px-2 mx-2  bg-green-100">Send</button>
			</form>
		</>
	);
};

export default LiveChat;
