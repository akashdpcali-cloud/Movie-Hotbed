import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  Calendar,
  Clock,
  DollarSign,
  ArrowLeft,
  Play,
  Tv,
} from 'lucide-react';
import { MovieDetails, TVSeriesDetails, tmdbAPI, getImageUrl } from '../services/tmdbAPI';
import { MovieGrid } from '../components/MovieCard';

interface MovieDetailPageProps {
  isTVSeries?: boolean;
}

export const MovieDetailPage: React.FC<MovieDetailPageProps> = ({ isTVSeries = false }) => {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<MovieDetails | TVSeriesDetails | null>(null);
  const [cast, setCast] = useState<any[]>([]);
  const [crew, setCrew] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [castCrewLoading, setCastCrewLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'cast' | 'crew'>(
    'overview'
  );

  const API_KEY = '41ee980e4b5f05f6693fda00eb7c4fd4';

  // Fetch cast and crew data
  const fetchCastCrew = async (movieId: string) => {
    try {
      setCastCrewLoading(true);
      const endpoint = isTVSeries ? 'tv' : 'movie';
      const creditsResponse = await fetch(
        `https://api.themoviedb.org/3/${endpoint}/${movieId}/credits?api_key=${API_KEY}`
      );
      const creditsData = await creditsResponse.json();
      
      console.log('Credits data:', creditsData);
      setCast(creditsData.cast || []);
      setCrew(creditsData.crew || []);
    } catch (error) {
      console.error('Error fetching cast and crew:', error);
    } finally {
      setCastCrewLoading(false);
    }
  };

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        let response;
        
        if (isTVSeries) {
          response = await tmdbAPI.getTVSeriesDetails(parseInt(id!));
        } else {
          response = await tmdbAPI.getMovieDetails(parseInt(id!));
        }
        
        console.log('Fetched data:', response.data);
        setData(response.data);
        
        // Fetch cast and crew data
        if (id) {
          await fetchCastCrew(id);
        }
      } catch (error) {
        console.error('Error fetching details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchDetails();
    }
  }, [id, isTVSeries]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="skeleton w-96 h-96 rounded-lg"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Content not found</h1>
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const rating = Math.round(data.vote_average * 10) / 10;
  const title = (data as any).title || (data as any).name || 'Untitled';
  const trailer = (data as any).videos?.results.find(
    (v: any) => v.type === 'Trailer' && v.site === 'YouTube'
  );
  const isTVData = !!(data as any).number_of_seasons;

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Backdrop */}
      <div
        className="h-96 bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url(${getImageUrl(data.backdrop_path, true)})`,
        }}
      >
        <div className="max-w-7xl mx-auto px-2 py-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition font-medium"
          >
            <ArrowLeft size={20} />
            Back
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-2 -mt-32 relative z-10 pb-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Poster */}
          <div className="md:col-span-1">
            <img
              src={getImageUrl(data.poster_path)}
              alt={title}
              className="w-full rounded-lg shadow-2xl"
            />
          </div>

          {/* Details */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                {title}
              </h1>
              {isTVData && (
                <Tv className="text-purple-400" size={32} />
              )}
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 text-gray-300 mb-6">
              <div className="flex items-center gap-2 bg-dark-card px-3 py-2 rounded-lg">
                <Star className="text-yellow-400 fill-yellow-400" size={18} />
                <span className="font-semibold text-white">{rating}/10</span>
                <span className="text-xs text-gray-400">
                  ({data.vote_count} votes)
                </span>
              </div>

              {(data.release_date || (data as any).first_air_date) && (
                <div className="flex items-center gap-2 bg-dark-card px-3 py-2 rounded-lg">
                  <Calendar size={18} />
                  <span>
                    {new Date(data.release_date || (data as any).first_air_date).toLocaleDateString()}
                  </span>
                </div>
              )}

              {!isTVData && (data as any).runtime > 0 && (
                <div className="flex items-center gap-2 bg-dark-card px-3 py-2 rounded-lg">
                  <Clock size={18} />
                  <span>{(data as any).runtime} minutes</span>
                </div>
              )}

              {isTVData && (
                <div className="flex items-center gap-2 bg-dark-card px-3 py-2 rounded-lg">
                  <Tv size={18} />
                  <span>{(data as any).number_of_seasons} Seasons • {(data as any).number_of_episodes} Episodes</span>
                </div>
              )}
            </div>

            {/* Genres */}
            {data.genres && data.genres.length > 0 && (
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {data.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 bg-gradient-primary rounded-full text-white text-sm font-medium"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Overview */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white mb-3">Overview</h2>
              <p className="text-gray-300 leading-relaxed">{data.overview}</p>
            </div>

            {/* Trailer Button */}
            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 btn-primary"
              >
                <Play size={18} />
                Watch Trailer
              </a>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex gap-4 border-b border-purple-500/20 mb-8">
            {(['overview', 'cast', 'crew'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-semibold transition capitalize border-b-2 cursor-pointer ${
                  activeTab === tab
                    ? 'text-purple-400 border-purple-400 bg-purple-500/10'
                    : 'text-gray-400 border-transparent hover:text-purple-400 hover:bg-purple-500/5'
                }`}
              >
                {tab === 'overview' ? 'Information' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-8 mb-12">
              {/* Key Statistics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-max">
                {data.popularity && (
                  <div className="bg-dark-card p-5 rounded-lg h-auto">
                    <p className="text-gray-400 text-sm mb-3">Popularity</p>
                    <p className="text-3xl font-bold text-purple-400">
                      {Math.round(data.popularity)}
                    </p>
                  </div>
                )}
                {!isTVData && (data as any).budget && (data as any).budget > 0 && (
                  <div className="bg-dark-card p-5 rounded-lg h-auto">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                      <DollarSign size={16} />
                      <span>Budget</span>
                    </div>
                    <p className="text-2xl font-bold text-green-400">
                      ${((data as any).budget / 1000000).toFixed(1)}M
                    </p>
                  </div>
                )}
                {!isTVData && (data as any).revenue && (data as any).revenue > 0 && (
                  <div className="bg-dark-card p-5 rounded-lg h-auto">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                      <DollarSign size={16} />
                      <span>Revenue</span>
                    </div>
                    <p className="text-2xl font-bold text-green-400">
                      ${((data as any).revenue / 1000000).toFixed(1)}M
                    </p>
                  </div>
                )}
                {(data as any).status && (
                  <div className="bg-dark-card p-5 rounded-lg h-auto">
                    <p className="text-gray-400 text-sm mb-3">Status</p>
                    <p className="text-base font-bold text-blue-400">
                      {(data as any).status}
                    </p>
                  </div>
                )}
              </div>

              {/* Detailed Information Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Original Language */}
                  {(data as any).original_language && (
                    <div className="bg-dark-card p-5 rounded-lg">
                      <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-3">Original Language</h3>
                      <p className="text-white text-base font-medium">
                        {new Intl.DisplayNames(['en'], { type: 'language' }).of((data as any).original_language) || (data as any).original_language.toUpperCase()}
                      </p>
                    </div>
                  )}

                  {/* Release Information */}
                  {!isTVData && (
                    <div className="bg-dark-card p-5 rounded-lg">
                      <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-3">Release Information</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">Release Date:</span>
                          <span className="text-white text-sm font-medium">
                            {data.release_date ? new Date(data.release_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}
                          </span>
                        </div>
                        {(data as any).runtime > 0 && (
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400 text-sm">Runtime:</span>
                            <span className="text-white text-sm font-medium">
                              {(data as any).runtime} min
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TV Series Info */}
                  {isTVData && (
                    <div className="bg-dark-card p-5 rounded-lg">
                      <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-3">Series Information</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">First Air Date:</span>
                          <span className="text-white text-sm font-medium">
                            {(data as any).first_air_date ? new Date((data as any).first_air_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}
                          </span>
                        </div>
                        {(data as any).last_air_date && (
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400 text-sm">Last Air Date:</span>
                            <span className="text-white text-sm font-medium">
                              {new Date((data as any).last_air_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">Seasons:</span>
                          <span className="text-white text-sm font-medium">{(data as any).number_of_seasons}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">Episodes:</span>
                          <span className="text-white text-sm font-medium">{(data as any).number_of_episodes}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Vote Information */}
                  <div className="bg-dark-card p-5 rounded-lg">
                    <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-3">Audience Response</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400 text-sm">Rating:</span>
                        <span className="text-yellow-400 text-sm font-bold flex items-center gap-1">
                          <Star size={16} className="fill-yellow-400" />
                          {data.vote_average.toFixed(1)}/10
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400 text-sm">Total Votes:</span>
                        <span className="text-white text-sm font-medium">
                          {data.vote_count.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Production Companies */}
                  {(data as any).production_companies && (data as any).production_companies.length > 0 && (
                    <div className="bg-dark-card p-5 rounded-lg">
                      <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-3">Production Companies</h3>
                      <div className="space-y-2">
                        {(data as any).production_companies.map((company: any, idx: number) => (
                          <div key={idx} className="flex items-center gap-2 p-2 bg-dark-hover rounded">
                            {company.logo_path && (
                              <img src={getImageUrl(company.logo_path)} alt={company.name} className="h-5 w-auto max-w-xs" />
                            )}
                            <span className="text-white text-sm flex-1 truncate">{company.name}</span>
                            {company.origin_country && (
                              <span className="text-gray-400 text-xs whitespace-nowrap">{company.origin_country}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Production Countries */}
                  {(data as any).production_countries && (data as any).production_countries.length > 0 && (
                    <div className="bg-dark-card p-5 rounded-lg">
                      <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-3">Production Countries</h3>
                      <div className="flex flex-wrap gap-2">
                        {(data as any).production_countries.map((country: any, idx: number) => (
                          <span key={idx} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-medium">
                            {country.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Genres (detailed) */}
                  {data.genres && data.genres.length > 0 && (
                    <div className="bg-dark-card p-5 rounded-lg">
                      <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-3">Genres</h3>
                      <div className="flex flex-wrap gap-2">
                        {data.genres.map((genre) => (
                          <span
                            key={genre.id}
                            className="px-3 py-1 bg-gradient-primary rounded-full text-white text-xs font-medium"
                          >
                            {genre.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Spoken Languages */}
                  {(data as any).spoken_languages && (data as any).spoken_languages.length > 0 && (
                    <div className="bg-dark-card p-5 rounded-lg">
                      <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-3">Spoken Languages</h3>
                      <div className="flex flex-wrap gap-2">
                        {(data as any).spoken_languages.map((lang: any, idx: number) => (
                          <span key={idx} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium">
                            {lang.english_name || lang.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cast' && (
            <div>
              {castCrewLoading && <p className="text-gray-400 text-center py-8">Loading cast information...</p>}
              {!castCrewLoading && cast && cast.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {cast.map((actor) => (
                    <Link key={actor.id} to={`/person/${actor.id}`} className="group cursor-pointer h-full">
                      <div className="relative overflow-hidden rounded-lg bg-dark-card mb-3 shadow-md hover:shadow-lg transition-shadow h-80">
                        <div className="w-full h-full bg-dark-hover">
                          {actor.profile_path ? (
                            <img
                              src={getImageUrl(actor.profile_path)}
                              alt={actor.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-purple-900 to-pink-900">
                              👤
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="px-1">
                        <h3 className="font-semibold text-white text-sm group-hover:text-purple-400 transition line-clamp-2">
                          {actor.name}
                        </h3>
                        <p className="text-purple-300 text-xs font-medium mt-1 line-clamp-2">
                          {actor.character}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                !castCrewLoading && <p className="text-gray-400 text-center py-12 text-lg">No cast information available</p>
              )}
            </div>
          )}

          {activeTab === 'crew' && (
            <div>
              {castCrewLoading && <p className="text-gray-400 text-center py-8">Loading crew information...</p>}
              {!castCrewLoading && crew && crew.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {crew.map((person) => (
                    <Link key={`${person.id}-${person.job}`} to={`/person/${person.id}`} className="group">
                      <div className="flex gap-4 bg-dark-card p-5 rounded-lg hover:bg-dark-hover transition-colors shadow-md h-full">
                        <div className="w-24 h-24 rounded-lg bg-dark-hover flex-shrink-0 overflow-hidden shadow-md">
                          {person.profile_path ? (
                            <img
                              src={getImageUrl(person.profile_path)}
                              alt={person.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          ) : (
                            <div className="bg-gradient-to-br from-purple-900 to-pink-900 w-full h-full flex items-center justify-center text-4xl">
                              👤
                            </div>
                          )}
                        </div>
                        <div className="flex-grow flex flex-col justify-center">
                          <h4 className="font-bold text-white text-sm group-hover:text-purple-400 transition line-clamp-2">
                            {person.name}
                          </h4>
                          <p className="text-purple-400 text-xs font-semibold mt-2">
                            {person.job}
                          </p>
                          <p className="text-gray-400 text-xs mt-2">
                            {person.job === 'Director' ? '🎬 Director' : person.job === 'Producer' ? '🎥 Producer' : person.job === 'Screenplay' ? '✍️ Screenplay' : '⭐ Contributor'}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                !castCrewLoading && <p className="text-gray-400 text-center py-12 text-lg">No crew information available</p>
              )}
            </div>
          )}
        </div>

        {/* Recommendations */}
        {(data as any).recommendations?.results && (data as any).recommendations.results.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 gradient-text">
              Similar {isTVData ? 'Series' : 'Movies'}
            </h2>
            <MovieGrid 
              movies={(data as any).recommendations.results.slice(0, 8)} 
              contentType={isTVData ? 'tv' : 'movies'}
            />
          </div>
        )}
      </div>
    </div>
  );
};
