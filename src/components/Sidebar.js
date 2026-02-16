import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
const Sidebar = () => {
	const isMenuOpen = useSelector((store) => store.app.isMenuOpen);
	// that's the essence of using react-redux that you are able to access to the store from a completely different component without even mentioning it.
	if (!isMenuOpen) return null;

	return (
		<div className="p-5 shadow-lg w-42">
			<ul>
				<li>
					<Link to="/">Home</Link>
				</li>
				<li>Shorts</li>
				<li>Videos</li>
				<li>Live</li>
			</ul>
			<h1 className="font-bold pt-5">Subscriptions</h1>
			<ul>
				<li>Muisc</li>
				<li>Sports</li>
				<li>Gaming</li>
				<li>Movies</li>
			</ul>

			<h1 className="font-bold pt-5">Watch Later</h1>
			<ul>
				<li>Muisc</li>
				<li>Sports</li>
				<li>Gaming</li>
				<li>Movies</li>
			</ul>
		</div>
	);
};

export default Sidebar;
