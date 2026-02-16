import React from 'react';

const Button = ({ name }) => {
	return (
		<div>
			<button className="px-4 m-1.5 bg-gray-200 rounded-lg">{name}</button>
		</div>
	);
};

export default Button;
