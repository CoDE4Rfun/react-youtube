import React from 'react';
import Button from './Button';

const list = [
	'All',
	'Gaming',
	'Songs',
	'Live',
	'Cricket',
	'Soccer',
	'Cooking',
	'Valentines',
	'football',
	'manage',
	'news',
	'trending',
];
const ButtonList = () => {
	return (
		<div className="flex">
			{list.map((item) => (
				<Button key={item} name={item} />
			))}
		</div>
	);
};

export default ButtonList;
