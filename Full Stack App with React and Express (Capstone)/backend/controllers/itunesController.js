const axios = require('axios');

// Search iTunes for various media types
const searchMusic = async (req, res) => {
    try {
        const { term, media = 'all', limit = 200 } = req.query;
        console.log('Search request received:', { term, media, limit });

        if (!term) {
            return res.status(400).json({
                success: false,
                error: 'Search term is required'
            });
        }

        // Map frontend media types to iTunes API parameters
        const mediaMapping = {
            'all': { media: 'all' },
            'music': { media: 'music', entity: 'album' },
            'movie': { media: 'movie', entity: 'movie' },
            'podcast': { media: 'podcast', entity: 'podcast' },
            'audiobook': { media: 'audiobook', entity: 'audiobook' },
            'shortFilm': { media: 'shortFilm', entity: 'shortFilm' },
            'tvShow': { media: 'tvShow', entity: 'tvEpisode' },
            'software': { media: 'software', entity: 'software' },
            'ebook': { media: 'ebook', entity: 'ebook' }
        };

        const searchParams = mediaMapping[media] || { media: 'all' };

        // Call iTunes Search API
        const response = await axios.get('https://itunes.apple.com/search', {
            params: {
                term: term,
                ...searchParams,
                limit: limit,
                country: 'US'
            }
        });

        // Process the results to extract required information
        const items = response.data.results.map(item => {
            // Determine media type from the item
            const itemMediaType = item.kind || item.wrapperType || 'unknown';

            // Ensure we have a valid ID - prioritize the correct ID based on item type
            let itemId = null;
            if (item.collectionId) {
                itemId = item.collectionId;
            } else if (item.trackId) {
                itemId = item.trackId;
            } else if (item.artistId) {
                itemId = item.artistId;
            }

            // Skip items without valid IDs
            if (!itemId) {
                console.warn('Skipping item without valid ID:', item);
                return null;
            }

            return {
                itemId: itemId,
                itemName: item.trackName || item.collectionName || item.artistName,
                artistName: item.artistName || item.collectionArtistName || 'Unknown Artist',
                coverImage: item.artworkUrl100 || item.artworkUrl60 || item.artworkUrl30 || 'https://via.placeholder.com/100x100?text=No+Image',
                releaseDate: item.releaseDate || item.trackTimeMillis,
                mediaType: itemMediaType,
                genre: item.primaryGenreName || item.genre,
                trackCount: item.trackCount,
                previewUrl: item.trackViewUrl || item.collectionViewUrl
            };
        }).filter(item => item !== null); // Remove null items

        console.log('Search results processed, count:', items.length);
        console.log('Sample item:', items[0]);

        res.status(200).json({
            success: true,
            data: items,
            resultCount: items.length
        });

    } catch (error) {
        console.error('Error searching iTunes:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to search media data'
        });
    }
};

// Get specific media item details
const getAlbumDetails = async (req, res) => {
    try {
        const { albumId } = req.params;

        // Validate albumId
        if (!albumId || albumId === 'undefined' || albumId === 'null') {
            return res.status(400).json({
                success: false,
                error: 'Valid album ID is required'
            });
        }

        console.log('Fetching details for albumId:', albumId);

        // Search for specific item by ID
        const response = await axios.get('https://itunes.apple.com/lookup', {
            params: {
                id: albumId,
                entity: 'song'
            }
        });

        if (response.data.results.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Item not found'
            });
        }

        const itemInfo = response.data.results[0];
        const tracks = response.data.results.slice(1); // First result is item info, rest are tracks (if applicable)

        const itemDetails = {
            itemId: itemInfo.trackId || itemInfo.collectionId,
            itemName: itemInfo.trackName || itemInfo.collectionName,
            artistName: itemInfo.artistName || itemInfo.collectionArtistName,
            coverImage: itemInfo.artworkUrl100,
            releaseDate: itemInfo.releaseDate,
            mediaType: itemInfo.kind || itemInfo.wrapperType,
            genre: itemInfo.primaryGenreName || itemInfo.genre,
            trackCount: itemInfo.trackCount,
            tracks: tracks.map(track => ({
                trackId: track.trackId,
                trackName: track.trackName,
                trackNumber: track.trackNumber,
                duration: track.trackTimeMillis,
                previewUrl: track.previewUrl
            }))
        };

        res.status(200).json({
            success: true,
            data: itemDetails
        });

    } catch (error) {
        console.error('Error fetching item details:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch item details'
        });
    }
};

module.exports = {
    searchMusic,
    getAlbumDetails
};
