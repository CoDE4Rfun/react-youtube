const GOOGLE_API_KEY = 'AIzaSyBGq-r47RRfaOCWfLj2KwxbZz5IXkKA7h4';

export const YOUTUBE_VIDEOS_API =
	'https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&key=' +
	GOOGLE_API_KEY;

export const YOUTUBE_SEARCH_API =
	'http://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=';

export const live_chat_count = 16;
